"use strict";
const CHAMPIONS = ["Aatrox","Ahri","Akali","Alistar","Ambessa","Anivia","Annie","Aphelios","Ashe","Aurora","Azir","Bard","Blitzcrank","Brand","Braum","Caitlyn","Camille","Cassiopeia","Cho'Gath","Corki","Darius","Diana","Draven","Ekko","Elise","Ezreal","Fiora","Fizz","Galio","Gangplank","Gnar","Gragas","Graves","Gwen","Hecarim","Heimerdinger","Hwei","Irelia","Ivern","Janna","Jarvan IV","Jax","Jayce","Jhin","Jinx","K'Sante","Kai'Sa","Kalista","Karma","Karthus","Kassadin","Katarina","Kayle","Kayn","Kennen","Kha'Zix","Kindred","Kled","Kog'Maw","LeBlanc","Lee Sin","Leona","Lillia","Lissandra","Lucian","Lulu","Lux","Malphite","Malzahar","Maokai","Master Yi","Miss Fortune","Mordekaiser","Morgana","Naafiri","Nami","Nasus","Nautilus","Neeko","Nidalee","Nilah","Nocturne","Nunu","Olaf","Orianna","Ornn","Pantheon","Poppy","Pyke","Qiyana","Quinn","Rakan","Rammus","Rek'Sai","Rell","Renata Glasc","Renekton","Rengar","Riven","Rumble","Ryze","Samira","Sejuani","Senna","Seraphine","Sett","Shaco","Shen","Shyvana","Singed","Sion","Sivir","Skarner","Smolder","Sona","Soraka","Swain","Sylas","Syndra","Tahm Kench","Taliyah","Talon","Taric","Teemo","Thresh","Tristana","Trundle","Tryndamere","Twisted Fate","Twitch","Udyr","Urgot","Varus","Vayne","Veigar","Vel'Koz","Vi","Viego","Viktor","Vladimir","Volibear","Warwick","Wukong","Xayah","Xerath","Xin Zhao","Yasuo","Yone","Yorick","Yuumi","Zac","Zed","Zeri","Ziggs","Zilean","Zoe","Zyra"];
const $ = id => document.getElementById(id);
const emptyGame = () => ({winner:"",bluePicks:Array(5).fill(""),redPicks:Array(5).fill(""),blueBans:Array(5).fill(""),redBans:Array(5).fill("")});
let state = load() || fresh();
let cur = 0;
function fresh(){return {format:5,blueName:"Our Team",redName:"Opponent",games:Array.from({length:5},emptyGame),sigs:[]};}
function load(){try{return JSON.parse(localStorage.getItem("draft-ledger"));}catch(e){return null;}}
function save(){localStorage.setItem("draft-ledger",JSON.stringify(state));}
const norm = s => (s||"").trim().toLowerCase();
function usedBefore(gameIdx){const used=new Map();for(let i=0;i<gameIdx;i++){const g=state.games[i];[...g.bluePicks,...g.redPicks].forEach(c=>{if(norm(c))used.set(norm(c),{name:c.trim(),game:i+1});});}return used;}
function allUsed(){return usedBefore(state.games.length);}
function banCount(champ){let n=0;state.games.forEach(g=>{[...g.blueBans,...g.redBans].forEach(b=>{if(norm(b)===norm(champ))n++;});});return n;}

function render(){
  $("format").value=state.format;$("blueName").value=state.blueName;$("redName").value=state.redName;
  const bw=state.games.filter(g=>g.winner==="blue").length, rw=state.games.filter(g=>g.winner==="red").length;
  $("seriesScore").textContent=bw+" — "+rw;
  $("gameTabs").innerHTML=state.games.slice(0,state.format).map((g,i)=>
    `<button class="tab ${i===cur?"on":""}" data-game="${i}">Game ${i+1}${g.winner?`<span class="w">${g.winner==="blue"?"🔵":"🔴"} won</span>`:""}</button>`).join("");
  document.querySelectorAll(".tab").forEach(t=>t.onclick=()=>{cur=+t.dataset.game;render();});
  const g=state.games[cur];
  $("gameTitle").textContent="Game "+(cur+1)+" of "+state.format;
  $("winner").value=g.winner;
  $("blueHead").textContent=state.blueName+" picks";$("redHead").textContent=state.redName+" picks";
  const used=usedBefore(cur);
  const inGame=[...g.bluePicks,...g.redPicks].map(norm).filter(Boolean);
  const slot=(arr,key,i,ph)=>{
    const v=arr[i], n=norm(v);
    const cls=n&&used.has(n)?"fearless":(n&&inGame.filter(x=>x===n).length>1?"dup":"");
    const title=cls==="fearless"?`Fearless-banned: picked in Game ${used.get(n).game}`:cls==="dup"?"Picked twice in this game":"";
    return `<input list="champList" class="${cls}" title="${title}" placeholder="${ph} ${i+1}" value="${v.replace(/"/g,"&quot;")}" data-key="${key}" data-i="${i}">`;
  };
  $("bluePicks").innerHTML=g.bluePicks.map((_,i)=>slot(g.bluePicks,"bluePicks",i,"Pick")).join("");
  $("redPicks").innerHTML=g.redPicks.map((_,i)=>slot(g.redPicks,"redPicks",i,"Pick")).join("");
  $("blueBans").innerHTML=g.blueBans.map((_,i)=>slot(g.blueBans,"blueBans",i,"Ban")).join("");
  $("redBans").innerHTML=g.redBans.map((_,i)=>slot(g.redBans,"redBans",i,"Ban")).join("");
  document.querySelectorAll(".slots input").forEach(inp=>inp.onchange=()=>{state.games[cur][inp.dataset.key][+inp.dataset.i]=inp.value.trim();save();render();});
  const warns=[];
  [...g.bluePicks,...g.redPicks].forEach(c=>{if(norm(c)&&used.has(norm(c)))warns.push(`⚠ ${c.trim()} is Fearless-banned in Game ${cur+1} (picked in Game ${used.get(norm(c)).game}).`);});
  $("warnings").textContent=[...new Set(warns)].join("\n");
  const usedAll=allUsed();
  $("usedPool").innerHTML=usedAll.size?[...usedAll.values()].map(u=>`<span class="chip used">${u.name} · G${u.game}</span>`).join(""):'<span class="empty">Nothing picked yet. The pool is wide open.</span>';
  const q=norm($("poolSearch").value);
  const avail=CHAMPIONS.filter(c=>!usedAll.has(norm(c))&&(!q||norm(c).includes(q)));
  $("availPool").innerHTML=avail.slice(0,60).map(c=>`<span class="chip">${c}</span>`).join("")+(avail.length>60?`<span class="chip">+${avail.length-60} more</span>`:"");
  renderSigs(usedAll); save();
}
function sigStatus(s,usedAll){
  if(usedAll.has(norm(s.champ)))return {t:"USED · G"+usedAll.get(norm(s.champ)).game,cls:"gone"};
  const b=banCount(s.champ); if(b)return {t:"available · banned ×"+b,cls:"banned"};
  return {t:"available",cls:""};
}
function renderSigs(usedAll){
  const alive=state.sigs.filter(s=>!usedAll.has(norm(s.champ)));
  $("sigSummary").textContent=state.sigs.length?`${alive.length} of ${state.sigs.length} signature champions still available.`:"Add the opponent's comfort picks — Ledger watches them burn.";
  $("sigList").innerHTML=state.sigs.map((s,i)=>{const st=sigStatus(s,usedAll);
    return `<div class="sig"><div><b>${s.champ}</b> <span class="meta">${s.role} · ${"★".repeat(s.pri)} · banned ×${banCount(s.champ)}</span></div><span class="badge ${st.cls}">${st.t}</span><button data-del="${i}" title="Remove">✕</button></div>`;}).join("");
  document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{state.sigs.splice(+b.dataset.del,1);render();});
}
function brief(){
  const bw=state.games.filter(g=>g.winner==="blue").length, rw=state.games.filter(g=>g.winner==="red").length;
  const usedAll=allUsed(); const L=[];
  L.push(`COACH BRIEF — ${state.blueName} vs ${state.redName} (BO${state.format}, Fearless Draft)`);
  L.push(`Series score: ${bw}–${rw}.`);
  state.games.slice(0,state.format).forEach((g,i)=>{
    const bp=g.bluePicks.filter(Boolean), rp=g.redPicks.filter(Boolean);
    if(!bp.length&&!rp.length&&!g.winner)return;
    L.push(`Game ${i+1}${g.winner?` — won by ${g.winner==="blue"?state.blueName:state.redName}`:""}: ${state.blueName} [${bp.join(", ")||"—"}] vs ${state.redName} [${rp.join(", ")||"—"}]. Bans: ${[...g.blueBans,...g.redBans].filter(Boolean).join(", ")||"none recorded"}.`);
  });
  L.push(`Fearless pool burned (${usedAll.size}): ${[...usedAll.values()].map(u=>u.name).join(", ")||"none yet"}.`);
  const alive=state.sigs.filter(s=>!usedAll.has(norm(s.champ))).sort((a,b)=>b.pri-a.pri);
  const gone=state.sigs.filter(s=>usedAll.has(norm(s.champ)));
  if(state.sigs.length){
    L.push(`Opponent signatures remaining (${alive.length}/${state.sigs.length}): ${alive.map(s=>`${s.champ} (${s.role}, ${"★".repeat(s.pri)}, banned ×${banCount(s.champ)})`).join("; ")||"none — pool exhausted"}.`);
    if(gone.length)L.push(`Already burned: ${gone.map(s=>s.champ).join(", ")}.`);
    const top=alive.filter(s=>s.pri===3);
    L.push(top.length?`Suggested next-game bans (from your scouting data): ${top.slice(0,3).map(s=>s.champ).join(", ")} — top-priority signatures still open.`:"No ★★★ signatures remain open; bans can target flex picks or lane matchups.");
  }
  L.push(`Generated by Draft Ledger from coach-entered data.`);
  return L.join("\n");
}
$("champList").innerHTML=CHAMPIONS.map(c=>`<option value="${c}">`).join("");
$("format").onchange=e=>{state.format=+e.target.value;if(cur>=state.format)cur=0;render();};
$("blueName").onchange=e=>{state.blueName=e.target.value;render();};
$("redName").onchange=e=>{state.redName=e.target.value;render();};
$("winner").onchange=e=>{state.games[cur].winner=e.target.value;render();};
$("poolSearch").oninput=render;
$("sigForm").onsubmit=e=>{e.preventDefault();const c=$("sigChamp").value.trim();if(!c)return;
  state.sigs.push({champ:c,role:$("sigRole").value,pri:+$("sigPri").value});$("sigChamp").value="";render();};
$("makeBrief").onclick=()=>{$("brief").value=brief();$("briefCard").scrollIntoView({behavior:"smooth"});};
$("copyBrief").onclick=()=>{if(!$("brief").value)$("brief").value=brief();navigator.clipboard&&navigator.clipboard.writeText($("brief").value);$("copyBrief").textContent="Copied ✓";setTimeout(()=>$("copyBrief").textContent="Copy",1500);};
$("exportBrief").onclick=()=>{if(!$("brief").value)$("brief").value=brief();
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([$("brief").value],{type:"text/plain"}));a.download="coach-brief.txt";a.click();};
$("clearAll").onclick=()=>{state=fresh();cur=0;$("brief").value="";render();};
$("loadSample").onclick=()=>{
  state={format:5,blueName:"SAMPLE Team A",redName:"SAMPLE Team B",
    games:[
      {winner:"blue",bluePicks:["Ahri","Sejuani","Renekton","Kai'Sa","Rakan"],redPicks:["Azir","Vi","Aatrox","Varus","Nautilus"],blueBans:["Yone","Skarner","Aurora","",""],redBans:["Orianna","Xin Zhao","Ambessa","",""]},
      {winner:"red",bluePicks:["Taliyah","Pantheon","Gnar","Ezreal","Karma"],redPicks:["Sylas","Wukong","K'Sante","Ashe","Braum"],blueBans:["Yone","Azir","Corki","",""],redBans:["Ahri","Sejuani","Renekton","",""]},
      emptyGame(),emptyGame(),emptyGame()],
    sigs:[{champ:"Azir",role:"Mid",pri:3},{champ:"Yone",role:"Mid",pri:3},{champ:"Aatrox",role:"Top",pri:2},{champ:"Kai'Sa",role:"ADC",pri:2},{champ:"Vi",role:"Jungle",pri:3},{champ:"Aurora",role:"Mid",pri:1}]};
  cur=2;$("brief").value=brief();render();$("brief").value=brief();
};
// demo states for screenshots: ?state=sample|brief
const q=new URLSearchParams(location.search).get("state");
if(q==="sample"||q==="brief")$("loadSample").click();
render(); if(q==="brief")$("brief").value=brief();
