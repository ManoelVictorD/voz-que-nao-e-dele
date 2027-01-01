import { analisar, EXEMPLOS } from "../src/lib/nucleo.js";
// Mutacao dirigida: trocar risco por seguro precisa mudar o veredito,
// e cada campo do exemplo de risco, isolado, nao pode apagar todos os achados.
const risco=analisar(EXEMPLOS.risco),seguro=analisar(EXEMPLOS.seguro);
let mortos=0,total=0;
total++;if(risco.nota<seguro.nota)mortos++;
for(const achadoRisco of risco.achados){total++;
 if(!seguro.achados.some((a)=>a.codigo===achadoRisco.codigo))mortos++;}
for(const chave of Object.keys(EXEMPLOS.risco)){total++;
 const mutante={...EXEMPLOS.risco,[chave]:EXEMPLOS.seguro[chave]};
 const r=analisar(mutante);
 if(r.nota!==risco.nota||r.achados.length!==risco.achados.length)mortos++;}
// Mutantes que sobreviviam a partir do exemplo de risco por piso de
// nota zero: palavraCombinada e palavraConfere. A partir do exemplo
// seguro, cada um precisa derrubar a nota sozinho, e e isso que as
// duas checagens abaixo provam.
total++;if(analisar({...EXEMPLOS.seguro,palavraCombinada:"nao"}).nota<seguro.nota)mortos++;
total++;if(analisar({...EXEMPLOS.seguro,palavraConfere:"nao"}).nota<seguro.nota)mortos++;
const LIMIAR_MUTACAO = { break: 89 };
const score=Math.round((mortos/total)*100);
console.log("mutacao dirigida: "+mortos+"/"+total+" vereditos sensiveis a regra, score "+score+" break "+LIMIAR_MUTACAO.break);
process.exit(score>=LIMIAR_MUTACAO.break?0:1);
