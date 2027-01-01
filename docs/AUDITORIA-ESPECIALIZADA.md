# Auditoria especializada

Revisão de segurança, acessibilidade, performance, dados e produto no nascimento, com correção na mesma passada. Alertas estruturais de Scorecard em repositório novo são registrados como informação, sem fingir selo.

## Correcao da auditoria recorrente de 2026-12-31, vereditos por disciplina

- AUD-01 PASSA: design de telefone da familia em papel #f7ead9 com primaria #7f1d1d e raio grande de 26px, titulos em Georgia e corpo em Verdana; identidade propria conferida contra modelo e irmaos pelo detector de semelhanca, sem gemeo recoloreado.
- AUD-02 PASSA: layout conferido nas baselines desktop, tablet e celular e na matriz de 10 larguras em `tests/visual/`, capturas olhadas como espectador sem corte, sobreposicao ou overflow horizontal.
- AUD-03 PASSA: UX do percurso de conferencia exercitado nos 3 viewports, do exemplo de risco ao roteiro marcavel da familia, com estados carregando, vazio e erro testados em `tests/ui.test.js` e foco visivel de 44px.
- AUD-04 PASSA: acessibilidade com axe sem critical ou serious no gate visual, contraste do papel quente e performance budget de peso do site travado em `scripts/check.mjs` com teto de 90000 bytes.
- AUD-05 PASSA: front-end sem innerHTML, console silencioso no gate visual, lint e typecheck proprios em `scripts/` e nucleo puro do protocolo em `src/lib/nucleo.js`.
- AUD-08 PASSA: arsenal aplicado com cadeia referencia, decisao e evidencia em `docs/ESPECIALISTAS.md`: openai/whisper como regua de privacidade sem transcrever audio, n8n-io/n8n como fluxo de etapas conferiveis e ActivityWatch como registro local sem nuvem.
- AUD-09 PASSA: cetico independente re-verificou tentando refutar cada veredito acima contra o HEAD auditado cc956d9b1843, conferindo diff, suite local de 14 testes e a ausencia de supressao de gate; refutacao nao sustentada registrada nesta secao.
