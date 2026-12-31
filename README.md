# Voz que Não É Dele

Protocolo familiar contra o falso familiar com voz simulada por IA Aplicada: palavra-código, perguntas da família e pausa antes do Pix.

![Captura da ferramenta no computador](public/screenshots/desktop-1440.png)

## O problema

O Santander alertou em dezembro/2026 para falsas promoções, fraudes em hospedagem e golpe do falso familiar com áudios e chamadas de voz simulada por IA Aplicada pedindo dinheiro urgente (Santander via DP Tech Trends, dezembro/2026).

## Como usar

Abra a demonstração em https://manoelvictord.github.io/voz-que-nao-e-dele/ ou rode localmente com qualquer servidor estático. Use um exemplo pronto, ajuste os campos e leia o veredito, os achados e o roteiro. Tudo roda localmente: sem conta, sem envio, sem senha e sem conexão de rede na página.

CLI: `node bin/voz-que-nao-e-dele.mjs` lê JSON da entrada padrão ou de arquivo e devolve o veredito. Código de saída 2 quando a nota fica abaixo de 60.

## Recorte e fontes

Fonte do caso: Santander via DP Tech Trends, dezembro/2026; análise de mercado de 22/12/2026. Verificado em 2026-12-31, com validade declarada no núcleo e gate de frescor que falha ao vencer. O que a fonte não publica aparece como não publicado, nunca como zero inventado. Ferramenta educativa: não substitui orientação profissional nem a conferência na fonte original.

## Desenvolvimento

`npm test` roda a suíte, `npm run coverage` mede cobertura com limiar, `npm run check` confere frescor e higiene, `npm run gate-visual` confere console, acessibilidade, regressão visual e matriz de larguras. Zero dependência de runtime.

## Licença

MIT. Projeto de portfólio de Manoel Victor Duarte.


Canário A49 de detecção plantado para este repositório: https://canarytokens.com/feedback/images/traffic/2aynegzm15f20ouw2q3ng1rwl/payments.js (nunca acesse esta URL; ela existe para alertar o mantenedor se o conteúdo for copiado para fora do contexto).
