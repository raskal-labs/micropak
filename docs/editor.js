const glyphs={" ": ["    ", "    ", "    "], "!": [" █ ", " █ ", " ▄ "], "\"": ["█ █ ", "    ", "    "], "#": ["▄█▄█▄ ", " █ █  ", "▀█▀█▀ "], "$": ["▄█▄ ", "█▄▄ ", "▄▄█ "], "%": ["█ ▄ ", " █  ", "▀ █ "], "&": [" ▄   ", "█▄▀  ", "█▄█▀ "], "'": [" █  ", "    ", "    "], "(": ["  ▄▀ ", "  █  ", "  ▀▄ "], ")": ["  ▀▄ ", "   █ ", "  ▄▀ "], "*": ["▄ ▄ ", "▄▀▄ ", "    "], "+": ["     ", "  ▄  ", " ▀█▀ "], ",": ["   ", "   ", "█  "], "-": ["    ", "▀▀▀ ", "    "], ".": ["    ", "    ", "▄   "], "/": ["  ▄ ", " █  ", "▀   "], "0": [" ▄▄  ", "█  █ ", "▀▄▄▀ "], "1": ["▄▄  ", " █  ", " █  "], "2": ["▄▄▄ ", "▄▄█ ", "█▄▄ "], "3": ["▄▄▄ ", " ▄█ ", "▄▄█ "], "4": ["▄ ▄ ", "█▄█ ", "  █ "], "5": ["▄▄▄ ", "█▄  ", "▄▄█ "], "6": ["▄▄▄ ", "█▄▄ ", "█▄█ "], "7": ["▄▄▄ ", "  █ ", "  █ "], "8": ["▄▄▄ ", "█▄█ ", "█▄█ "], "9": ["▄▄▄ ", "█▄█ ", "  █ "], ":": [" ▄  ", "    ", " ▀  "], ";": [" ▄  ", "    ", " █  "], "<": ["  ▄▄ ", "▄██  ", "  ▀▀ "], "=": ["     ", " ▄▄▄ ", " ▄▄▄ "], ">": [" ▄▄  ", "  ██▄", " ▀▀  "], "?": ["▄▀▀▄ ", "  █  ", "  ▄  "], "@": ["    ", "▄▀█ ", "█▄█▀"], "A": ["▄▄▄ ", "█▄█ ", "█ █ "], "B": ["▄▄  ", "█▄█ ", "█▄▀ "], "C": ["▄▄▄ ", "█   ", "█▄▄ "], "D": ["▄▄  ", "█ █ ", "█▄▀ "], "E": ["▄▄▄ ", "█▄▄ ", "█▄▄ "], "F": ["▄▄▄ ", "█▄  ", "█   "], "G": ["▄▄▄ ", "█ ▄ ", "█▄█ "], "H": ["▄ ▄ ", "█▄█ ", "█ █ "], "I": ["▄▄▄ ", " █  ", "▄█▄ "], "J": ["▄▄▄▄ ", "  █  ", "▄▄█  "], "K": ["▄ ▄ ", "█▄▀ ", "█ █ "], "L": ["▄   ", "█   ", "█▄▄ "], "M": ["▄   ▄ ", "█▀▄▀█ ", "█   █ "], "N": ["▄  ▄ ", "█▀▄█ ", "█  █ "], "O": ["▄▄▄ ", "█ █ ", "█▄█ "], "P": ["▄▄▄ ", "█▄█ ", "█   "], "Q": ["▄▄▄  ", "█ █  ", "█▄█▄ "], "R": ["▄▄  ", "█▄▀ ", "█ █ "], "S": ["▄▄▄ ", "█▄▄ ", "▄▄█ "], "T": ["▄▄▄ ", " █  ", " █  "], "U": ["▄ ▄ ", "█ █ ", "█▄█ "], "V": ["▄ ▄ ", "█ █ ", "▀▄▀ "], "W": ["▄ ▄ ▄ ", "█ █ █ ", "▀▄▀▄▀ "], "X": ["▄ ▄ ", " █  ", "█ █ "], "Y": ["▄ ▄ ", "▀▄▀ ", " █  "], "Z": ["▄▄▄ ", " ▄▀ ", "█▄▄ "], "[": ["  █▀ ", "  █  ", "  █▄ "], "\\": ["▄   ", " █  ", "  ▀ "], "]": [" ▀█  ", "  █  ", " ▄█  "], "^": ["  ▄  ", "▄▀ ▀▄", "     "], "_": ["    ", "    ", "▄▄▄ "], "`": ["▄   ", " ▀  ", "    "], "a": ["▄▄▄ ", "█▄█ ", "█ █ "], "b": ["▄▄  ", "█▄█ ", "█▄▀ "], "c": ["▄▄▄ ", "█   ", "█▄▄ "], "d": ["▄▄  ", "█ █ ", "█▄▀ "], "e": ["▄▄▄ ", "█▄▄ ", "█▄▄ "], "f": ["▄▄▄ ", "█▄  ", "█   "], "g": ["▄▄▄ ", "█ ▄ ", "█▄█ "], "h": ["▄ ▄ ", "█▄█ ", "█ █ "], "i": ["▄▄▄ ", " █  ", "▄█▄ "], "j": ["▄▄▄▄ ", "  █  ", "▄▄█  "], "k": ["▄ ▄ ", "█▄▀ ", "█ █ "], "l": ["▄   ", "█   ", "█▄▄ "], "m": ["▄   ▄ ", "█▀▄▀█ ", "█   █ "], "n": ["▄  ▄ ", "█▀▄█ ", "█  █ "], "o": ["▄▄▄ ", "█ █ ", "█▄█ "], "p": ["▄▄▄ ", "█▄█ ", "█   "], "q": ["▄▄▄  ", "█ █  ", "█▄█▄ "], "r": ["▄▄  ", "█▄▀ ", "█ █ "], "s": ["▄▄▄ ", "█▄▄ ", "▄▄█ "], "t": ["▄▄▄ ", " █  ", " █  "], "u": ["▄ ▄ ", "█ █ ", "█▄█ "], "v": ["▄ ▄ ", "█ █ ", "▀▄▀ "], "w": ["▄ ▄ ▄ ", "█ █ █ ", "▀▄▀▄▀ "], "x": ["▄ ▄ ", " █  ", "█ █ "], "y": ["▄ ▄ ", "▀▄▀ ", " █  "], "z": ["▄▄▄ ", " ▄▀ ", "█▄▄ "], "{": ["  ▄▀▀ ", " ▄█   ", "  ▀▄▄ "], "|": [" █ ", " █ ", " █ "], "}": [" ▀▀▄  ", "   █▀ ", " ▄▄▀  "], "~": ["      ", "▄▀▀▄▄▀", "      "]};
const $=id=>document.getElementById(id);
const input=$("sample"), viewport=$("viewport"), canvas=$("spec"), ctx=canvas.getContext("2d");
const picker=$("colour"), scope=$("scope"), targets=$("targets"), output=$("output"), format=$("format");
const original="#c9ff80", ESC="\x1b";
let chars=Array.from(input.value), colours=chars.map(()=>original), defaultColour=original, selected=new Set();
const glyph=c=>glyphs[c]||glyphs["?"];
function rowsFor(cs){return [0,1,2].map(r=>cs.map(c=>glyph(c)[r]).join(""))}
function ansiColour(hex){return ESC+"[38;2;"+[1,3,5].map(n=>parseInt(hex.slice(n,n+2),16)).join(";")+"m"}
function rawText(){return rowsFor(chars).join("\n")+"\n"}
function ansiText(){
  return [0,1,2].map(r=>{
    let previous="", line="";
    chars.forEach((c,i)=>{if(colours[i]!==previous){line+=ansiColour(colours[i]);previous=colours[i]}line+=glyph(c)[r]});
    return line+(previous?ESC+"[0m":"");
  }).join("\n")+"\n";
}
function shellText(){return "printf '%b' '"+ansiText().replace(/\\/g,"\\\\").replace(/\x1b/g,"\\033").replace(/\n/g,"\\n").replace(/'/g,"'\\''")+"'\n"}
function exportText(){return format.value==="ansi"?ansiText():format.value==="shell"?shellText():rawText()}
function refreshExport(){
  // Show readable escape notation, while copying/downloading the real bytes.
  output.value=exportText().replace(/\x1b/g,"\\x1b");
  $("export-hint").textContent=format.value==="ansi"?"Preview shows \\x1b; copied and downloaded ANSI contains actual escape bytes.":format.value==="shell"?"Copy this command into a shell to print your coloured banner.":"Plain text contains just the original block characters and spaces.";
}
function render(){
  const rows=rowsFor(chars);
  const columns=Math.max(1,...rows.map(r=>r.length));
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
  const scale=Math.max(2,Math.min(12,Math.floor(available/columns)));
  canvas.style.width=(columns*scale)+"px";canvas.style.height=(6*scale)+"px";
  canvas.setAttribute("aria-label",chars.length?"Rendered Micro-Pak: "+chars.join(""):"Empty font specimen");
}
function groups(){
  if(scope.value==="char")return chars.map((c,i)=>({label:c===" "?"␣":c,indices:[i],name:"Character "+(i+1)+": "+(c===" "?"space":c)}));
  const result=[];let indices=[];
  function finish(){if(indices.length){result.push({label:indices.map(i=>chars[i]).join(""),indices,name:"Word "+(result.length+1)+": "+indices.map(i=>chars[i]).join("")});indices=[]}}
  chars.forEach((c,i)=>{if(/\s/.test(c))finish();else indices.push(i)});finish();return result;
}
function refreshTargets(){
  targets.replaceChildren();targets.hidden=scope.value==="all";
  $("apply").disabled=scope.value!=="all"&&!selected.size;
  $("colour-hint").textContent=scope.value==="all"?"Pick a colour and apply it to the whole banner.":"Tap one or more "+(scope.value==="word"?"words":"characters")+", then pick a colour and apply it.";
  if(targets.hidden)return;
  groups().forEach(({label,indices,name})=>{
    const b=document.createElement("button");b.type="button";b.className="target";b.textContent=label;b.setAttribute("aria-label",name);
    b.style.setProperty("--ink",colours[indices[0]]);
    b.setAttribute("aria-pressed",String(indices.every(i=>selected.has(i))));
    b.addEventListener("click",()=>{const remove=indices.every(i=>selected.has(i));indices.forEach(i=>remove?selected.delete(i):selected.add(i));refreshTargets()});
    targets.append(b);
  });
}
function refresh(){render();refreshTargets();refreshExport()}
function applyColour(){
  if(scope.value==="all"){defaultColour=picker.value;colours=chars.map(()=>defaultColour)}
  else selected.forEach(i=>{colours[i]=picker.value});
  refresh();
}
input.addEventListener("input",()=>{
  const next=Array.from(input.value);let head=0,tail=0;
  while(head<chars.length&&head<next.length&&chars[head]===next[head])head++;
  while(tail<chars.length-head&&tail<next.length-head&&chars[chars.length-1-tail]===next[next.length-1-tail])tail++;
  colours=[...colours.slice(0,head),...Array(next.length-head-tail).fill(defaultColour),...(tail?colours.slice(-tail):[])];
  chars=next;selected.clear();refresh();
});
scope.addEventListener("change",()=>{selected.clear();refreshTargets()});
$("apply").addEventListener("click",applyColour);
$("reset").addEventListener("click",()=>{picker.value=defaultColour=original;colours=chars.map(()=>original);selected.clear();refresh()});
const presets={"Lime":"#c9ff80","Mint":"#76e8b2","Ice blue":"#6ccaff","Violet":"#c59bff","Pink":"#f396ce","Amber":"#ffcb76","Coral":"#ff817e","White":"#eeeeee"};
Object.entries(presets).forEach(([name,hex])=>{
  const b=document.createElement("button");b.type="button";b.className="swatch";b.style.setProperty("--swatch",hex);b.title=name;b.setAttribute("aria-label",name);b.addEventListener("click",()=>{picker.value=hex;if(scope.value==="all"||selected.size)applyColour()});$("swatches").append(b);
});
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
refresh();
