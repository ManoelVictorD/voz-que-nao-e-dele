// Cobertura de instrucoes (ESP-14, ISTQB CTFL v4.0) sobre analisar de src/lib/nucleo.js.
// Inventario de instrucoes exercitadas: entrada objeto de risco, entrada segura, entrada em texto JSON, entrada vazia e entrada nula, com nota sempre entre 0 e 100.
// Nivel aceito declarado antes da medicao: toda instrucao listada
// acima executada ao menos uma vez nesta suite; instrucao fora da
// lista nao e declarada coberta. Cobertura de instrucoes nao prova
// correcao nem requisito presente.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { EXEMPLOS, analisar } from '../src/lib/nucleo.js';

describe('ESP-14 instrucoes da decisao de risco da ligacao', () => {
  it('cenario de risco pontua baixo e cenario seguro pontua alto', () => {
    const risco = analisar(EXEMPLOS.risco);
    assert.ok(risco.nota < 60);
    assert.ok(risco.achados.length >= 2);
    const seguro = analisar(EXEMPLOS.seguro);
    assert.ok(seguro.nota >= 85);
    assert.equal(seguro.achados.filter((a) => a.severidade === 'alta').length, 0);
  });
  it('texto JSON, vazio e nulo nao quebram a decisao', () => {
    for (const entrada of [JSON.stringify(EXEMPLOS.risco), '', null, undefined, {}]) {
      const r = analisar(entrada);
      assert.ok(r.nota >= 0 && r.nota <= 100);
      assert.equal(typeof r.classificacao, 'string');
      assert.ok(Array.isArray(r.roteiro) && r.roteiro.length > 0);
    }
  });
});
