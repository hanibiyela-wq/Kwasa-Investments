const http=require('http');
http.createServer((req,res)=>{
res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});
res.end(`<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<body style="margin:0;font-family:Arial;background:#102a12;color:white;padding:20px 14px;text-align:center">
<h1 style="color:#ffcc00;margin:5px">KWASA Investments</h1>
<p><b>Cheap Property Shares</b><br>R3 to R1,000 only. Simple. Checked.</p>
<p style="font-size:13px">Prices checked 24 Dec 2026. Prices move, check before you buy. This is education, not financial advice.</p>
<div>
<button class="f" onclick="show(1000)">All</button>
<button class="f" onclick="show(10)">Under R10</button>
<button class="f" onclick="show(50)">Under R50</button>
<button class="f" onclick="show(200)">Under R200</button>
</div>
<div id="list" style="max-width:520px;margin:auto;text-align:left"></div>
<div class="card"><h3>Winning Rules</h3>
1. Spread money in 5 to 10 shares, not 1<br>
2. Buy small every month<br>
3. Reinvest dividends<br>
4. Hold for years, not days</div>
<style>
.f{background:#ffcc00;border:0;padding:11px 14px;margin:4px;border-radius:20px;font-weight:bold}
.card{background:white;color:black;border-radius:18px;padding:16px;margin:14px auto;max-width:520px;text-align:left}
.badge{float:right;padding:6px 10px;border-radius:15px;color:white;font-weight:bold}
.green{background:#00a651}.yellow{background:#e6a700}
.price{font-size:28px;font-weight:bold}
.trade{display:block;text-align:center;background:#00c853;color:white;text-decoration:none;padding:14px;border-radius:25px;font-weight:bold;margin-top:12px}
</style>
<script>
let shares=[
{name:"Redefine Properties",code:"RDF",price:5.98,yield:"8.2%",score:"green",label:"GOOD",why:"Big REIT, pays dividend, price below building value"},
{name:"Dipula Properties",code:"DIB",price:7.45,yield:"Pays dividend",score:"yellow",label:"CAREFUL",why:"Township and rural malls, smaller than Redefine"},
{name:"Spear REIT",code:"SEA",price:13.49,yield:"About 6.7%",score:"green",label:"GOOD",why:"Western Cape property, buildings mostly full, low debt"},
{name:"Growthpoint",code:"GRT",price:16.28,yield:"8.3%",score:"green",label:"GOOD",why:"Biggest property company in SA, pays dividend"},
{name:"Vukile Property",code:"VKE",price:24.91,yield:"About 5.7%",score:"green",label:"GOOD",why:"Big shopping centres in SA and Spain"},
{name:"Fortress REIT B",code:"FFB",price:25.54,yield:"7.0%",score:"yellow",label:"CAREFUL",why:"Warehouses and malls, check dividend rules first"},
{name:"Hyprop",code:"HYP",price:56.46,yield:"6.2%",score:"green",label:"GOOD",why:"Big malls like Canal Walk and Rosebank Mall"}
];
function show(max){
let html="";
shares.filter(s=>s.price<=max).forEach(s=>{
html+='<div class="card"><span class="badge '+s.score+'">'+s.label+'</span><h3>'+s.name+' ('+s.code+')</h3><div class="price">R'+s.price.toFixed(2)+'</div><p>Dividend: <b>'+s.yield+'</b><br>'+s.why+'</p><p>With R100 you get about <b>'+(100/s.price).toFixed(1)+' shares</b></p><a class="trade" target="_blank" href="https://www.easyequities.co.za">Open Trade on EasyEquities</a></div>';
});
list.innerHTML=html;
}
show(1000);
</script></body>`);
}).listen(process.env.PORT||3000);
