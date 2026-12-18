A bitcoinnál ugye nem jelszavak vannak, hanem bizonyítások. És akkor tudsz elkölteni egy érmét, hogyha be tudod bizonyítani a hálózatnak, hogy nálad vannak azok a kulcsok, nálad van a matek, a mateknek az a része, amivel kijön az egyenlet.

– Azt kell az egészből megjegyezni, mert ezt könnyű megérteni, hogy a [nyilvános kulcsban](https://inflacio.eu/mik-azok-a-titkos-es-nyilvanos-kulcsok/) benne van a privát kulcs, mint szorzó, de mivel nem tudunk osztani, nem tudjuk elosztani a G-vel, nem tudjuk visszaszámolni belőle, de benne van.

Na most ebből, hogy itt megmutatom ezt a pontot, találd ki, hogy mi volt ez a 256 művelet, ami ott a háttérben látszik. Ez a nehéz feladat, amit nem tudunk visszafelé csinálni.

Sziasztok, kedves HUSZONEGY Bitcoin podcast hallgatók! Ez a 128. adásunk, és ismét Tamást köszöntjük vendégként. A Bitcoin nem csak jelszó és nem csak technológia, nem csak [blokklánc](https://inflacio.eu/mi-az-a-blokklanc/), hanem matek is, és természetesen emberek hálózata. Viszont most a matek részét fogjuk egy picit előtérbe venni. Nagyon sok kérdés merült fel ezekkel a görbékkel, titkosítással vagy nem titkosítással kapcsolatban, számokkal kapcsolatban. Tamás, mit hoztál nekünk erre?

– Sziasztok újra itt! Az utóbbi heteknek a slágertémája ugye ez, hogy most rettegünk az elliptikus görbéktől, és hogy az AI az, hogy töri föl az elliptikus görbéket. Arra gondoltam, hogy talán jobb mindenkinek, hogyha nem annyira az ismeretlentől rettegünk, hanem egy kicsit az ismerőstől, hogy mik is ezek az elliptikus görbék, ami egyébként egy nagyon szép dolog. Én észre tudom venni a matekban a szépséget. Annyira nem vagyok nagy matematikus, csak egyszerű informatikus, de azt gondoltam, hogy amennyire én fel tudtam fogni, úgy talán bárki fel tudja fogni ezt. És akkor összeraktam egy kis prezentációt erről az elliptikus görbe matekról, hogy mi is ez, illetve hát tágabban a kriptográfiáról beszélnék.

A kriptográfiában mindig azt szoktuk emlegetni, hogy ott ilyen egyirányú algoritmusok vannak, amit egyik irányba könnyű megcsinálni, másik irányba nehéz. A számítógépekben ezt számokra kell valahogy levetíteni, hogy mik is ezek az algoritmusok. Ezt a matek nyelvére úgy fordították át annak idején, már a 70-es évektől az okos matematikusok, kriptográfusok, akik feltalálták ezeket az algoritmusokat, hogy például képzeljünk el egy olyan matematikát, amiben csak összeadni tudunk, vagy hát szorozni, mert az az összeadásoknak a sorozata, de osztani nem. Tehát szorozni tudunk meg összeadni, osztani nem. Tulajdonképpen még egyszerűbb is az élet, mint a valóságban.

Ez ilyen első osztályos matek, egy ilyen nagyon egyszerű példa. Mi van akkor, hogyha olyan matekunk van, amiben nem tudunk osztani? És én azt mondom neked, hogy 3, 15, akkor ebből következik az, hogy te tudod azt, hogy én tudom azt, hogy te azt tudod, hogy öt. Anélkül, hogy kimondtam volna azt, hogy öt, mert ugye a 3 × 5 az 15. De hogyha egy hallgató ezt hallgatja, hogy én azt mondtam, hogy 3 és 15, és nem tud osztani, akkor ő nem tudja, hogy öt. Tehát úgy vittünk át információt kettőnk között, hogy igazából nem mondtuk ki, és a külső lehallgató nem tudta, hogy milyen információt adtunk át.

Nagyon leegyszerűsítve körülbelül ez a nyilvános kulcsú titkosítási rendszereknek az alapja, nagyon egyszerű matekra lehozva, de majd később eljutunk a valósághoz is, hogy ez a valóságban hogy működik. Mert nyilván itt ebben a példában azért a hallgató elkezdhet próbálkozni, és akkor elkezdi szorozni, azt mondja, hogy 3 × 2 az hat, az nem jó, 3 × 3 kilenc, nem jó, 3 × 4 tizenkettő, nem jó, 3 × 5, bingó, akkor ötre gondolt a költő. Tehát látszik, hogy négy lépésből azért ő kitalálta, hogy mi van.

Kicsit a számok nagyságrendjét is lehet itt elemezgetni. Ugye a 15 az ilyen négybites szám, négy biten lehet ábrázolni. Az a négy lépés, amiben kitaláltuk, az olyan 3 bit mondjuk. Tehát körülbelül azt mondhatjuk erre, most így nagyon pongyolán fogalmazva, hogy egy ilyen négybites matekban vagy négybites számnagyságrendben olyan hárombitnyi nehézséggel lehetett kitalálni végül a megoldást. Most gondoljunk el, hogyha mondjuk 256 bitünk lenne, akkor meg mondjuk, mit tudom én, 180 bit.

Egyébként a valóságban a Bitcoin által használt titkosításban azt szokták mondani, hogy a 256 bites kulcsmezőben kettő a 128-on lépésben lehet mindenképp kitalálni a titkot, ami egy olyan nagyságrendű szám, a kettő a 128-on, egy ilyen asztronomikus nagyságrend, hogy amikor mondjuk a Föld összes atomjából számítógépet csinálunk, és azokat futtatjuk néhány milliárd évig, akkor se fogja kitalálni. Ez a nagyságrend. De az alapelv az körülbelül ugyanaz, amit most itt elmondtam, nagyon leegyszerűsítve.

– Egy nagyon abszolút kérdés, én már hallom a fülemben a hallgatóknak a kérdését, hogy oké, Tamás, számokról van szó, de amikor én meg titkos kulcs, meg privát kulcs, amikor nézem a Bitcoin címet, abban vannak karakterek is, meg vannak számok is. Akkor azok most valójában számok, csak hexadecimális számok, vagy pedig az milyen szám? Azok tényleg számok-e?

– Majd eljutunk oda.

– Oké.

– A számítógép a képernyőre a számokat ki tudja írni betűkkel is, illetve a 16-os számrendszerben már eleve több karakterünk van, mint ahány számot ismerünk nullától kilencig, ott 16-ig kéne elmenni. Tehát ott már eleve azt szokták csinálni, hogy a kilenc után még jön az A, B, C, D, E, F. Ez csak egy egyszerű példa. Tehát körülbelül emiatt vannak ott betűk is, de eljutunk oda is majd a prezentációban.

Még azt akartam ezzel az egyszerű példával kapcsolatban mondani, hogyha viszont a hallgatónak van egy okos AI-ja, és azt mondja, hogy hát de figyelj már, ne sorba menjünk ezeken a számokon, hogy 2, 3, 4, 5, hanem mondjuk először szorozzuk meg tízzel, akkor az 30, az nem, az fölötte van, akkor felezzük meg, öt, bingó. Akkor két lépésből kitaláltuk. Na most körülbelül itt tartunk most így 2026 végén, hogy nagyon okos AI-jaink vannak, akik próbálnak ilyen kis rövidítéseket, rövidebb utat kitalálni a kertek alatt ezekre a megoldásokra.

Amit pletykákat hallunk, nincs megerősítve, hogy esetleg a Bitcoinnak a 256 bites elliptikus görbe alapú titkosítását már nem 128, hanem akár 85 bites nagyságrendben fel lehet törni, ami még mindig egy asztronomikus szám, tehát praktikusan nem feltörést jelent, de erre azt mondják a kriptográfusok, hogy meggyengült az algoritmus, és akkor jó lenne továbblépni valami nagyobb bitszámra. Például ezt csinálják a különböző nagy cégek a mindenféle hálózati rendszereikben. De még ez sincs bizonyítva, erre se hallottunk bizonyítékot, ez is csak pletyka.

Na, akkor menjünk tovább, hogy mi is ez az elliptikus görbe! Elliptikus görbe, hát ez itt így van lerajzolva. Ez azért elliptikus görbe, mert látszik rajta, hogy ez egy elliptikus görbe. (nevetés) Hogyha megnézzük a képletét, az is itt van alul a koordináta-rendszerben: y a négyzeten egyenlő x a harmadikon plusz 7. Ezt most nem kell kiszámolni vagy ilyesmi, de egyébként konkrétan ez az a görbe, amit a Bitcoin használ, azért írtam ide. Egyébként lehetne más is, a hét helyett lehetne más szám is, de ez konkrétan a Bitcoin által használt görbének a képlete.

– Tudjuk majd azt érinteni, azt a kérdést, hogy az NSA-nek, a titkosszolgálatnak a NIST szabványokban megkövetelt titkos száma, ami nem hét, hanem egy nagyon nagy szám, amit viszont a titkosszolgálat adott meg, az miért probléma, és miért jobb, hogyha teljesen nyilvános a Bitcoinnak a görbéje? Nem tudom, erről tudunk-e majd beszélni.

– Erről azt érdemes tudni, hogy annak idején az NSA, az amerikai titkosszolgálat kiadott egy másik képletű görbén alapuló szabványt. Ezt, amit mi használunk, vagy a Bitcoin használja, ezt egy cég adta ki. Tulajdonképpen elméletileg ugyanaz, csak más paraméterekkel. Satoshi Nakamoto pedig azt mondta, hogy ő nem azt választja, amit az NSA adott ki, hanem azt, amit inkább egy magáncég, mert abban jobban bízik. De erre sincs bizonyíték. Vannak ott is pletykák, hogy esetleg az NSA által kiadott titkosításban van valami kiskapu, amit az NSA kihasználhat. Nincs rá bizonyíték, de lehetséges.

Most is egyébként az történik, hogy az NSA kiadta, hogy ez már nem jó, ezt ne használjuk, és valami másikat használjunk helyette, ami nagyobb bitszámú. Hát aki nagyon bízik az amerikai titkosszolgálatban, az használja azt. Aki meg nem bízik benne, az legyen egy kicsit szkeptikus! Egyelőre ezek is csak pletykák, de szóval itt tartunk, és én nem akarom megmondani ebben az igazat. Én csak annyit mondok, amit tudunk, amik a tények.

– De ez hasznos volt, és ide is tartozott, mert ott is görbékről van szó. És akkor térjünk vissza erre!

– Igen. Tehát akkor térjünk vissza, hogy hogy csináljuk meg azt a matekot, hogy csak összeadni meg szorozni tudjunk, de osztani nem! Hát ezt úgy csináljuk, úgy találták ki a matematikusok, hogy a sima, egyenes számegyenes helyett, ahol sorban vannak a számok, ennek a görbének a pontjait használjuk, és úgy értelmezzük az összeadás nevű műveletet, ami itt az első ábrán látszik. Van két pontunk, ez az egyes pont, kettes pont. Ez két szám. És annak az összege az úgy néz ki, hogy ráteszünk egy egyenest a görbére, az egy harmadik pontban metszi a görbét valahol, vagy ezen az oldalon, vagy a másik oldalon valahol metszeni fogja. Hát mivel ez a görbe ilyen tekereg a síkon, biztos, hogy valahol metszeni fogja, majd utána, hogy még jobban összezavarjuk az ellenséget, ezt még az x tengelyen áttükrözzük ide alulra, és akkor ez ennek a két pontnak az összege. Ezt így fogadjuk el, ez a definíció.

Na most ennek a dolognak a szélső értéke, amikor saját magával adjuk össze a számot, ugye tehát kettővel szorozzuk, ez ugyanaz, első osztályos matek, akkor itt a jobb oldali ábrán látszik, hogy akkor ugye nem két pontunk van, hanem egy, és akkor oda a görbéhez húzunk egy érintőt. Tehát összecsúszik a két pont egybe, akkor egy érintőt kapunk, és utána a többi az ugyanaz. Itt metszi, és áttükrözzük az x tengelyen, és össze van zavarva az ellenség. Tehát ennyi.

Na most a matematikusoknak az az állítása, hogy hogyha itt nem tudjuk az egyik pontot, mondjuk csak az egyiket ismerjük, meg ezt az eredményt, abból nem tudjuk visszaszámolni egy egyszerű számítással, hogy hol volt a másik pont. Legfeljebb illesztgetni tudjuk rá ezt a görbét. Egy ilyen művelet esetén ez még viszonylag könnyen megtehető, de majd mindjárt látjuk, hogy ezt hogy használjuk a valóságban.

– Egy kérdésem lehet? Az egyes és a kettes pont például azok a kulcsok, amiket mondjuk mi kiszámolunk, illetve kidobálunk entrópiával, vagy kiadja nekünk egy véletlenszám-generátor, az x tengelyen lévő értékét adja meg, és azt felvetíted a görbére? Igaz, jól gondolom?

– Nem, nem teljesen, de ezt majd később. Most haladjunk apró lépésekben! Itt ezen az ábrán gyakorlatilag ugyanez látszik, csak egy háromszoros szorzás, ami úgy néz ki, hogy először összeadjuk saját magával. Tehát érintőt húzunk. Ugyanaz, mint az előző ábrán a második, csak fordítva. Tehát hogyha ezt a P pontot megszorozzuk kettővel, akkor az ide kerül. És utána hozzáadjuk még egyszer saját magához, tehát áthúzzuk az egyenest az eredeti P pontunkon meg a 2P ponton, tehát a 2P-hez hozzáadjuk az 1P-t, áttükrözzük, ez a 3P, ez az eredmény.

Ez még remélhetőleg, remélem, értette mindenki. Ha valaki nem értette, tekerje vissza a videót! És nézzünk meg egy még bonyolultabb példát! Amikor 13-mal szorzunk, már az öt lépés. Ez úgy néz ki, nem fogom most mindet részletesen elmondani, de először ugye megszorozzuk kettővel, aztán hozzáadjuk saját magát, akkor lesz a háromszoros. Ez az, ami az előző képernyőn volt, az első két lépés. Utána megint megszorozzuk kettővel, akkor már 6G lesz. És itt az eredeti pontot G0-nak hívjuk. Egyébként azért hívjuk G0-nak, ezt nem mondtam, mert a Bitcoinban is G0-nak hívják. Majd azt mindjárt meglátjuk, hogy mi az. Utána megint duplázzuk a hatszorozást, ugye 12-szer G0, és utána még egyszer hozzáadjuk saját magát, és akkor lesz 13. Tehát öt lépésben eljutottunk ide az eredeti G-ből, ami itt volt. Ide jutottunk.

Na most képzeljük el azt, hogy nem tudjuk ezeket a lépéseket, csak azt látjuk, hogy innen eljutottunk ide, és találjuk ki, hogy hány lépésben, hogy jutottunk el! Tehát tulajdonképpen ez az a nehéz feladat, amit a matematikusok szerint nem lehet egyszerűen kiszámolni, de így már talán érezhető. Tehát hogy ezt ismerjük meg, a 13G pont helyét, azt, hogy 13, azt nem tudjuk. És akkor mondjuk meg, hogy 13. Ugye ez volt a feladat. Ez ugyanaz, mint amikor mondtuk, hogy 3 és 15, de nem tudtuk az ötöt. Itt a 13 az öt.

– Értem.

– Most nézzük meg ugyanezt egy ábrára rárajzolva, egy ilyen folyamatábrára! Ez ugyanaz. Csak azért akartam lerajzolni, hogy még rémisztőbb legyen, vagy hogy még jobban látszódjon, hogy ez egy bonyolult dolog. Tehát hogy itt először innen elindulunk, ez az első görbe, azzal eljutunk ide, aztán lemegyünk ide, a második görbén eljutunk ide, onnan ide, ilyen harmadik. Na, szóval, és akkor a végén ugyanoda eljutunk. Tehát látszik, hogy ez egy elég bonyolult dolog. És akkor még csak 13-mal szoroztunk.

És akkor itt jön, hogy hogy működik a Bitcoin. A kulcsgenerálás az úgy működik, hogy ez a G pont, ez a Bitcoinnál meg van határozva. Majd mindjárt meglátjuk, hogy hol, a következő ábrán. Ez egy fix érték, amit mindenki tud. Ez a szabvány, ez a secp256k1 nevű izé szabvány meghatározza, illetve egy Bitcoin BIP-ben is benne van. Hát az egy jól ismert pont. És a titkos kulcs, amit kitalálunk, az a 13 helyén egy sokkal nagyobb szám, egy 256 bites szám, amiről már sokszor beszéltünk itt, hogy az olyan nagyságrendű szám, mint amennyi a világegyetemben az összes atom száma, és akkor abból kiválasztunk egy atomot a világegyetemben. Az egy 256 biten leírható szám. Az van a 13 helyett. Tehát ezt a G pontot megszorozzuk azzal a számmal.

Na most ha valaki nagyon szemfüles, akkor gondolhatja azt, hogy hát igen, de azt mondtuk, hogy az ilyen asztronomikus méretű számokkal nem tudunk számolni, mert az nagyon nagy. Itt látszott ezen az ábrán, hogy igazából a 13-szoros szorzás az nem azt jelentette, hogy 13-szor adtuk össze, hanem öt lépésből megvolt a 13. Na most ez igaz a nagy számoknál is, hogy mindig tudunk duplázgatni, akkor sokkal gyorsabban haladunk. Tehát a kiszámoláshoz sokkal kevesebb lépés kell.

Ez már a valóság, ez a Bitcoin. Hiába van egy olyan óriási nagy számunk, ezt nekem kiszámolta, és ezt a rajzot a ChatGPT rajzolta. Ez egy valós privát kulcs ott fölül a képernyő tetején, példakulcs. És erre azt mondta a ChatGPT, hogy 255 duplázással és 114 összeadással ő ki tudta számolni ezt az ekkora számmal való szorzást. Egyébként itt látszik a G pont is, az is 256 bites koordinátákból áll. Ezeket a számokat szorozva ezzel, körülbelül összesen ez ilyen 269 lépésből meg lehetett csinálni. 269 lépés az nem sok, az egy mai processzornak egy pillanat. Tehát nem kellett asztronomikus méretű mennyiségszer összeadni saját magával. Ez a gyorsítás a kiszámolásban.

Na most, igen, a Bitcoinnál még, amibe most nem akarok belemenni, belejön egy olyan bonyolítás, hogy nem ezen a szép elliptikus görbén vagyunk, hanem ugye ott csak annak a pontjain, és még elosztjuk azokat a pontokat egy nagy számmal, ami itt alul látszik: kettő a 256-on mínusz kettő a 32-n mínusz 977. Ez is egy konstans a Bitcoinban. És annak az osztásnak a maradékát vesszük, és akkor kijön egy ilyen kis négyzet, ami nullától egyig tart. Ez nem volt lényeges. Ez tulajdonképpen csak egy ilyen normalizálás, hogy a számítógépek tudjanak számolni egy véges térben.

És itt a képernyőn látszik az a 260-valahány művelet, hogy az melyik pontokból melyik pontokba megy. És innen indultunk a G-ből, és ide jutottunk, ez a nyilvános kulcs. Hát amikor megszorozzuk a G pontot ezzel a privát kulccsal, az lesz a nyilvános kulcsunk. Ugye az is egy pont a térben, és ez ennyi művelet volt. Na most ebből, hogy itt megmutatom ezt a pontot, találd ki, hogy mi volt ez a 256 művelet, ami ott a háttérben látszik. Ez a nehéz feladat, amit nem tudunk visszafelé csinálni. És ez az, amitől most rettegünk, hogy talán mégis. Én nem akarom megmondani, hogy nem, de valahogy szemléltetni akartam, hogy mi a feladat. Így talán kevésbé rémisztő, vagy még rémisztőbb, nem tudom. Ezt mindenki döntse el!

– És akkor összefoglalva, akkor van egy G pontunk, ami nyilvános, az fix és tudott.

– Igen.

– És van egy Q, a nyilvános kulcsunk. Ez a címünk igazából, a Bitcoin cím, amire te tudsz fogadni, amit meg tudsz osztani. És ami egyébként a blokkláncon is ugye szerepel, hogy ez a nyilvános címed. A privát kulcsot ugye sosem fedi fel a hálózat, de hogyha jól tudom, kérlek, erősíts meg, az aláírása annak a műveletnek az elvégzése után, ami már bekerül a tranzakciókba, abban már lehet következtetni annak a címnek a privát kulcsára, igaz?

– Nem, nem. Egész pontosan úgy néz ki, de majd erről is lesz dia, hogy mikor az aláírás elkészül, akkor mellé kell tenni a publikus kulcsot, tehát ezt a Q-t, mert az kell az ellenőrzéséhez. Na és itt az az érdekesség, ugye azt kell az egészből megjegyezni, mert ezt könnyű megérteni, hogy a nyilvános kulcsban benne van a privát kulcs, mint szorzó, de mivel nem tudunk osztani, nem tudjuk elosztani a G-vel, nem tudjuk visszaszámolni belőle, de benne van. Tehát hogyha azzal is szorzunk, akkor igazából szoroztunk a privát kulcsunkkal, amit nem ismerünk. Itt ebben ez a trükk. És akkor ezen alapul az aláírásnak az ellenőrzése. De azt nem fogjuk megérteni, mert én se értettem meg, most nem tudom elmagyarázni, de le van írva a képlete.

Egyébként még egy oldalt mutatnék itt. Remélem, így bejön. Aha. Hogy ezek a bitszámok hogy alakulnak. Itt van egy kedves kriptográfus, aki csinált egy ilyen [weboldalt](https://ecdlp.live), ami egy ilyen történelmi jellegű áttekintés, hogy a különböző… Remélem, jól látszik.

– Kicsit nagyíts rá!

– Amikor elkezdtük, nem tudom mikor, a 70-es évektől használni ezeket az elliptikus görbe alapú eljárásokat, az első ilyen szabvány őszerinte ez egy 36 bites dolog volt. Tehát ott nem 256 bites kulcsokat használtak, csak 36 bitest. Ez a weboldal azt csinálja, hogy naponta, tehát 24 óránként újragenerál ilyen publikus kulcsokat, ide fölrakja, és aki kapja, marja, próbálja megfejteni. Na most itt látszik, hogy ezt a 36 bitest, ami a legelső, ezt ilyen naponta megfejtik, vagy hát nem naponta, utoljára december 11-én valaki megfejtette. Tehát ezt simán egy számítógéppel már ki lehet számolni, hát próbálkozásokkal, úgy, ahogy az elején, hogy 3 × 2, 3 × 3, úgy, hasonló módszerrel. Tehát ez már nem alkalmas használatra.

De hát azért akkor jött a következő, az 52 bites, azt is feltörték, 64 bites, azt is feltörték már, 80 bites, satöbbi, satöbbi. Itt vannak aztán már kicsit erősebbek. A 109 bites, amit 1997-ben szabványosítottak, azt itt azt mondja, hogy először 2002-ben törték föl, 10 000 PC együttműködésével. Aztán volt egy 112 bites, amit 2009-ben törtek föl, 200 darab PS3-as konzollal. Arra is jók a játékkonzolok. És akkor utána jön a következő, az egy 125 bites már, amit még nem törtek föl.

– Az a kettő a 42-n, igaz? Jól látom?

– Igen, tehát az kettő a 42-n erősségű algoritmus, és még nem bizonyította senki, hogy fel tudná törni, elvileg. És akkor jövünk lefelé, hát egyre nagyobbak. És itt van a Bitcoin által használt secp256k1, ami 127 bites biztonságot garantál, illetve hát most erről vannak pletykák, hogy talán nem annyi, hanem csak mondjuk 86, de hát látszik, hogy még azokat se törték föl igazából. Azokra sincs publikus bizonyíték, hogy feltörték volna.

Ez azért jó, ez a madárka itt, a kanári a szénbányában. Ezt az angol szász podcastokban sokszor emlegetik, hogy canary in the coal mine, hogy a kanárit levitték a szénbányába, és akkor ott énekelgetett, de ő jóval érzékenyebb a szénmonoxid-mérgezésre, mint az ember. És akkor, amikor a szegény kanári elhunyt, és már nem énekelgetett, akkor lehetett tudni, hogy gyorsan meneküljünk a bányából kifelé. Tehát most elvileg itt tartunk, de nincs semmi konkrét bizonyítékunk, hogy nagyon meggyengült volna a titkosítás, de pletykák vannak.

– Szuper.

– Úgyhogy menjünk vissza itt, hogyan lesz a nyilvános kulcsunkból cím! Ez az n-szer G, ami az előző ábrán a Q volt. Tehát megszoroztuk a privát kulcsunkkal ezt a bizonyos G pontot. És akkor itt tudjuk emlegetni a kvantumállóságot. A két koordináta közül elég az x-et tudnunk, ugye, mert a görbe képletéből kiszámolható az y. Ott maximum annyi a kérdés, hogy fölül van vagy alul. Tehát az még egy bit. Ez itt alul, ez van elmagyarázva. Tehát így lesz egy szám gyakorlatilag a két koordinátából. Az egy nagy szám, több is, mint 250 bit. Most erre pontosan nem emlékszem, de mondjuk, hogy az is ilyen nagyságrendileg 256 bites szám. Arra csinálunk egy SHA-256 [hasht](https://inflacio.eu/mi-az-a-hash-fuggveny/).

Na most a hashről még nem beszéltünk. A hashelés az egy másik kriptográfiai alapművelet vagy eljárás, annak is az a lényege, hogy egyirányú. És gyakorlatilag az annyira összekeveri, meg kiszedi az információt az eredeti bemenő adatból, hogy azt még a kvantumszámítógépekben hívők sem mondják, hogy akár egy kvantumszámítógép is valaha ki fogja tudni számolni. Arról semmi pletyka nincs, azt biztonságosnak tartja mindenki. De igazából el is vész belőle az információ, tehát ez csak egy jellemző lenyomata az eredeti bejövő adatnak. Utána egy másik hash, azért a biztonság kedvéért, egy ilyen RIPEMD-160-as hasht is ráengedünk. Tehát ez már két hash egymás után.

És utána ráteszünk egy ilyen Base58-as kódolást, ami meg az, amiről az elején kérdeztél. Ez azért 58, mert leszűkítjük a rendelkezésre álló karaktereket 58-ra, hogy a kis i-t, a kis l-t meg a nagy I-t meg az egyest mondjuk például ne tudjuk összekeverni, meg vannak még hasonló betűk, azokat kiszűri belőle. Tehát 58 karakterre lekódolja a számunkat, és akkor abból jön ki egy ilyen Bitcoin cím, amiben már vannak betűk is, meg számok is, kicsit rövidebb leírni, illetve van benne ellenőrző összeg. Tehát ezt csinálja ez a Base58.

– Értem.

– Ebből már visszaállítható a szám, tehát ez már kétirányú algoritmus, csak azért, hogy könnyű legyen emberileg kezelni, látni a képernyőn. Ez egyébként az előző ábrán levő privát kulcsból készített Bitcoin cím konkrétan. És az újabb fajta ilyen SegWites eljárások is ugyanígy le vannak itt írva. Most nem fogom végigmondani. Akit nagyon érdekel, az nézzen utána! De ez ugyanaz, tehát hogy ugyanabból a privát kulcsból itt generáltunk ilyen SegWites címeket is. Abból kétféle van: vannak hármassal kezdődők, meg ez a bc1q-val kezdődő. Ott annyi van még ennél a bc1q-s megoldásnál, hogy ott már nem 58, hanem már 32 karakterre szűkítjük csak a lehetséges betűk kínálatát. Így egy kicsit hosszabb lesz a cím.

– Lehet, hogy teljesen hülyeséget fogok kérdezni. A BTC cím, ugye a csomagolt SegWit előtt, ott vannak nagy karakterek meg kis karakterek. Csak azért merült fel bennem is, hogy ez számít-e egyébként ilyenkor, mert említetted az előbb, hogy kis i, nagy I, nagy L, kis l, a natív SegWites címnél pedig csak kis karakterek vannak.

– Igen, azért van csak 32, mert ott csak kis betűk vannak.

– Logikus. Jó, oké.

– De ezt lehet írni nagy betűkkel is, de az nem számít. Ott a kis betű, nagy betű ugyanazt jelenti, tehát még egyszerűbb.

– És az előző címnél, a Base58-nál ott viszont különbséget tesz.

– Különbség van, igen. Hát mert nincsen 58-féle betűnk. Már nem is tudom, hány betű van, 30-valahány betű van az ABC-ben.

– Ezt például nem tudtam, hogy ott a nagy karakterek számítanak. De hát mostanában igazából SegWit címeket szoktunk használni.

– Igen. Na és akkor hogy működik az aláírás? Na ez az a pont, amit nem akarok elmagyarázni, mert én se tudom, de itt van leírva körülbelül leegyszerűsítve azokra a 3 × 5-ös dolgokra. Az a lényeg, ebből talán annyit kell megérteni, amit az előbb már mondtam, hogy ha nem sima számokkal számolunk, hanem a számokat összeszorozva a G-vel, amiből nem tudjuk a számot visszaalakítani, akkor a két oldalon, tehát az aláíró és az ellenőrző össze tudja rakni ugyanazt a képletet ugyanazokból az adatokból, anélkül, hogy az ellenőrző tudná az aláírónak a privát kulcsát, csak a publikus kulcsát, amiben benne van a privát kulcs szorzóként. Tehát hogy végül a képletben benne lesznek más sorrendben ugyanazok a számok, és ha ugyanaz jön ki a végén, akkor nyertünk. Körülbelül ennyit kell megérteni az aláírásról. Aki ennél jobban meg akarja érteni, az nézzen utána! Nem akarom túlmagyarázni, de itt van valahol a képlet, nagyjából leegyszerűsítve, meg a leírása.

Na most ez az aláírás, még egyszer elmondva, azt bizonyítja, hogy ugye a privát kulcsból csináltunk Bitcoin címet az előbb. A tranzakcióban benne van, hogy arról a Bitcoin címről költjük el a bitcoint. És az aláírás az azt bizonyítja, hogy ezt a tranzakciót az állította össze, akinek megvan a privát kulcsa ahhoz a Bitcoin címhez, amiről költjük a pénzt. Remélem, ezt így lehetett érteni.

– Szerintem igen. A bitcoinnál ugye nem jelszavak vannak, hanem bizonyítások. És akkor tudsz elkölteni egy érmét, hogyha be tudod bizonyítani a hálózatnak, hogy nálad vannak azok a kulcsok, nálad van a matek, a mateknek az a része, amivel kijön az egyenlet, magyarul. Igaz?

– Igen. Tehát az én privát kulcsomból indult el annak a Bitcoin címnek a generálása, az előbb látott.

És akkor most kicsit elevezzünk a Bitcoinról, mert hogy egyébként az egész világ most ugye kriptofeltörés-lázban ég, nem csak a bitcoinerek. Tehát például én mostanában, ugye nekem a polgári szakmám az a rendszerüzemeltetés, vagy hát szerverek üzemeltetése, mostanában nagyon sokszor van az, hogy belépek egy szerverre SSH-val, ami ugye a titkos, ilyen távoli szervermenedzselő szoftver, és akkor kiírja nekem, hogy ez nem jó, ez a kulcs, amivel beléptem, mert el lehet tárolni most a forgalmat, és majd később egy quantum computerrel meg lehet fejteni, hogy most mit csináltam, lehet, hogy tíz év múlva. Na most vannak ugye olyan adatok, ahol ez számít, ahol mondjuk titkosan tárolnak adatokat, hogy tíz év múlva se lehessen azt visszafejteni, vagy húsz év múlva se, esetleg egy kvantumszámítógéppel, és ezért ott már manapság is érdemes átállni olyan titkosításra, amit nem tud majd a kvantumszámítógép megfejteni.

De ez konkrétan a Bitcoinnál egyáltalán nem érdekes, mert mi nem titkosítunk, csak aláírunk. És hát ha valaki jól használja a bitcoint, akkor amikor aláírja, azonnal elkölti azt a bitcoint. Tehát ha még meg is fejtik tíz év múlva a privát kulcsát, akkor már tíz éve nincs ott bitcoin. Úgyhogy már hiába. Ezért ne használjuk újra a címeket!

– És nagyon fontos, igen, tehát hogy minden más rendszer úgy épül fel, hogy valamilyen adatot titkosan tart, a Bitcoinnál pedig minden nyitott, tehát teljesen más rendszerfilozófiája van, és pont azért kevésbé sérülékeny is, mivel nincs mit feltörni.

– Hát van, tehát azért a privát kulcsod az titkos.

– Ja, persze, de hogy nincsen olyan érzékeny adat, ami a rendszernek a lényege, és azt el akarnám titkolni. Például van egy banki rendszer, és akkor azt feltörik, és kiszivárog, hogy neked mennyi pénzed van. És ugye a banknál nevesítve van, hogy mennyi a te pénzed például, de ugye a bitcoinnál ez pszeudoanonim, tehát senki nem tudja, hogy neked mennyi pénzed van, viszont nyitott is az egész.

– Hát de ha még tudja is, nem tudja elkölteni. A bankban meg azért tök más, mert ott az a pénz gyakorlatilag nem létezik, tehát az csak egy egyenleg.

– Hát igen.

– Tehát ott valami nem létező dolgot véd. Hát ott igazából az inflációtól védjük magunkat abban, amikor a bankszámlákat védjük valahol, és az egész [bankrendszer](https://inflacio.eu/bevezetes-a-bankrendszerunkbe/) azon működik, hogy annyi pénzt nyomtatnak maguknak, ugye a [Cantillon-hatással](https://bitcoinmentor.hu/mi-az-a-cantillon-hatas/), hogy még azért ne legyen hiperinfláció, de a hatalmat fenn tudják tartani. Tehát ott a fiat pénznek ez a lényege.

– Mi van még a további slide-okon?

– Ami mindenkit érinthet, talán jobban, mint az előző SSH, hogy a böngészők, hát asszem márciustól már nem fogják elfogadni a 256 bites tanúsítványszolgáltatói kulcsokkal aláírt weboldal-tanúsítványokat. Ez az egyszerű felhasználókat nem érinti, de a szerverüzemeltetőket érintheti, hogy egyszer csak kiírja a böngésző márciusban a weboldalamra, hogy nem biztonságos, holott egyébként biztonságos, csak ki fogja írni, akkor le kell cserélni rajta az aláíró kulcsot. De ez megint olyan dolog, hogy az a bitcoint nem érinti, csak egy kis kitérőnek be akartam rakni.

– Persze.

– De tehát hogy okosan kell az analógiákat kezelni, mert tök másról van szó. Lehet, hogy ugyanarról a 256 bites elliptikus görbéről, de a felhasználási mód az tök más. Ez nem azt jelenti, hogyha most itt a böngészők márciusban át akarnak állni, akkor a Bitcoinnak is át kéne állni márciusban. Ez semmiképp nem jelenti ezt.

Akkor kicsit beszéljünk a kvantumszámítógépekről! Akkor visszamegyek ide, az előbb mondtam, csak nem hangsúlyoztuk eléggé, amikor itt voltak ezek a hashek, hogy ugye a kvantumszámítógépeknél az a félelem, hogy nagyon gyorsan vissza tudja számolni majd a publikus kulcsból, tehát mégiscsak tud osztani, vissza tudja számolni a publikus kulcsból a privátot, és ezért a publikus kulcsot, ha lehet, akkor ne nagyon tegyük ki az ablakba! Bár erre sincs még bizonyíték. Illetve hát láttuk ott azon a kanáris oldalon, hogy a kisebb publikus kulcsokat ki lehet számolni normál számítógépekkel is. Az a félelem, hogy kvantumszámítógéppel már a nagyokat is ki lehet számolni majd gyorsan, és ezért ne tegyük ki az ablakba a publikus kulcsot! Ezért van ez a két hash a Bitcoin publikus kulcsokon, és azért csak akkor, amikor már konkrét elköltő tranzakciónk van, akkor tesszük ki az ablakba a publikus kulcsot.

Ez ellen úgy lehet védekezni, hogy nem elliptikus görbe alapú eljárásokat fogunk használni a jövőben, hanem hash alapú eljárást. Lehet azt is. Erre vannak elméleti meg gyakorlati lehetőségek, szabványok, csak hát ott azok tök másképp működnek, mint a mostani Bitcoin címek. És ezen egyrészt még lehet agyalni, meg lehet is fejlesztgetni rajta, hogy kicsit jobban hasonlítson hozzá. De hát vannak ilyen alapproblémák, hogy például sokkal nagyobbak az aláírások. A másik alapprobléma, hogy nem lehet egy mesterkulcsból generálni ott az összes címedet, hanem előre le kell generálni sok véletlen számot és sok címet, és akkor azokat kell sorba fölhasználni. Tehát most jelenleg még itt tartunk vele. Kicsit nehezebben használható, sajnos, mint az elliptikus görbe, de hát nagyon sok okos ember, aki még ért is hozzá, nem úgy, mint én, aki csak beszél róla, azok dolgoznak ezen, hogy legyen egy vagy akár többféle jól használható ilyen eljárás is.

Hát ez mondjuk a jövő évnek lesz majd a története, hogy akkor merre tovább, meg hogyan. Itt vannak is linkek. Kiadtak a Bitcoin-fejlesztők egy közös nyilatkozatot, hogy akkor most innentől nekik ez a top prioritás, és valamikor, nem tudom, januárra letesznek az asztalra egy javaslatot, hogy hogyan legyen hash alapú vagy akár nagyobb bitszámú elliptikus görbe opció a Bitcoinban. Mert ugye hát ezt nyilván senkire nem lehet rákényszeríteni, az opció lesz, legalábbis eleinte.

Tehát itt tartunk most, így 2026 decemberében. És hát azért ezek a dolgok, meg az ezzel kapcsolatos egyéb valós hackelések, meg az ilyen pletykák azért rányomták a bélyegüket erre az évre. Úgyhogy erről is csináltam egy kis visszatekintő ábrát.

– Összességében azt tudjuk mondani, hogy hogyha jól költöd el a bitcoinérmédet, ami ugye alapvető funkciója már minden egyes tárcának évek óta, hogy nem támogatják azt, hogy ugyanarra a címre fogadj és küldj el megint, akkor hogyha standard módon használod a Bitcoin tárcákat, akkor igazából hiába van kvantumszámítógépes technika, hiába állna elő az a fajta kapacitás, amit csak jósolnak, hogy majd egyszer lesz, akkor sem tudják elkölteni az érméidet, mivel az csak hash alapú, és nincs ott a publikus kulcs. Jól fogalmaztam ezt így meg?

– Hát igen, csak azért ez nagyon sok feltétel van, meg nagyon sokféle cím van. Egyébként megint fel tudom hozni, amit a múltkor is mondtam, hogy azért még a Satoshi Nakamotónak a 17 éve ott virító publikus kulcsait sem törték föl.

– Így van.

– Illetve az, amit mondtál, hogy a tárcák nem engednék azt, hogy te fölhasználd újra a címedet, ez nem igaz, mert nem a tárcától függ, hogy melyik címedre küldenek neked bitcoint. Tehát hogy ha te elküldtél egy címről a tárcában, és a tárca többet neked nem kínálja föl, de valahol meg lett jegyezve az a cím, vagy akár belekeresel ott valami belső menüben, meg lehet látni a régi címeidet is, és arra fogadsz újra bitcoint, az nem a tárcától függ, az már tőled függ, vagy a küldőtől függ, pontosabban.

– Így van.

– Tehát erre az embernek magának érdemes figyelni. De ez sem azt jelenti, hogyha most mondom, jelenleg 2026 decemberében, hogy ha kétszer fogadsz vagy kétszer küldesz ugyanarról a tárcáról, akkor tuti feltörik a bitcoinodat, mert erre nincsen gyakorlati tapasztalat vagy bizonyíték. Hát ilyenek voltak, mint a COLDCARD, amiről itt is sokat beszéltünk a múltkor, hogy rossz entrópiából indultunk, akkor fel tudják törni. Egyébként most volt pont a napokban egy hasonló történet a Ledgernek a Taproot címeivel kapcsolatban, hogy ott is valami rossz véletlen számot használtak, és sajnos onnan is loptak el bitcoinokat. De ez mindig kiderült, hogy az adott tárcának a hibája, és nem egy általános matematikai áttörés okozta.

– Igen.

– Úgyhogy hát ez a bear market, ami idénre volt aktuális, ugye a négyéves ciklusból. Tehát hogy félig igazam volt egész évben, félig meg nem. Mert én mindig mondtam, hogy négyéves ciklus van, és bear market lesz. Ugye mutogattam a vérgilisztás körábrát is, amit most nem tudok megmutatni, mert most nem fizettem elő. Bear market van, de mondtam, hogy itt azért érdemes óvakodni. Aztán amikor októberben jól, itt látszik, hogy fölment az árfolyam, akkor meg azt mondtam itt, hogy hát akkor vége volt hamarabb a bear marketnek. Na, akkor már viszont nem volt igazam, nem lett vége hamarabb a bear marketnek. Ehhez jól hozzájárult valószínűleg ez az AI-kvantum-elliptikus görbe pánikroham is az utóbbi hetekben, meg valószínűleg más tényezők is. Úgyhogy lett egy ilyen jó kis likvidációs kaszkádunk így decemberre, mint ahogy négyévente mindig szokott lenni, most is lett. Úgyhogy a Bitcoin négyéves ciklusai azok szépen működnek.

– És megint egy ilyen teljes fenyegetettség, egzisztenciális fenyegetés jelent meg, úgy, mint a Covidnál, hogy mind meghalunk. Itt az, hogy mindent feltörnek.

– Hát Bill Gates is megmondta. (nevetés)

– Hát elképesztő egyébként, mit rodeóznak még ezek az emberek teljesen nyilvánosan. Már meghazudtolták ezt az egészet, és be is bizonyították, hogy egyébként praktikusan nem feltörhető még mindig az, amire azt mondták, hogy meg fel van törve. Most már az AI-labok is lenyilatkozták ezt, és még Bill Gates még mindig ezzel jön elő még a héten.

– Hát jó, de hát ő az a tipikus példa, aki egyszer a 80-as években volt jó helyen, jókor, illetve nem ő, hanem az anyukája, aki beprotezsálta az IBM-hez, mert ott dolgozott, és akkor abból megcsinálta egyszer a szerencséjét, és azóta is ő a megmondóember. Tehát most már le kéne róla szokni.

– Igen. Na, mit hoztál még nekünk? Mi van még a tarsolyban?

– Itt még egy kicsit ki van emelve ez a decemberi történet. Volt egy vicces rész is, amin nagyot nevettem, amikor a Cloudflare-nek a CEO-ja kitweetelte ezt a „ne hagyjátok ezt figyelmen kívül, ne becsüljétek alá! Igen, tájékoztattak minket valamiről. Igen, komoly dologról van szó. Nem, egyelőre nem mondhatunk el minden részletet, de sürgős, hogy a titkosított rendszereket posztkvantum vagy poszt-AI szabványokra állítsuk át." Ugye innen, ezt tweetelte december 3-án, amikor volt állítólag valami titkos értekezlet a nagy AI-cégek és az NSA meg az ilyen nagyobb cégek részvételével. De a Cloudflare az egy ilyen webszervervédő szolgáltatásokat nyújtó nagy világmárka. Egyébként nekem nem egy túl szimpatikus cég.

– Most már nekem se.

– Nem is használtam soha a szolgáltatásait.

– Ők a lávalámpásak.

– Azt nem tudom, mi a lávalámpa, hogy az hogy jött.

– Az a random számgenerátoruk. Nem láttad a Cloudflare-nél?

– Ja, a képét láttam, de hogy az komoly?

– Az teljesen komoly. Az a random számgenerátoruk, igen.

– Hát végül is vicces. Legalább akkor érzik, hogy a random számgenerálás az egy kritikus dolog. Na, de hát ugye ebből a tweetből azért nem következik semmi. Ez simán lehet egy ilyen riogatás, egy ilyen FUD, meg amiről már beszéltem az előbb, hogy őnekik a „store now, decrypt later" támadás is számít, ami nekünk nem. És akkor a Bitcoin twitteresek elkezdtek hasonló stílusban ugyanilyeneket mondogatni napokon keresztül a Cloudflare-ről, hogy micsoda nagy baj van a Cloudflare-nél. Nem mondhatjuk meg pontosan, de jobb, ha ütemesen, gyorsan cselekszik mindenki. Ilyeneket írogattak, és nagyon vicces volt. És egyébként a Cloudflare-részvények akkor pár nap alatt zuhantak is 10%-ot, úgyhogy visszakapta az ember.

– Volt is valami támadás ellenük egyébként, valamilyen security breach talán.

– De arról se lehet semmit tudni. Igazából nem volt baj a szolgáltatásukkal, de ez a pletykaterjesztés ment, direkt így poénból. Tehát az tényleg nagyon vicces volt. Olvasgattam. Én szeretem az ilyen trollkodást.

Mi van még? Na igen, amit az előbb mondtam, a négyéves ciklusok összehasonlítása az előző hárommal. Ugye 2013–15-től, 17-ben, inkább 18-ban volt még egy, meg 22-ben, meg az idei év, a 26. Ezeket így egymásra rajzoltuk az AI-asszisztensemmel, már olyanom is van. Ez az egész év egyébként az AI-nak az iszonyú felgyorsulásáról szól, tehát hogy néha csak kapkodom a fejem, már ugye a saját munkámon belül is. Ezt az egész prezentációt az AI-asszisztensemmel raktuk össze. Egyébként azt akartam mondani, hogy én életemben nem csináltam prezentációt. Azt mindig ráhagytam azokra, akiknek van jobb szépérzéke. Most már tudok, így pikpakk, néhány óra alatt összeraktuk.

– Ez a lényeg. Tehát ügyes vagy, ezt így kell csinálni. Ez a lényeg, tudod, az AI-nál, csak egy kis kitekintés, hogy egyébként benne van a fejedben a tudás meg a tapasztalat. És hát eddig nem mindenkinek volt erőforrása, se ideje egyébként, vagy tudása előállítani olyan minőségben a gondolatait, ahogy egyébként a fejében benne van, és az AI ebben nekünk tud segíteni.

Sok mindenről beszéltünk, és úgy gondolom én, hogy a lényegi részébe beleláttunk, és nagyon szépen köszönöm, hogy ezt elmondtad nekünk, mert ezt így én sem tudtam. Ugye a kérdéseimből szerintem neked is nyilvánvalóvá vált, hogy azért én sem ismertem ezt a mélységét, viszont nagyon jó volt megismerni, belelátni a motorháztető alá. Még hogyha nem is mindig pontosan tudod, hogy mi történik a motorháztető alatt, de azt tudod, hogy egyébként ezek a dinamizmusok vannak, ezek a görbék vannak, ezek a fajta elvek. Ez szerintem nem árt, hogyha az ember kicsit képben van vele, és utat nyit esetleg azoknak, akik ebben mélyebben el akarnak majd mélyedni.

– Igen, mindenképp ez volt a cél. Én is fogok még mélyebben elmélyedni, pláne, hogy mondjuk megértsem a hashes dolgokat is, legalább ennyire. És egyébként még utoljára beraktam egy óvatlan jósló oldalt is. Azt majd egy év múlva vissza lehet rá térni.

– Na, mondd el, mit látsz 2027-re!

– De hát alapvetően annyi, hogy én azt gondolom, hogy akkor a négyéves ciklust folytatjuk, és akkor 27 az már a lassú emelkedés kezdete lesz, mondjuk 23-hoz hasonlóan, vagy 2019-hez hasonlóan, de nyilván nem lesz all-time high. És hát valószínűleg ezeknek a posztkvantum, hash alapú aláírási módszereknek a kikristályosodása meg tesztelése lesz még a jövőre, ami már valószínűleg egy pozitív hangulatot tud majd kelteni, hogy akkor na, a Bitcoin is fejlődik tényleg, és fölveszi a kesztyűt ezek ellen a pletykák ellen, amik vannak. Bár még nagyon sokan szkeptikusak, hogy az egésznek semmi értelme, mert tök jól elleszünk az elliptikus görbékkel, és bizonyíték nincs egyikre sem, másikra sem. Úgyhogy én nem akarom megmondani, hogy mi az igazság.

De az biztos, hogy, mit tudom én, az Adam Backék meg az ilyen ismertebb Bitcoin-fejlesztők, azok most ezen a SHRINCS, vagy hogy hívják, valami ilyesmi nevű hash alapú aláírásokon dolgoznak. Hát mondjuk ilyen címgenerálós eljárásokon dolgoznak, amivel ki tudjuk váltani az elliptikus görbéket, ennek a hátrányaival és előnyeivel együtt. És ez valószínűleg utána majd lesz egy nagy politikai vita, hogy akkor ez mennyire legyen kötelező, mit csináljunk azokkal a mondjuk Satoshi címeivel, amik esetleg tényleg meggyengülnek, és feltörhetővé válnak, akkor az jó-e az, hogyha feltörik, és akkor egyszer és mindenkorra megszabadulunk tőlük, vagy lockoljuk esetleg őket. Mind a kettő mellett vannak érvek, ellenérvek. Ez nem annyira technikai, inkább ilyen elméleti, filozófiai, politikai kérdés. Erről fogunk sokat beszélni szerintem jövőre.

– Akkor jövőre se fogunk egyébként unatkozni Bitcoin táján.

– Hát nem.

– Nem csak az árfolyam kérdés, hanem most már a matekot is megismertük. Az éven azért volt szó az entrópiáról. Valakinek ez új szó volt, részben nekem is, azért megtanultuk, hogy miért, hogy nem csak a kulcs számít, hanem az, hogy hogyan generálod le a kulcsot, az milyen véletlenszerűséggel számol. És most bejöttek az elliptikus görbék és a különböző matek kifejezések is a fogalomtárunkba. Szerintem egyáltalán nem baj. Én úgy gondolom, hogy ez mind erősíti a bitcoint. Tehát minden egyes ilyen kérdés vagy challenge, ezek a kihívások mind erősítik a bitcoint.

És szerintem sokkal több bizodalmam van nekem legalábbis ebben a rendszerben, a bitcoinökoszisztémában, mint bármilyen banki rendszerben. Hiszen itt nem boardok, nem igazgatótanácsok, nem a piac dönti, a piaci nyomás, nem a politikai nyomás fogja eldönteni, hogy a Bitcoin változzon-e vagy nem, hanem mi, emberek, a fejlesztők javaslatait tudjuk elfogadni vagy nem, egyetérteni vagy nem. Nem kell róla az ENSZ-nek döntenie, az EU-nak döntenie vagy az amerikai kormányzatnak. Ezt mi mind meg tudjuk csinálni. Ez sokkal agilisabb, sokkal ellenállóbb szervezet, mint bármilyen másik szervezet a világon.

Úgyhogy ezekkel a szavakkal is zárnám le ezt a beszélgetést. Tamás, én nagyon szépen köszönöm, hogy hoztad nekünk ezeket a diákat, és elmagyaráztad, hogy miről is van szó itt. Én nem mondom azt, hogy teljesen értettem mindegyik részét, de azért sokkal több mindent értek már most, mint amikor belekezdtünk a beszélgetésbe. Úgyhogy nagyon szépen köszönöm, hogy itt voltál velünk.

– Hát én se mondom, hogy 100%-ig értem, csak olyan 99-ig, amit elmondtam, de én köszönöm, hogy produkálhattam magam egy kicsit.

– Szuper volt. Nagyon jó volt, köszönjük szépen. Sziasztok!

– Sziasztok!

– Srácok, legközelebb is találkozunk, és kommenteljetek, kérdezzetek nyugodtan! Tamástól bármit kérdezhettek, meg az AI-otoktól is, hátha az is jól tud válaszolni. Még egyszer sziasztok!
