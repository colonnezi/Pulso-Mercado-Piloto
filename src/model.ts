export type Region='Brasil'|'Global';
export type WindowDays=30|60|90;
export const markets=['Mercado Livre','Amazon','Shopee'];
export const END='2026-11-16';
export const categories=['Todas','Eletrônicos','Casa e viagem','Bem-estar'];
export type Product={id:number;sku:string;name:string;cat:string;icon:string;color:string;cost:number;price:number;base:number;trend:number;competition:number;confidence:number;logistics:number;sellers:number;top3:number;rating:number;load:'Leve'|'Frágil'|'Volumoso'};
export const products:Product[]=[
{id:1,sku:'DEMO-PRINT-01',name:'Mini impressora térmica',cat:'Eletrônicos',icon:'▤',color:'#e9e3f8',cost:78,price:189,base:12,trend:.9,competition:36,confidence:82,logistics:84,sellers:42,top3:38,rating:4.6,load:'Leve'},
{id:2,sku:'DEMO-TRAVEL-01',name:'Organizador de viagem',cat:'Casa e viagem',icon:'▥',color:'#f5e8d5',cost:24,price:79,base:25,trend:.8,competition:44,confidence:64,logistics:95,sellers:86,top3:29,rating:4.5,load:'Leve'},
{id:3,sku:'DEMO-LAMP-01',name:'Luminária sem fio',cat:'Casa e viagem',icon:'♧',color:'#dceae3',cost:98,price:249,base:9,trend:.6,competition:51,confidence:75,logistics:60,sellers:57,top3:47,rating:4.7,load:'Frágil'},
{id:4,sku:'DEMO-MASSAGE-01',name:'Massageador portátil',cat:'Bem-estar',icon:'◉',color:'#f0ded8',cost:65,price:159,base:11,trend:.05,competition:73,confidence:71,logistics:72,sellers:134,top3:62,rating:4.3,load:'Volumoso'},
{id:5,sku:'DEMO-BOTTLE-01',name:'Garrafa térmica compacta',cat:'Bem-estar',icon:'♜',color:'#e4e8f0',cost:44,price:119,base:17,trend:.35,competition:68,confidence:78,logistics:87,sellers:192,top3:53,rating:4.6,load:'Leve'},
{id:6,sku:'DEMO-MAGNET-01',name:'Suporte magnético celular',cat:'Eletrônicos',icon:'◈',color:'#eae5d8',cost:17,price:59,base:20,trend:-.45,competition:85,confidence:55,logistics:94,sellers:246,top3:71,rating:4.2,load:'Leve'}];
export type Profile={budget:number;minTicket:number;maxTicket:number;category:string;logistics:'Leve'|'Completa'};
export const defaultProfile:Profile={budget:2500,minTicket:50,maxTicket:300,category:'Todas',logistics:'Leve'};
export type Costs={price:number;cost:number;feeRate:number;taxRate:number;freight:number;ads:number;returns:number;fixed:number;lot:number};
export const clamp=(n:number,min=0,max=100)=>Math.max(min,Math.min(max,n));
export function economics(c:Costs){const valid=Object.values(c).every(Number.isFinite)&&c.price>0&&c.lot>0&&Number.isInteger(c.lot)&&Object.entries(c).every(([k,v])=>k==='price'||k==='lot'||v>=0)&&c.feeRate+c.taxRate<100;
if(!valid)return null;
const variable=c.cost+c.freight+c.ads+c.returns+c.price*(c.feeRate+c.taxRate)/100;
const contribution=c.price-variable;
return {variable,contribution,margin:contribution/c.price*100,breakEven:contribution>0?Math.ceil(c.fixed/contribution):null,result:c.lot*contribution-c.fixed,initial:c.lot*c.cost+c.fixed,minPrice:(c.cost+c.freight+c.ads+c.returns+c.fixed/c.lot)/(1-(c.feeRate+c.taxRate)/100)};
}
export function offer(p:Product,market:string,region:Region):Costs{const m=markets.indexOf(market),g=region==='Global'?1.12:1;return{price:Math.round(p.price*g*[1,1.09,.9][m]),cost:Math.round(p.cost*g),feeRate:[14,16,18][m],taxRate:6,freight:[15,19,10][m],ads:[9,14,7][m],returns:p.load==='Frágil'?8:3,fixed:200,lot:20};}
// One deterministic daily fixture supports every window; quantities are not extrapolated from a 30-day total.
export function daily(p:Product,market:string,region:Region){const m=markets.indexOf(market);return Array.from({length:90},(_,i)=>{const index=clamp(45+p.id*3+p.trend*i*.45+Math.sin(i*.55+p.id)*4);const estimated=Math.max(1,Math.round(p.base*(1+p.trend*i/100)*[1,.75,1.2][m]*(region==='Global'?1.4:1)+Math.sin(i+p.id)*3));return{date:new Date(Date.UTC(2026,10,16-(89-i))).toISOString().slice(0,10),demand:Math.round(index),estimated,observed:(p.id+m)%3===0?null:Math.round(estimated*(.07+p.id*.005))};});}
export function metrics(p:Product,market:string,region:Region,days:WindowDays,profile:Profile){const data=daily(p,market,region).slice(-days);const avg=(v:number[])=>v.reduce((s,x)=>s+x,0)/v.length;const first=avg(data.slice(0,7).map(d=>d.demand)),last=avg(data.slice(-7).map(d=>d.demand));const growth=(last/first-1)*100;const demand=avg(data.map(d=>d.demand));const competition=clamp(p.competition+markets.indexOf(market)*4+(region==='Global'?5:0));const costs=offer(p,market,region);const econ=economics(costs)!;const reasons:string[]=[];
if(costs.cost*10+costs.fixed>profile.budget)reasons.push('Lote inicial de 10 unidades excede o orçamento');
if(costs.price<profile.minTicket||costs.price>profile.maxTicket)reasons.push('Preço fora da faixa desejada');
if(profile.category!=='Todas'&&p.cat!==profile.category)reasons.push('Categoria fora do foco');
if(profile.logistics==='Leve'&&p.load!=='Leve')reasons.push('Exige logística para item '+p.load.toLowerCase());
const operational=clamp(p.logistics-reasons.length*20);const components=[{name:'Demanda',value:demand,weight:.25},{name:'Margem',value:clamp(econ.margin*2),weight:.25},{name:'Competitividade',value:100-competition,weight:.2},{name:'Crescimento',value:clamp(50+growth),weight:.15},{name:'Adequação operacional',value:operational,weight:.15}];
return {data,growth,demand,competition,costs,econ,reasons,operational,components,score:components.reduce((s,c)=>s+c.value*c.weight,0),estimated:data.reduce((s,d)=>s+d.estimated,0),observed:data[0].observed===null?null:data.reduce((s,d)=>s+(d.observed??0),0),confidence:clamp(p.confidence-markets.indexOf(market)*5-(region==='Global'?8:0)),sellers:p.sellers+markets.indexOf(market)*13,top3:clamp(p.top3+markets.indexOf(market)*3),start:data[0].date};}
export const money=(n:number)=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
export const num=(n:number)=>Math.round(n).toLocaleString('pt-BR');
export const pct=(n:number)=>`${n.toLocaleString('pt-BR',{maximumFractionDigits:1})}%`;
export type Experiment={id:string;productId:number;market:string;region:Region;days:WindowDays;hypothesis:string;status:'Planejado'|'Em teste'|'Concluído';units:number;price:number;unitVariable:number;fixed:number;note:string};
export const demoExperiments:Experiment[]=[{id:'demo-1',productId:1,market:'Mercado Livre',region:'Brasil',days:30,hypothesis:'Exemplo: vender 15 unidades em 30 dias com contribuição positiva.',status:'Concluído',units:15,price:189,unitVariable:148.8,fixed:200,note:'Resultado fictício: bom interesse, mas embalagem exigiu ajuste.'},{id:'demo-2',productId:3,market:'Amazon',region:'Brasil',days:60,hypothesis:'Exemplo: confirmar se a margem compensa o risco de avaria.',status:'Planejado',units:0,price:271,unitVariable:210,fixed:200,note:'Exemplo hipotético. Nenhuma compra ou venda realizada.'}];
