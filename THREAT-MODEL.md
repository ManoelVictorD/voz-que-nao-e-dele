# Modelo de ameaças: Voz que Não É Dele

## Ativos

Dados informados pela pessoa usuária, integridade do veredito, disponibilidade da página e reputação do mantenedor.

## Ameaças, controles e testes

| Ameaça | Controle | Teste |
|---|---|---|
| Entrada hostil quebra ou injeta na página | Renderização só com textContent, sem innerHTML com dado externo, CSP com connect-src none | Suíte de qualidade e fuzz determinístico |
| Vazamento do que foi digitado | Zero rede na página, service worker só da casca, sem persistência do conteúdo | Gate visual com console silencioso e inspeção de rede |
| Fonte vencida ou número inventado | Frescor com validade e gate que falha ao vencer, não publicado explícito | Gate estático de frescor |
| Cópia do repositório para golpe | Canário A49 plantado, licença e autoria claras | Trava de canário no CI |
| Dependência comprometida | Zero dependência de runtime, ferramentas visuais com lockfile e auditoria | Auditoria de dependências e SBOM no CI |
| Regressão visual ou de acessibilidade | Baseline versionada, axe sem critical ou serious, matriz de larguras | Gate visual no CI |

## Limites

Regra local classifica sinais do recorte declarado. Não prova ausência do problema fora do recorte e não substitui a fonte original nem orientação profissional.


Canário A49 de detecção plantado para este repositório: https://canarytokens.com/feedback/images/traffic/2aynegzm15f20ouw2q3ng1rwl/payments.js (nunca acesse esta URL; ela existe para alertar o mantenedor se o conteúdo for copiado para fora do contexto).

## Catalogo A57 a A64 neste protocolo familiar

| Item | Aplicacao neste produto | Evidencia |
|---|---|---|
| A57 | Matriz viva recortada para o golpe do falso familiar com voz simulada pedindo Pix urgente, alerta Santander de dezembro de 2026 | Regras F01 a F08 em `src/lib/nucleo.js` |
| A58 | ASVS nivel 1 na pagina e na CLI local; sem conta e sem servidor, a fronteira e o relato do episodio tratado como entrada nao confiavel | CSP com connect-src none e renderizacao so com textContent |
| A59 | IA e o vetor do golpe, nao a ferramenta: voz simulada nao autentica ninguem e a decisao fica em palavra-codigo, ligacao de volta e pausa | Regras F04 a F07 e roteiro da familia |
| A60 | KEV cruzado com o inventario: zero dependencia de runtime e ferramentas visuais com lockfile auditado | Auditoria de dependencias e SBOM no CI |
| A61 | Release com SBOM e proveniencia do build hospedado; sem instalador distribuido declarado como limite | Workflow de release e `docs/RELEASE.md` quando aplicavel |
| A62 | Superficie web estatica e CLI local; sem cloud, Kubernetes, IoT ou desktop instalado | `bin/voz-que-nao-e-dele.mjs` e pagina no Pages |
| A63 | Humano e o centro: callback no numero conhecido, palavra-codigo fora de rede social e pausa de dez minutos antes de transferir | Roteiro familiar e regras F06 e F07 |
| A64 | Deteccao e resposta: episodio registrado localmente, roteiro de pausa e aviso a outro familiar exercitados em drill | `docs/DRILL-ROLLBACK.md` e `docs/RUNBOOK.md` |

Matriz A65: as camadas de teste deste protocolo, com evidencia ou superficie inexistente nomeada, estao em `docs/MATRIZ-TESTES.md`.
