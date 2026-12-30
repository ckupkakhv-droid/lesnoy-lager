// The adit has only one ladle. Every pour takes its charge from the bins
// when commissioned, never from cargo in transit or the camp's smelter.
export const dollarLimit=9e12;
export const furnacePrice=2450;
export const hotShop=Object.freeze({x:-45.04,z:-99.33});
export const castings=Object.freeze({
  brace:{name:["Стальные крепи","Steel supports"],iron:10,coal:4,metal:0,time:10,
    effect:["С крепями можно углубить штольню до II без плавильни II. Вагонетка ездит на 25% быстрее.",
      "Unlock Adit II without a level II smelter. The ore cart runs 25% faster."]},
  drum:{name:["Барабан лебёдки","Winch drum"],iron:14,coal:8,metal:2,time:14,
    effect:["Портовый кран грузит брёвна на 25% быстрее.","Speeds up all cargo crane operations by 25%."]},
  axle:{name:["Ведущие мосты","Drive axles"],iron:18,coal:12,metal:4,time:16,
    effect:["Все бригады едут за лесом и обратно на 25% быстрее.","All crews drive to the logging sites and back 25% faster."]},
  rings:{name:["Швартовные кольца","Mooring rings"],iron:6,coal:4,metal:0,time:12,price:154,
    effect:["Верфь платит 154 $ за партию колец. Заказ можно повторять.","The shipyard pays $154 per batch of rings. Repeat as often as you like."]}
});
export const recipeKeys=Object.keys(castings);
const stock=["iron","coal","metal"];
const bounded=n=>Number.isSafeInteger(n)&&n>0?Math.min(1e9,n):0;
const has=(state,key)=>key==="rings"?state.sold>0:state[key]===true;

// All data that can affect production comes from the fixed catalogue.
// Do not reuse a saved price, speed, duration, or prospective reward.
export function readForge(raw,port,mine) {
  if(!port?.open || !(port.largest>=1000) || !(mine?.phase>=2) || raw?.installed!==true) return null;
  const result={installed:true,brace:raw.brace===true,drum:raw.drum===true,axle:raw.axle===true,
    sold:bounded(raw.sold),last:"",job:"",left:0};
  if(recipeKeys.includes(raw.last) && has(result,raw.last)) result.last=raw.last;
  const key=raw.job;
  if(recipeKeys.includes(key) && (key==="rings" || !has(result,key)) &&
     Number.isFinite(raw.left) && raw.left>0 && raw.left<=castings[key].time) {
    result.job=key;
    result.left=raw.left;
  }
  return result;
}

export function forgeGate(g) {
  if(g.expedition?.forge) return "ready";
  if(!g.expedition?.anchored || !g.expedition.started || !g.port160?.open ||
     !(g.port160.largest>=1000)) return "voyage";
  if(!(g.mine184?.phase>=2)) return "hamlet";
  const hero=g.world?.hero;
  if(hero && Math.abs(hero.x-hotShop.x)<2.55 && Math.abs(hero.z-hotShop.z)<1.48) return "clear";
  return g.mine184.cash>=furnacePrice?"buy":"cash";
}
export function installFurnace(g,token) {
  if(token!=="foundry/"+furnacePrice || forgeGate(g)!=="buy") return false;
  const item=readForge({installed:true},g.port160,g.mine184);
  if(!item) return false;
  g.mine184.cash-=furnacePrice;
  g.expedition.spent=Math.min(dollarLimit,g.expedition.spent+furnacePrice);
  g.expedition.forge=item;
  return true;
}
export function canPour(g,key) {
  const forge=g.expedition?.forge,store=g.mine184?.haul?.store;
  if(!forge?.installed || !store || !recipeKeys.includes(key)) return false;
  if(forge.job || (key!=="rings"&&has(forge,key))) return false;
  const recipe=castings[key];
  return (!recipe.price || g.mine184.cash<=dollarLimit-recipe.price) &&
    stock.every(k=>Number.isSafeInteger(store[k]) && store[k]>=recipe[k]);
}
export function orderCast(g,key) {
  if(!canPour(g,key)) return false;
  const store=g.mine184.haul.store,forge=g.expedition.forge,recipe=castings[key];
  for(const k of stock) store[k]-=recipe[k];
  forge.job=key;
  forge.left=recipe.time;
  return true;
}
export function advanceForge(g,dt) {
  const forge=g.expedition?.forge;
  if(!forge?.job || !Number.isFinite(dt) || dt<=0 || !recipeKeys.includes(forge.job)) return false;
  const key=forge.job,recipe=castings[key];
  forge.left=Math.max(0,forge.left-dt);
  if(forge.left>1e-7) return false;
  if(recipe.price) {
    // A ship can arrive during a pour. Never drop or partially credit a
    // sale that would overflow the wallet. Keep the charge until it fits.
    if(g.mine184.cash>dollarLimit-recipe.price) {
      forge.left=1e-7;
      return false;
    }
    g.mine184.cash+=recipe.price;
    forge.sold=Math.min(1e9,forge.sold+1);
  } else forge[key]=true;
  forge.last=key;
  forge.job="";
  forge.left=0;
  return true;
}

export function roadRate(crew,forge) {
  return forge?.axle && (crew.phase==="out" || crew.phase==="haul")?1.25:1;
}
export function forgePhase(forge) {
  if(!forge?.job) return forge?.last?1:0;
  return Math.min(1,Math.max(0,1-forge.left/castings[forge.job].time));
}
