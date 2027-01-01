# Matriz de testes

Unidade e tabela de decisão no núcleo, fuzz determinístico de entradas hostis, mutação dirigida dos vereditos, cobertura com limiar, lint e contrato de tipos, gate visual com axe, regressão e matriz de larguras, console silencioso, performance com orçamento, segredos, SAST, SBOM, CodeQL, Scorecard e drill de rollback no CI. Camadas sem superfície, como HIL fora do tipo IoT, ficam como não aplicável por superfície inexistente, nunca por improbabilidade.

## Matriz A65 deste protocolo

Unidade e tabela de decisao das regras F01 a F08 em
`tests/nucleo.test.js`; interface e estados carregando, vazio e erro em
`tests/ui.test.js`; qualidade estatica, travessao, workflows por SHA e
baselines em `tests/qualidade.test.js`; fuzz deterministico de episodio
hostil em `scripts/fuzz.mjs`; mutacao dirigida com break medido em
`scripts/mutation.mjs`, agendada e por dispatch, com os mutantes de
palavra-codigo cobertos a partir do exemplo seguro; cobertura com
limiar sobre o nucleo; gate visual com axe, regressao e matriz de
larguras; console silencioso; performance com orcamento de peso;
injecao de falha de rede com latencia, corte e timeout em
`scripts/falha-rede-check.py`; segredos, SAST, SBOM, CodeQL e drill de
rollback no CI. Sem superficie: firmware e HIL, porque nao ha hardware;
banco de dados em servidor, porque nao ha servidor; transcricao de
audio, porque nenhum audio e gravado.
