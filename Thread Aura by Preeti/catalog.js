// Thread Aura by Preeti — Shared Boutique Catalog & Starting Price Configuration
// Save matching product photos inside assets/ using the exact filenames below.
// Prices are editable indicative starting rates; confirm actual prices with the boutique.
const DEFAULT_CATALOG = {
  fabrics: [
    { id:'fabric-cotton', occasion:'Everyday Ethnic', name:'Cotton & Daily Wear', desc:'Comfortable fabric choices for everyday ethnic outfits and relaxed styling.', price:999, unit:' / outfit', img:'assets/Cotton Collection.webp', placeholderHint:'assets/Cotton Collection.webp', tone:'linear-gradient(135deg,#F8E9E4 0%,#E9CFC4 100%)' },
    { id:'fabric-embroidered', occasion:'Festive & Occasion', name:'Embroidered & Festive', desc:'Statement textures and detailed looks for celebrations and special occasions.', price:1499, unit:' / outfit', img:'assets/Festive Collection.webp', placeholderHint:'assets/Festive Collection.webp', tone:'linear-gradient(135deg,#F6E8DC 0%,#D8B99F 100%)' },
    { id:'fabric-silk', occasion:'Wedding & Celebration', name:'Silk & Celebration Wear', desc:'Elegant occasion-wear inspiration for wedding functions and family celebrations.', price:2499, unit:' / outfit', img:'assets/Wedding Collection.webp', placeholderHint:'assets/Wedding Collection.webp', tone:'linear-gradient(135deg,#F3E8D8 0%,#D9C49D 100%)' },
    { id:'fabric-kurta', occasion:'Kurta Sets', name:'Kurta Sets', desc:'Explore coordinated kurta looks for everyday wear, gatherings and festive occasions.', price:1199, unit:' / set', img:'assets/Kurta Sets.webp', placeholderHint:'assets/Kurta Sets.webp', tone:'linear-gradient(135deg,#F7E8E7 0%,#E7C8CE 100%)' },
    { id:'fabric-suit', occasion:'Suit Sets', name:'Suit Sets', desc:'Classic and contemporary suit-set styles for a polished ethnic look.', price:1599, unit:' / set', img:'assets/Suit Sets.webp', placeholderHint:'assets/Suit Sets.webp', tone:'linear-gradient(135deg,#EFE9E0 0%,#D8CBBE 100%)' },
    { id:'fabric-anarkali', occasion:'Anarkali', name:'Anarkali Sets', desc:'Flowing silhouettes and graceful styles for festive and occasion dressing.', price:1999, unit:' / set', img:'assets/Anarkali Sets.webp', placeholderHint:'assets/Anarkali Sets.webp', tone:'linear-gradient(135deg,#F3E6E9 0%,#D9BFC8 100%)' }
  ],
  services: [
    { id:'product-kurta', name:'Kurta Sets', img:'assets/Kurta Sets.webp', time:'Ask for current availability', price:1199, unit:' / set', badge:'Everyday & Festive', span:'sm:col-span-2 lg:row-span-2' },
    { id:'product-suit', name:'Suit Sets', img:'assets/Suit Sets.webp', time:'Ask for current availability', price:1599, unit:' / set', badge:'Classic Ethnic', span:'' },
    { id:'product-anarkali', name:'Anarkali Sets', img:'assets/Anarkali Sets.webp', time:'Ask for current availability', price:1999, unit:' / set', badge:'Occasion Wear', span:'' },
    { id:'product-sharara', name:'Sharara Sets', img:'assets/Sharara Sets.webp', time:'Ask for current availability', price:2199, unit:' / set', badge:'Celebration', span:'' },
    { id:'product-saree', name:'Sarees', img:'assets/Sarees.webp', time:'Ask for current availability', price:1799, unit:' / piece', badge:'Timeless Style', span:'' },
    { id:'product-lehenga', name:'Lehengas', img:'assets/Lehengas.webp', time:'Ask for current availability', price:2999, unit:' / piece', badge:'Wedding & Festive', span:'' },
    { id:'product-palazzo', name:'Palazzo Sets', img:'assets/Palazzo Sets.webp', time:'Ask for current availability', price:1699, unit:' / set', badge:'Contemporary', span:'' },
    { id:'product-indo-western', name:'Indo Western', img:'assets/Indo Western.webp', time:'Ask for current availability', price:2299, unit:' / outfit', badge:'Modern Ethnic', span:'' }
  ]
};
const CATALOG_STORAGE_KEY = 'thread_aura_price_overrides_v1';
function formatINR(amount) { const num=Number(amount); if(!Number.isFinite(num)||num<0)return '₹0'; return '₹'+Math.round(num).toLocaleString('en-IN'); }
function formatPrice(item) { return formatINR(item.price)+(item.unit?' '+item.unit:''); }
function getPriceOverrides() { try { const raw=localStorage.getItem(CATALOG_STORAGE_KEY); if(!raw)return {}; const parsed=JSON.parse(raw); return parsed&&typeof parsed==='object'?parsed:{}; } catch { return {}; } }
function savePriceOverrides(overrides) { localStorage.setItem(CATALOG_STORAGE_KEY,JSON.stringify(overrides)); }
function clearPriceOverrides() { localStorage.removeItem(CATALOG_STORAGE_KEY); }
function getCatalog() { const overrides=getPriceOverrides(); const applyOverride=item=>{ const has=Object.prototype.hasOwnProperty.call(overrides,item.id); const val=has?Number(overrides[item.id]):item.price; return {...item,price:Number.isFinite(val)&&val>=0?val:item.price,defaultPrice:item.price,isOverridden:has&&Number(val)!==Number(item.price)}; }; return {fabrics:DEFAULT_CATALOG.fabrics.map(applyOverride),services:DEFAULT_CATALOG.services.map(applyOverride)}; }
function buildExportedCatalogJS(mergedPricesMap) { const next={fabrics:DEFAULT_CATALOG.fabrics.map(x=>({...x,price:Object.prototype.hasOwnProperty.call(mergedPricesMap,x.id)?Math.max(0,Math.round(Number(mergedPricesMap[x.id]))):x.price})),services:DEFAULT_CATALOG.services.map(x=>({...x,price:Object.prototype.hasOwnProperty.call(mergedPricesMap,x.id)?Math.max(0,Math.round(Number(mergedPricesMap[x.id]))):x.price}))}; return `// Thread Aura by Preeti — exported starting prices\nconst DEFAULT_CATALOG = ${JSON.stringify(next,null,2)};\nconst CATALOG_STORAGE_KEY = 'thread_aura_price_overrides_v1';\n${formatINR.toString()}\n${formatPrice.toString()}\n${getPriceOverrides.toString()}\n${savePriceOverrides.toString()}\n${clearPriceOverrides.toString()}\n${getCatalog.toString()}\n${buildExportedCatalogJS.toString()}\n`; }
