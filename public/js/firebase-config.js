// Configuração pública do app Web do Firebase (não é segredo).
//
// Enquanto estiver `null`, cadastro e login funcionam em MODO LOCAL DE TESTE:
// as contas ficam só no navegador de quem testou (localStorage) e NÃO servem
// para produção.
//
// Para ativar o Firebase Authentication de verdade:
// 1. Crie o projeto Firebase do Escapaí.
// 2. No console: Authentication -> Sign-in method -> ative "E-mail/senha".
// 3. Configurações do projeto -> Seus aplicativos -> Web -> registre o app e
//    copie o objeto firebaseConfig para cá, por exemplo:
//
// window.ESCAPAI_FIREBASE_CONFIG = {
//   apiKey: "...",
//   authDomain: "escapai-xxxxx.firebaseapp.com",
//   projectId: "escapai-xxxxx",
//   appId: "1:...:web:...",
// };
//
// 4. Em Authentication -> Settings -> Authorized domains, confira se o
//    domínio do site (e localhost, para teste) estão autorizados.
window.ESCAPAI_FIREBASE_CONFIG = null;
