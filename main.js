const http=require('http');
http.createServer((req,res)=>{
res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});
res.end(`<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<body style="margin:0;font-family:Arial;background:#102a12;color:white;padding:20px 14px">
<div style="max-width:520px;margin:auto">
<h1 style="color:#ffcc00;text-align:center;margin:5px">KWASA Investments</h1>
<p 
