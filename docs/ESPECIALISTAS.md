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
