# Runbook: manter o protocolo Voz que Não É Dele no ar

Pagina e CLI locais que transformam o susto da ligacao em protocolo:
desligar, ligar no numero conhecido, pedir a palavra-codigo, pausar
dez minutos e so entao decidir. Operar e garantir que, na hora do
susto, a ferramenta abre rapido, diz a coisa certa e nao pede dado
nenhum de quem esta com medo.

## Subida de versao nova

1. Rodar `npm test`, `npm run check` e `npm run mutation`; mutacao
   abaixo do break gravado barra a subida.
2. Push na main publica pelo workflow de Pages e roda o CI completo,
   com gate visual, axe e matriz de larguras.
3. Abrir https://manoelvictord.github.io/voz-que-nao-e-dele/ no celular
   e no computador, carregar o exemplo de risco e conferir nota baixa,
   achados de urgencia e roteiro com a pausa de dez minutos.
4. Testar a CLI com `node bin/voz-que-nao-e-dele.mjs`: episodio de
   risco sai com codigo 2 e episodio seguro sai com codigo 0.

## Saude: sinais de que continua valendo

- Frescor do alerta Santander de dezembro de 2026: `npm run check`
  falha ao vencer a validade de 21 dias do nucleo; fonte vencida pede
  reconferencia do alerta antes de qualquer mudanca de regra.
- Uptime da pagina, CI verde no HEAD e links integros com injecao de
  falha de rede em `scripts/falha-rede-check.py`.
- Baselines visuais desktop, tablet e celular: divergencia se olha
  captura a captura, porque quem usa pode estar nervoso e com pressa.
- Sem telemetria e sem conta: saude e gate verde e fonte dentro da
  validade, nao numero de acessos.

## Diagnostico quando algo falha

- Exemplo de risco nao reprova: suite do nucleo e mutacao apontam a
  regra F01 a F08 que enfraqueceu; nao ajustar limiar para esconder.
- Pagina nao abre no celular da familia: conferir deploy do Pages e
  service worker da casca; o protocolo precisa funcionar offline depois
  da primeira visita.
- Relatorio nao baixa: a copia pode ser bloqueada pelo navegador; o
  caminho de recuperacao e o download em Markdown, ja na interface.
- Link externo fora do ar: o verificador tenta com limite e degrada
  visivel; link interno morto reprova e se corrige na hora.

## Rollback em caso de regra errada

Se uma versao nova afrouxar o protocolo, por exemplo aceitando pausa
curta ou dispensando a ligacao de volta, ela sai do ar primeiro:
republicar o commit anterior conhecido bom pela API, sem reescrever
historico, e repetir o exemplo de risco na pagina e na CLI. O drill em
`docs/DRILL-ROLLBACK.md` registra esse retorno exercitado. Palavra-
codigo da familia nunca entra no repositorio, nem em exemplo, nem em
issue: exemplo usa palavra ficticia declarada.

## Escalacao e contatos

Mantenedor: Manoel Victor Duarte, repositorio
ManoelVictorD/voz-que-nao-e-dele. Golpe novo com voz simulada entra como
issue com fonte datada e descricao do roteiro do golpista, sem audio de
familia anexado; vulnerabilidade desta ferramenta vai pelo canal
privado de `SECURITY.md`. Se alguem ja transferiu, a escalacao imediata
e banco e policia pelo numero oficial, e so depois o registro do
episodio aqui, para a familia aprender com o caso.
