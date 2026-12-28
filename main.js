
const http=require('http');
http.createServer((req,res)=>{
res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});
res.end(`<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<body style="margin:0;font-family:Arial;background:#102a12;color:white;padding:20px 14px">
<div style="max-width:520px;margin:auto">
<h1 style="color:#ffcc00;text-align:center;margin:5px">KWASA Investments</h1>
<p style="text-align:center"><b>Cheap Property Shares</b><br>Simple. Checked. Winning strategies.</p>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:20px 0">
<button class="tile" onclick="cat(1)"><span>🏠</span>Property Shares<small>Category 1<br>R3 - R1,000 FREE</small></button>
<button class="tile" onclick="cat(2)"><span>🔒</span>Pro Shares<small>Category 2<br>R1,000 - R10,000</small></button>
<button class="tile" onclick="window.open('https://www.satrixnow.co.za/Account/SignIn','_blank')"><span>🏦</span>SatrixNOW<small>Open account / Trade<br>Satrix ETFs</small></button>
<button class="tile" onclick="window.open('https://www.easyequities.co.za','_blank')"><span>📈</span>EasyEquities<small>Open account / Trade<br>Property shares</small></button>
<button class="tile" onclick="plan('silver')"><span>🥈</span>Silver Medal<small>R25 / month<br>Unlimited Cat 1</small></button>
<button class="tile" onclick="plan('winning')"><span>🏅</span>Winning Medal<small>R50 / month<br>Buy list + WhatsApp</small></button>
<button class="tile" onclick="plan('builder')"><span>👑</span>Builder<small>R95 / month<br>Unlock Category 2</small></button>
<button class="tile" onclick="plan('group')"><span>💰</span>R6.8k Group<small>R6,800 / year<br>Investment group</small></button>
<button class="tile" onclick="plan('whatsapp')"><span>💬</span>WhatsApp<small>Winning Medal<br>R6.8k Group</small></button>
</div>
<div id="list"></div>
<p style="font-size:12px;text-align:center">Prices updated 28 Dec 2026, prices move. Education only, not financial advice.</p>
</div>
<style>
.tile{background:white;color:#102a12;border:0;border-radius:20px;padding:20px 10px;font-size:17px;font-weight:bold;box-shadow:0 4px 12px #0005}
.tile span{display:block;font-size:38px;margin-bottom:8px}
.tile small{display:block;font-weight:normal;color:#555;margin-top:6px;line-height:1.4}
.card{background:white;color:black;border-radius:18px;padding:16px;margin:14px 0}
.badge{float:right;padding:6px 10px;border-radius:15px;color:white;font-weight:bold;background:#00a651}
.yellow{background:#e6a700}.price{font-size:28px;font-weight:bold}
.trade{display:block;text-align:center;background:#00c853;color:white;text-decoration:none;padding:14px;border-radius:25px;font-weight:bold;margin-top:10px}
.wa{background:#25D366}.satrix{background:#7b1fa2}.lock{filter:blur(5px);opacity:.6}
</style>
<script>
let trades=+localStorage.getItem('kwasaTrades')||0;
let winWA="https://chat.whatsapp.com/L41iO6GvlfgCFVD7gRKST4";
let group68WA="https://chat.whatsapp.com/HJXVAy3UlWtDxkq4iAAtiV";
let satrix="https://www.satrixnow.co.za/Account/SignIn";
let easy="https://www.easyequities.co.za";
let shares=[
{name:"Satrix Dividend ETF",code:"STXDIV",price:2.85,yield:"High dividend",label:"CHEAPEST",why:"30 companies expected to pay best dividends. Good for small money.",link:satrix,btn:"Buy STXDIV on SatrixNOW",cls:"satrix"},
{name:"Satrix Property ETF",code:"STXPRO",price:14.34,yield:"5.5%",label:"EASIEST",why:"ONE buy = all big property companies together.",link:satrix,btn:"Buy STXPRO on SatrixNOW",cls:"satrix"},
{name:"Satrix Top 40 ETF",code:"STX40",price:103.25,yield:"Pays dividend",label:"BIG 40",why:"40 biggest companies in South Africa in ONE buy.",link:satrix,btn:"Buy STX40 on SatrixNOW",cls:"satrix"},
{name:"Redefine Properties",code:"RDF",price:5.98,yield:"8.2%",label:"GOOD",why:"Big REIT, pays dividend",link:easy,btn:"Buy RDF on EasyEquities",cls:""},
{name:"Dipula Properties",code:"DIB",price:7.45,yield:"Pays dividend",label:"CAREFUL",why:"Township and rural malls",link:easy,btn:"Buy DIB on EasyEquities",cls:""},
{name:"Spear REIT",code:"SEA",price:13.49,yield:"6.7%",label:"GOOD",why:"Western Cape property, low debt",link:easy,btn:"Buy SEA on EasyEquities",cls:""},
{name:"Growthpoint",code:"GRT",price:16.28,yield:"8.3%",label:"GOOD",why:"Biggest property company in SA",link:easy,btn:"Buy GRT on EasyEquities",cls:""},
{name:"Vukile Property",code:"VKE",price:24.91,yield:"5.7%",label:"GOOD",why:"Big shopping centres SA and Spain",link:easy,btn:"Buy VKE on EasyEquities",cls:""},
{name:"Hyprop",code:"HYP",price:56.46,yield:"6.2%",label:"GOOD",why:"Canal Walk, Rosebank Mall",link:easy,btn:"Buy HYP on EasyEquities",cls:""}];
function buyShare(e,code){trades++;localStorage.setItem('kwasaTrades',trades);if(trades>50){e.preventDefault();alert('You used your 50 free trades. Join Silver Medal R25/month.');return;}if(navigator.clipboard)navigator.clipboard.writeText(code);alert('Code copied: '+code+'\\n\\n1. Login\\n2. Tap search\\n3. Paste '+code+'\\n4. Tap Buy');}
function card(s){let left=Math.max(0,50-trades);return '<div class="card"><span class="badge '+(s.label=="CAREFUL"?"yellow":"")+'">'+s.label+'</span><h3>'+s.name+' ('+s.code+')</h3><div class="price">R'+s.price.toFixed(2)+'</div><p>Dividend: <b>'+s.yield+'</b><br>'+s.why+'</p><p>With R100 = about <b>'+(100/s.price).toFixed(1)+' shares</b><br>Free trades left: <b>'+left+' / 50</b></p><a class="trade '+s.cls+'" target="_blank" onclick="buyShare(event,\\''+s.code+'\\')" href="'+s.link+'">'+s.btn+'</a><p style="text-align:center;font-size:13px">Code <b>'+s.code+'</b> copies automatically. Paste it in search.</p></div>';}
function groups(){return '<div class="card"><h3>🏅 Winning Medal WhatsApp</h3><p>Admin approves after payment.</p><a class="trade wa" target="_blank" href="'+winWA+'">Join Winning Medal</a></div><div class="card"><h3>💰 R6.8k Investment Group</h3><p>Admin approves members only.</p><a class="trade wa" target="_blank" href="'+group68WA+'">Join R6.8k Group</a></div>';}
function cat(n){if(n==1)list.innerHTML='<h2 style="text-align:center">🏠 Category 1: 50 Trades FREE</h2>'+shares.map(card).join('');else list.innerHTML='<h2 style="text-align:center">🔒 Category 2: Medal Only</h2><div class="lock">'+shares.slice(0,3).map(card).join('')+'</div>'+groups();list.scrollIntoView({behavior:"smooth"});}
function plan(p){let x={
silver:'<div class="card"><h3>🥈 Silver Medal R25/month</h3><p>Unlimited Category 1 trades after your 50 free trades.</p></div>',
winning:'<div class="card"><h3>🏅 Winning Medal R50/month</h3><p>Monthly buy list, dividend calendar, score alerts, R100 plan, private WhatsApp group.</p><p><b>Referral:</b> Bring 10 paying people = 50 points = <b>R50</b></p></div>'+groups(),
builder:'<div class="card"><h3>👑 Builder R95/month</h3><p>Unlock Category 2: R1,000 to R10,000 strategy, full list, dividend calendar, score alerts.</p><p><b>Referral:</b> Bring 10 paying people = 200 points = <b>R200</b></p></div>'+groups(),
group:'<div class="card"><h3>💰 R6.8k Group</h3><p>R6,800 per year investment group.</p></div>'+groups(),
whatsapp:groups()};
list.innerHTML=x[p];list.scrollIntoView({behavior:"smooth"});}
cat(1);
</script></body>`);
}).listen(process.env.PORT||3000);
