// Jednoduchá výuková schémata. Obsah a popisky jsou součástí webu i offline.
window.prizmaIllustration = function (topic, escapeText) {
  if (topic.kind === "cover") {
    const seed = Array.from(topic.title).reduce((hash,letter)=>Math.imul(hash,31)+letter.codePointAt(0),0) >>> 0;
    const angle = seed % 50 - 25;
    const initials = topic.title.split(/\s+/).slice(0,2).map(word=>Array.from(word)[0]).join("").toLocaleUpperCase("cs");
    const stars = Array.from({length:6},(_,index)=>{
      const shift = Math.imul(seed+index,2654435761) >>> 0;
      return '<circle cx="' + (26+shift%270) + '" cy="' + (18+(shift>>>9)%96) + '" r="' + (2+shift%4) + '"/>';
    }).join("");
    return '<svg viewBox="0 0 320 132" class="topic-illustration" aria-hidden="true">' +
      '<g class="topic-fill" opacity=".34">' + stars + '</g><g class="topic-orbit" transform="rotate(' + angle +
      ' 160 66)"><ellipse cx="160" cy="66" rx="100" ry="33"/><ellipse cx="160" cy="66" rx="78" ry="50"/></g>' +
      '<rect class="topic-stroke topic-matte" x="125" y="34" width="70" height="64" rx="14"/>' +
      '<text class="topic-svg-form" x="160" y="76">' + escapeText(initials) + '</text></svg>';
  }
  const drawing = {
    atom: `<g class="topic-orbit">
      <ellipse cx="145" cy="68" rx="66" ry="31"/>
      <ellipse cx="145" cy="68" rx="66" ry="31" transform="rotate(58 145 68)"/>
      <ellipse cx="145" cy="68" rx="66" ry="31" transform="rotate(-58 145 68)"/>
    </g>
    <circle cx="138" cy="64" r="13" fill="#ef5268"/><circle cx="153" cy="74" r="12" fill="#a892ff"/>
    <circle cx="83" cy="59" r="7" fill="#48dcff"/><circle cx="202" cy="54" r="6" fill="#48dcff"/>
    <g class="topic-leader"><path d="M132 61 96 24H36"/><path d="M161 76 209 95h51"/><path d="M202 54 230 29h45"/></g>
    <g class="topic-svg-label"><text x="36" y="19">Proton</text><text x="219" y="113">Neutron</text><text x="229" y="23">Elektron</text></g>`,
    periodic: `<g class="topic-orbit"><rect x="44" y="36" width="64" height="62" rx="9"/><rect x="128" y="36" width="64" height="62" rx="9"/><rect x="212" y="36" width="64" height="62" rx="9"/></g>
      <g class="topic-svg-label"><text x="58" y="55">6</text><text x="143" y="55">8</text><text x="225" y="55">11</text></g>
      <g class="topic-svg-form"><text x="76" y="83">C</text><text x="160" y="83">O</text><text x="244" y="83">Na</text></g>`,
    molecule: `<g class="topic-stroke"><path d="m88 88 71-52 72 52"/></g><g class="topic-fill">
      <circle cx="159" cy="36" r="23"/><circle cx="88" cy="88" r="17"/><circle cx="231" cy="88" r="17"/></g>`,
    ph: `<rect x="36" y="59" width="248" height="18" rx="9" fill="url(#ph-scale)"/>
      <defs><linearGradient id="ph-scale"><stop stop-color="#f26363"/><stop offset=".5" stop-color="#78cf85"/><stop offset="1" stop-color="#6285ec"/></linearGradient></defs>
      <g class="topic-svg-label"><text x="36" y="97">Kyselé</text><text x="130" y="97">Neutrální</text><text x="235" y="97">Zásadité</text></g>`,
    reaction: `<g class="topic-stroke"><path d="M138 70h40m-11-8 11 8-11 8"/></g>
      <g class="topic-svg-form"><text x="81" y="77">HCl</text><text x="239" y="77">NaCl</text></g>`,
    triangle: `<g class="topic-stroke"><path d="M89 26v81h146zM90 91h16v16"/></g>
      <g class="topic-svg-label"><text x="71" y="70">a</text><text x="156" y="124">b</text><text x="166" y="56">c</text></g>`,
    graph: `<g class="topic-orbit"><path d="M64 25v82h194M66 85h178M66 60h178M66 35h178"/></g>
      <path d="m72 101 47-20 41-28 43-14 40-19" class="topic-stroke"/><g class="topic-fill">
      <circle cx="119" cy="81" r="4"/><circle cx="160" cy="53" r="4"/><circle cx="203" cy="39" r="4"/><circle cx="243" cy="20" r="4"/></g>`,
    cube: `<g class="topic-stroke"><path d="m160 18 74 31v51l-74 25-74-25V49zm0 107V74m-74-25 74 25 74-25"/></g>`,
    dice: `<rect x="111" y="20" width="98" height="92" rx="18" class="topic-stroke"/>
      <g class="topic-fill"><circle cx="135" cy="43" r="6"/><circle cx="184" cy="43" r="6"/>
      <circle cx="135" cy="66" r="6"/><circle cx="184" cy="66" r="6"/>
      <circle cx="135" cy="89" r="6"/><circle cx="184" cy="89" r="6"/></g>`,
    circuit: `<path d="M86 46h148v55H86zM149 27v37m20-30v21" class="topic-stroke"/>
      <circle cx="160" cy="101" r="17" class="topic-stroke topic-matte"/><path d="m149 90 22 22m0-22-22 22" class="topic-stroke"/>`,
    wave: `<path d="M32 68h256" class="topic-orbit"/><path d="M35 68q21-82 42 0t42 0t42 0t42 0t42 0t42 0" class="topic-stroke"/>`,
    timeline: `<path d="M34 94h252" class="topic-orbit"/><g class="topic-fill"><circle cx="56" cy="94" r="4"/>
      <circle cx="160" cy="94" r="7"/><circle cx="264" cy="94" r="4"/></g>
      <text x="160" y="71" class="topic-svg-form">${escapeText(topic.term)}</text>`
  }[topic.kind];
  if (!drawing) {
    return '<div class="topic-concept" aria-hidden="true"><span>' + escapeText(topic.term) + '</span></div>';
  }
  const label = topic.kind === "atom" ? "Schéma atomu s označeným protonem, neutronem a elektronem" : "Schéma: " + topic.title;
  return '<svg viewBox="0 0 320 132" class="topic-illustration" role="img" aria-label="' + escapeText(label) + '">' + drawing + '</svg>';
};
