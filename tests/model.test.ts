import test from 'node:test';
import assert from 'node:assert/strict';
import {products,markets,defaultProfile,metrics,offer,economics,daily} from '../src/model.ts';
const p=products[0];
test('janelas inclusivas usam a mesma série diária e somam unidades, sem extrapolação',()=>{
 const raw=daily(p,markets[0],'Brasil');
 assert.equal(raw.length,90);assert.equal(raw[0].date,'2026-08-19');assert.equal(raw.at(-1)?.date,'2026-11-16');
 for(const days of [30,60,90] as const){const m=metrics(p,markets[0],'Brasil',days,defaultProfile);assert.equal(m.data.length,days);assert.equal(m.estimated,raw.slice(-days).reduce((s,d)=>s+d.estimated,0));}
 const m30=metrics(p,markets[0],'Brasil',30,defaultProfile),m60=metrics(p,markets[0],'Brasil',60,defaultProfile);
 assert.equal(m30.start,'2026-10-18');assert.equal(m60.start,'2026-09-18');assert.ok(m60.estimated>m30.estimated);assert.notEqual(m30.demand,m60.demand);
});
test('observações indisponíveis permanecem null e escopo da loja não é somado ao mercado',()=>{
 const missing=metrics(products[2],markets[0],'Brasil',60,defaultProfile);assert.equal(missing.observed,null);
 const m=metrics(p,markets[0],'Brasil',30,defaultProfile);assert.ok(m.observed!==null);assert.ok(m.observed<m.estimated);assert.equal(m.estimated,m.data.reduce((s,d)=>s+d.estimated,0));
});
test('confiança fica fora do IOC; contribuições somam o índice',()=>{
 const a=metrics(p,markets[0],'Brasil',30,defaultProfile),b=metrics({...p,confidence:1},markets[0],'Brasil',30,defaultProfile);
 assert.equal(a.score,b.score);assert.notEqual(a.confidence,b.confidence);assert.equal(a.components.reduce((s,c)=>s+c.weight,0),1);assert.equal(a.score,a.components.reduce((s,c)=>s+c.weight*c.value,0));
});
test('restrições de perfil afetam adequação mas não alteram demanda ou vendas',()=>{
 const a=metrics(p,markets[0],'Brasil',30,defaultProfile),b=metrics(p,markets[0],'Brasil',30,{...defaultProfile,budget:100,maxTicket:80});assert.ok(b.operational<a.operational);assert.equal(a.estimated,b.estimated);assert.equal(a.demand,b.demand);assert.equal(b.reasons.length,2);
});
test('cenário econômico calcula contribuição, lote, preço e equilíbrio',()=>{
 const c={price:100,cost:30,feeRate:10,taxRate:5,freight:5,ads:5,returns:5,fixed:200,lot:10};const e=economics(c)!;
 assert.equal(e.variable,60);assert.equal(e.contribution,40);assert.equal(e.margin,40);assert.equal(e.breakEven,5);assert.equal(e.result,200);assert.equal(e.initial,500);assert.ok(Math.abs(e.minPrice-65/.85)<1e-9);
 const balance=economics({...c,price:e.minPrice})!;assert.ok(Math.abs(balance.result)<1e-9);
});
test('margem nula/negativa não gera equilíbrio fictício nem infinito',()=>{
 const c={price:50,cost:50,feeRate:0,taxRate:0,freight:0,ads:0,returns:0,fixed:100,lot:10};assert.equal(economics(c)?.breakEven,null);assert.equal(economics({...c,cost:80})?.breakEven,null);assert.ok(economics({...c,cost:80})!.result<0);
});
test('entrada inválida não produz resultado financeiro',()=>{
 const c=offer(p,markets[0],'Brasil');for(const patch of [{price:0},{lot:0},{lot:1.5},{cost:-1},{price:NaN},{feeRate:99,taxRate:1},{freight:Infinity}])assert.equal(economics({...c,...patch}),null);
});
test('matriz inteira tem valores finitos e índices limitados',()=>{
 for(const p of products)for(const ch of markets)for(const region of ['Brasil','Global'] as const)for(const days of [30,60,90] as const){const m=metrics(p,ch,region,days,defaultProfile);assert.ok(Number.isFinite(m.score));assert.ok(m.score>=0&&m.score<=100);assert.ok(m.components.every(c=>c.value>=0&&c.value<=100));assert.ok(Number.isFinite(m.econ.margin));}
});
