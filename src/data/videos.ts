// Data for Presentations

type Video = {
    name: string
    img: string
    date: string
    length: string
    members: string[]
    topic: string
    yt: string
    fountain: string
    article?: string // a lecke írott változata (pl. inflacio.eu)
}

export const videos: { type: string, details: string, parts: Video[] }[] = [
    {
        type: "Bitcoin kezdőknek",
        details: "Jack Mallers „Bitcoin 101” sorozata magyarul",
        parts: [
            {
                name: "1. lecke: Mitől ér a Bitcoin bármennyit is?",
                img: "/pics/1-lecke-mitol-er-a-bitcoin-barmennyit-is.jpg",
                date: "2026.10.30.",
                length: "21 perc",
                members: ["Jack Mallers"],
                topic: "A Bitcoin mögött nincs cég, nem fizet osztalékot, és egyetlen állam sem áll jót érte, mégis milliók tartják benne a megtakarításukat. Jack Mallers „Bitcoin kezdőknek” c. leckesorozatának első része magyarul: mitől lesz értéke bárminek.",
                yt: "https://youtu.be/j4Pm9RXjdJo",
                article: "https://inflacio.eu/mitol-er-a-bitcoin-barmennyit-is/",
                fountain: ""
            },
            {
                name: "2. lecke: Miért ingadozik ennyire a bitcoin árfolyama?",
                img: "/pics/2-lecke-miert-ingadozik-ennyire-a-bitcoin-arfolyama.jpg",
                date: "2026.12.04.",
                length: "10 perc",
                members: ["Jack Mallers"],
                topic: "Az aranyból több lesz, ha nő rá a kereslet. A bitcoinból nem. Jack Mallers „Bitcoin kezdőknek” c. leckesorozatának második része magyarul: miért ingadozik ennyire a bitcoin árfolyama?",
                yt: "https://youtu.be/vpzznfppKLc",
                article: "https://inflacio.eu/miert-ingadozik-ennyire-a-bitcoin-arfolyama/",
                fountain: ""
            },
            {
                name: "3. lecke: Mi okozza az inflációt?",
                img: "/pics/3-lecke-mi-okozza-az-inflaciot.jpg",
                date: "2026.12.25.",
                length: "27 perc",
                members: ["Jack Mallers"],
                topic: "Száz dollárért régen telepakolhattál egy bevásárlókocsit, ma már csak félig. De mi okozza valójában az inflációt, és kinek jó? Jack Mallers „Bitcoin kezdőknek” c. leckesorozatának harmadik része magyarul.",
                yt: "https://youtu.be/CZN1EbS8ngE",
                article: "https://inflacio.eu/mi-okozza-az-inflaciot/",
                fountain: ""
            }
        ]
    },
    {
        type: "Saját videók",
        details: "A HUSZONEGY tagjai által készített oktatóvideók",
        parts: [
            {
                name: "Magyar nyelvű Firefish felület bemutató",
                img: "/pics/magyar-nyelvu-firefish-felulet-bemutato.jpg",
                date: "2025.05.15.",
                length: "27 perc",
                members: ["Árpi"],
                topic: "Ebben a videóban bemutatkoznak a peer-to-peer Bitcoin fedezetű kölcsönplatform alapvető funkciói, a regisztrációtól a kezelőfelületen keresztül, a piactéren, kölcsönigénylésen és befektetésen át a tudástárig.",
                yt: "https://youtu.be/fxir9iKJrBc",
                fountain: ""
            },
            {
                name: "Blockstream JADE tárca beüzemelése",
                img: "/pics/Blockstream-JADE-tarca-beuzemelese.jpg",
                date: "2025.01.06.",
                length: "4 perc",
                members: ["Tamás"],
                topic: "A Blockstream JADE hardver tárca kicsomagolása, kulcs generálás, a 12 szó felírása, csatlakoztatás a Green wallethez, mely szintén az Adam Back által vezetett Blockstream terméke.",
                yt: "https://youtu.be/wyIY89yrGZU",
                fountain: ""
            },
            {
                name: "A Bitcoin lényege",
                img: "/pics/a-bitcoin-lenyege.jpg",
                date: "2023.05.26.",
                length: "14 perc",
                members: ["Árpi"],
                topic: "A pénz képezi civilizációnk alapját. Az, hogy milyen pénzt használunk, alapvetően meghatározza, hogy hogyan működünk. A manipulálható pénz manipulált társadalmat szül, az egészséges pénz pedig egészséges társadalmat szül.",
                yt: "https://youtu.be/8reD26Fj5R8",
                fountain: ""
            }
        ]
    },
    {
        type: "Feliratos",
        details: "A HUSZONEGY tagjai által feliratozott videók",
        parts: [
            {
                name: "Így működik a pénz – Lyn Alden: Broken Money (feliratos film)",
                img: "/pics/igy-mukodik-a-penz-lyn-alden-broken-money.jpg",
                date: "2027.01.01.",
                length: "33 perc",
                members: ["Zentropy"],
                topic: "Mi a pénz valójában, és miért nem működik jól a mai pénzrendszer? Lyn Alden „Broken Money” című filmje magyar felirattal. A neves makrogazdasági elemző végigvezet a pénz történetén: a cserekereskedelemtől az aranyérméken és a bankrendszer kialakulásán át egészen a mai globális pénzügyi rendszerig és a Bitcoinig.",
                yt: "https://youtu.be/zzs1WnVjn7o",
                fountain: "",
                article: "https://inflacio.eu/broken-money-lyn-alden/"
            },
            {
                name: "Hogyan tesz szabaddá a Bitcoin? - 21 perc alatt a világ körül",
                img: "/pics/hogyan-tesz-szabadda-a-bitcoin.jpg",
                date: "2025.08.29.",
                length: "21 perc",
                members: ["Zentropy", "Árpi"],
                topic: "Ez a 21 perces kivonat az 'Isten, áldd meg a Bitcoint' című dokumentumfilmből bemutatja, hogyan kínál a Bitcoin pénzügyi szabadságot, egyenlőséget és védelmet az elnyomó és megfigyelő rendszerekkel szemben. Nézd meg, hogyan változtatja meg a világot a decentralizált kriptovaluta erkölcsi és társadalmi ereje!",
                yt: "https://youtu.be/E3_pIxq_Rb0",
                fountain: ""
            },
            {
                name: "Michael Saylor: 21 út a gazdagsághoz",
                img: "/pics/michael-saylor-21-ut-a-gazdagsaghoz.jpg",
                date: "2025.06.17.",
                length: "37 perc",
                members: ["Zentropy"],
                topic: "Michael Saylor tartotta a nyitóbeszédet 2025. május 29-én a Las Vegasban megtartott Bitcoin Konferencián. Ismerd meg gondolatait az általunk készített magyar feliratozással! Saylor a beszédében szereplő 21 alapelvet magánszemélyeknek, családoknak és kisvállalkozásoknak szánta. Hangsúlyozta, hogy a Bitcoin egy tökéletesített, programozható tőke, amelyre hatalmas globális kereslet mutatkozik.",
                yt: "https://youtu.be/RqFakk6PS4o",
                fountain: ""
            },
            {
                name: "Adósság alapú pénzügyi rendszerben élünk",
                img: "/pics/adossag-alapu-penzugyi-rendszerben-elunk.jpg",
                date: "2025.06.13.",
                length: "5 perc",
                members: ["Árpi"],
                topic: "Jack Mallers, a Strike és a TwentyOne vezérigazgatója szenvedélyes előadásában a fiat valuta válságát és a Bitcoin forradalmi megoldását mutatja be. Ez a rövidített, magyar felirattal ellátott változat az adósság alapú pénzügyi rendszer problémáit és a Bitcoin szuverenitást nyújtó erejét tárja fel. Csatlakozz a békés forradalomhoz, és ismerd meg, miért a Bitcoin a jövő pénze!",
                yt: "https://youtu.be/ZRV4aRwY864",
                fountain: ""
            },
            {
                name: "MI A FUD? Félelem - Bizonytalanság - Kétely",
                img: "/pics/Mi-a-FUD.jpg",
                date: "2025.02.06.",
                length: "17 perc",
                members: ["Zentropy", "Árpi"],
                topic: "Ez a rövidfilm bemutatja és oszlatja a Bitcoinnal kapcsolatos félelmet, bizonytalanságot és kételyt (FUD: Fear - Uncertainty - Doubt).",
                yt: "https://youtu.be/B_2R0XiCRc8",
                fountain: ""
            },
            {
                name: "Mi a probléma?",
                img: "/pics/mi-a-problema.jpg",
                date: "2025.01.19.",
                length: "40 perc",
                members: ["Lóri", "Zentropy", "Árpi"],
                topic: "40 perces prezentáció, amely egy hajótöréses, lakatlan szigetes történeten keresztül mutat be egy óriási társadalmi problémát. A filmből kiderül, hogy ez a hatalmas probléma számos más gondot is okoz a világon, majd azt is megtudhatjuk, hogy mi jelenthet megoldást és miért.",
                yt: "https://youtu.be/YtFOxNbmD38",
                fountain: ""
            },
            {
                name: "Isten, áldd meg a Bitcoint!",
                img: "/pics/Isten-aldd-meg-a-Bitcoint.jpg",
                date: "2025.01.16.",
                length: "89 perc",
                members: ["Zentropy", "Árpi"],
                topic: "90 perces dokumentumfilm, mely mélyen belemerül a Bitcoin erkölcsi és etikai aspektusaiba, valamint abba, hogy milyen hatással lehet a világra ez a pénz.",
                yt: "https://youtu.be/IamoZ0f1dlU",
                fountain: ""
            },
            {
                name: "A Bitcoin arcai",
                img: "/pics/a-bitcoin-arcai.jpg",
                date: "2025.01.03.",
                length: "3 perc",
                members: ["Árpi"],
                topic: "3 perces film, melyben Nicaraguában, Irakban, Kenyában és azon túl élő emberek szólalnak meg, akik életét a cenzúra, a szélsőséges infláció és a pénzügyi elszigeteltség alakítja. Az ő szemükön keresztül láthatjuk, miért fontos a Bitcoin.",
                yt: "https://youtu.be/cob0HKCjjk4",
                fountain: ""
            },
            {
                name: "Mi az a Bitcoin? 3 percben",
                img: "/pics/mi-az-a-bitcoin-3-percben.jpg",
                date: "2024.12.27.",
                length: "3 perc",
                members: ["Árpi"],
                topic: "3 perces rajzfilm a Tuttle Twins-től. Mikor a pénz könnyen készül, a társadalom majd kikészül. S vajon milyen a könnyen hordozható de nehezen előállítható pénz? Nos, ezt oldja meg a Bitcoin. 2008-ban besokalltam a központi pénztől, a korrupciótól és a manipulálástól...",
                yt: "https://youtu.be/IXV_V-7fojQ",
                fountain: ""
            },
            {
                name: "USA Bitcoin tartalékképzés",
                img: "/pics/USA-Bitcoin-tartalekkepzes.jpg",
                date: "2024.12.14.",
                length: "1 perc",
                members: ["Árpi"],
                topic: "Michael Saylor az USA nagy lehetőségeiről: Egy nagyon egyszerű ötlet: felvásároljuk a bitcoin készlet 20-25%-át az amerikai kormány nevében, katalizáljuk a világ tartaléktőke hálózatának fejlődését, majd nézzük, ahogy a kínaiak, az oroszok és a külföldiek eladják minden más eszközüket és bitcoint vásárolnak, s így a pénz az Egyesült Államokba áramlik.",
                yt: "https://youtu.be/AGPSmYYlTX4",
                fountain: ""
            },
            {
                name: "Stratégiai bitcoin vásárlás",
                img: "/pics/strategiai-bitcoin-vasarlas.jpg",
                date: "2024.11.23.",
                length: "5 perc",
                members: ["Árpi"],
                topic: "Jack Mallers, a több mint 100 országban kimondottan Bitcoin szolgáltatásokat nyújtó Strike 30 éves CEO-ja a Bloomberg Technology kérdéseire válaszolva elmondja, hogy cége miért kizárólag Bitcoinnal foglalkozik, kiknek milyen szolgáltatásokat nyújt, valamint hogy mennyire egyedülálló lehetőség a stratégiai Bitcoin vásárlás.",
                yt: "https://youtu.be/XZxWiI1_cXw",
                fountain: ""
            },
            {
                name: "Globális verseny folyik a Bitcoinért",
                img: "/pics/globalis-verseny-folyik-a-Bitcoinert.jpg",
                date: "2024.11.23.",
                length: "3 perc",
                members: ["Árpi"],
                topic: "A szuverén nemzetek és kormányok közötti globális Bitcoin fegyverkezési verseny elkezdődött. Pompliano azzal érvelt, hogy a piaci szereplők úgy vélik, hogy a megválasztott Trump kampányígéreteihez híven a közel jövőben létrehoz egy Bitcoin stratégiai tartalékot, továbbá az Egyesült Államok érdeke, hogy megakadályozza azt, hogy 'más országok beelőzzék'.",
                yt: "https://youtu.be/qwii8wigIzs",
                fountain: ""
            },
            {
                name: "Mi az a Cantillon-hatás?",
                img: "/pics/mi-az-a-cantillon-hatas.jpg",
                date: "2024.11.04.",
                length: "2 perc",
                members: ["Árpi"],
                topic: "Hallottál már a mondásról: a gazdagok gazdagabbak, a szegények szegényebbek lesznek? Semmi sem magyarázza ezt jobban, mint a Cantillon-hatás, melyet először Richard Cantillon, 18. századi közgazdász figyelt meg. Amikor új pénz kerül a rendszerbe, az nem egyenletesen oszlik el. Minél közelebb vagy a pénzteremtés forrásához, annál többet nyerhetsz...",
                yt: "https://youtu.be/1IeojRgI5Bk",
                fountain: ""
            },
            {
                name: "Exit Fiat, Enter Bitcoin - Mátrix mém",
                img: "/pics/exit-fiat-enter-bitcoin-matrix-mem.jpg",
                date: "2024.11.02.",
                length: "3 perc",
                members: ["Árpi"],
                topic: "A FIAT egy rendszer, Neo. Az a rendszer az ellenségünk. Benne körülnézve mi az, amit látsz? Üzletemberek, tanárok, ügyvédek, asztalosok... mind azt gondolják, hogy maguknak keresnek. Abban a hitben, hogy pénzük a kereskedelem eszköze, nem pedig a kontrollé. Meg kell értened, hogy a legtöbben nem készek látni ezt. Sokan annyira elkötelezettek, oly reménytelenül függnek a rendszertől, hogy készek harcolni a védelméért...",
                yt: "https://youtu.be/xSgeEg1U0AQ",
                fountain: ""
            }
        ]
    }
]