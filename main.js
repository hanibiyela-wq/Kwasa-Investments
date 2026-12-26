const http=require('http');
let chats={},members={};
http.createServer((req,res)=>{
let u=new URL(req.url,'http://x');
let g=u.searchParams.get('g');
if(req.url.startsWith('/join')){
members[g]=members[g]||[];
let n=u.searchParams.get('n');
if(!members[g].includes(n))members[g].push(n);
res.end(JSON.stringify(members[g]));return;
}
if(req.url.startsWith('/chat')){
chats[g]=chats[g]||[];
let m=u.searchParams.get('m');
if(m)chats[g].push(m);
res.end(JSON.stringify(chats[g].slice(-30)));return;
}
res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});
res.end(`<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<body style="margin:0;font-family:Arial;background:#102a12;color:white;text-align:center;padding:25px 16px">
<div id="home">
<h1 style="color:#ffcc00;margin-bottom:10px">KWASA Investments</h1>
<svg viewBox="0 0 500 220" style="width:100%;max-width:500px;border-radius:20px">
<rect width="500" height="220" fill="#87ceeb"/>
<circle cx="250" cy="150" r="55" fill="#ffcc00"/>
<path d="M0 170 Q120 110 250 165 T500 160 V220 H0 Z" fill="#2e7d32"/>
<path d="M0 195 Q150 150 300 190 T500 185 V220 H0 Z" fill="#14532d"/>
<path d="M150 60 q10-10 20 0 q10-10 20 0" stroke="black" fill="none" stroke-width="3"/>
<path d="M230 40 q10-10 20 0 q10-10 20 0" stroke="black" fill="none" stroke-width="3"/>
<path d="M310 65 q10-10 20 0 q10-10 20 0" stroke="black" fill="none" stroke-width="3"/>
</svg>
<p style="font-size:26px;font-weight:bold;color:#ffcc00;margin:8px">NGUNI II</p>
<p><b>Sihamba Naba Hambayo</b></p>
<div class="card" style="text-align:left">
<h3>Our Vision / Umbono Wethu</h3>
<b>Your vision my vision, my vision your vision.</b><br>
<b>Umbono wakho umbono wami, umbono wami umbono wakho.</b><br><br>
Sithathe isinqumo sokuthi sihlanganyele ndawonye ukuba inxenye yaba thuthukisa izimpilo zabo ngo mnotho esise duze nawo, sizame ngakho konke esinakho uku vikelana ukuvikelana.
Sibonile zonke izizwe zibambisana, nathi sithi ake sizame ndawonye sendlala.<br><br>
We took a decision to come together and lift each other up.
We have seen all nations working together, we also stand together.<br><br>
<b>Target 2031: Our investment will start booming.</b><br>
<b>Isu 2031: Utshalomali lwethu luqale ukukhula kakhulu.</b></div>
<p>KZN people only / Abantu baseKZN kuphela</p>
<input id="fullname" placeholder="Your name / Igama lakho" class="i">
<input id="phone" placeholder="Phone number / Inombolo yocingo" class="i">
<input id="pin" type="password" inputmode="numeric" maxlength="4" placeholder="4-digit PIN / I-PIN yezinombolo ezi-4" class="i">
<input id="town" placeholder="Your town in KZN / Idolobha lakho eKZN" class="i">
<select id="field" class="i">
<option>Security / Ezokuphepha</option>
<option>Entertainment / Ezokuzijabulisa</option>
<option>Goods Distribution / Ukusatshalaliswa Kwezimpahla</option></select>
<p>R<span id="amt">6800</span> per year / ngonyaka</p>
<input id="money" type="range" min="6800" max="34000" step="3400" value="6800" style="width:90%">
<button onclick="join()" class="btn">Enter My Group / Ngena Eqenjini Lami</button></div>
<div id="app" style="display:none;text-align:left;max-width:500px;margin:auto">
<h2 id="welcome"></h2><p id="gname"></p>
<div class="card"><h3>My Money / Imali Yami</h3><p id="mymoney"></p>
<input id="paid" type="number" placeholder="Paid so far / Osukhokhile R" style="width:90%;padding:13px;border-radius:15px;margin:8px 0">
<button onclick="calc()" class="btn">Check My Balance / Bheka Ibhalansi Yami</button>
<p id="balance"></p>
<h3>Pay / Khokha</h3>
<p>Scan QR Code / Skena i-QR Code</p>
<img src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=KWASA%20Investments%20Payment" style="display:block;margin:auto">
<p><b>ATM Deposit / Faka Imali E-ATM</b><br>
Bank: Coming soon / Iyeza maduzane<br>
Account name: KWASA Investments<br>
Account number: Coming soon / Iyeza maduzane<br>
Reference: Use your phone number / Sebenzisa inombolo yakho yocingo</p>
<button onclick="pay()" class="btn">Pay With Cellphone Banking / Khokha Nge-Cellphone Banking</button>
<p id="paymsg"></p></div>
<div class="card"><h3>Members of My Group / Amalungu Eqembu Lami</h3><div id="memberlist"></div></div>
<div class="card"><h3>Business Updates / Izibuyekezo Zebhizinisi</h3>
Target 2031: Our investment will start booming.<br>
Isu 2031: Utshalomali lwethu luqale ukukhula kakhulu.</div>
<div class="card"><h3>Group Chat / Ingxoxo Yeqembu</h3><div id="msgs" style="height:160px;overflow:auto"></div>
<input id="message" placeholder="Write a message / Bhala umlayezo..." style="width:60%;padding:12px;border-radius:15px">
<button onclick="send()" class="btn">Send / Thumela</button></div></div>
<style>.i{display:block;width:90%;margin:10px auto;padding:15px;border:0;border-radius:15px}
.btn{background:#00c853;color:white;padding:13px 24px;border:0;border-radius:25px;font-weight:bold;margin:6px 0}
.card{background:white;color:black;border-radius:18px;padding:16px;margin:14px 0}</style>
<script>
let group='',myname='';
money.oninput=()=>amt.innerText=money.value;
function calc(){
let target=+money.value;
let monthly=Math.ceil(target/12);
let p=+paid.value||0;
localStorage.setItem(phone.value+'paid',p);
let left=Math.max(target-p,0);
let months=left==0?0:Math.ceil(left/monthly);
let done=Math.min(Math.round(p/target*100),100);
balance.innerHTML='Target / Inhloso: <b>R'+target+' in 12 months</b><br>Per month / Ngenyanga: <b>R'+monthly+'</b><br>Paid so far / Osukhokhile: <b>R'+p+'</b><br>Left / Okusele: <b>R'+left+'</b><br>Months left / Izinyanga ezisele: <b>'+months+' months</b><br>Progress / Inqubekela: <b>'+done+'%</b>'+(left==0?'<br><b>Target closed / Inhloso iphelile!</b>':'');
}
async function join(){
if(pin.value.length!=4){alert('PIN must be 4 numbers / I-PIN kumele ibe izinombolo ezi-4');return;}
let saved=localStorage.getItem(phone.value);
if(saved && saved!=pin.value){alert('Wrong PIN / I-PIN ayilungile');return;}
localStorage.setItem(phone.value,pin.value);
myname=fullname.value;
group=field.value+' - R'+money.value+' per year / ngonyaka';
home.style.display='none';app.style.display='block';
welcome.innerText='Welcome / Sawubona, '+myname;
gname.innerText='NGUNI II | '+group+' | '+town.value;
mymoney.innerHTML='Per year / Ngonyaka: <b>R'+money.value+'</b><br>Per month / Ngenyanga: <b>R'+Math.ceil(money.value/12)+'</b>';
paid.value=localStorage.getItem(phone.value+'paid')||'';
calc();
let r=await fetch('/join?g='+encodeURIComponent(group)+'&n='+encodeURIComponent(myname));
memberlist.innerHTML=(await r.json()).join('<br>');
load();setInterval(load,3000);
}
function pay(){
paymsg.innerText='You are paying / Ukhokha u-R'+Math.ceil(money.value/12);
window.open('https://payfast.io','_blank');
}
async function load(){
let r=await fetch('/chat?g='+encodeURIComponent(group));
msgs.innerHTML=(await r.json()).join('<br>');
}
async function send(){
await fetch('/chat?g='+encodeURIComponent(group)+'&m='+encodeURIComponent(myname+': '+message.value));
message.value='';load();
}
</script></body>`);
}).listen(process.env.PORT||3000);
