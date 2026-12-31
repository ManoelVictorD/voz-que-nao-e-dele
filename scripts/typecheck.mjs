import { analisar, relatorioMarkdown, EXEMPLOS, FONTE_CASO } from "../src/lib/nucleo.js";
let falhas=0;const ok=(c,m)=>{console.log((c?"ok":"FALHA")+" - "+m);if(!c)falhas++;};
ok(typeof FONTE_CASO.fonte==="string"&&typeof FONTE_CASO.validadeDias==="number","FONTE_CASO com tipos declarados");
for(const [nome,entrada] of [["risco",EXEMPLOS.risco],["seguro",EXEMPLOS.seguro],["vazio",{}],["hostil","{quebrado"]]){
 const r=analisar(entrada);
 ok(typeof r.nota==="number"&&r.nota>=0&&r.nota<=100,nome+": nota numerica na faixa");
 ok(Array.isArray(r.achados)&&r.achados.every((a)=>["codigo","severidade","titulo","detalhe","alvo"].every((k)=>typeof a[k]==="string")),nome+": achados tipados");
 ok(Array.isArray(r.itens)&&r.itens.every((i)=>typeof i.nome==="string"&&typeof i.tipo==="string"),nome+": itens tipados");
 ok(typeof relatorioMarkdown(r,"2026-12-31")==="string",nome+": relatorio textual");}
console.log(falhas?"typecheck: "+falhas+" falha(s)":"typecheck: contrato do nucleo verde");
process.exit(falhas?1:0);
