
const http=require('http');
http.createServer((req,res)=>{
if(req.url=='/manifest.json'){res.writeHead(200,{'Content-Type':'application/json'});return res.end(JSON.stringify({name:"KWASA Investments",short_name:"KWASA",start_url:"/",display:"standalone",background_color:"#102a12",theme_color:"#102a12",icons:[{src:"/icon.svg",sizes:"512x512",type:"image/svg+xml",purpose:"any"}]}));}
if(req.url=='/icon.svg'){res.writeHead(200,{'Content-Type':'image/svg+xml'});return res.end('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="90" fill="#102a12"/><text x="256" y="300" font-size="190" font-family="Arial" font-weight="bold" fill="#ffcc00" text-anchor="middle">K</text><text x="256" y="390" font-size="54" font-family="Arial" font-weight="bold" fill="white" text-anchor="middle">KWASA</text></svg>');}
res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});
res.end(`<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="manifest" href="/manifest.json"><meta name="theme-color" content="#102a12">
<link rel="icon" href="/icon.svg"><link rel="apple-touch-icon" href="/icon.svg">
<body style="margin:0;font-family:Arial;background:#102a12;color:white;padding:20px 14px 90px">
<div style="max-width:520px;margin:auto">
<h1 style="color:#ffcc00;text-align:center;margin:5px">KWASA Investments</h1>
<p style="text-align:center">Simple. Checked. Winning strategies.</p>
<button id="installBtn" class="trade" style="display:none;background:#ffcc00;color:#102a12" onclick="installApp()">📱 Install KWASA App</button>
<div id="page"></div>
<p style="font-size:12px;text-align:center">Prices 28 Dec 2026, prices move. Education only, not financial advice.</p>
</div>
<nav>
<button onclick="home()">🏠<br>Home</button>
<button onclick="profile()">👤<br>Profile</button>
<button onclick="invest()">📈<br>Invest</button>
<button onclick="myShares()">💾<br>My Shares</button>
<button onclick="medals()">🏅<br>Medals</button>
</nav>
<style>
nav{position:fixed;bottom:0;left:0;right:0;background:white;display:flex;justify-content:space-around;padding:10px 0;box-shadow:0 -2px 10px #0005}
nav button{background:none;border:0;font-weight:bold;color:#102a12;font-size:13px}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:20px 0}
.tile{background:white;color:#102a12;border:0;border-radius:20px;padding:20px 10px;font-size:17px;font-weight:bold}
.tile span{display:block;font-size:38px;margin-bottom:8px}
.tile small{display:block;font-weight:normal;color:#555;margin-top:6px}
.card{background:white;color:black;border-radius:18px;padding:16px;margin:14px 0}
.badge{float:right;padding:6px 10px;border-radius:15px;color:white;font-weight:bold;background:#00a651}
.price{font-size:28px;font-weight:bold}
.trade{display:block;width:100%;text-align:center;background:#00c853;color:white;border:0;padding:14px;border-radius:25px;font-weight:bold;margin-top:10px;font-size:16px}
.satrix{background:#7b1fa2}.wa{background:#25D366}.save{background:#ff9800}
input,select{width:100%;padding:13px;margin:7px 0;border:1px solid #ccc;border-radius:12px;font-size:16px;box-sizing:border-box}
</style>
<script>
let installEvent;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e;installBtn.style.display='block';});
function installApp(){if(installEvent)installEvent.prompt();else alert('Tap browser menu ⋮ then Add to Home screen / Install app');}
let satrix="https://www.satrixnow.co.za/Account/SignIn";
let easy="https://www.easyequities.co.za";
let winWA="https://chat.whatsapp.com/L41iO6GvlfgCFVD7gRKST4";
let group68WA="https://chat.whatsapp.com/HJXVAy3UlWtDxkq4iAAtiV";
let shares=[
{name:"Texton Property",code:"TEX",price:2.56,why:"Cheap property, pays dividend",link:easy,btn:"Buy TEX on EasyEquities",cls:""},
{name:"Satrix Dividend ETF",code:"STXDIV",price:2.85,why:"30 dividend companies in ONE buy",link:satrix,btn:"Buy STXDIV on SatrixNOW",cls:"satrix"},
{name:"SA Corporate Real Estate",code:"SAC",price:3.68,why:"Shops and flats, pays dividend",link:easy,btn:"Buy SAC on EasyEquities",cls:""},
{name:"Redefine Properties",code:"RDF",price:5.98,why:"Big REIT, pays dividend",link:easy,btn:"Buy RDF on EasyEquities",cls:""},
{name:"Dipula Properties",code:"DIB",price:7.45,why:"Township and rural malls",link:easy,btn:"Buy DIB on EasyEquities",cls:""},
{name:"Spear REIT",code:"SEA",price:13.49,why:"Western Cape property, low debt",link:easy,btn:"Buy SEA on EasyEquities",cls:""},
{name:"Satrix Property ETF",code:"STXPRO",price:14.34,why:"All big property companies in ONE buy",link:satrix,btn:"Buy STXPRO on SatrixNOW",cls:"satrix"},
{name:"Emira Property",code:"EMI",price:15.15,why:"Offices and shops, pays dividend",link:easy,btn:"Buy EMI on EasyEquities",cls:""},
{name:"Old Mutual",code:"OMU",price:15.84,why:"Big insurance company, pays dividend",link:easy,btn:"Buy OMU on EasyEquities",cls:""},
{name:"Growthpoint",code:"GRT",price:16.28,why:"Biggest property company in SA",link:easy,btn:"Buy GRT on EasyEquities",cls:""}];
function home(){page.innerHTML='<div class="grid">'
+'<button class="tile" onclick="profile()"><span>👤</span>Profile<small>Your details</small></button>'
+'<button class="tile" onclick="invest()"><span>📈</span>Invest<small>10 cheap safe shares</small></button>'
+'<button class="tile" onclick="myShares()"><span>💾</span>My Shares<small>Saved investments</small></button>'
+'<button class="tile" onclick="medals()"><span>🏅</span>Medals<small>Silver to Builder</small></button>'
+'<button class="tile" onclick="window.open(\\''+satrix+'\\')"><span>🏦</span>SatrixNOW<small>Open broker</small></button>'
+'<button class="tile" onclick="window.open(\\''+easy+'\\')"><span>📊</span>EasyEquities<small>Open broker</small></button></div>';}
function buy(code,link){if(navigator.clipboard)navigator.clipboard.writeText(code);alert('Code copied: '+code+'\\nLogin, tap search, paste '+code+', tap Buy');window.open(link,'_blank');}
function invest(){page.innerHTML='<h2 style="text-align:center">📈 10 Cheap Safe Shares</h2>'+shares.map((s,i)=>'<div class="card"><span class="badge">#'+(i+1)+'</span><h3>'+s.name+' ('+s.code+')</h3><div class="price">R'+s.price.toFixed(2)+'</div><p>'+s.why+'<br>With R100 = about <b>'+(100/s.price).toFixed(1)+' shares</b></p><button class="trade '+s.cls+'" onclick="buy(\\''+s.code+'\\',\\''+s.link+'\\')">'+s.btn+'</button><button class="trade save" onclick="saveForm(\\''+s.code+'\\')">💾 I Bought This - Save It</button></div>').join('');window.scrollTo(0,0);}
function profile(){let p=JSON.parse(localStorage.getItem('kwasaProfile')||'{}');page.innerHTML='<div class="card"><h2>👤 My Profile</h2><input id="pname" placeholder="Full name" value="'+(p.name||'')+'"><input id="pcell" placeholder="Cell / WhatsApp" value="'+(p.cell||'')+'"><input id="pemail" placeholder="Email" value="'+(p.email||'')+'"><select id="pbroker"><option '+(p.broker=='SatrixNOW'?'selected':'')+'>SatrixNOW</option><option '+(p.broker=='EasyEquities'?'selected':'')+'>EasyEquities</option><option '+(p.broker=='Both'?'selected':'')+'>Both</option></select><button class="trade" onclick="saveProfile()">Save Profile</button></div>';}
function saveProfile(){localStorage.setItem('kwasaProfile',JSON.stringify({name:pname.value,cell:pcell.value,email:pemail.value,broker:pbroker.value}));alert('Profile saved');}
function saveForm(code){page.innerHTML='<div class="card"><h2>💾 Save Investment</h2><input id="scode" value="'+code+'"><input id="samount" type="number" placeholder="Amount invested R"><input id="sshares" type="number" placeholder="How many shares"><select id="sbroker"><option>SatrixNOW</option><option>EasyEquities</option></select><input id="sdate" type="date"><button class="trade" onclick="saveShare()">Save My Share</button></div>';}
function saveShare(){let a=JSON.parse(localStorage.getItem('kwasaShares')||'[]');a.push({code:scode.value,amount:+samount.value,shares:sshares.value,broker:sbroker.value,date:sdate.value});localStorage.setItem('kwasaShares',JSON.stringify(a));myShares();}
function myShares(){let a=JSON.parse(localStorage.getItem('kwasaShares')||'[]');let total=a.reduce((t,x)=>t+x.amount,0);page.innerHTML='<h2 style="text-align:center">💾 My Saved Shares</h2><div class="card"><h3>Total invested: R'+total.toFixed(2)+'</h3></div>'+(a.length?a.map((x,i)=>'<div class="card"><h3>'+x.code+'</h3><p>Amount: <b>R'+x.amount+'</b><br>Shares: '+x.shares+'<br>Broker: '+x.broker+'<br>Date: '+x.date+'</p><button class="trade" onclick="window.open(\\''+(x.broker=='SatrixNOW'?satrix:easy)+'\\')">Open '+x.broker+'</button><button class="trade save" onclick="delShare('+i+')">Delete</button></div>').join(''):'<div class="card">No shares saved yet. Go to Invest, buy, then save it here.</div>')+'<button class="trade" onclick="saveForm(\\'\\')">+ Add Share Manually</button>';}
function delShare(i){let a=JSON.parse(localStorage.getItem('kwasaShares')||'[]');a.splice(i,1);localStorage.setItem('kwasaShares',JSON.stringify(a));myShares();}
function medals(){page.innerHTML='<h2 style="text-align:center">🏅 Medals</h2>'
+'<div class="card"><h3>🥈 Silver R25/month</h3><p>Unlimited Category 1</p></div>'
+'<div class="card"><h3>🏅 Winning R50/month</h3><p>Buy list + WhatsApp group</p><button class="trade wa" onclick="window.open(\\''+winWA+'\\')">Join Winning WhatsApp</button></div>'
+'<div class="card"><h3>👑 Builder R95/month</h3><p>Unlock Category 2</p></div>'
+'<div class="card"><h3>💰 R6.8k Group / year</h3><button class="trade wa" onclick="window.open(\\''+group68WA+'\\')">Join R6.8k WhatsApp</button></div>';}
home();
</script></body>`);
}).listen(process.env.PORT||3000);
