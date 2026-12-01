const fmt=n=>Number(n).toLocaleString("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2});
const money=n=>"₹"+fmt(n);
const levels=["l3","l2","l1","fnoDec","h1","h2","h3"];
let selected=window.STOCK_LEVELS[2];
const ltpValues={};
const rowsEl=document.getElementById("rows");
function statusFor(s,p){
 if(!Number.isFinite(p)) return ["Enter LTP",""];
 if(p<s.l1) return ["Below L1","bad"];
 if(p<s.fnoDec) return ["Between L1 & FNO","mid"];
 if(p<s.h1) return ["Above FNO","good"];
 if(p<s.h2) return ["Above H1","high"];
 if(p<s.h3) return ["Above H2","high"];
 return ["Above H3","good"];
}
function render(){
 const q=document.getElementById("search").value.toLowerCase(), f=document.getElementById("filter").value;
 const filtered=window.STOCK_LEVELS.filter((s,i)=>{
  const p=ltpValues[s.symbol], st=statusFor(s,p)[0];
  return (s.symbol.toLowerCase().includes(q)||s.name.toLowerCase().includes(q)) &&
   (f==="all"||(f==="index"&&i<2)||(f==="stocks"&&i>=2)||(f==="near"&&Number.isFinite(p)&&Math.abs(p-s.sap)/s.sap<.01)||(f==="below"&&Number.isFinite(p)&&p<s.l1)||(f==="above"&&Number.isFinite(p)&&p>=s.fnoDec));
 });
 rowsEl.innerHTML=filtered.map((s)=>{const idx=window.STOCK_LEVELS.indexOf(s),p=ltpValues[s.symbol],st=statusFor(s,p);
 return `<tr data-symbol="${s.symbol}" class="${s===selected?'selected':''}"><td>${idx+1}</td><td>${s.name}<div style="font-size:10px;color:#8092ad">${s.symbol}</div></td><td><input class="price-input" data-ltp="${s.symbol}" type="number" step="0.01" placeholder="Enter LTP" value="${Number.isFinite(p)?p:''}"></td>${levels.map(k=>`<td>${money(s[k])}</td>`).join("")}<td>${money(s.sap)}</td><td><span class="status ${st[1]}">${st[0]}</span></td></tr>`}).join("");
 document.getElementById("stockCount").textContent=window.STOCK_LEVELS.length;
 document.querySelectorAll("tr[data-symbol]").forEach(tr=>tr.addEventListener("click",e=>{if(e.target.matches("input"))return;selected=window.STOCK_LEVELS.find(s=>s.symbol===tr.dataset.symbol);showDetail();render()}));
 document.querySelectorAll("[data-ltp]").forEach(inp=>inp.addEventListener("change",()=>{const v=parseFloat(inp.value);if(Number.isFinite(v)&&v>0)ltpValues[inp.dataset.ltp]=v;else delete ltpValues[inp.dataset.ltp];selected=window.STOCK_LEVELS.find(s=>s.symbol===inp.dataset.ltp);showDetail();render()}));
}
function showDetail(){
 const p=ltpValues[selected.symbol];document.getElementById("dName").textContent=selected.name+" · "+selected.symbol;
 const st=statusFor(selected,p);document.getElementById("dStatus").textContent=Number.isFinite(p)?`LTP ${money(p)} — ${st[0]}`:"Enter an LTP to calculate its position against these reference levels.";
 document.getElementById("detailLtp").value=Number.isFinite(p)?p:"";
 document.getElementById("track").innerHTML=levels.map(k=>`<div class="level ${Number.isFinite(p)&&p>=selected[k]&&(k==="fnoDec"||k==="h1"||k==="h2"||k==="h3")?"current":""}"><b>${k==="fnoDec"?"FNO DEC":k.toUpperCase()}</b><strong>${money(selected[k])}</strong></div>`).join("");
 document.getElementById("dBelow").textContent=Number.isFinite(p)?`vs L1: ${((p/selected.l1-1)*100).toFixed(2)}%`:"vs L1: —";
 document.getElementById("dAbove").textContent=Number.isFinite(p)?`vs H1: ${((p/selected.h1-1)*100).toFixed(2)}%`:"vs H1: —";
 document.getElementById("dSap").textContent="SAP reference: "+money(selected.sap);
}
document.getElementById("detailLtp").addEventListener("change",e=>{const v=parseFloat(e.target.value);if(Number.isFinite(v)&&v>0)ltpValues[selected.symbol]=v;else delete ltpValues[selected.symbol];render();showDetail()});
document.getElementById("search").addEventListener("input",render);
document.getElementById("filter").addEventListener("change",render);
document.getElementById("reset").addEventListener("click",()=>{Object.keys(ltpValues).forEach(k=>delete ltpValues[k]);render();showDetail()});
showDetail();render();
