# Arquitetura: Voz que Não É Dele

Núcleo puro em src/lib/nucleo.js com regras testáveis, interface em src/main.js sem monolito de regra, CLI em bin/voz-que-nao-e-dele.mjs com o mesmo núcleo. Zero dependência de runtime, CSP rígida, service worker só da casca.
