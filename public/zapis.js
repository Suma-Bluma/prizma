// Výstup modelu je nedůvěryhodný. Značky vytváří výhradně tento vykreslovač.
(() => {
  const escape = value => String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  const inline = source => {
    let end = 0, output = "";
    for (const match of source.matchAll(/(`([^\x60\n]+)`|\*\*([^*\n]+)\*\*|==([^=\n]+)==|(?<!\*)\*([^*\n]+)\*(?!\*))/g)) {
      const tag = match[2] ? "code" : match[3] ? "strong" : match[4] ? "mark" : "em";
      output += escape(source.slice(end,match.index)) + '<'+tag+'>' + escape(match[2] || match[3] || match[4] || match[5]) + '</'+tag+'>';
      end = match.index + match[0].length;
    }
    return output + escape(source.slice(end));
  };
  const cells = line => line.trim().replace(/^\||\|$/g,"").split("|").map(cell=>cell.trim());
  const table = (headers,rows) => '<div class="pv-note-table" tabindex="0" role="region" aria-label="Tabulka"><table><thead><tr>' +
    headers.map(cell=>'<th scope="col">'+inline(cell)+'</th>').join("") + '</tr></thead><tbody>' +
    rows.map(row=>'<tr>'+row.map(cell=>'<td>'+inline(cell)+'</td>').join("")+'</tr>').join("") + '</tbody></table></div>';
  function chart(source) {
    let data;
    try { data = JSON.parse(source); } catch { return ""; }
    const short = (value,max) => typeof value === "string" && value.trim() && value.length <= max;
    if (!data || !["sloupce","spojnice"].includes(data.typ) || !short(data.nazev,85) ||
      !Array.isArray(data.popisky) || !Array.isArray(data.hodnoty) || data.popisky.length < 2 || data.popisky.length > 10 ||
      data.popisky.length !== data.hodnoty.length || !data.popisky.every(label=>short(label,40)) ||
      !data.hodnoty.every(value=>typeof value==="number" && Number.isFinite(value) && Math.abs(value)<=1e12)) return "";
    const {hodnoty:values,popisky:labels} = data;
    const unit = short(data.jednotka,18) ? data.jednotka : "";
    const number = new Intl.NumberFormat("cs-CZ",{maximumSignificantDigits:6});
    const show = value => number.format(value) + (unit ? " "+unit : "");
    const min = Math.min(0,...values), max = Math.max(0,...values);
    const range = max-min || 1, high = max || (min===0 ? 1 : 0);
    const width = Math.max(450,labels.length*78+65), slot = (width-70)/labels.length;
    const x = index => Math.round(54+(index+.5)*slot);
    const y = value => Math.round(20+(high-value)*135/range);
    const axes = [...new Set([high,0,min])].map(value=>'<path d="M53 '+y(value)+'H'+(width-12)+'"/>' +
      '<text x="46" y="'+(y(value)+4)+'" text-anchor="end">'+escape(number.format(value))+'</text>').join("");
    const marks = values.map((value,index)=>{
      const label = escape(labels[index]+": "+show(value));
      const mark = data.typ === "sloupce" ?
        '<rect x="'+(x(index)-15)+'" y="'+Math.min(y(value),y(0))+'" width="30" height="'+Math.max(1,Math.abs(y(value)-y(0)))+'" rx="3">' :
        '<circle cx="'+x(index)+'" cy="'+y(value)+'" r="4">';
      return '<g class="pv-point" role="button" tabindex="0" aria-label="'+label+'" data-value="'+label+'">' +
        '<rect class="pv-point-hit" x="'+Math.round(x(index)-slot/2)+'" y="12" width="'+Math.floor(slot)+'" height="160"/>' +
        mark+'<title>'+label+'</title>'+ (data.typ === "sloupce" ? '</rect>' : '</circle>') + '</g>' +
        '<text x="'+x(index)+'" y="185" text-anchor="middle">'+escape(labels[index].length>11?labels[index].slice(0,10)+"…":labels[index])+'</text>';
    }).join("");
    const line = data.typ === "spojnice" ?
      '<polyline points="'+values.map((value,index)=>x(index)+","+y(value)).join(" ")+'"/>' : "";
    return '<figure class="pv-note-chart"><figcaption>'+escape(data.nazev)+(unit?' <small>'+escape(unit)+'</small>':'')+'</figcaption>' +
      '<div class="pv-note-plot"><svg viewBox="0 0 '+width+' 204" role="group" aria-label="'+escape(data.nazev)+
      '"><g class="pv-note-axis">'+axes+'</g><g class="pv-note-marks">'+line+marks+'</g></svg></div>' +
      '<output class="pv-point-value" aria-live="polite">Vyber bod nebo sloupec.</output><details><summary>Hodnoty grafu</summary>'+table(["Položka",unit ? "Hodnota ("+unit+")" : "Hodnota"],
        labels.map((label,index)=>[label,number.format(values[index])]))+'</details></figure>';
  }
  function illustration(source) {
    let data;
    try { data = JSON.parse(source); } catch { return ""; }
    if (typeof data?.nazev === "string" && /chromozom/i.test(data.nazev)) {
      return webImage(JSON.stringify({dotaz:"chromosome",nazev:data.nazev}));
    }
    if (!data || !["dna","atom","molecule","circuit","triangle","fraction","cell","leaf","capital","map"].includes(data.motiv) ||
      typeof data.nazev !== "string" || !data.nazev.trim() || data.nazev.length > 100) return "";
    return '<figure class="pv-note-illustration">' +
      window.prizmaIllustration({kind:data.motiv,title:data.nazev,term:""},escape) +
      '<figcaption>'+escape(data.nazev)+'</figcaption></figure>';
  }
  function webImage(source) {
    let data;
    try { data = JSON.parse(source); } catch { return ""; }
    if (typeof data?.dotaz !== "string" || !/^[\p{L}\p{M}\d][\p{L}\p{M}\d .-]{1,79}$/u.test(data.dotaz)) return "";
    const title = typeof data.nazev === "string" ? data.nazev.slice(0,100) : data.dotaz;
    return '<figure class="pv-note-illustration pv-web-image" data-lookup="'+escape(data.dotaz)+'">' +
      '<figcaption>'+escape(title)+'</figcaption><p role="status">Hledám obrázek na Wikimedia Commons…</p></figure>';
  }
  function imageRecord(source) {
    try {
      const data = JSON.parse(source);
      if (!data || typeof data !== "object") return "";
      if (Object.hasOwn(data,"dotaz")) return "foto";
      if (Object.hasOwn(data,"motiv")) return "obrazek";
    } catch {}
    return "";
  }
  function renderImage(type,source) {
    return type === "foto" ? webImage(source) || '<p>Obrázek se nepodařilo vyhledat.</p>' :
      illustration(source) || '<p>Pro tento motiv zatím není k dispozici schéma.</p>';
  }
  const imageCache = new Map();
  let observer;
  window.prizmaLoadImages = function (area) {
    observer?.disconnect();
    observer = new IntersectionObserver(entries=>{
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        void loadImage(entry.target);
      }
    },{root:area,rootMargin:"160px"});
    area.querySelectorAll("[data-lookup]").forEach(node=>observer.observe(node));
  };
  async function loadImage(figure) {
    const query = figure.dataset.lookup;
    if (imageCache.size >= 50) imageCache.delete(imageCache.keys().next().value);
    if (!imageCache.has(query)) imageCache.set(query,fetch("./api/image-search",{
      method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({query})
    }).then(async response=>({ok:response.ok,...await response.json()})).catch(()=>({ok:false})));
    const data = await imageCache.get(query);
    if (!figure.isConnected) return;
    const status = figure.querySelector("[role=status]");
    if (!data.ok) {
      imageCache.delete(query);
      status.textContent = data.error || "Obrázek se nepodařilo načíst.";
      return;
    }
    const image = document.createElement("img");
    image.alt = data.title.replace(/\.[a-z]+$/i,"").replace(/_/g," ");
    image.referrerPolicy = "no-referrer";
    image.decoding = "async";
    const link = document.createElement("a");
    link.href = data.source;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Wikimedia Commons · " + data.license;
    image.addEventListener("error",()=>{image.replaceWith(document.createTextNode("Náhled se nenačetl. Obrázek můžeš otevřít u zdroje."));},{once:true});
    image.src = data.image;
    status.replaceWith(image,link);
    if (data.author) {
      const author = document.createElement("small");
      author.textContent = data.author;
      figure.append(author);
    }
  }
  function selectPoint(event) {
    const point = event.target.closest(".pv-point");
    if (!point || (event.type === "keydown" && !["Enter"," "].includes(event.key))) return;
    if (event.type === "keydown") event.preventDefault();
    const figure = point.closest("figure");
    figure.querySelector(".pv-point[data-active]")?.removeAttribute("data-active");
    point.setAttribute("data-active","");
    figure.querySelector("output").textContent = point.dataset.value;
  }
  for (const type of ["click","keydown","focusin","pointerover"]) document.addEventListener(type,selectPoint);
  window.prizmaRich = function (value) {
    const lines = String(value ?? "").replace(/\r\n?/g,"\n").split("\n");
    const out = [];
    for (let i=0;i<lines.length;i++) {
      const line = lines[i];
      if (!line.trim()) continue;
      const fence = line.trim().match(/^(\x60{3,}|~{3,})\s*([\w-]*)\s*$/);
      if (fence) {
        const content = [];
        const closing = new RegExp("^\\s*" + fence[1][0] + "{" + fence[1].length + ",}\\s*$");
        while (++i<lines.length && !closing.test(lines[i])) content.push(lines[i]);
        const source = content.join("\n");
        const label = fence[2].toLowerCase();
        const imageType = imageRecord(source) || (["foto","obrazek"].includes(label) ? label : "");
        if (imageType) out.push(renderImage(imageType,source));
        else out.push((label==="graf" && chart(source)) || '<pre><code>'+escape(source)+'</code></pre>');
        continue;
      }
      const standalone = line.trim().replace(/^\x60([^\x60]+)\x60$/,"$1");
      const imageType = standalone.startsWith("{") ? imageRecord(standalone) : "";
      if (imageType) { out.push(renderImage(imageType,standalone)); continue; }
      if (line.includes("|") && /^\s*\|?\s*:?-{3,}/.test(lines[i+1] || "")) {
        const headers = cells(line), separator = cells(lines[i+1]);
        if (headers.length > 1 && headers.length === separator.length && separator.every(cell=>/^:?-{3,}:?$/.test(cell))) {
          const rows = [];
          i++;
          while (lines[i+1]?.includes("|") && cells(lines[i+1]).length === headers.length) rows.push(cells(lines[++i]));
          out.push(table(headers,rows));
          continue;
        }
      }
      const heading = line.match(/^\s*(#{1,6})\s+(.+)$/);
      const item = line.match(/^\s*([-*+]|\d+\.)\s+(.+)$/);
      if (heading) {
        const level = Math.min(4,heading[1].length+1);
        out.push('<h'+level+'>'+inline(heading[2])+'</h'+level+'>');
      } else if (item) {
        const ordered = /^\d/.test(item[1]), tag = ordered ? "ol" : "ul";
        const entries = [item[2]];
        const pattern = ordered ? /^\s*\d+\.\s+(.+)$/ : /^\s*[-*+]\s+(.+)$/;
        while (pattern.test(lines[i+1] || "")) entries.push(lines[++i].match(pattern)[1]);
        out.push('<'+tag+'>'+entries.map(entry=>'<li>'+inline(entry)+'</li>').join("")+'</'+tag+'>');
      } else if (/^\s*>/.test(line)) {
        const quote = [line.replace(/^\s*> ?/,"")];
        while (/^\s*>/.test(lines[i+1] || "")) quote.push(lines[++i].replace(/^\s*> ?/,""));
        out.push('<blockquote>'+quote.map(inline).join("<br>")+'</blockquote>');
      } else {
        const paragraph = [line];
        while (lines[i+1]?.trim() && !/^\s*(?:\x60{3}|~{3}|\x60?\{|#{1,6}\s|[-*+]\s|\d+\.\s|>)/.test(lines[i+1]) &&
          !(lines[i+1].includes("|") && /^\s*\|?\s*:?-{3,}/.test(lines[i+2] || ""))) paragraph.push(lines[++i]);
        out.push('<p>'+paragraph.map(inline).join("<br>")+'</p>');
      }
    }
    return out.join("");
  };
})();
