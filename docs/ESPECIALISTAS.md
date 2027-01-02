# Especialistas e arsenal

Práticas aplicadas do arsenal vigente: frescor com validade, canário A49, actions fixadas por SHA com actions.lock, design-lint com ratchet, gate visual com matriz de larguras, console silencioso, SBOM, SAST, segredos em histórico completo, drill de rollback e dependências com cooldown. Detalhe de nascimento em docs/AUDITORIA-NASCIMENTO.md.

## Cadeia referência, decisão e evidência (arsenal aplicado)

Arsenal é para aplicar, não para colecionar (reforço de 2026-12-31). Referências estudadas em referencias-github-arsenal.md e na fila A108 da varredura de 2026-12-31:

| Referência estudada | Decisão que sustentou | Evidência no produto |
|---|---|---|
| openai/whisper | transcrição local como régua de privacidade: decisão de não gravar nem transcrever áudio da família | protocolo sem áudio em src/lib/nucleo.js |
| n8n-io/n8n | automação como fluxo de etapas conferíveis | roteiro familiar e pausa obrigatória na interface |
| ActivityWatch/activitywatch (varredura 2026-12-31, A108) | registro local do episódio sem nuvem | relatório Markdown baixável |

Referência pertinente sem aplicação reprova e corrige na mesma passada. Não aplicável só por superfície inexistente, nomeado na tabela quando for o caso.

## Vereditos ESP-01 a ESP-21 na correcao de 2026-12-31

Referencia, decisao e evidencia por departamento, amarrados ao HEAD auditado e reverificados nesta passada. N/A somente por superficie inexistente nomeada.

| Departamento | Veredito | Evidencia neste produto |
|---|---|---|
| ESP-01 produto | PASSA | protocolo contra falso familiar com voz simulada: palavra-codigo, ligacao de volta e pausa antes do Pix, recorte em `docs/PRODUTO.md` |
| ESP-02 arquitetura | PASSA | nucleo puro de regras F01 a F08 em `src/lib/nucleo.js`, CLI local e pagina fina, sem servidor |
| ESP-03 UX/UI | PASSA | layout telefone da familia com nota, achados e roteiro marcavel, identidade em `docs/DESIGN.md` |
| ESP-04 front-end | PASSA | pagina estatica sem framework, DOM por textContent e estados carregando, vazio e erro testados |
| ESP-05 back-end/API | N/A | sem servidor nem API; superficie inexistente, a CLI le JSON local e devolve veredito |
| ESP-06 dados/BI | N/A | sem painel de BI nem serie; superficie inexistente, o produto e protocolo por episodio |
| ESP-07 mobile | PASSA | pagina responsiva conferida em 320 e 390px na matriz de larguras, pensada para o celular da familia |
| ESP-08 desktop | N/A | sem aplicativo desktop instalado; superficie inexistente, o uso e navegador e CLI |
| ESP-09 IoT/embarcado | N/A | sem hardware ou firmware; superficie inexistente nomeada |
| ESP-10 cloud/DevOps/SRE | PASSA | Pages por workflow, uptime, drill de rollback e runbook de operacao em `docs/` |
| ESP-11 seguranca ofensiva | PASSA | exemplo hostil de pedido urgente, fuzz deterministico e regras de urgencia e valor alto |
| ESP-12 defensiva/AppSec | PASSA | CSP fechada, zero rede na pagina, SAST, segredos e SBOM no CI |
| ESP-13 privacidade/LGPD | PASSA | nenhum audio gravado ou transcrito; episodio fica no aparelho e relatorio e arquivo local |
| ESP-14 QA/testes | PASSA | matriz A65 em `docs/MATRIZ-TESTES.md`, mutacao dirigida com break medido e gate visual com axe |
| ESP-15 performance | PASSA | orcamento de peso do site em `scripts/check.mjs` e `scripts/perf-budget.mjs` |
| ESP-16 acessibilidade | PASSA | axe no gate visual, foco visivel, teclado e cores forcadas em `src/styles.css` |
| ESP-17 codigo limpo | PASSA | lint e typecheck proprios reprovando, nucleo sem monolito de UI |
| ESP-18 documentacao/DX | PASSA | README com CLI e codigo de saida 2, arquitetura e roteiro familiar documentados |
| ESP-19 release/supply chain | PASSA | zero dependencia de runtime, actions por SHA com actions.lock e cooldown de dependencias |
| ESP-20 observabilidade/incidente | PASSA | runbook do protocolo, SLO e drill de rollback exercitado em `docs/` |
| ESP-21 dados/ML/IA | N/A | sem modelo de ML nem transcricao; superficie inexistente, a defesa e protocolo humano deterministico |

## ESP-08 a ESP-14 em 2027-01-02, Voz que Nao E Dele

Base conferida antes da edicao: f14b1f13a009c0537a2202764f2d8557efaa57df. A
ferramenta existe para o minuto de panico da ligacao falsa; cada
disciplina foi lida com esse minuto em mente.

- ESP-08: N/A nomeado. Sem Electron; pagina estatica com service
  worker, nenhum download gravado por codigo da pagina.
- ESP-09: N/A nomeado. Nenhum aparelho entregue ou em frota.
- ESP-10: PASSA. O SLO ganhou o modo leve de panico: nucleo local
  responde nota, achados e roteiro sem imagem, sem animacao e sem
  rede, dizendo que esta parcial.
- ESP-11: N/A nomeado. Sem conta, sem login e sem sessao; a palavra
  codigo da familia nunca sai do aparelho.
- ESP-12: PASSA. package.json sem nenhuma dependencia, nem de
  desenvolvimento; o que roda e JavaScript proprio e API da
  plataforma, com dependabot cobrindo as actions do CI.
- ESP-13: N/A nomeado. A analise acontece no navegador de quem
  recebe a ligacao; nenhum dado de terceiro chega a servidor.
- ESP-14: PASSA. O teste novo, incluido no script test, executa
  analisar nos cenarios de risco e seguro, em texto JSON, vazio e
  nulo, com inventario de instrucoes no cabecalho.
