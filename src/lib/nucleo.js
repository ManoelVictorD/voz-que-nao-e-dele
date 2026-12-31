
export const FONTE_CASO = {"fonte": "Santander via DP Tech Trends, dezembro/2026; análise de mercado de 22/12/2026", "verificadoEm": "2026-12-31", "validadeDias": 21, "recorte": "O Santander alertou em dezembro/2026 para falsas promoções, fraudes em hospedagem e golpe do falso familiar com áudios e chamadas de voz simulada por IA Aplicada pedindo dinheiro urgente (Santander via DP Tech Trends, dezembro/2026)."};
export function texto(v){return v===null||v===undefined?"":String(v).trim();}
export function numero(v){const n=Number(String(v??"").replace(",","."));return Number.isFinite(n)?n:0;}
export function tentarJson(s){try{const v=JSON.parse(s);return v&&typeof v==="object"?v:{};}catch{return {};}}
export function achado(codigo,severidade,titulo,detalhe,alvo){return {codigo,severidade,titulo,detalhe,alvo:texto(alvo)};}
export function resultado(achados,itens,roteiro){const desconto=achados.reduce((s,a)=>s+(a.severidade==="alta"?25:a.severidade==="media"?12:5),0);
 const nota=Math.max(0,100-desconto);
 const classificacao=nota>=85?"Caminho seguro com as conferências feitas":nota>=60?"Atenção: corrija os pontos antes de seguir":nota>=35?"Risco alto: não siga sem corrigir":"Pare: o desenho é o do problema descrito na fonte";
 const resumo=achados.length?achados.length+" ponto(s) para corrigir, nota "+nota+" de 100.":"Nenhum ponto de risco nas regras conferidas, nota "+nota+" de 100.";
 return {nota,classificacao,resumo,achados,itens,roteiro,erro:null};}
export function relatorioMarkdown(r,data){const linhas=["# Relatório Voz que Não É Dele","","Data: "+(data||"sem data"),"Nota: "+r.nota+" de 100","Classificação: "+r.classificacao,"",r.resumo,"","## Itens conferidos"];
 for(const i of r.itens)linhas.push("- "+i.nome+": "+i.tipo);
 linhas.push("","## Achados");
 if(!r.achados.length)linhas.push("- Nenhum achado nas regras conferidas.");
 for(const a of r.achados)linhas.push("- "+a.codigo+" ("+a.severidade+") "+a.titulo+": "+a.detalhe+" Alvo: "+a.alvo);
 linhas.push("","## Roteiro");
 r.roteiro.forEach((p,i)=>linhas.push((i+1)+". "+p));
 linhas.push("","Fonte do caso: "+FONTE_CASO.fonte+". Ferramenta educativa e local, sem envio de dados.");
 return linhas.join("\n")+"\n";}


export function analisar(entrada){const e=typeof entrada==="string"?tentarJson(entrada):(entrada||{});const achados=[];const itens=[];
 const valor=numero(e.valor),pausa=numero(e.pausaMin);
 itens.push({nome:"Origem do pedido",tipo:texto(e.numero)},{nome:"Pedido",tipo:texto(e.pedido)},{nome:"Valor",tipo:"R$ "+valor},{nome:"Pausa aplicada",tipo:pausa+" minutos"});
 if(texto(e.numero)!=="numero conhecido")achados.push(achado("F01","alta","Número novo ou áudio solto","Familiar de verdade também troca de número, mas quem pede Pix urgente de número novo precisa provar quem é.",texto(e.numero)));
 if(texto(e.urgencia)==="muita")achados.push(achado("F02","alta","Urgência é a arma do golpe","A pressa existe para impedir a ligação de conferência. Urgência alta manda pausar, não pagar.","urgencia"));
 if(texto(e.pedido)!=="ajuda sem dinheiro")achados.push(achado("F03","alta","Pedido de dinheiro, dado ou código","Pix urgente, dado bancário e código de SMS nunca se resolvem na mesma ligação.",texto(e.pedido)));
 if(texto(e.palavraCombinada)!=="sim")achados.push(achado("F04","media","Família sem palavra-código","Sem palavra combinada, a voz vira a única prova, e voz hoje se simula.","palavra-codigo"));
 else if(texto(e.palavraConfere)!=="sim")achados.push(achado("F05","alta","Palavra-código não conferiu","Quem não diz a palavra combinada não recebe Pix, por mais igual que a voz pareça.","palavra-codigo"));
 if(texto(e.ligouConhecido)!=="sim")achados.push(achado("F06","alta","Sem ligação de volta no número conhecido","Desligue e ligue você, no número salvo há tempos. É a conferência que desmonta o golpe.","ligacao"));
 if(pausa<10)achados.push(achado("F07","media","Pausa curta demais","Protocolo da casa: dez minutos de pausa antes de qualquer transferência pedida por voz.",pausa+" min"));
 if(valor>=1000)achados.push(achado("F08","media","Valor alto em pedido por voz","Valor alto pede conferência presencial ou por vídeo com pergunta da família.",String(valor)));
 return resultado(achados,itens,["Desligue sem discutir e ligue no número conhecido do familiar.","Peça a palavra-código e uma pergunta que só a família sabe responder.","Aplique a pausa de dez minutos e avise outro familiar antes de transferir.","Registre o episódio aqui e compartilhe o roteiro com a família."]);}
export const ROTEIRO_FAMILIA=["Combinem uma palavra-código que não aparece em rede social.","Toda urgência com Pix passa por ligação de volta no número conhecido.","Pausa de dez minutos antes de transferir, sem exceção.","Código de SMS e senha nunca são ditos por telefone."];


export const EXEMPLOS={"risco": {"numero": "numero novo", "urgencia": "muita", "pedido": "pix urgente", "valor": 2500, "palavraCombinada": "nao", "palavraConfere": "nao perguntei", "ligouConhecido": "nao", "pausaMin": 0}, "seguro": {"numero": "numero conhecido", "urgencia": "nenhuma", "pedido": "ajuda sem dinheiro", "valor": 0, "palavraCombinada": "sim", "palavraConfere": "sim", "ligouConhecido": "sim", "pausaMin": 15}};
