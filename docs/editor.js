const glyphs={" ": ["    ", "    ", "    "], "!": [" █ ", " █ ", " ▄ "], "\"": ["█ █ ", "    ", "    "], "#": ["▄█▄█▄ ", " █ █  ", "▀█▀█▀ "], "$": ["▄█▄ ", "█▄▄ ", "▄▄█ "], "%": ["█ ▄ ", " █  ", "▀ █ "], "&": [" ▄   ", "█▄▀  ", "█▄█▀ "], "'": [" █  ", "    ", "    "], "(": ["  ▄▀ ", "  █  ", "  ▀▄ "], ")": ["  ▀▄ ", "   █ ", "  ▄▀ "], "*": ["▄ ▄ ", "▄▀▄ ", "    "], "+": ["     ", "  ▄  ", " ▀█▀ "], ",": ["   ", "   ", "█  "], "-": ["    ", "▀▀▀ ", "    "], ".": ["    ", "    ", "▄   "], "/": ["  ▄ ", " █  ", "▀   "], "0": [" ▄▄  ", "█  █ ", "▀▄▄▀ "], "1": ["▄▄  ", " █  ", " █  "], "2": ["▄▄▄ ", "▄▄█ ", "█▄▄ "], "3": ["▄▄▄ ", " ▄█ ", "▄▄█ "], "4": ["▄ ▄ ", "█▄█ ", "  █ "], "5": ["▄▄▄ ", "█▄  ", "▄▄█ "], "6": ["▄▄▄ ", "█▄▄ ", "█▄█ "], "7": ["▄▄▄ ", "  █ ", "  █ "], "8": ["▄▄▄ ", "█▄█ ", "█▄█ "], "9": ["▄▄▄ ", "█▄█ ", "  █ "], ":": [" ▄  ", "    ", " ▀  "], ";": [" ▄  ", "    ", " █  "], "<": ["  ▄▄ ", "▄██  ", "  ▀▀ "], "=": ["     ", " ▄▄▄ ", " ▄▄▄ "], ">": [" ▄▄  ", "  ██▄", " ▀▀  "], "?": ["▄▀▀▄ ", "  █  ", "  ▄  "], "@": ["    ", "▄▀█ ", "█▄█▀"], "A": ["▄▄▄ ", "█▄█ ", "█ █ "], "B": ["▄▄  ", "█▄█ ", "█▄▀ "], "C": ["▄▄▄ ", "█   ", "█▄▄ "], "D": ["▄▄  ", "█ █ ", "█▄▀ "], "E": ["▄▄▄ ", "█▄▄ ", "█▄▄ "], "F": ["▄▄▄ ", "█▄  ", "█   "], "G": ["▄▄▄ ", "█ ▄ ", "█▄█ "], "H": ["▄ ▄ ", "█▄█ ", "█ █ "], "I": ["▄▄▄ ", " █  ", "▄█▄ "], "J": ["▄▄▄▄ ", "  █  ", "▄▄█  "], "K": ["▄ ▄ ", "█▄▀ ", "█ █ "], "L": ["▄   ", "█   ", "█▄▄ "], "M": ["▄   ▄ ", "█▀▄▀█ ", "█   █ "], "N": ["▄  ▄ ", "█▀▄█ ", "█  █ "], "O": ["▄▄▄ ", "█ █ ", "█▄█ "], "P": ["▄▄▄ ", "█▄█ ", "█   "], "Q": ["▄▄▄  ", "█ █  ", "█▄█▄ "], "R": ["▄▄  ", "█▄▀ ", "█ █ "], "S": ["▄▄▄ ", "█▄▄ ", "▄▄█ "], "T": ["▄▄▄ ", " █  ", " █  "], "U": ["▄ ▄ ", "█ █ ", "█▄█ "], "V": ["▄ ▄ ", "█ █ ", "▀▄▀ "], "W": ["▄ ▄ ▄ ", "█ █ █ ", "▀▄▀▄▀ "], "X": ["▄ ▄ ", " █  ", "█ █ "], "Y": ["▄ ▄ ", "▀▄▀ ", " █  "], "Z": ["▄▄▄ ", " ▄▀ ", "█▄▄ "], "[": ["  █▀ ", "  █  ", "  █▄ "], "\\": ["▄   ", " █  ", "  ▀ "], "]": [" ▀█  ", "  █  ", " ▄█  "], "^": ["  ▄  ", "▄▀ ▀▄", "     "], "_": ["    ", "    ", "▄▄▄ "], "`": ["▄   ", " ▀  ", "    "], "a": ["▄▄▄ ", "█▄█ ", "█ █ "], "b": ["▄▄  ", "█▄█ ", "█▄▀ "], "c": ["▄▄▄ ", "█   ", "█▄▄ "], "d": ["▄▄  ", "█ █ ", "█▄▀ "], "e": ["▄▄▄ ", "█▄▄ ", "█▄▄ "], "f": ["▄▄▄ ", "█▄  ", "█   "], "g": ["▄▄▄ ", "█ ▄ ", "█▄█ "], "h": ["▄ ▄ ", "█▄█ ", "█ █ "], "i": ["▄▄▄ ", " █  ", "▄█▄ "], "j": ["▄▄▄▄ ", "  █  ", "▄▄█  "], "k": ["▄ ▄ ", "█▄▀ ", "█ █ "], "l": ["▄   ", "█   ", "█▄▄ "], "m": ["▄   ▄ ", "█▀▄▀█ ", "█   █ "], "n": ["▄  ▄ ", "█▀▄█ ", "█  █ "], "o": ["▄▄▄ ", "█ █ ", "█▄█ "], "p": ["▄▄▄ ", "█▄█ ", "█   "], "q": ["▄▄▄  ", "█ █  ", "█▄█▄ "], "r": ["▄▄  ", "█▄▀ ", "█ █ "], "s": ["▄▄▄ ", "█▄▄ ", "▄▄█ "], "t": ["▄▄▄ ", " █  ", " █  "], "u": ["▄ ▄ ", "█ █ ", "█▄█ "], "v": ["▄ ▄ ", "█ █ ", "▀▄▀ "], "w": ["▄ ▄ ▄ ", "█ █ █ ", "▀▄▀▄▀ "], "x": ["▄ ▄ ", " █  ", "█ █ "], "y": ["▄ ▄ ", "▀▄▀ ", " █  "], "z": ["▄▄▄ ", " ▄▀ ", "█▄▄ "], "{": ["  ▄▀▀ ", " ▄█   ", "  ▀▄▄ "], "|": [" █ ", " █ ", " █ "], "}": [" ▀▀▄  ", "   █▀ ", " ▄▄▀  "], "~": ["      ", "▄▀▀▄▄▀", "      "]};
const $=id=>document.getElementById(id);
const input=$("sample"), viewport=$("viewport"), canvas=$("spec"), ctx=canvas.getContext("2d");
const picker=$("colour"), targets=$("targets"), output=$("output"), format=$("format");
const original="#c9ff80", ESC="\x1b";
const presets={"Lime":"#c9ff80","Mint":"#76e8b2","Ice blue":"#6ccaff","Violet":"#c59bff","Pink":"#f396ce","Amber":"#ffcb76","Coral":"#ff817e","White":"#eeeeee"};
const sample=input.value;
const sampleColours=Array.from(sample,(_,i)=>i<4?presets.Mint:i<8?presets["Ice blue"]:i<12?presets.Violet:presets.Amber);
let chars=Array.from(sample), colours=[...sampleColours], defaultColour=original, mode="word", history=[];
const glyph=c=>glyphs[c]||glyphs["?"];
function rowsFor(cs){return [0,1,2].map(r=>cs.map(c=>glyph(c)[r]).join(""))}
function ansiColour(hex){return ESC+"[38;2;"+[1,3,5].map(n=>parseInt(hex.slice(n,n+2),16)).join(";")+"m"}
function rawText(){return rowsFor(chars).join("\n")+"\n"}
function ansiText(){return [0,1,2].map(r=>{
  let previous="",line="";
  chars.forEach((c,i)=>{if(colours[i]!==previous){line+=ansiColour(colours[i]);previous=colours[i]}line+=glyph(c)[r]});
  return line+(previous?ESC+"[0m":"");
}).join("\n")+"\n"}
function shellText(){return "printf '%b' '"+ansiText().replace(/\\/g,"\\\\").replace(/\x1b/g,"\\033").replace(/\n/g,"\\n").replace(/'/g,"'\\''")+"'\n"}
function exportText(){return format.value==="ansi"?ansiText():format.value==="shell"?shellText():rawText()}
function refreshExport(){
  output.value=exportText().replace(/\x1b/g,"\\x1b");
  $("export-hint").textContent=format.value==="ansi"?"Truecolour ANSI · real escape bytes (source shows \\x1b)":format.value==="shell"?"Shell-ready printf command":"Plain UTF-8 · no colour codes";
}
function render(){
  const columns=Math.max(1,...rowsFor(chars).map(r=>r.length));
  canvas.width=columns;canvas.height=6;
  let x=0;
  chars.forEach((c,i)=>{
    ctx.fillStyle=colours[i];const lines=glyph(c);
    lines.forEach((line,y)=>Array.from(line).forEach((cell,j)=>{
      if(cell==="█"||cell==="▀")ctx.fillRect(x+j,y*2,1,1);
      if(cell==="█"||cell==="▄")ctx.fillRect(x+j,y*2+1,1,1);
    }));x+=lines[0].length;
  });
  const available=viewport.clientWidth-parseFloat(getComputedStyle(viewport).paddingLeft)-parseFloat(getComputedStyle(viewport).paddingRight);
  const scale=Math.max(3,Math.min(12,Math.floor(available/columns)));
  canvas.style.width=(columns*scale)+"px";canvas.style.height=(6*scale)+"px";
  canvas.setAttribute("aria-label",chars.length?"Rendered Micro-Pak: "+chars.join(""):"Empty font specimen");
}
function groups(){
  if(mode==="all")return chars.length?[{indices:chars.map((_,i)=>i),name:"Paint entire banner"}]:[];
  if(mode==="char")return chars.flatMap((c,i)=>c===" "?[]:[{indices:[i],name:"Paint character "+(i+1)+": "+c}]);
  const result=[];let indices=[];
  function finish(){if(indices.length){result.push({indices,name:"Paint word "+(result.length+1)+": "+indices.map(i=>chars[i]).join("")});indices=[]}}
  chars.forEach((c,i)=>{if(/\s/.test(c))finish();else indices.push(i)});finish();return result;
}
function rebuildTargets(){
  targets.replaceChildren();
  const offsets=[0];chars.forEach(c=>offsets.push(offsets.at(-1)+glyph(c)[0].length));
  const width=offsets.at(-1)||1;
  groups().forEach(({indices,name})=>{
    const b=document.createElement("button");b.type="button";b.className="paint-target";b.setAttribute("aria-label",name);b.title=name;
    const start=offsets[indices[0]],end=offsets[indices.at(-1)+1];
    b.style.left=(100*start/width)+"%";b.style.width=(100*(end-start)/width)+"%";
    b.addEventListener("click",()=>paint(indices));targets.append(b);
  });
}
function refreshBrush(){
  document.querySelectorAll(".swatch").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.colour===picker.value)));
  document.querySelectorAll(".mode").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.mode===mode)));
  $("colour-hint").textContent=mode==="all"?"Choose a colour to recolour the whole banner.":mode==="word"?"Choose a colour, then tap a word in the banner.":"Choose a colour, then tap individual letters in the banner.";
  $("undo").disabled=!history.length;
}
function refresh(){render();refreshBrush();refreshExport()}
function remember(){history.push({colours:[...colours],defaultColour});if(history.length>50)history.shift()}
function paint(indices){
  const hex=picker.value;
  if(!indices.some(i=>colours[i]!==hex)&&!(mode==="all"&&defaultColour!==hex))return;
  remember();indices.forEach(i=>colours[i]=hex);if(mode==="all")defaultColour=hex;refresh();
}
function choose(hex){
  picker.value=hex;
  if(mode==="all")paint(chars.map((_,i)=>i));refreshBrush();
}
input.addEventListener("input",()=>{
  const next=Array.from(input.value);let head=0,tail=0;
  while(head<chars.length&&head<next.length&&chars[head]===next[head])head++;
  while(tail<chars.length-head&&tail<next.length-head&&chars[chars.length-1-tail]===next[next.length-1-tail])tail++;
  colours=[...colours.slice(0,head),...Array(next.length-head-tail).fill(defaultColour),...(tail?colours.slice(-tail):[])];
  chars=next;history=[];rebuildTargets();refresh();
});
document.querySelectorAll(".mode").forEach(b=>b.addEventListener("click",()=>{mode=b.dataset.mode;rebuildTargets();refreshBrush()}));
$("undo").addEventListener("click",()=>{if(history.length){const state=history.pop();colours=state.colours;defaultColour=state.defaultColour;refresh()}});
$("reset").addEventListener("click",()=>{remember();defaultColour=original;colours=input.value===sample?[...sampleColours]:chars.map(()=>original);refresh()});
Object.entries(presets).forEach(([name,hex])=>{
  const b=document.createElement("button");b.type="button";b.className="swatch";b.style.setProperty("--swatch",hex);b.dataset.colour=hex;b.title=name;b.setAttribute("aria-label",name);b.addEventListener("click",()=>choose(hex));$("swatches").append(b);
});
picker.addEventListener("change",()=>choose(picker.value));
format.addEventListener("change",refreshExport);
$("copy").addEventListener("click",async()=>{
  try{
    const value=exportText();
    if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(value);
    else {const t=document.createElement("textarea");t.value=value;document.body.append(t);t.select();const ok=document.execCommand("copy");t.remove();if(!ok)throw Error("Copy not supported")}
    $("export-hint").textContent="Copied "+(format.value==="ansi"?"ANSI with actual escape bytes.":"export.");
  }catch{$("export-hint").textContent="Clipboard unavailable. Use Download to save the exact export."}
});
$("download").addEventListener("click",()=>{
  const ext={raw:"txt",ansi:"ans",shell:"sh"}[format.value];
  const url=URL.createObjectURL(new Blob([exportText()],{type:"text/plain;charset=utf-8"}));
  const a=document.createElement("a");a.href=url;a.download="micropak."+ext;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
  $("export-hint").textContent="Download requested: micropak."+ext;
});
if(typeof ResizeObserver!=="undefined")new ResizeObserver(render).observe(viewport);
else window.addEventListener("resize",render);
rebuildTargets();refresh();
