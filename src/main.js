
import * as nucleo from "./lib/nucleo.js";
const CAMPOS = ["numero", "urgencia", "pedido", "valor", "palavraCombinada", "palavraConfere", "ligouConhecido", "pausaMin"];
const EXEMPLOS = {"risco": {"numero": "numero novo", "urgencia": "muita", "pedido": "pix urgente", "valor": 2500, "palavraCombinada": "nao", "palavraConfere": "nao perguntei", "ligouConhecido": "nao", "pausaMin": 0}, "seguro": {"numero": "numero conhecido", "urgencia": "nenhuma", "pedido": "ajuda sem dinheiro", "valor": 0, "palavraCombinada": "sim", "palavraConfere": "sim", "ligouConhecido": "sim", "pausaMin": 15}};
const $ = (id) => document.getElementById(id);
let ultimo = null;
function lerFormulario(){const dados={};for(const c of CAMPOS){const el=$(c);dados[c]=el?el.value:"";}return dados;}
function preencher(dados){for(const c of CAMPOS){const el=$(c);if(el&&dados[c]!==undefined)el.value=dados[c];}}
function textoEl(tag,texto,classe){const el=document.createElement(tag);el.textContent=texto;if(classe)el.className=classe;return el;}
function mostrar(r){ultimo=r;$("vazio").hidden=true;$("painel").hidden=false;$("nota-numero").textContent=String(r.nota);
 $("classificacao").textContent=r.classificacao;$("resumo").textContent=r.resumo;
 $("barra-preenchida").style.width=r.nota+"%";
 const inv=$("inventario");inv.replaceChildren(...r.itens.map((i)=>textoEl("li",i.nome+": "+i.tipo)));
 const ach=$("achados");ach.replaceChildren(...(r.achados.length?r.achados.map((a)=>textoEl("li",a.codigo+" ("+a.severidade+") "+a.titulo+": "+a.detalhe+" Alvo: "+a.alvo,a.severidade)):[textoEl("li","Nenhum achado nas regras conferidas.")]));
 const rot=$("roteiro");rot.replaceChildren(...r.roteiro.map((passo,idx)=>{const li=document.createElement("li");const lab=document.createElement("label");
  const cx=document.createElement("input");cx.type="checkbox";cx.addEventListener("change",progresso);lab.append(cx,document.createTextNode((idx+1)+". "+passo));li.append(lab);return li;}));
 progresso();$("estado").textContent="Estado: análise concluída localmente. "+r.resumo;}
function progresso(){const caixas=[...document.querySelectorAll("#roteiro input")];const feitos=caixas.filter((c)=>c.checked).length;
 $("progresso").textContent=caixas.length?"Progresso do roteiro: "+feitos+" de "+caixas.length+" passos.":"";}
function analisarAgora(){const estado=$("estado");estado.setAttribute("aria-busy","true");estado.textContent="Estado: carregando: conferindo numero, palavra-codigo e pausa antes do veredito.";requestAnimationFrame(()=>{try{mostrar(nucleo.analisar(lerFormulario()));}catch(erro){estado.textContent="Estado: erro ao analisar. Corrija os campos e tente de novo; nenhuma transferencia foi feita. "+String(erro.message||erro);}finally{estado.removeAttribute("aria-busy");}});}
document.querySelectorAll("[data-exemplo]").forEach((b)=>b.addEventListener("click",()=>{preencher(EXEMPLOS[b.dataset.exemplo]);analisarAgora();}));
$("formulario").addEventListener("submit",(e)=>{e.preventDefault();analisarAgora();});
$("limpar").addEventListener("click",()=>{$("painel").hidden=true;$("vazio").hidden=false;ultimo=null;$("estado").textContent="Estado: resultado limpo. Nenhum dado foi enviado a lugar algum.";});
$("baixar").addEventListener("click",()=>{if(!ultimo)return;const blob=new Blob([nucleo.relatorioMarkdown(ultimo,new Date().toISOString().slice(0,10))],{type:"text/markdown"});
 const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="relatorio.md";a.click();URL.revokeObjectURL(a.href);});
$("copiar").addEventListener("click",async()=>{if(!ultimo)return;try{await navigator.clipboard.writeText(nucleo.relatorioMarkdown(ultimo,new Date().toISOString().slice(0,10)));
 $("estado").textContent="Estado: relatório copiado.";}catch{$("estado").textContent="Estado: cópia bloqueada pelo navegador, use o download.";}});
if("serviceWorker" in navigator&&location.protocol.startsWith("http")){navigator.serviceWorker.register("sw.js").catch(()=>{});}

/* Painel BI completo, quando o núcleo publica DASHBOARD. */
if(nucleo.DASHBOARD){
 const D=nucleo.DASHBOARD;let aba="visao-geral";let ordem=null;let linhasFiltradas=[...D.linhas];
 const grupoDe=(l)=>l.uf||l.canal||l.origem||"";
 const grupos=[...new Set(D.linhas.map(grupoDe))];
 for(const g of grupos){const o=document.createElement("option");o.value=g;o.textContent=g;$("filtro-grupo").append(o);}
 function filtrar(){const busca=$("filtro-busca").value.toLowerCase();const grupo=$("filtro-grupo").value;
  linhasFiltradas=D.linhas.filter((l)=>(!grupo||grupoDe(l)===grupo)&&JSON.stringify(l).toLowerCase().includes(busca));
  if(ordem)linhasFiltradas.sort((a,b)=>String(a[ordem]??"").localeCompare(String(b[ordem]??""),"pt-BR",{numeric:true}));
  $("bi-estado").textContent=linhasFiltradas.length?"Painel: "+linhasFiltradas.length+" registro(s) após filtros. Fonte e frescor na aba de metodologia.":"Painel vazio: nenhum registro passa nos filtros. Limpe a busca para voltar.";
  renderizar();}
 function barras(titulo,itens){const sec=document.createElement("section");sec.append(textoEl("h3",titulo));const max=Math.max(...itens.map((i)=>i.valor),1);
  const wrap=textoEl("div","","barras");for(const i of itens){const linha=textoEl("div","","barra-linha");linha.append(textoEl("span",i.rotulo));
   const trilho=textoEl("div","","trilho");const fill=document.createElement("span");fill.style.width=Math.round((i.valor/max)*100)+"%";trilho.append(fill);
   linha.append(trilho,textoEl("strong",i.valor.toLocaleString("pt-BR")));wrap.append(linha);}sec.append(wrap);return sec;}
 function tabela(){const wrap=textoEl("div","","tabela-wrap");const tab=document.createElement("table");const chaves=Object.keys(D.linhas[0]).slice(0,5);
  const thead=document.createElement("thead");const trh=document.createElement("tr");
  for(const c of chaves){const th=document.createElement("th");const b=textoEl("button",c+" (ordenar)");b.type="button";b.addEventListener("click",()=>{ordem=c;filtrar();});th.append(b);trh.append(th);}
  const thA=document.createElement("th");thA.textContent="Detalhe";trh.append(thA);thead.append(trh);tab.append(thead);
  const tbody=document.createElement("tbody");
  for(const l of linhasFiltradas){const tr=document.createElement("tr");for(const c of chaves){const td=document.createElement("td");td.textContent=l[c]===null||l[c]===undefined?"não publicado":String(l[c]);tr.append(td);}
   const td=document.createElement("td");const b=textoEl("button","Abrir detalhe");b.type="button";b.addEventListener("click",()=>detalhe(l));td.append(b);tr.append(td);tbody.append(tr);}
  tab.append(tbody);wrap.append(tab);return wrap;}
 function detalhe(l){const d=$("bi-detalhe");d.hidden=false;d.replaceChildren(textoEl("h3","Detalhe do registro"));
  const ul=document.createElement("ul");for(const [k,v] of Object.entries(l)){ul.append(textoEl("li",k+": "+(v===null||v===undefined?"não publicado":v)));}
  d.append(ul);d.scrollIntoView({block:"nearest"});}
 function renderizar(){const c=$("bi-conteudo");c.replaceChildren();
  if(aba==="visao-geral"){const kpis=textoEl("div","","kpis");for(const k of D.kpis){const card=textoEl("article","","kpi");
    card.append(textoEl("span",k.rotulo),textoEl("strong",k.valor),textoEl("p",k.contexto),textoEl("p","Variação e contexto: "+k.variacao));kpis.append(card);}
   c.append(textoEl("h3",D.titulo+" ("+D.unidade+")"),kpis,barras("Distribuição",D.distribuicao),barras("Ranking",D.ranking));}
  else if(aba==="comparativo"){c.append(barras("Série de marcos datados",D.serie),barras("Comparativo entre grupos",D.distribuicao));
   if(D.linhas[0].uf){const mapa=textoEl("div","","mapa-grade");mapa.append(textoEl("p","Mapa esquemático por UF com registro na fonte. Toque para filtrar:"));
    for(const g of grupos){const b=textoEl("button",g);b.type="button";b.setAttribute("aria-pressed",String($("filtro-grupo").value===g));
     b.addEventListener("click",()=>{$("filtro-grupo").value=$("filtro-grupo").value===g?"":g;filtrar();});mapa.append(b);}c.append(mapa);}}
  else if(aba==="detalhe"){c.append(textoEl("h3","Tabela detalhada ordenável"),tabela());}
  else{c.append(textoEl("h3","Metodologia"),textoEl("p",D.metodologia),textoEl("h3","Qualidade e frescor"),textoEl("p",D.qualidade),
   textoEl("p","Fonte: "+nucleo.FONTE_CASO.fonte+". Verificado em "+nucleo.FONTE_CASO.verificadoEm+", validade de "+nucleo.FONTE_CASO.validadeDias+" dias com gate que falha ao vencer."));}}
 document.querySelectorAll("[data-aba]").forEach((b)=>b.addEventListener("click",()=>{aba=b.dataset.aba;
  document.querySelectorAll("[data-aba]").forEach((x)=>x.setAttribute("aria-selected",String(x===b)));renderizar();}));
 $("filtro-busca").addEventListener("input",filtrar);$("filtro-grupo").addEventListener("change",filtrar);
 $("exportar-csv").addEventListener("click",()=>{const chaves=Object.keys(D.linhas[0]);
  const csv=[chaves.join(";"),...linhasFiltradas.map((l)=>chaves.map((k)=>'"'+String(l[k]??"não publicado").replaceAll('"','""')+'"').join(";"))].join("\n");
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="painel.csv";a.click();URL.revokeObjectURL(a.href);});
 filtrar();
}

/* Jogo de cenas, quando o núcleo publica CENAS. */
if(nucleo.CENAS){
 let cena=0,pontos=0;const caixa=$("jogo");
 function renderCena(){caixa.replaceChildren();
  if(cena>=nucleo.CENAS.length){caixa.append(textoEl("h3","Fim da noite: "+nucleo.patente(pontos)),
   textoEl("p","Placar final: "+pontos+" pontos. Refaça a noite ou leve o roteiro para a festa real."));
   $("jogo-placar").textContent="Placar final: "+pontos+" pontos. Patente: "+nucleo.patente(pontos)+".";return;}
  const c=nucleo.CENAS[cena];caixa.append(textoEl("h3",c.titulo),textoEl("p",c.texto));
  const opcoes=textoEl("div","","cena-opcoes");
  for(const op of c.opcoes){const b=textoEl("button",op.texto);b.type="button";b.addEventListener("click",()=>{pontos+=op.pontos;cena+=1;
    $("jogo-placar").textContent="Placar: "+pontos+" pontos. "+op.feedback+" Cena "+Math.min(cena+1,nucleo.CENAS.length)+" de "+nucleo.CENAS.length+".";renderCena();});
   opcoes.append(b);}caixa.append(opcoes);}
 $("jogo-reiniciar").addEventListener("click",()=>{cena=0;pontos=0;$("jogo-placar").textContent="Placar: 0 pontos, cena 1 de "+nucleo.CENAS.length+".";renderCena();});
 renderCena();
}

/* Cartões extras de API, MCP, SaaS e desktop. */
const extraCaixa=$("extra-conteudo");
if(extraCaixa){
 const cartoes=nucleo.VIGENCIAS?[["Vigências versionadas",nucleo.VIGENCIAS.length+" regras com fonte e data"],["Webhook",JSON.stringify(nucleo.payloadWebhook())],["Servidor","node src/server.mjs, rotas /saude e /vigencia"]]
  :nucleo.avaliarExpressao?[["Sem token, nada executa","Provado em teste automatizado"],["Lista permitida","Só aritmética, sem rede e sem arquivos"],["Servidor MCP","node src/mcp-server.mjs em stdio, token por ambiente"]]
  :nucleo.RESTRICOES?[["Janelas da PRF",nucleo.RESTRICOES.map((r)=>r.rotulo).join("; ")],["Multi-tenant","Escalas isoladas por empresa no servidor"],["Servidor","node src/server.mjs, token por empresa"]]
  :[["Desktop local","Electron com isolamento de contexto e sem rede"],["Mesmo núcleo","A demo web e o desktop usam a mesma regra"],["Quarentena","Nada da skill é executado na auditoria"]];
 for(const [t,d] of cartoes){const a=document.createElement("article");a.append(textoEl("h3",t),textoEl("p",d));extraCaixa.append(a);}
}
