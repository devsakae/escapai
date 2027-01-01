# Escapaí — escape room na sua TV

MVP brasileiro inspirado no formato "história na TV + pistas diferentes no celular de cada jogador".
Este repositório contém a página de venda demonstrativa, uma demo jogável de 3 cadeados e o
levantamento completo do que é preciso para vender o jogo no Brasil.

- Site: `public/index.html` (HTML/CSS/JS puro, sem build)
- Levantamento: [`LEVANTAMENTO.md`](LEVANTAMENTO.md)
- Jogos e preços-alvo: O Tesouro do Trem da Serra (R$ 49,90), A Última Sessão do Cinema
  Central (R$ 79,90) e Sinal Perdido no Farol de Pedra Alta (R$ 109,90)

> Estado atual: demonstrativo. Checkout e lista de espera **não** coletam dados nem cobram nada.

## Rodar localmente

```bash
cd public && python3 -m http.server 8000
# abra http://localhost:8000
```

## Publicar no Firebase Hosting

Pré-requisitos: um projeto Firebase próprio para o Escapaí (não reutilizar apifutebolsc nem
Tigrelog2027) e a Firebase CLI logada na conta do Rodrigo.

```bash
npm install -g firebase-tools
firebase login
firebase use --add        # selecione o projeto do Escapaí e dê o alias "default"
firebase deploy --only hosting
```

O `firebase.json` já aponta o Hosting para `public/`, com headers de segurança e cache.

### Deploy automático pelo GitHub

O workflow `.github/workflows/firebase-hosting.yml` publica a cada push na `main`.
Para ativá-lo, crie no repositório (Settings → Secrets and variables → Actions):

- `FIREBASE_SERVICE_ACCOUNT`: JSON da conta de serviço do projeto Firebase
  (Firebase Console → Configurações do projeto → Contas de serviço → Gerar nova chave privada).
  Nunca commitar esse JSON.
- `FIREBASE_PROJECT_ID`: o ID do projeto Firebase.

## Próximos passos técnicos (ver LEVANTAMENTO.md)

1. Motor do jogo: salas e progresso no Firestore, validação de respostas em Cloud Functions.
2. Checkout Pix/cartão com webhook e entrega automática do link único.
3. Vídeos com URL assinada e legenda; tela de pareamento da TV.
