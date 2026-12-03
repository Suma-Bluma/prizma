# Prizma

Česká studijní PWA s ilustrovanými tématy z devíti předmětů. Veřejný úvod vede k registraci nebo přihlášení a ke čtyřkrokovému připojení vlastního klíče Hack Club AI. Po připojení se otevře studijní plocha a textový chat.

Zápisy, výsledky a některé interakce se zatím opírají o ukázková učiva. Připojení účtu i běžná textová konverzace se obsluhují na serveru. Veřejný úvod funguje po prvním načtení i bez připojení.

Na Cloudflare Pages nastav výstupní adresář `public` bez sestavovacího příkazu. Pages zpracuje `public/_worker.js` jako serverový modul. Nastav vazby D1 `PRIZMA_ACCOUNTS` a `PRIZMA_VAULT` s odpovídajícími schématy a v nastavení tajných hodnot `PRIZMA_ROOT_SECRET` jako 32 náhodných bajtů v Base64. Změna této tajné hodnoty bez migrace zneplatní původní přihlašovací údaje a uložené klíče.
