# patches/

Patches do `patch-package` aplicados no `postinstall` e no build Docker
(`COPY ./patches ./patches` antes do `npm ci`). Mantenha a pasta mesmo vazia:
sem ela o COPY do Dockerfile falha.

Os patches do Baileys 7.0.0-rc14 (ack do `<status>` e `messageContextInfo` do
`deviceSentMessage`) saíram na atualização para o 7.2.0, que já traz as duas correções.
