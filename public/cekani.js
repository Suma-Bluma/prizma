// Každý předmět má dvě fáze kresby. Obě jsou dekorativní a běží jen při čekání.
(() => {
  const motifs = [
    ['','<path d="m18 39 9-23 9 23m-15-7h12m7 7V26m0 7c1-8 9-10 9-1 0 7-6 10-9 5"/>','<path d="M17 23h29M17 31h22M17 39h12m9 0 3 3 7-8"/>'],
    ['Zlomky a graf','<path d="M24 24h7m-3-7v7m-7 6h22m-17 7c4-5 9 1 4 5l-4 4h7m4-22h5"/>','<path d="M19 18v26h29M22 39l7-9 7 3 10-12"/><circle cx="46" cy="21" r="2"/>'],
    ['Německá slovíčka','<path d="M17 21h30v20H32l-7 6v-6h-8z"/><path d="m24 35 5-9 5 9m-8-3h6m7-5v7"/>','<path d="M20 24h25v18H34l-6 5v-5h-8zM27 29h11m-11 5h8"/><circle cx="40" cy="34" r="1"/>'],
    ['Dráha a vlnění','<ellipse cx="32" cy="32" rx="18" ry="8" transform="rotate(-27 32 32)"/><circle cx="32" cy="32" r="4"/><circle cx="45" cy="23" r="2"/>','<path d="M13 33h38M14 33q4 0 7-8t7 0 8 15 7-7 7 0"/>'],
    ['Váhy a dohoda','<path d="M32 17v29m-9 1h18m-23-23h28m-25 0-5 11h10zm22 0-5 11h10z"/><circle cx="32" cy="20" r="3"/>','<path d="M17 28h10l4-4 7 3h9v12h-8l-5 4-9-6h-8zm10 0 6 6 4-3"/>'],
    ['List a buňka','<path d="M20 43c-6-16 7-23 24-23 0 17-11 28-24 23zm0 0 16-14m-9 7v-6"/><path d="m20 43-3 5"/>','<path d="M45 21c7 5 7 18-1 24-7 6-21 4-26-2-7-8-4-20 3-24 8-5 17-4 24 2z"/><circle cx="31" cy="32" r="5"/><path d="M39 39h4m-21-9 3-3"/>'],
    ['Přesýpací hodiny a časová osa','<path d="M20 17h24m-24 30h24M23 17v5c0 5 9 7 9 10s-9 5-9 10v5m18-30v5c0 5-9 7-9 10s9 5 9 10v5m-13-5 4-4 4 4"/>','<path d="M15 37h34m-27-12v5m10-11v11m10-5v5"/><circle cx="22" cy="37" r="3"/><circle cx="32" cy="37" r="3"/><circle cx="42" cy="37" r="3"/>'],
    ['Baňka a molekula','<path d="M27 16h10m-8 0v12L18 43a3 3 0 0 0 3 4h22a3 3 0 0 0 3-4L35 28V16"/><path class="pv-liquid" d="M23 39q5-4 10-1t9 0"/><circle class="pv-bubble" cx="30" cy="36" r="1.5"/><circle class="pv-bubble pv-bubble-late" cx="36" cy="40" r="1.5"/>','<path d="m28 30-7-8m15 7 7-8m-11 16v8"/><circle cx="32" cy="33" r="6"/><circle cx="18" cy="18" r="4"/><circle cx="46" cy="18" r="4"/><circle cx="32" cy="49" r="4"/>'],
    ['Anglický rozhovor','<path d="M17 20h30v21H33l-7 6v-6h-9zM24 28h15m-15 6h9"/><path d="M44 44h5V28"/>','<path d="M17 20h21v15H28l-6 5v-5h-5zm17 19h8l6 5v-5h3V27h-9"/><circle cx="23" cy="28" r="1"/><circle cx="28" cy="28" r="1"/><circle cx="33" cy="28" r="1"/>']
  ];
  const prism = '<path d="m32 16 15 28H17zM17 44l15-10 15 10m-15-28v18"/>';
  window.prizmaWaiting = function (subject, style, intensity) {
    if (style === "text") return "";
    const [, first, second] = motifs[subject];
    const phases = style === "subject" ? '<g class="pv-phase pv-phase-first">' + first +
      '</g><g class="pv-phase pv-phase-second">' + second + '</g>' : style === "prism" ? prism : "";
    return '<span class="pv-loader" data-style="' + style + '" data-intensity="' + intensity + '" aria-hidden="true">' +
      '<svg viewBox="0 0 64 64" focusable="false"><circle class="pv-loader-track" cx="32" cy="32" r="29"/>' +
      '<circle class="pv-loader-orbit" cx="32" cy="32" r="29"/><circle class="pv-loader-orbit pv-loader-secondary" cx="32" cy="32" r="25"/>' +
      '<g class="pv-loader-motif">' + phases + '</g></svg></span>';
  };
  window.prizmaWaitingMotif = subject => motifs[subject][0];
})();
