/*
 * Escapaí — cadastro e login com e-mail e senha.
 *
 * Dois modos, com a mesma interface (window.EscapaiAuth):
 *
 * 1. Firebase Authentication (produção): ativo quando
 *    window.ESCAPAI_FIREBASE_CONFIG está preenchido em js/firebase-config.js.
 *    As contas vivem no Firebase; a senha nunca passa pelo nosso código além
 *    de ser entregue ao SDK oficial.
 *
 * 2. Modo local de teste: sem configuração do Firebase, as contas ficam no
 *    localStorage deste navegador, com a senha guardada como hash PBKDF2
 *    (nunca em texto puro). Serve para testar o fluxo antes de criar o
 *    projeto Firebase — NÃO é um sistema de contas de produção: cada
 *    navegador tem suas próprias contas e não há recuperação de senha.
 */
(function () {
  "use strict";

  var USERS_KEY = "escapai_users_v1";
  var SESSION_KEY = "escapai_session_v1";
  var PBKDF2_ITERATIONS = 100000;

  function config() {
    return typeof window !== "undefined" ? window.ESCAPAI_FIREBASE_CONFIG : null;
  }
  function mode() {
    return config() ? "firebase" : "local";
  }

  function normalizeEmail(email) {
    return String(email || "").trim().toLowerCase();
  }
  function validEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  }
  function validateCredentials(name, email, password, requireName) {
    if (requireName && String(name || "").trim().length < 2) {
      return "Informe seu nome (pelo menos 2 letras).";
    }
    if (!validEmail(normalizeEmail(email))) {
      return "Informe um e-mail válido, por exemplo voce@email.com.";
    }
    if (!password || password.length < 8) {
      return "A senha precisa ter pelo menos 8 caracteres.";
    }
    return null;
  }

  /* ---------------- modo local de teste ---------------- */

  function readUsers() {
    try {
      return JSON.parse(localStorage.getItem(USERS_KEY) || "{}");
    } catch (e) {
      return {};
    }
  }
  function writeUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }
  function bytesToHex(bytes) {
    return Array.from(bytes, function (b) {
      return b.toString(16).padStart(2, "0");
    }).join("");
  }
  function hexToBytes(hex) {
    var out = new Uint8Array(hex.length / 2);
    for (var i = 0; i < out.length; i++) out[i] = parseInt(hex.substr(i * 2, 2), 16);
    return out;
  }
  async function hashPassword(password, saltHex) {
    var enc = new TextEncoder();
    var key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
    var bits = await crypto.subtle.deriveBits(
      { name: "PBKDF2", hash: "SHA-256", salt: hexToBytes(saltHex), iterations: PBKDF2_ITERATIONS },
      key,
      256
    );
    return bytesToHex(new Uint8Array(bits));
  }
  function publicUser(record) {
    return { name: record.name, email: record.email, createdAt: record.createdAt };
  }
  function setSession(user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  }

  async function localRegister(name, email, password) {
    email = normalizeEmail(email);
    var users = readUsers();
    if (users[email]) {
      throw new Error("Já existe uma conta com esse e-mail neste navegador. Tente entrar.");
    }
    var salt = bytesToHex(crypto.getRandomValues(new Uint8Array(16)));
    var record = {
      name: String(name).trim(),
      email: email,
      salt: salt,
      hash: await hashPassword(password, salt),
      createdAt: new Date().toISOString(),
    };
    users[email] = record;
    writeUsers(users);
    var user = publicUser(record);
    setSession(user);
    return user;
  }

  async function localLogin(email, password) {
    email = normalizeEmail(email);
    var record = readUsers()[email];
    // Mesma mensagem para e-mail inexistente e senha errada.
    var fail = new Error("E-mail ou senha incorretos. Confira e tente de novo.");
    if (!record) throw fail;
    var hash = await hashPassword(password, record.salt);
    if (hash !== record.hash) throw fail;
    var user = publicUser(record);
    setSession(user);
    return user;
  }

  function localCurrentUser() {
    try {
      return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
    } catch (e) {
      return null;
    }
  }

  /* ---------------- Firebase Authentication ---------------- */

  var firebasePromise = null;
  function loadFirebase() {
    if (!firebasePromise) {
      firebasePromise = (async function () {
        var appMod = await import("https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js");
        var authMod = await import("https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js");
        var app = appMod.initializeApp(config());
        return { auth: authMod.getAuth(app), mod: authMod };
      })();
    }
    return firebasePromise;
  }

  function firebaseError(err) {
    var code = (err && err.code) || "";
    var messages = {
      "auth/email-already-in-use": "Já existe uma conta com esse e-mail. Tente entrar.",
      "auth/invalid-email": "Informe um e-mail válido, por exemplo voce@email.com.",
      "auth/weak-password": "A senha precisa ter pelo menos 8 caracteres.",
      "auth/invalid-credential": "E-mail ou senha incorretos. Confira e tente de novo.",
      "auth/user-not-found": "E-mail ou senha incorretos. Confira e tente de novo.",
      "auth/wrong-password": "E-mail ou senha incorretos. Confira e tente de novo.",
      "auth/too-many-requests": "Muitas tentativas. Aguarde alguns minutos e tente de novo.",
      "auth/network-request-failed": "Sem conexão com o servidor. Confira sua internet e tente de novo.",
      "auth/operation-not-allowed": "O login por e-mail/senha ainda não foi ativado no Firebase (Authentication → Sign-in method).",
    };
    return new Error(messages[code] || "Algo deu errado. Tente de novo em instantes.");
  }

  async function firebaseRegister(name, email, password) {
    var fb = await loadFirebase();
    try {
      var cred = await fb.mod.createUserWithEmailAndPassword(fb.auth, normalizeEmail(email), password);
      await fb.mod.updateProfile(cred.user, { displayName: String(name).trim() });
      return { name: cred.user.displayName || String(name).trim(), email: cred.user.email };
    } catch (err) {
      throw firebaseError(err);
    }
  }

  async function firebaseLogin(email, password) {
    var fb = await loadFirebase();
    try {
      var cred = await fb.mod.signInWithEmailAndPassword(fb.auth, normalizeEmail(email), password);
      return { name: cred.user.displayName || "", email: cred.user.email };
    } catch (err) {
      throw firebaseError(err);
    }
  }

  async function firebaseCurrentUser() {
    var fb = await loadFirebase();
    var user = await new Promise(function (resolve) {
      var unsub = fb.mod.onAuthStateChanged(fb.auth, function (u) {
        unsub();
        resolve(u);
      });
    });
    return user ? { name: user.displayName || "", email: user.email } : null;
  }

  async function firebaseResetPassword(email) {
    var fb = await loadFirebase();
    try {
      await fb.mod.sendPasswordResetEmail(fb.auth, normalizeEmail(email));
    } catch (err) {
      throw firebaseError(err);
    }
  }

  /* ---------------- interface pública ---------------- */

  window.EscapaiAuth = {
    mode: mode,
    validateCredentials: validateCredentials,
    register: function (name, email, password) {
      var problem = validateCredentials(name, email, password, true);
      if (problem) return Promise.reject(new Error(problem));
      return mode() === "firebase"
        ? firebaseRegister(name, email, password)
        : localRegister(name, email, password);
    },
    login: function (email, password) {
      var problem = validateCredentials(null, email, password, false);
      if (problem) return Promise.reject(new Error(problem));
      return mode() === "firebase" ? firebaseLogin(email, password) : localLogin(email, password);
    },
    logout: async function () {
      if (mode() === "firebase") {
        var fb = await loadFirebase();
        await fb.mod.signOut(fb.auth);
      }
      localStorage.removeItem(SESSION_KEY);
    },
    currentUser: function () {
      return mode() === "firebase" ? firebaseCurrentUser() : Promise.resolve(localCurrentUser());
    },
    resetPassword: function (email) {
      if (!validEmail(normalizeEmail(email))) {
        return Promise.reject(new Error("Informe um e-mail válido, por exemplo voce@email.com."));
      }
      if (mode() !== "firebase") {
        return Promise.reject(
          new Error("No modo local de teste não há recuperação de senha. Ela passa a funcionar com o Firebase Authentication.")
        );
      }
      return firebaseResetPassword(email);
    },
  };

  // Atualiza o cabeçalho (links com [data-auth-slot]) conforme a sessão.
  document.addEventListener("DOMContentLoaded", function () {
    var slots = document.querySelectorAll("[data-auth-slot]");
    if (!slots.length) return;
    window.EscapaiAuth.currentUser().then(function (user) {
      slots.forEach(function (slot) {
        if (user) {
          var first = (user.name || user.email || "").split(" ")[0];
          slot.innerHTML =
            '<a href="conta.html" style="font-weight:900;text-decoration:none">Olá, ' +
            first.replace(/[<>&"]/g, "") +
            "</a>";
        }
      });
    });
  });
})();
