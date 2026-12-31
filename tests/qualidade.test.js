import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
function listar(dir){return readdirSync(dir,{withFileTypes:true}).flatMap((e)=>e.isDirectory()?((["node_modules",".git","tools-visual"].includes(e.name))?[]:listar(join(dir,e.name))):[join(dir,e.name)]);}
test("sem travessao e sem residuo de modelo nos textos", () => {
  const textos=listar(".").filter((f)=>/\.(md|html|js|mjs|css|json|yml|txt)$/.test(f)&&!f.includes("screenshots"));
  for(const f of textos){const c=readFileSync(f,"utf8");assert.ok(!c.includes("\u2014"),"travessao em "+f);
    assert.ok(!new RegExp(["cdn","sem","assinatura"].join("-")+"|"+"CDN Sem "+"Assinatura").test(c),"residuo em "+f);}
});
test("workflows fixados por SHA e registrados", () => {
  const lock=readFileSync(".github/workflows/actions.lock","utf8");
  for(const f of readdirSync(".github/workflows").filter((x)=>x.endsWith(".yml"))){
    const c=readFileSync(join(".github/workflows",f),"utf8");
    for(const m of c.matchAll(/uses:\s*([\w.-]+\/[\w./-]+)@([^\s#]+)/g)){
      assert.match(m[2],/^[0-9a-f]{40}$/,f+" "+m[1]);
      assert.ok(lock.includes(m[1].split("/").slice(0,2).join("/")+"@"+m[2]),f+" lock "+m[1]);}}
});
test("baselines visuais e matriz versionadas", () => {
  for(const n of ["desktop","tablet","celular","desktop-resultado","tablet-resultado","celular-resultado"])
    assert.ok(statSync("tests/visual/baseline-"+n+".png").size>0,n);
  for(const n of ["320","390","430","768","1024","1280","1440","1920","paisagem-celular","paisagem-tablet"])
    assert.ok(statSync("tests/visual/matriz/largura-"+n+".png").size>0,n);
});
test("canario presente em README e THREAT-MODEL sem acessar", () => {
  assert.match(readFileSync("README.md","utf8"),/canarytokens\./);
  assert.match(readFileSync("THREAT-MODEL.md","utf8"),/canarytokens\./);
});
