# ZUNO 0.5 — pacote inicial Android

Este pacote envolve o protótipo web ZUNO 0.5 em um projeto Capacitor e inclui um fluxo GitHub Actions para compilar um APK de depuração.

## Importante
- O APK só existirá depois que o workflow `Build ZUNO Android APK` terminar com sucesso.
- O APK de depuração serve para testes; não é uma versão pronta para publicação na Play Store.
- O protótipo ainda usa dados e interações demonstrativas. Login real, backend, armazenamento em nuvem, mensagens reais, chamadas, uploads, notificações e moderação ainda não estão implementados.

## Arquivos
- `www/index.html`: protótipo ZUNO Web 0.5.
- `package.json`: dependências Capacitor.
- `capacitor.config.json`: identificação do app.
- `.github/workflows/android-apk.yml`: compilação automática em GitHub Actions.

## Compilação
O workflow cria o projeto Android no runner do GitHub, sincroniza o conteúdo web e gera `app-debug.apk` como artefato para download.
