import { analisar, EXEMPLOS } from "../src/lib/nucleo.js";
let semente=20261231;const rnd=()=>{semente=(semente*1103515245+12345)%2147483648;return semente/2147483648;};
const pedacos=["{","}",'"pix"',"https://exemplo.invalid","<script>","\u0000","eval(","${X}","-999999","NaN","null","🚀","a".repeat(500)];
for(let i=0;i<3000;i++){const entrada=i%3===0?pedacos.map(()=>pedacos[Math.floor(rnd()*pedacos.length)]).join(" "):
 Object.fromEntries(Object.keys(EXEMPLOS.risco).map((k)=>[k,pedacos[Math.floor(rnd()*pedacos.length)]]));
 const r=analisar(entrada);
 if(typeof r.classificacao!=="string"||r.nota<0||r.nota>100)throw new Error("saida invalida na iteracao "+i);}
console.log("fuzz: 3000 entradas hostis sem quebra");
