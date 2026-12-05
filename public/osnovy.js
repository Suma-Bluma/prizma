"use strict";

// Vlastní studijní cíle odvozené z okruhů 2. stupně RVP ZV 2023, kap. 5.
// Identifikátory uchováváme v uložených tématech. Pořadí cílů určuje uložené odškrtnutí.
window.prizmaCurriculum = {
  source:"https://www.edu.cz/wp-content/uploads/2023/07/RVP_ZV_2023_cista_verze.pdf",
  subjects:{
    "Čeština":[
      ["pravopis","Pravopis a velká písmena","Zdůvodním pravopis i/y v koncovkách, například u shody přísudku s podmětem.","Rozhodnu, kde psát velké písmeno, a opravím chyby ve větě."],
      ["tvaroslovi","Slovní druhy a tvary slov","Určím slovní druh podle jeho funkce ve větě.","Vytvořím spisovný tvar jména nebo slovesa a použiju ho ve větě."],
      ["stavba-slov","Stavba slov a slovní zásoba","Rozliším kořen, předponu, příponu a koncovku na příkladu.","Vysvětlím, jak vzniklo nové slovo, a rozliším jeho význam v různých větách."],
      ["skladba","Věta jednoduchá a souvětí","Najdu základní větné členy a poznám, jak spolu souvisejí.","Rozdělím souvětí na věty a zdůvodním čárky v běžných případech."],
      ["sloh","Sloh a práce s informacemi","Najdu hlavní myšlenku a odliším tvrzení od názoru.","Napíšu srozumitelný text podle účelu a sestavím k němu osnovu."],
      ["literatura","Čtení a rozbor literatury","Převyprávím děj a vlastními slovy vysvětlím hlavní myšlenku ukázky.","Popíšu, jak při čtení působí vypravěč, stavba nebo jazyk, a ukážu příklad v textu."]
    ],
    "Matika":[
      ["cisla","Zlomky, desetinná čísla a mocniny","Počítám s celými čísly, zlomky i desetinnými čísly a zkontroluju odhad výsledku.","Vypočtu druhou mocninu a druhou odmocninu v jednoduchých příkladech."],
      ["procenta","Poměr, měřítko a procenta","Použiju poměr nebo měřítko plánu při řešení úlohy.","Vypočtu procentovou část, základ nebo počet procent a vysvětlím výsledek."],
      ["algebra","Výrazy, rovnice a soustavy","Dosadím do výrazu nebo upravím jednoduchý mnohočlen.","Popíšu slovní úlohu rovnicí nebo soustavou a ověřím řešení dosazením."],
      ["grafy","Data, grafy a funkce","Vyčtu hodnoty z tabulky nebo grafu a porovnám je.","Rozpoznám přímou a nepřímou úměrnost a znázorním závislost."],
      ["trojuhelniky","Geometrie v rovině","Použiju Pythagorovu větu v pravoúhlém trojúhelníku a zdůvodním postup.","Poznám shodné nebo podobné trojúhelníky a použiju to při výpočtu nebo konstrukci."],
      ["telesa","Tělesa, povrch a objem","Podle obrázku nebo sítě poznám základní těleso a popíšu jeho vlastnosti.","Vypočtu povrch nebo objem a použiju správné jednotky."]
    ],
    "Němčina":[
      ["predstaveni","Představení a krátký rozhovor","Pozdravím, představím se a položím jednoduchou otázku druhému člověku.","Odpovím na základní otázky o rodině, škole nebo zájmech."],
      ["pokyny","Poslech a jednoduché pokyny","Zareaguju na pomalu vyslovený pokyn nebo otázku.","V krátkém rozhovoru zachytím základní údaje, třeba místo nebo čas."],
      ["rodina-skola","Rodina, škola a volný čas","Jednoduchými větami popíšu běžný den nebo svoje zájmy.","Řeknu, jaké mám školní předměty a co po škole dělám."],
      ["mesto","Město, nákupy a orientace","Najdu potřebný údaj na ceduli, v jízdním řádu nebo na cenovce.","Zeptám se, kde něco je nebo kolik to stojí, a porozumím jednoduché odpovědi."],
      ["cteni","Čtení krátkých textů","Najdu konkrétní informaci v krátké zprávě nebo pozvánce.","Vlastními slovy řeknu, o čem jednoduchý text je."],
      ["psani","Formulář, zpráva a pozvánka","Vyplním ukázkový formulář se smyšlenými údaji.","Napíšu jednoduchou zprávu nebo stručně odpovím na pozvánku."]
    ],
    "Fyzika":[
      ["mery","Veličiny, měření a hustota","Zvolím vhodné měřidlo a zapíšu hodnotu s jednotkou.","Z hmotnosti a objemu určím hustotu a vysvětlím, co znamená."],
      ["pohyb","Pohyb, síly a tlak","Spočítám rychlost, dráhu nebo čas rovnoměrného pohybu.","Na příkladu popíšu účinek síly a vysvětlím, jak plocha ovlivní tlak."],
      ["energie","Práce, výkon a přeměny energie","Vysvětlím rozdíl mezi prací a výkonem v jednoduché situaci.","Popíšu, na jakou formu se energie v daném ději přemění."],
      ["obvody","Elektrické obvody a magnetismus","Přečtu jednoduché schéma a rozliším sériové a paralelní zapojení.","Vysvětlím rozdíl mezi proudem a napětím a popíšu princip elektromagnetu."],
      ["vlny","Zvuk a světlo","Popíšu vznik, šíření a odraz zvuku na běžných příkladech.","Nakreslím odraz světla od zrcadla a vysvětlím, kdy nastane lom."],
      ["vesmir","Sluneční soustava a gravitace","Vysvětlím, proč planety obíhají kolem Slunce.","Pomocí jednoduchého nákresu vysvětlím fáze Měsíce."]
    ],
    "Občanka":[
      ["spolecnost","Soužití, pravidla a média","Navrhnu způsob řešení neshody, který respektuje obě strany.","Rozpoznám příklad manipulace v reklamě nebo ve sdělení a vysvětlím svůj úsudek."],
      ["stat","Český stát, demokracie a volby","Rozliším úkol zákonodárné, výkonné a soudní moci na příkladech z ČR.","Vysvětlím smysl voleb a uvedu, kdy věc řeší obec a kdy stát."],
      ["prava","Lidská práva a právo v běžném životě","Na situaci ze života vysvětlím, které právo je důležité a jak se ho lze domoci.","Popíšu, jak funguje reklamace, a rozliším příklad přestupku a trestného činu."],
      ["rozpocet","Rozpočet, platby a banky","Sestavím jednoduchý smyšlený rozpočet s příjmy a výdaji.","Vysvětlím rozdíl mezi debetní a kreditní kartou a co znamená úrok."],
      ["trh","Trh, ceny a inflace","Vysvětlím pohyb ceny pomocí nabídky a poptávky.","Popíšu, jak inflace mění, co si za stejnou částku koupím."],
      ["eu","Evropská unie a globální témata","Uvedu příklad, jak členství ČR v EU ovlivňuje běžný život.","Popíšu vybraný globální problém a jeho možný dopad na místo, kde žiju."]
    ],
    "Přírodopis":[
      ["bunka","Stavba buňky a projevy života","Popíšu vybrané části rostlinné a živočišné buňky a jejich funkci.","Vysvětlím základní projevy života na příkladu organismu."],
      ["rostliny","Rostliny, houby a živočichové","Podle znaků zařadím běžného zástupce rostlin nebo živočichů a vysvětlím volbu.","Vysvětlím význam fotosyntézy a popíšu úlohu hub v přírodě."],
      ["clovek","Lidské tělo a zdraví","Vysvětlím funkci vybrané orgánové soustavy a její spojení s další.","Na běžném příkladu popíšu, jak přispět k prevenci onemocnění."],
      ["dedicnost","Rozmnožování a dědičnost","Porovnám pohlavní a nepohlavní rozmnožování na běžných příkladech.","Vysvětlím dědičnost znaku a odliším vliv dědičnosti od vlivu prostředí."],
      ["geologie","Horniny, nerosty a geologické děje","Rozliším horninu a nerost a podle znaků s určovací pomůckou poznám běžné příklady.","Popíšu oběh hornin a uvedu příklad vnitřního i vnějšího geologického děje."],
      ["ekologie","Ekosystémy a ochrana přírody","Rozliším živé a neživé složky ekosystému a sestavím potravní řetězec.","Zhodnotím konkrétní kladný i záporný vliv člověka na přírodu."]
    ],
    "Dějepis":[
      ["prameny","Historické prameny, pravěk a starověk","Zařadím události na časovou osu a porovnám, co zjistím z různých pramenů.","Vysvětlím přechod k zemědělství a uvedu přínos některé starověké civilizace."],
      ["stredovek","Středověká společnost a české země","Popíšu role významných skupin středověké společnosti.","Zařadím počátky a vývoj českého státu do evropských souvislostí."],
      ["novovek","Raný novověk a osvícenství","Vysvětlím důsledek zámořských objevů nebo reformace na historickém příkladu.","Popíšu, jak osvícenské myšlenky ovlivnily proměny společnosti."],
      ["prumysl","Průmyslová revoluce a 19. století","Vysvětlím, jak industrializace změnila práci, dopravu a život ve městech.","Propojím proměny české společnosti s událostmi v Evropě 19. století."],
      ["valky","Světové války a meziválečná doba","Seřadím hlavní události a vysvětlím vybrané příčiny a důsledky světových válek.","Vysvětlím vznik Československa a historické souvislosti nástupu nacismu a holokaustu."],
      ["povalecne","Studená válka a Československo po roce 1945","Vysvětlím, proč se svět po druhé světové válce rozdělil do soupeřících bloků.","Zařadím roky 1948, 1968 a 1989 a vysvětlím jejich význam pro Československo."]
    ],
    "Chemie":[
      ["latky","Vlastnosti látek a směsi","Rozliším čistou látku, různorodou směs a roztok.","Vyberu způsob oddělení složek běžné směsi a vysvětlím třeba filtraci."],
      ["atomy","Stavba atomu a periodická tabulka","Rozliším atom, molekulu, prvek a sloučeninu na příkladech.","Podle protonového čísla určím počet protonů a v tabulce rozpoznám kov a nekov."],
      ["rovnice","Chemické reakce a rovnice","Určím výchozí látky a produkty v jednoduché rovnici.","Vyčíslím jednoduchou rovnici a vysvětlím zachování počtu atomů."],
      ["ph","Kyseliny, hydroxidy, soli a pH","Ze stupnice pH určím, zda je roztok kyselý, neutrální nebo zásaditý.","Vysvětlím neutralizaci a uvedu, kde se využívá."],
      ["organika","Uhlovodíky a organické látky","Rozpoznám jednoduché uhlovodíky a uvedu příklad využití.","Rozliším hlavní skupiny živin a uvedu jejich běžné zdroje."],
      ["praxe","Chemie v domácnosti a životní prostředí","Vysvětlím význam běžných výstražných symbolů a bezpečného zacházení s přípravky.","Uvedu příklady užitku i dopadů plastů nebo paliv na životní prostředí."]
    ],
    "Angličtina":[
      ["rozhovor","Běžná konverzace","Zeptám se na informaci a srozumitelně odpovím v krátkém rozhovoru.","Popíšu školu, volný čas nebo místo, které znám."],
      ["poslech","Poslech a hlavní sdělení","Rozpoznám hlavní téma krátké a zřetelně vyslovené nahrávky.","Zachytím požadovaný údaj, například čas, místo nebo cenu."],
      ["minulost","Vyprávění a popis událostí","Převyprávím jednoduchý příběh nebo zážitek v srozumitelném pořadí.","Použiju běžná slovesa v minulém čase k popisu toho, co se stalo."],
      ["cteni","Čtení zpráv, inzerátů a článků","Najdu potřebný údaj v jednoduchém inzerátu, programu nebo zprávě.","Stručně vysvětlím hlavní myšlenku krátkého textu."],
      ["psani","E-mail, formulář a krátký text","Napíšu krátký e-mail nebo odpovím na pozvánku.","Vyplním ukázkový formulář a sepíšu krátký souvislý popis."],
      ["situace","Cestování a každodenní situace","Zeptám se na cestu nebo si něco objednám a ověřím si, že jsem rozuměl.","Popíšu plán na výlet a zjistím z nabídky údaje potřebné k jeho přípravě."]
    ]
  }
};
