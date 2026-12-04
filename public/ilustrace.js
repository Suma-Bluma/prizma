// Jednoduchá výuková schémata. Obsah a popisky jsou součástí webu i offline.
window.prizmaIllustration = function (topic, escapeText) {
  const subjectMotifs = ["writing","math","speech","circuit","civic","leaf","history","molecule","speech"];
  if (topic.kind === "cover") {
    return window.prizmaIllustration({...topic,kind:subjectMotifs[topic.subject] || "writing",generic:true},escapeText);
  }
  const drawing = {
    dna: `<g stroke-width="1.5" opacity=".58" stroke="currentColor">
      <path d="M37 37v48m19-51v54m19-45v36m38-33v30m19-43v56m19-49v42m38-39v36m19-46v55m19-48v42m38-41v40m19-48v56"/>
      </g><g fill="none" stroke-width="4" stroke-linecap="round">
      <path stroke="currentColor" d="M24 61C44 24 61 24 81 61S118 98 138 61 175 24 195 61 232 98 252 61 289 24 302 51"/>
      <path stroke="currentColor" opacity=".65" d="M24 61C44 98 61 98 81 61S118 24 138 61 175 98 195 61 232 24 252 61 289 98 302 71"/>
      </g><text x="160" y="115" class="topic-svg-label" text-anchor="middle">Páry bází · A–T a C–G</text>`,
    capital: `<g class="topic-orbit"><rect x="41" y="21" width="238" height="90" rx="16"/><path d="M160 35v62M59 85h80m42 0h80"/></g>
      <g class="topic-svg-form"><text x="101" y="73" style="font-size:45px">A</text><text x="219" y="73" style="font-size:45px">a</text></g>
      <g class="topic-svg-label" text-anchor="middle"><text x="101" y="103">Praha</text><text x="219" y="103">město</text></g>`,
    writing: `<g class="topic-stroke"><rect x="84" y="24" width="106" height="87" rx="10"/><path d="M105 48h58m-58 17h42m-42 17h29m42 2 47-49 10 10-48 49-14 4z"/></g>`,
    math: `<g class="topic-orbit"><rect x="49" y="29" width="222" height="74" rx="14"/><path d="M121 39v54m79-54v54"/></g>
      <g class="topic-svg-form"><text x="84" y="75">+</text><text x="160" y="75">x²</text><text x="235" y="75">=</text></g>`,
    fraction: `<g class="topic-orbit"><circle cx="105" cy="65" r="37"/><path d="M105 28v74m-37-37h74"/></g>
      <path d="M105 65V28a37 37 0 0 1 37 37z" class="topic-fill" opacity=".7"/><text x="209" y="74" class="topic-svg-form">¼</text>`,
    speech: `<g class="topic-stroke"><path d="M58 31h133v43h-81L89 92V74H58zm83 53h65l23 18V84h32V43h-58M80 49h80M80 61h49"/></g>`,
    civic: `<g class="topic-stroke"><path d="M81 101h158m-139 0V57m40 44V57m40 44V57m40 44V57M81 55l79-32 79 32z"/></g>`,
    cell: `<path class="topic-orbit" d="M82 61c0-34 74-44 115-27 53 21 45 63-10 73-43 8-105-11-105-46z"/>
      <circle cx="160" cy="66" r="21" class="topic-stroke"/><circle cx="160" cy="66" r="6" class="topic-fill"/><path d="M109 64q14-19 22-4m62 28q10-11 20-9" class="topic-stroke"/>`,
    leaf: `<g class="topic-stroke"><path d="M94 94c-16-48 25-71 121-64-15 52-59 80-121 64zm-11 13 98-59m-58 36 2-23m23 10 28 3"/></g>`,
    history: `<g class="topic-stroke"><path d="M108 22h104m-104 88h104m-91-88c0 26 21 33 39 44-18 10-39 18-39 44m78-88c0 26-21 33-39 44 18 10 39 18 39 44m-58-13 19-16 19 16z"/></g>`,
    map: `<g class="topic-stroke"><path d="m65 36 62-13 65 15 63-13v72l-63 13-65-15-62 13zm62-13v72m65-57v72"/><path d="M89 76q31-38 69-12t68-11" stroke-dasharray="4 6"/></g>`,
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
  const label = topic.generic ? "Ilustrace předmětu" : topic.kind === "atom" ? "Schéma atomu s označeným protonem, neutronem a elektronem" : "Schéma: " + topic.title;
  return '<svg viewBox="0 0 320 132" class="topic-illustration" role="img" aria-label="' + escapeText(label) + '">' + drawing + '</svg>';
};
