export const toneOrder = ["rahulik", "sõbralik", "julgem", "viisakas", "otsekohene", "naljakam"];

const situationDefinitions = [
  {
    category: "start",
    situation: "Tahan vestlust alustada",
    icon: "💬",
    variants: [
      {
        topic: "Klassikaaslasega koolipäevast alustamine.",
        mission: "Küsi ühelt klassikaaslaselt üks lihtne küsimus tunni või vahetunni kohta.",
        avoid: "Ära alusta liiga isiklikult, kui te veel hästi ei tunne.",
        theory: "madala riskiga algus",
        lines: {
          rahulik: ["Kuule, kas sa said aru, mis meil järgmiseks teha jäi?", "Mis osa sellest sulle kõige selgem või segasem tundus?"],
          sõbralik: ["Hei, kuidas sul see tund siiani läheb?", "Kas see teema on sinu jaoks pigem lihtne või tüütu?"],
          julgem: ["Ma mõtlesin, et küsin otse: kuidas sul tänane koolipäev läheb?", "Mis osa päevast on seni kõige normaalsem olnud?"],
          viisakas: ["Kas ma võin korraks küsida, mis ülesanne meil praegu oli?", "Kas sa alustasid juba või mõtled ka veel?"],
          otsekohene: ["Ma tahan lihtsalt juttu alustada. Kuidas sul see tund läheb?", "Mis sul praegu kõige rohkem peas on?"],
          naljakam: ["Mu aju jäi selle ülesande juures laadima. Kas sul töötab paremini?", "Mis koht sul kõige vähem segane tundub?"]
        }
      },
      {
        topic: "Uue inimesega tutvumine.",
        mission: "Alusta uue inimesega neutraalsest küsimusest, millele on lihtne vastata.",
        avoid: "Ära küsi kohe väga isiklikke detaile või sotsiaalmeedia kontosid.",
        theory: "psühholoogiline turvalisus",
        lines: {
          rahulik: ["Ma ei tea, kas me oleme varem rääkinud. Mina olen siin üsna uus selle seltskonna jaoks.", "Kuidas sul siin grupis siiani läinud on?"],
          sõbralik: ["Hei, ma olen sind siin näinud, aga me pole vist päriselt tutvunud.", "Kuidas sa siia klassi või gruppi sattusid?"],
          julgem: ["Ma ei tunne siin veel paljusid. Mis sinu nimi on?", "Kas sa oled siin juba kaua olnud?"],
          viisakas: ["Kas sobib, kui ma küsin, kuidas sind kutsutakse?", "Kas sa tunned siin juba teisi inimesi?"],
          otsekohene: ["Me pole varem rääkinud. Ma olen uudishimulik, millega sa vabal ajal tegeled?", "Mis asi sind praegu kõige rohkem huvitab?"],
          naljakam: ["Ma teen nüüd väikese tutvumiskatse: tere, mina olen mina.", "Kas see algus oli piisavalt normaalne või liiga ametlik?"]
        }
      },
      {
        topic: "Vahetunnis vestluse alustamine.",
        mission: "Kasuta vahetunnis ühte kerget küsimust, mis ei nõua pikka vastust.",
        avoid: "Ära jää peale käima, kui teine tahab puhata või omaette olla.",
        theory: "autonoomia austamine",
        lines: {
          rahulik: ["Kas sul on praegu paus või pead kohe kuhugi minema?", "Kui sul on hetk, kuidas su päev siiani on?"],
          sõbralik: ["Mis sa tavaliselt vahetunnis teed, kui õppimisest korraks kopp ees on?", "Kas pigem liigud ringi või oled rahulikult paigal?"],
          julgem: ["Mul on vahetunnis liiga vaikne. Räägime millestki?", "Mis teema sul praegu lihtne oleks?"],
          viisakas: ["Kas see koht on vaba või ootad kedagi?", "Kuidas sul päev siiani läinud on?"],
          otsekohene: ["Ma istun korraks siia. Kas sobib, kui räägime?", "Mis sul järgmine tund on?"],
          naljakam: ["Vahetund vajab paremat sisu kui lihtsalt seina vaatamine.", "Mis oleks hetkel parem teema: toit, muusika või kooli üle ellujäämine?"]
        }
      },
      {
        topic: "Trennis või huviringis alustamine.",
        mission: "Alusta vestlust ühise tegevuse või koha kaudu.",
        avoid: "Ära kommenteeri teise keha, välimust või oskusi halvustavalt.",
        theory: "ühise pinna leidmine",
        lines: {
          rahulik: ["Ma nägin, et sa käid vist samas trennis. Kuidas sul seal läheb?", "Mis osa sellest sulle kõige rohkem meeldib?"],
          sõbralik: ["Kas sa oled selles huviringis juba kaua käinud?", "Mis sind alguses siia tõi?"],
          julgem: ["Sa tundud selles asjas päris kodus. Kust sa alustasid?", "Kas algus oli raske või läks kuidagi loomulikult?"],
          viisakas: ["Kas ma võin küsida, kuidas see harjutus käib?", "Kas sul on mõni nipp, mis aitaks alustada?"],
          otsekohene: ["Ma olen siin natuke uus. Kas sa saad öelda, mis tavaliselt edasi tehakse?", "Mis osa sellest kõige olulisem on?"],
          naljakam: ["Ma üritan aru saada, kas ma teen seda õigesti või leiutan uut stiili.", "Kuidas sina aru saad, et asi liigub õiges suunas?"]
        }
      },
      {
        topic: "Bussis või kooliteel alustamine.",
        mission: "Alusta olukorrast tuleva lihtsa küsimusega ja austa teise ruumi.",
        avoid: "Ära hoia vestlust kinni, kui teine paneb kõrvaklapid või vastab väga lühidalt.",
        theory: "piiride märkamine",
        lines: {
          rahulik: ["Kas sa sõidad tavaliselt sama bussiga?", "Kas hommikud on sul pigem rahulikud või kiired?"],
          sõbralik: ["See buss on täna üllatavalt täis. Kas sul on ka pikk sõit?", "Mida sa tavaliselt sõidu ajal teed?"],
          julgem: ["Ma olen sind mitu korda samal kooliteel näinud. Kuidas sul hommik läheb?", "Kas sa oled rohkem hommikuinimene või mitte eriti?"],
          viisakas: ["Kas siia kõrvale võib istuda?", "Kui sobib rääkida, siis kuidas su päev algas?"],
          otsekohene: ["Me sõidame vist sama teed. Mis koolipäev sul täna ees on?", "Kas midagi head ka täna plaanis on?"],
          naljakam: ["See bussisõit vajab väikest kõrvalteemat.", "Kas valime teemaks ilma, kooli või midagi vähem igavat?"]
        }
      },
      {
        topic: "Sõnumi alustamine.",
        mission: "Saada üks lihtne sõnum ilma seda kümme korda ümber kirjutamata.",
        avoid: "Ära saada järjest mitu sõnumit, kui teine pole vastanud.",
        theory: "autonoomia austamine",
        lines: {
          rahulik: ["Hei, kuidas sul täna läinud on?", "Kas sul on olnud pigem rahulik või kiire päev?"],
          sõbralik: ["Hei, mulle tuli meelde see asi, millest enne rääkisime.", "Kuidas sul sellega vahepeal läinud on?"],
          julgem: ["Ma mõtlesin, et kirjutan sulle. Kuidas sul päriselt läheb?", "Mis sul viimasel ajal kõige rohkem aega võtab?"],
          viisakas: ["Hei, kas sul oleks hiljem hetk rääkida?", "Kui praegu ei sobi, siis pole hullu."],
          otsekohene: ["Hei, tahtsin korraks küsida, kuidas sul läheb.", "Kas sul on praegu pigem jututuju või hiljem?"],
          naljakam: ["Minu sõnumi alustamise oskus on umbes 3 kümnest, aga hei.", "Kuidas sul päev läheb?"]
        }
      },
      {
        topic: "Grupis kaasa rääkimine.",
        mission: "Lisa grupivestlusse üks lühike mõte, ilma et võtaksid kogu vestlust üle.",
        avoid: "Ära tee teiste mõtteid maha, kui lisad enda oma.",
        theory: "väike eneseavamine",
        lines: {
          rahulik: ["Ma kuulasin ja mul tekkis üks mõte.", "Kas võin selle korraks lisada?"],
          sõbralik: ["See teema kõlab huvitavalt. Mina mõtlesin sellest natuke nii.", "Kas teil oli sama tunne või teistmoodi?"],
          julgem: ["Ma tulen korraks teie juttu vahele, sest see teema kõlas hea.", "Mis te sellest praegu arvate?"],
          viisakas: ["Kas ma võin ühe mõtte juurde lisada?", "Mulle tundus, et siin on veel üks võimalus."],
          otsekohene: ["Ma tahaks ka korraks kaasa rääkida.", "Minu mõte on see, et võiks proovida lihtsamalt."],
          naljakam: ["Ma avan nüüd oma ühe lause pikkuse arvamusakna.", "Kas see mõte sobib siia või panen akna kinni?"]
        }
      },
      {
        topic: "Inimesega, kellega pole ammu rääkinud.",
        mission: "Võta vana tuttavaga ühendust ilma etteheite või surveta.",
        avoid: "Ära tee etteheidet, et teine pole ise kirjutanud.",
        theory: "mittehäbistav sõnastus",
        lines: {
          rahulik: ["Me pole ammu rääkinud. Kuidas sul vahepeal läinud on?", "Mis sul viimasel ajal kõige rohkem meeles on olnud?"],
          sõbralik: ["Hei, ma nägin midagi, mis tuletas sind meelde.", "Kuidas sul viimasel ajal läinud on?"],
          julgem: ["Ma mõtlesin, et oleks tore jälle rääkida.", "Kas sul on kunagi sel nädalal jututuju?"],
          viisakas: ["Hei, loodan, et sul läheb hästi. Kuidas sul viimasel ajal on?", "Kui tahad, võiks millalgi juttu ajada."],
          otsekohene: ["Meie suhtlus jäi kuidagi vaikseks. Mina oleksin valmis jälle rääkima.", "Kas sul oleks ka soovi?"],
          naljakam: ["Tere üle pika aja. Ma ei kadunud kosmosesse, lihtsalt elu läks vahepeal kiireks.", "Kuidas sul läinud on?"]
        }
      },
      {
        topic: "Tagasihoidlik algus.",
        mission: "Harjuta algust, mis annab teisele võimaluse ka ära öelda.",
        avoid: "Ära võta isiklikult, kui teine praegu rääkida ei taha.",
        theory: "autonoomia austamine",
        lines: {
          rahulik: ["Kas sul on praegu hetk rääkida või tahad pigem omaette olla?", "Kui sobib, siis tahtsin lihtsalt küsida, kuidas sul läheb."],
          sõbralik: ["Ma ei taha segada, aga võin korraks midagi küsida?", "Kuidas su päev siiani on olnud?"],
          julgem: ["Ma tavaliselt ei alusta ise, aga proovin praegu.", "Kas sul on mõni lihtne teema, millest rääkida?"],
          viisakas: ["Kas sobib, kui ma korraks liitun?", "Kui ei sobi, siis kõik hästi."],
          otsekohene: ["Ma olen natuke vaikne, aga tahaks juttu alustada.", "Kas sa viitsid korraks rääkida?"],
          naljakam: ["Ma teen väikese sotsiaalse soojenduse. Kas sina oled nõus testpublik olema?", "Alustame millestki lihtsast?"]
        }
      },
      {
        topic: "Julgem ja naljakas, aga turvaline algus.",
        mission: "Kasuta julgemat algust nii, et teisel on lihtne vastata või mitte vastata.",
        avoid: "Ära tee nalja teise inimese välimuse, pere või nõrkuste üle.",
        theory: "turvaline huumor",
        lines: {
          rahulik: ["Mul on tunne, et hea teema päästaks selle hetke ära.", "Kas sul on mõni lihtne küsimus või pakun ise?"],
          sõbralik: ["Ma küsin ühe täiesti tavalise asja: mis sul täna hästi läks?", "Kas see oli väike asi või päriselt hea hetk?"],
          julgem: ["Ma proovin nüüd julgemat algust: sa tundud huvitav inimene.", "Mis teema sind viimasel ajal päriselt köitnud on?"],
          viisakas: ["Kas sobib, kui küsin midagi natuke suvalist?", "Mis oli su nädala kõige parem hetk?"],
          otsekohene: ["Räägime millestki, mis pole ainult kool.", "Mis asi sul viimasel ajal tuju paremaks teeb?"],
          naljakam: ["Mul on vaja väikest arvamust: kas tänane päev on normaalne või kahtlane?", "Mis selle päeva selliseks teeb?"]
        }
      }
    ]
  },
  {
    category: "continue",
    situation: "Jutt jäi seisma",
    icon: "⏸️",
    variants: [
      {
        topic: "Piinlik vaikus.",
        mission: "Nimeta paus rahulikult või liigu sellest väikese küsimusega edasi.",
        avoid: "Ära süüdista teist vaikuse pärast.",
        theory: "psühholoogiline turvalisus",
        lines: {
          rahulik: ["Meil jäi korraks vaikseks, aga see on okei.", "Mis sul täna veel ees on?"],
          sõbralik: ["Vaikus juhtus. Võtame mingi lihtsa teema?", "Mis su nädalas seni kõige parem hetk oli?"],
          julgem: ["Ma ei lase sellel vaikusel võita.", "Mis teema selle vestluse uuesti käima paneks?"],
          viisakas: ["Ma küsin midagi lihtsat, kui sobib.", "Mis sul viimasel ajal kõige rohkem aega võtab?"],
          otsekohene: ["See jäi korraks vaikseks. Räägime millestki muust?", "Kas sul on mõni teema, millest sul on lihtne rääkida?"],
          naljakam: ["Meie vestlus tegi korraks laadimisekraani.", "Mis teema selle uuesti tööle paneks?"]
        }
      },
      {
        topic: "Teine vastas lühidalt.",
        mission: "Kontrolli rahulikult, kas teine tahab jätkata või pigem teemat vahetada.",
        avoid: "Ära nõua, et teine rohkem seletaks.",
        theory: "autonoomia austamine",
        lines: {
          rahulik: ["Sa vastasid üsna lühidalt. Kas see teema pole praegu sinu jaoks hea?", "Võime vabalt midagi muud võtta."],
          sõbralik: ["Ma ei taha peale käia. Kas räägime sellest või vahetame teemat?", "Mis sulle praegu lihtsam oleks?"],
          julgem: ["Ma küsin otse: kas sul pole jututuju või oli lihtsalt kiire vastus?", "Kui tahad, valime uue teema."],
          viisakas: ["Kui see teema ei sobi, siis pole hullu.", "Millest sul oleks mugavam rääkida?"],
          otsekohene: ["Kas sa tahad sellest rääkida või jätame selle sinnapaika?", "Mõlemad variandid sobivad."],
          naljakam: ["Sain vastuseks miniversiooni. Kas tellin pikema või vahetame kanalit?", "Mis variant sobib?"]
        }
      },
      {
        topic: "Jätkuküsimuse küsimine.",
        mission: "Võta ühest teise lausest kinni ja küsi täpsustav küsimus.",
        avoid: "Ära muuda jätkuküsimust ülekuulamiseks.",
        theory: "peegeldamine",
        lines: {
          rahulik: ["Sa ütlesid enne, et see oli tüütu.", "Mis osa täpsemalt?"],
          sõbralik: ["See koht, mida sa mainisid, kõlas huvitavalt.", "Kuidas see algas?"],
          julgem: ["Oota, see osa jäi mind huvitama.", "Mis pärast seda juhtus?"],
          viisakas: ["Kas ma võin selle kohta täpsustuse küsida?", "Mida sa selle all mõtlesid?"],
          otsekohene: ["Räägi sellest ühest kohast rohkem.", "Mis seal sinu jaoks kõige olulisem oli?"],
          naljakam: ["Ma võtan sellest lausest kinni nagu vahetunni viimasest minutist.", "Mis seal edasi sai?"]
        }
      },
      {
        topic: "Teema vahetamine.",
        mission: "Vaheta teemat nii, et teine ei tunneks, et tema jutt lõigati ära.",
        avoid: "Ära lõika teise juttu poole pealt läbi.",
        theory: "vestluse pehme suunamine",
        lines: {
          rahulik: ["Ma vahetaks korraks teemat, kui sobib.", "Mis sul viimasel ajal midagi head on olnud?"],
          sõbralik: ["Räägime vahepeal millestki kergemast?", "Mis muusikat sa viimasel ajal kuulad?"],
          julgem: ["Ma toon siia uue teema enne, kui mõlemal mõte kinni jookseb.", "Mis asi sind praegu kõige rohkem huvitab?"],
          viisakas: ["Kas sobib, kui liigume teise teema juurde?", "Millest sul oleks praegu mugav rääkida?"],
          otsekohene: ["See teema vist ei jookse. Vahetame?", "Kas võtame kooli, muusika või nädalavahetuse?"],
          naljakam: ["Teemavahetuse rong saabub perroonile.", "Kas hüppame peale või jääme siia vaikust vaatama?"]
        }
      },
      {
        topic: "Vestluse sügavamaks muutmine.",
        mission: "Küsi sügavam küsimus alles siis, kui kontakt tundub turvaline.",
        avoid: "Ära küsi väga isiklikku asja inimeselt, kes pole valmis jagama.",
        theory: "avatud küsimus",
        lines: {
          rahulik: ["Kui sa tahad natuke sügavamalt vastata, siis küsin ühe asja.", "Mis on viimasel ajal sinu jaoks oluline olnud?"],
          sõbralik: ["Ma kuulan hea meelega, kui tahad sellest rohkem rääkida.", "Mis seal sinu jaoks kõige tähtsam oli?"],
          julgem: ["Ma küsin midagi päris, aga sa ei pea vastama, kui ei taha.", "Mis sind viimasel ajal kõige rohkem mõtlema on pannud?"],
          viisakas: ["Kas sobib, kui küsin natuke tõsisema küsimuse?", "Mis aitab sul tavaliselt rahulikumaks saada?"],
          otsekohene: ["Räägime korraks päris teemast.", "Mis asi on sul viimasel ajal raske või hea olnud?"],
          naljakam: ["Ma panen korraks naljaraadio vaiksemaks ja küsin päris asja.", "Mis on su nädalas olnud kõige olulisem hetk?"]
        }
      },
      {
        topic: "Vestluse pehme lõpetamine.",
        mission: "Lõpeta vestlus sõbralikult enne, kui see venib ebamugavaks.",
        avoid: "Ära kao lihtsalt ära, kui saad ühe lausega lõpetada.",
        theory: "vestluse pehme lõpetamine",
        lines: {
          rahulik: ["Ma pean varsti liikuma, aga oli hea rääkida.", "Jätkame teinekord?"],
          sõbralik: ["Mul oli tore juttu ajada. Ma liigun nüüd edasi.", "Räägime hiljem jälle?"],
          julgem: ["Ma lõpetan enne, kui vestlus väsib ära.", "Aga see oli päriselt tore."],
          viisakas: ["Ma pean nüüd minema, aitäh vestluse eest.", "Näeme hiljem."],
          otsekohene: ["Ma lähen nüüd edasi, aga hea oli rääkida.", "Võtame mõni teine kord uuesti."],
          naljakam: ["Ma lahkun enne, kui mu jututeemade varu nulli kukub.", "Jätkame järgmisel hooajal?"]
        }
      },
      {
        topic: "Kerge huumor vestluse jätkamiseks.",
        mission: "Kasuta huumorit ainult nii, et see ei käi kellegi pihta.",
        avoid: "Ära tee nalja teise välimuse, pere või nõrkuste kohta.",
        theory: "turvaline huumor",
        lines: {
          rahulik: ["Ma küsin midagi kergemat.", "Kas sa pigem elaksid nädal ilma telefonita või nädal ilma muusikata?"],
          sõbralik: ["Olgu, üks suvaline küsimus vahele.", "Mis asi sind viimati päriselt naerma ajas?"],
          julgem: ["Teen nüüd vestluse päästeküsimuse.", "Mis oleks kõige mõttetum supervõime, mis ikkagi natuke aitaks?"],
          viisakas: ["Kas sobib üks naljakam küsimus?", "Kas sa pigem oskaksid lennata või kõik keeled ära õppida?"],
          otsekohene: ["Võtame naljakama teema.", "Mis toit võiks vabalt kaduda ja sa ei igatseks seda?"],
          naljakam: ["Olgu, teen nüüd täiesti suvalise küsimuse.", "Kas sa pigem räägiksid päev otsa riimis või ainult sosinal?"]
        }
      },
      {
        topic: "Teise öeldu peegeldamine.",
        mission: "Kontrolli ühe lausega, kas said teisest õigesti aru.",
        avoid: "Ära pane teisele sõnu suhu.",
        theory: "peegeldamine",
        lines: {
          rahulik: ["Kas ma sain õigesti aru, et sind häiris just see osa?", "Kas see oli nii või panin mööda?"],
          sõbralik: ["Tundub, et see oli sinu jaoks päris väsitav.", "Kas ma saan õigesti aru?"],
          julgem: ["Ma proovin kokku võtta: asi polnud ainult selles ühes juhtumis, eks?", "Mis mul puudu jäi?"],
          viisakas: ["Kas sobib, kui ma kordan üle, kuidas ma aru sain?", "Siis saad parandada, kui eksin."],
          otsekohene: ["Nii et põhiprobleem oli ajastus?", "Või oli midagi muud olulisem?"],
          naljakam: ["Teen väikese kokkuvõttekatse, eksamit ei ole.", "Kas sain enam-vähem pihta?"]
        }
      },
      {
        topic: "Ise natuke midagi jagada.",
        mission: "Jaga väike enda mõte ja küsi siis teiselt, mitte ära võta kogu ruumi.",
        avoid: "Ära muuda vestlust ainult enda looks.",
        theory: "väike eneseavamine",
        lines: {
          rahulik: ["Mul oli sel nädalal ka üks sarnane hetk.", "Kas sul juhtus see pigem koolis või väljaspool?"],
          sõbralik: ["Ma jagan ühe väikese asja ka enda poolt.", "Kas sul on midagi sarnast olnud?"],
          julgem: ["Ma ütlen ausalt, mul on selle teemaga vahel sama tunne.", "Mis sind selle juures kõige rohkem aitab?"],
          viisakas: ["Ma võin enda kogemusest ühe lause öelda, kui sobib.", "Kas see kõlab tuttavalt või mitte?"],
          otsekohene: ["Mul on sellega umbes sama kogemus.", "Kuidas sina tavaliselt sellega toime tuled?"],
          naljakam: ["Minu aju teeb sellistes olukordades tavaliselt väikese suitsupausi.", "Kas sul on ka nii või töötad paremini?"]
        }
      },
      {
        topic: "Kohmetuse vältimine.",
        mission: "Tee kohmetus väikseks ja liigu edasi lihtsa valikuga.",
        avoid: "Ära tee kohmetusest suurt probleemi.",
        theory: "psühholoogiline turvalisus",
        lines: {
          rahulik: ["See läks korraks kohmakaks, aga pole hullu.", "Võtame lihtsama teema?"],
          sõbralik: ["Ma arvan, et kohmetus on lihtsalt vestluse osa.", "Kas räägime millestki kergest?"],
          julgem: ["Ma kuulutan selle kohmetuse lõppenuks.", "Mis teema tuleb järgmiseks?"],
          viisakas: ["Pole hullu, vahel jääbki mõte seisma.", "Kas soovid rääkida millestki muust?"],
          otsekohene: ["See oli natuke kohmetu. Liigume edasi?", "Kas võtame uue küsimuse?"],
          naljakam: ["Kohmetus sai kohaloleku kirja. Saadame ta nüüd koju?", "Mis teemaga jätkame?"]
        }
      }
    ]
  },
  {
    category: "help",
    situation: "Tahan küsida abi",
    icon: "🙋",
    variants: [
      {
        topic: "Koolitööga abi küsimine.",
        mission: "Küsi abi ühe konkreetse osa kohta, mitte kogu töö kohta korraga.",
        avoid: "Ära ütle enda kohta halvasti, kui mõni koht jäi segaseks.",
        theory: "konkreetne abipalve",
        lines: {
          rahulik: ["Ma jäin selle ülesande juures kinni.", "Kas sa saad näidata, kust alustada?"],
          sõbralik: ["Kas sa viitsid korraks vaadata, kas ma olen õigel teel?", "Mis sul siin esimesena silma jääb?"],
          julgem: ["Ma tahan sellest päriselt aru saada, aga praegu ei saa edasi.", "Mis oleks esimene samm?"],
          viisakas: ["Kas sa saaksid mulle seda korraks seletada?", "Kuidas sina sellest aru said?"],
          otsekohene: ["Mul on abi vaja just selle kohaga.", "Kas see valem või mõte on õige?"],
          naljakam: ["Mu aju jäi selle ülesande juures ukse taha.", "Kas sa aitad tal sisse tagasi tulla?"]
        }
      },
      {
        topic: "Klassikaaslaselt abi küsimine.",
        mission: "Küsi klassikaaslaselt abi nii, et tal on lihtne ka hilisemat aega pakkuda.",
        avoid: "Ära eelda, et teine peab kohe oma töö pooleli jätma.",
        theory: "autonoomia austamine",
        lines: {
          rahulik: ["Kas sul on hetk, et seda kohta vaadata?", "Kui praegu ei sobi, võin hiljem küsida."],
          sõbralik: ["Sa tundusid sellest osast aru saavat. Kas sa aitaksid mind korraks?", "Mis oli sinu jaoks võti?"],
          julgem: ["Ma küsin sinult, sest sul paistis see hästi minevat.", "Kuidas sa sellele lähenesid?"],
          viisakas: ["Kas saaksid pärast tundi korraks seletada, kuidas sa seda lahendasid?", "Ma proovin enne ise ühe variandi ära."],
          otsekohene: ["Ma ei saa sellest näitest aru.", "Kas sa näitad mulle esimese sammu?"],
          naljakam: ["Sinu vihik näeb välja nagu ta teab midagi, mida minu oma ei tea.", "Kas jagad vihjeks esimese sammu?"]
        }
      },
      {
        topic: "Õpetajalt abi küsimine.",
        mission: "Küsi õpetajalt üks täpsustav küsimus siis, kui segadus tekib.",
        avoid: "Ära alusta süüdistusega, et õpetaja ei seletanud üldse.",
        theory: "mittehäbistav sõnastus",
        lines: {
          rahulik: ["Õpetaja, ma ei saanud sellest osast veel aru.", "Kas saaksite ühe näite veel tuua?"],
          sõbralik: ["Kas ma võin ühe koha üle küsida?", "Mul jäi segaseks, mida siin täpselt tegema peab."],
          julgem: ["Ma tahan järje peale saada, aga see koht läks kaduma.", "Mis oleks kõige parem viis uuesti alustada?"],
          viisakas: ["Õpetaja, kas saaksite seda kohta korraks uuesti seletada?", "Kas alustada tuleks reeglist või näitest?"],
          otsekohene: ["Mul jäi see juhis segaseks.", "Kas te saate öelda, mis esimene samm on?"],
          naljakam: ["Mul läks selle teemaga väike sõlm peale.", "Kas saaksite aidata selle esimese otsa lahti teha?"]
        }
      },
      {
        topic: "Sõbralt abi küsimine.",
        mission: "Palu sõbralt abi nii, et sa ei pane talle kogu vastutust.",
        avoid: "Ära tee sõbrast oma probleemi ainukest lahendajat.",
        theory: "empaatiline abipalve",
        lines: {
          rahulik: ["Kas sa saaksid mind korraks kuulata?", "Mul oleks abi sellest, kui sa aitaksid mõtted järjestada."],
          sõbralik: ["Mul on väike ummik. Kas sa viitsid minuga selle läbi mõelda?", "Mis sulle esimese asjana pähe tuleb?"],
          julgem: ["Ma küsin abi enne, kui ma selle asja üle mõtlen.", "Kas aitad mul esimese sammu valida?"],
          viisakas: ["Kas sul oleks täna hetk, et mind ühe asjaga aidata?", "Kui ei sobi, saan ka hiljem küsida."],
          otsekohene: ["Mul on vaja, et keegi kuulaks ja küsiks paar küsimust.", "Kas sa saad seda teha?"],
          naljakam: ["Mu mõtted on praegu nagu sassis laadijajuhe.", "Kas aitad ühe otsa üles leida?"]
        }
      },
      {
        topic: "Juhendist arusaamine.",
        mission: "Muuda segane juhend üheks konkreetseks küsimuseks.",
        avoid: "Ära tee nägu, et juhend on selge, kui see ei ole.",
        theory: "selge vajaduse sõnastamine",
        lines: {
          rahulik: ["Ma lugesin juhendit, aga üks koht jäi segaseks.", "Kas siin peab tegema näite või seletuse?"],
          sõbralik: ["Kas sa saad öelda, mida see osa juhendis tähendab?", "Kuidas sina sellest aru saad?"],
          julgem: ["Ma ei taha valesti teha, nii et küsin üle.", "Mis on siin tegelik ülesanne?"],
          viisakas: ["Kas ma võin juhendi kohta täpsustuse küsida?", "Milline osa tuleb esimesena teha?"],
          otsekohene: ["Ma ei saa juhendist aru.", "Kas see tähendab, et pean kirjutama või lahendama?"],
          naljakam: ["Ma lugesin juhendit, aga juhend ei lugenud mind vastu.", "Mis siin päriselt teha tuleb?"]
        }
      },
      {
        topic: "Kui ei oska alustada.",
        mission: "Küsi abi ainult algusega ja proovi siis ise edasi.",
        avoid: "Ära palu teisel kogu töö sinu eest ära teha.",
        theory: "väike konkreetne palve",
        lines: {
          rahulik: ["Ma ei oska praegu esimest sammu valida.", "Kas sa saad aidata mul alguse paika panna?"],
          sõbralik: ["Kas sa aitaksid mul lihtsalt alustada?", "Pärast esimest sammu proovin ise edasi."],
          julgem: ["Ma olen nullpunktis, aga tahan liikuma saada.", "Mis oleks kõige väiksem algus?"],
          viisakas: ["Kas saaksite öelda, millest oleks mõistlik alustada?", "Kas esimene samm on lugeda, kirjutada või arvutada?"],
          otsekohene: ["Ma ei tea, mida esimesena teha.", "Ütle mulle palun üks esimene samm."],
          naljakam: ["Ma seisan selle töö ees nagu lukus ukse taga.", "Kus võti võiks olla?"]
        }
      },
      {
        topic: "Kui kardab rumal välja näha.",
        mission: "Küsi üks küsimus, mida oled edasi lükanud.",
        avoid: "Ära vabanda mitu korda selle eest, et sa õpid.",
        theory: "psühholoogiline turvalisus",
        lines: {
          rahulik: ["Ma kardan, et see küsimus kõlab lihtsana, aga ma ei saanud aru.", "Kas sa seletaksid selle osa rahulikult üle?"],
          sõbralik: ["Ma ei taha teeselda, et sain aru.", "Kas sa saad mulle seda lihtsamalt öelda?"],
          julgem: ["Võib-olla see on ilmne, aga ma küsin ikkagi.", "Mida see koht täpselt tähendab?"],
          viisakas: ["Vabandust, ma vajan siin täpsustust.", "Kas saaksite selle mõtte veel kord lahti seletada?"],
          otsekohene: ["Ma ei saanud aru ja tahan küsida.", "Mis siin toimub?"],
          naljakam: ["Ma küsin nüüd küsimuse, mida mu uhkus üritas ära peita.", "Kuidas see asi tegelikult käib?"]
        }
      },
      {
        topic: "Kui jäi teemast maha.",
        mission: "Ütle ausalt, et tahad järjele saada, ja küsi konkreetset kohta.",
        avoid: "Ära oota, kuni kõik kuhjub korraga.",
        theory: "mittehäbistav sõnastus",
        lines: {
          rahulik: ["Ma jäin selle teemaga natuke maha.", "Millise osa peaksin kõigepealt üle vaatama?"],
          sõbralik: ["Mul läks järjekord käest ära. Kas sa aitad mul aru saada, kust jätkata?", "Mis on siin kõige olulisem?"],
          julgem: ["Ma ei taha enam maha jääda, nii et küsin praegu.", "Mis on esimene asi, mis tuleb selgeks saada?"],
          viisakas: ["Kas saaksite öelda, mida ma puudunud osast järgi peaksin tegema?", "Milline materjal on kõige tähtsam?"],
          otsekohene: ["Ma olen teemast maas.", "Kust ma järgi võtan?"],
          naljakam: ["Ma jäin sellest teemast nagu bussist maha.", "Kus on järgmine peatus, kust peale saada?"]
        }
      },
      {
        topic: "Kui vajab rahulikku selgitust.",
        mission: "Ütle, milline selgituse viis sind aitaks.",
        avoid: "Ära teeskle, et tempo sobib, kui sa ei jõua kaasa.",
        theory: "selge vajaduse sõnastamine",
        lines: {
          rahulik: ["Mul oleks lihtsam, kui keegi seletaks seda aeglasemalt.", "Kas sa saad ühe korra rahulikult läbi käia?"],
          sõbralik: ["Kas sa seletaksid seda ühe näite peal?", "Nii jõuab mulle paremini kohale."],
          julgem: ["Ma vajan praegu aeglasemat versiooni.", "Kas saad selle sammudeks teha?"],
          viisakas: ["Kas oleks võimalik seda rahulikumas tempos seletada?", "Ma tahan kindel olla, et saan aru."],
          otsekohene: ["Palun seleta seda aeglasemalt.", "Mis on esimene ja mis teine samm?"],
          naljakam: ["Mu mõte liigub praegu jalgrattaga, mitte raketiga.", "Kas sa seletad veidi aeglasemalt?"]
        }
      },
      {
        topic: "Väike konkreetne abi.",
        mission: "Sõnasta abipalve nii väikeseks, et sellele on lihtne vastata.",
        avoid: "Ära tee palvet nii üldiseks, et teine ei tea, kust alustada.",
        theory: "konkreetne abipalve",
        lines: {
          rahulik: ["Mul on vaja abi ainult selle ühe kohaga.", "Kas see lause sobib siia?"],
          sõbralik: ["Kas sa vaataksid korraks ainult seda vastust?", "Kas see tundub loogiline?"],
          julgem: ["Ma küsin väikest asja, et edasi liikuda.", "Kas see mõte on õiges suunas?"],
          viisakas: ["Kas saaksite kontrollida ainult selle ühe sammu?", "Kui see on õige, proovin ise edasi."],
          otsekohene: ["Kontrolli palun seda ühte kohta.", "Kas siin on viga?"],
          naljakam: ["Mul on miniabipalve, mitte terve päästeoperatsioon.", "Kas see üks koht on õige?"]
        }
      }
    ]
  },
  {
    category: "boundary",
    situation: "Tahan öelda “ei”",
    icon: "✋",
    variants: [
      {
        topic: "Kutsele ei ütlemine.",
        mission: "Ütle kutsele ei lühidalt ja sõbralikult.",
        avoid: "Ära valeta keerulist vabandust, kui piisab lihtsast vastusest.",
        theory: "piiride seadmine",
        lines: {
          rahulik: ["Ma täna ei tule, mul on vaja rahulikumat õhtut.", "Võib-olla mõni teine kord."],
          sõbralik: ["Aitäh kutsumast, aga ma jätan seekord vahele.", "Loodan, et teil tuleb tore."],
          julgem: ["Ma ütlen seekord ei, kuigi kutse on tore.", "Mul on praegu teine vajadus."],
          viisakas: ["Aitäh pakkumast, aga ma ei saa seekord tulla.", "Võib-olla mõni teine päev sobib paremini."],
          otsekohene: ["Ma ei tule täna.", "Asi pole sinus, see lihtsalt ei sobi mulle."],
          naljakam: ["Mu tänane plaan on olla kodune laadimisjaam.", "Ma jätan kutse seekord vahele."]
        }
      },
      {
        topic: "Sõbrale ei ütlemine.",
        mission: "Ütle sõbrale korraga heatahtlikkus ja piir.",
        avoid: "Ära ütle jah ainult selleks, et halb tunne ära läheks.",
        theory: "empaatiline piir",
        lines: {
          rahulik: ["Ma hoolin sinust, aga ma ei saa seda praegu teha.", "Loodan, et mõistad."],
          sõbralik: ["Ma tahaks aidata, aga mul ei ole praegu jaksu.", "Kas leiame mõne teise lahenduse?"],
          julgem: ["Ma ütlen sulle ausalt ei, sest muidu lubaksin üle jõu.", "Ma ei taha sind alt vedada."],
          viisakas: ["Ma saan aru, et see oleks sulle mugav, aga ma ei saa praegu aidata.", "Loodan, et leiad teise variandi."],
          otsekohene: ["Ma ei saa seda sinu eest teha.", "Saan võib-olla natuke nõu anda."],
          naljakam: ["Mu abistamisaku on täna punases.", "Ma ei võta seda praegu enda peale."]
        }
      },
      {
        topic: "Grupisurvele ei ütlemine.",
        mission: "Jää oma otsuse juurde ilma teisi halvustamata.",
        avoid: "Ära lase end kaasa tõmmata, kui olukord tundub vale või ebaturvaline.",
        theory: "autonoomia austamine",
        lines: {
          rahulik: ["Ma saan aru, et teised teevad, aga mina jätan vahele.", "Te võite ise otsustada."],
          sõbralik: ["Ma olen teiega ikka sõber, aga seda ma ei tee.", "Lähme pigem millegi muu juurde."],
          julgem: ["Ei, ma ei tule sellega kaasa.", "See pole minu jaoks okei."],
          viisakas: ["Ma austan teie valikut, aga mina ei osale.", "Palun austage minu oma ka."],
          otsekohene: ["Ei. Mina seda ei tee.", "Ärge arvestage minuga selles plaanis."],
          naljakam: ["Minu sisemine häirekell ütles ei.", "Ma kuulan teda seekord."]
        }
      },
      {
        topic: "Ebamugavale naljale ei ütlemine.",
        mission: "Pane piir naljale, mis teeb haiget või alandab.",
        avoid: "Ära naera kaasa ainult selleks, et olukord kiiremini mööda läheks.",
        theory: "konkreetne käitumine, mitte isiku ründamine",
        lines: {
          rahulik: ["See nali ei olnud minu jaoks okei.", "Palun ära tee seda minu kohta."],
          sõbralik: ["Ma tean, et sa võib-olla ei mõelnud halvasti, aga see nali ei sobinud mulle.", "Võtame teise teema."],
          julgem: ["Stop, minu kohta selliseid nalju mitte.", "See läks üle piiri."],
          viisakas: ["Palun ära tee sellist nalja minu kohta.", "See pani mind ebamugavalt tundma."],
          otsekohene: ["Ära tee seda nalja minu kulul.", "See pole mulle naljakas."],
          naljakam: ["See nali kukkus minu jaoks valesse kohta.", "Tõstame ta teemast välja."]
        }
      },
      {
        topic: "Soovimatule tegevusele ei ütlemine.",
        mission: "Sõnasta oma ebamugavus selgelt ja rahulikult.",
        avoid: "Ära tee midagi ainult sellepärast, et kardad imelik näida.",
        theory: "psühholoogiline turvalisus",
        lines: {
          rahulik: ["Ma ei tunne end sellega mugavalt.", "Ma jätan selle tegemata."],
          sõbralik: ["See pole minu teema, aga võite ise otsustada.", "Ma tulen pigem hiljem tagasi."],
          julgem: ["See ei tundu mulle okei, nii et ma ei tee seda.", "Kui vaja, lähen praegu ära."],
          viisakas: ["Ma ei soovi selles osaleda.", "Palun ärge arvestage minuga."],
          otsekohene: ["Ei, ma ei tee seda.", "See on minu piir."],
          naljakam: ["Minu mugavustsoon pani sellele punase tule.", "Ma ei lähe sellega kaasa."]
        }
      },
      {
        topic: "Kui ei jaksa suhelda.",
        mission: "Ütle oma väsimus nii, et see ei ründa teist inimest.",
        avoid: "Ära tee oma väsimusest teise süüd.",
        theory: "vägivallatu suhtlemine",
        lines: {
          rahulik: ["Ma ei jaksa praegu suhelda, mul on vaja vaiksemat hetke.", "Räägime hiljem."],
          sõbralik: ["Sa pole midagi valesti teinud, mul on lihtsalt täna vähe jaksu.", "Võtame homme uuesti?"],
          julgem: ["Ma võtan praegu pausi suhtlemisest.", "Ma kirjutan siis, kui mul rohkem energiat on."],
          viisakas: ["Ma ei saa praegu rääkida, vajan natuke oma aega.", "Aitäh mõistmast."],
          otsekohene: ["Ma ei räägi praegu edasi.", "Mul on vaja puhata."],
          naljakam: ["Mu sotsiaalne aku on ühe protsendi peal.", "Ma lähen laadima ja räägime hiljem."]
        }
      },
      {
        topic: "Kui vajab oma aega.",
        mission: "Ütle oma vajadus ühe rahuliku lausega.",
        avoid: "Ära vabanda lõputult selle eest, et vajad ruumi.",
        theory: "piiride seadmine",
        lines: {
          rahulik: ["Mul on vaja täna natuke oma aega.", "See aitab mul rahuneda."],
          sõbralik: ["Ma olen sinuga hästi, aga tahan praegu üksi olla.", "Räägime hiljem edasi."],
          julgem: ["Ma võtan endale praegu ruumi.", "See pole arutelu, vaid minu vajadus."],
          viisakas: ["Ma sooviksin praegu omaette olla.", "Loodan, et saad aru."],
          otsekohene: ["Ma tahan praegu üksi olla.", "Palun ära võta seda isiklikult."],
          naljakam: ["Ma lähen korraks oma koopasse akut laadima.", "Tagasi tulen rahulikuma inimesena."]
        }
      },
      {
        topic: "Kui ei taha midagi jagada.",
        mission: "Hoia oma privaatsust ilma pikka põhjendust andmata.",
        avoid: "Ära jaga isiklikku infot ainult sellepärast, et kardad ebaviisakas näida.",
        theory: "piiride seadmine",
        lines: {
          rahulik: ["Ma ei taha seda praegu jagada.", "See on minu jaoks isiklik."],
          sõbralik: ["Ma jätan selle seekord enda teada.", "Räägime millestki muust."],
          julgem: ["Ma ei pea seda seletama. Ma lihtsalt ei jaga seda.", "Palun austa seda."],
          viisakas: ["Ma pigem ei räägi sellest.", "Aitäh, et mõistad."],
          otsekohene: ["Ei, ma ei jaga seda.", "See jääb minu teada."],
          naljakam: ["See info on praegu minu privaatkaustas.", "Ligipääsu ei anna."]
        }
      },
      {
        topic: "Kui teine surub peale.",
        mission: "Korda oma piiri rahulikult, kui teine ei kuula.",
        avoid: "Ära lase vestlusel muutuda pikaks kauplemiseks.",
        theory: "piiride seadmine",
        lines: {
          rahulik: ["Ma kuulen, et sa tahad, et ma nõustuksin, aga minu vastus on ei.", "Ma ei taha selle üle vaielda."],
          sõbralik: ["Ma saan aru, et sa tahad mind kaasa saada, aga ma jään ei juurde.", "Võtame selle teema maha."],
          julgem: ["Ma ütlesin ei ja see jääb nii.", "Palun ära suru peale."],
          viisakas: ["Ma olen oma vastuse öelnud.", "Palun austame seda."],
          otsekohene: ["Lõpeta peale käimine.", "Minu vastus ei muutu."],
          naljakam: ["Mu ei ei ole allahindluses.", "See jääb samaks."]
        }
      },
      {
        topic: "Viisakalt, aga kindlalt keeldumine.",
        mission: "Keeldu selgelt, nii et vastus ei jää segaseks.",
        avoid: "Ära pehmenda piiri nii palju, et see kaob ära.",
        theory: "selge piir",
        lines: {
          rahulik: ["Ma ei saa sellega nõustuda.", "Minu jaoks on vastus ei."],
          sõbralik: ["Aitäh, et küsisid, aga ma ei soovi.", "Loodan, et see on okei."],
          julgem: ["Ma ütlen selle selgelt: ei.", "Ma ei taha seda teha."],
          viisakas: ["Tänan pakkumast, kuid ma keeldun.", "Soovin, et mu vastust arvestataks."],
          otsekohene: ["Ei. See ei sobi mulle.", "Mu otsus on tehtud."],
          naljakam: ["Minu poolt tuleb viisakas, aga kindel ei.", "Pehme pakend, selge sisu."]
        }
      }
    ]
  },
  {
    category: "apology",
    situation: "Tahan vabandada",
    icon: "🫶",
    variants: [
      {
        topic: "Ütlesin halvasti.",
        mission: "Vabanda konkreetse lause või tooni eest ilma aga-sõnata.",
        avoid: "Ära alusta vabandust enda õigustamisega.",
        theory: "vastutuse võtmine",
        lines: {
          rahulik: ["Mul on kahju, et ma nii ütlesin.", "Ma saan aru, et see võis haiget teha."],
          sõbralik: ["Ma tahan vabandada selle eest, kuidas ma sinuga rääkisin.", "See ei olnud sinu suhtes okei."],
          julgem: ["Ma ütlesin halvasti ja võtan selle eest vastutuse.", "Kas sa tahad öelda, kuidas see sulle mõjus?"],
          viisakas: ["Vabandust, et ma kasutasin nii teravat tooni.", "Ma proovin seda rahulikumalt sõnastada."],
          otsekohene: ["Ma ütlesin halvasti. Vabandust.", "See oli minu viga."],
          naljakam: ["Mu suu jõudis enne mõtet kohale. Vabandust.", "Ma oleks pidanud rahulikumalt ütlema."]
        }
      },
      {
        topic: "Tegin nalja, mis tegi haiget.",
        mission: "Tunnista, kui nali ei mõjunud nii, nagu mõtlesid.",
        avoid: "Ära ütle, et teine lihtsalt ei saa naljast aru.",
        theory: "turvaline huumor",
        lines: {
          rahulik: ["Ma saan aru, et see nali tegi sulle haiget.", "Mul on kahju, et ma selle ütlesin."],
          sõbralik: ["Ma arvasin, et teen nalja, aga see läks üle piiri.", "Vabandust."],
          julgem: ["See nali oli minu poolt halb valik.", "Ma ei korda seda sinu kulul."],
          viisakas: ["Vabandust selle nalja pärast.", "See ei olnud austav."],
          otsekohene: ["Mu nali tegi haiget. Mul on kahju.", "Ma võtan selle tagasi."],
          naljakam: ["See nali maandus valesti ja vastutus on minu.", "Vabandust, ma ei tee seda uuesti."]
        }
      },
      {
        topic: "Jätsin vastamata.",
        mission: "Vabanda hilinenud vastuse eest ilma pikka vabanduste nimekirja tegemata.",
        avoid: "Ära tee nägu, et midagi ei juhtunud, kui teine ootas vastust.",
        theory: "vastutuse võtmine",
        lines: {
          rahulik: ["Vabandust, et ma ei vastanud.", "Ma oleks pidanud sulle varem märku andma."],
          sõbralik: ["Ma jätsin su ootama ja see polnud lahe.", "Kas sa tahad veel sellest rääkida?"],
          julgem: ["Ma kadusin vestlusest ära ja see oli minu poolt halb.", "Mul on kahju."],
          viisakas: ["Vabandust hilise vastuse pärast.", "Aitäh, et ootasid."],
          otsekohene: ["Ma ei vastanud õigel ajal. Vabandust.", "Ma proovin edaspidi selgemalt märku anda."],
          naljakam: ["Ma ei vasta vahel nii kiiresti, kui mu mõistus lubab. Vabandust.", "Seekord oleksin pidanud varem kirjutama."]
        }
      },
      {
        topic: "Murdsin lubadust.",
        mission: "Võta vastutus lubaduse murdmise eest ja paku realistlik parandus.",
        avoid: "Ära luba uut asja, kui sa pole kindel, et jõuad seda teha.",
        theory: "vastutuse võtmine",
        lines: {
          rahulik: ["Ma lubasin seda teha ja ei teinud. Vabandust.", "Ma saan aru, et see võis sind segada."],
          sõbralik: ["Ma vedasin selle lubadusega alt.", "Kas saan kuidagi asja parandada?"],
          julgem: ["Ma ei taha seda ilustada: ma ei pidanud lubadusest kinni.", "Ma tahan nüüd ausalt uue plaani teha."],
          viisakas: ["Vabandust, et ma kokkuleppest kinni ei pidanud.", "Kuidas oleks kõige parem edasi minna?"],
          otsekohene: ["Ma murdsin lubadust. Mul on kahju.", "Ma saan teha selleks uue realistliku aja."],
          naljakam: ["Mu lubadus ei jõudnud teostuseni ja see on minu jama.", "Vabandust, teen nüüd päris plaani."]
        }
      },
      {
        topic: "Rääkisin midagi edasi.",
        mission: "Tunnista usalduse rikkumist ilma seda väiksemaks tegemata.",
        avoid: "Ära ütle, et kõik niikuinii teadsid.",
        theory: "psühholoogiline turvalisus",
        lines: {
          rahulik: ["Ma rääkisin edasi asja, mis polnud minu jagada.", "Mul on kahju."],
          sõbralik: ["Ma rikkusin su usaldust ja tahan selle eest vabandada.", "Mida sa tahaksid, et ma nüüd teeksin?"],
          julgem: ["See oli minu poolt vale, et ma seda edasi rääkisin.", "Ma võtan vastutuse."],
          viisakas: ["Vabandust, et ma jagasin infot, mis pidi jääma sinu otsustada.", "Ma mõistan, kui see sind häiris."],
          otsekohene: ["Ma rääkisin sinu asja edasi. See oli vale.", "Mul on kahju."],
          naljakam: ["Mu suu ei pidanud ust kinni ja see polnud okei.", "Vabandust, ma parandan seda."]
        }
      },
      {
        topic: "Läksin liiga närvi.",
        mission: "Nimeta oma reaktsioon ilma teist süüdistamata.",
        avoid: "Ära ütle, et teine ajas sind selliseks.",
        theory: "vägivallatu suhtlemine",
        lines: {
          rahulik: ["Ma läksin enne liiga närvi.", "See polnud sinu suhtes õiglane."],
          sõbralik: ["Mul on kahju, et mu toon nii teravaks läks.", "Ma oleks pidanud pausi võtma."],
          julgem: ["Ma kaotasin rahu ja see tegi asja hullemaks.", "Vabandust."],
          viisakas: ["Vabandust, et ma reageerisin liiga tugevalt.", "Ma proovin järgmine kord rahulikumalt rääkida."],
          otsekohene: ["Ma läksin üle piiri. Vabandust.", "See oli minu vastutus."],
          naljakam: ["Mu sisemine helitugevus läks liiga põhja.", "Vabandust, see polnud okei."]
        }
      },
      {
        topic: "Segasin teist.",
        mission: "Anna teisele ruum oma mõte lõpuni öelda.",
        avoid: "Ära hakka kohe uuesti enda juttu jätkama.",
        theory: "empaatiline kuulamine",
        lines: {
          rahulik: ["Vabandust, ma segasin sulle vahele.", "Ütle palun oma mõte lõpuni."],
          sõbralik: ["Ma hüppasin liiga kiiresti vahele. Sorry.", "Mis sa tahtsid enne öelda?"],
          julgem: ["Ma võtan korraks tagasi: ma segasin sind.", "Jätka sina."],
          viisakas: ["Vabandust katkestamise pärast.", "Palun jätkake oma mõtet."],
          otsekohene: ["Ma katkestasin sind. Vabandust.", "Räägi edasi."],
          naljakam: ["Mu lause sõitis sinu omale ette. Vabandust.", "Sinu mõttel on eesõigus."]
        }
      },
      {
        topic: "Olin ebaõiglane.",
        mission: "Tunnista üks koht, kus sa ei olnud teise suhtes õiglane.",
        avoid: "Ära otsi kohe, kuidas enda käitumist paremaks rääkida.",
        theory: "mittehäbistav sõnastus",
        lines: {
          rahulik: ["Ma olin sinu suhtes ebaõiglane.", "Ma ei kuulanud kogu lugu ära."],
          sõbralik: ["Ma näen nüüd, et ma tegin liiga kiire järelduse.", "Vabandust selle pärast."],
          julgem: ["Ma panin sulle süü külge enne, kui aru sain.", "See oli vale."],
          viisakas: ["Vabandust, et ma hindasin olukorda liiga kiiresti.", "Ma oleks pidanud enne küsima."],
          otsekohene: ["Ma olin ebaõiglane. Vabandust.", "Ma kuulan nüüd sinu poole ära."],
          naljakam: ["Mu õiglustaju jäi enne ilmselt magama.", "Vabandust, ma tahan uuesti ja paremini kuulata."]
        }
      },
      {
        topic: "Tahan suhte korda teha.",
        mission: "Paku rääkimist ja jäta teisele õigus aega võtta.",
        avoid: "Ära suru leppimist peale kohe, kui sina oled valmis.",
        theory: "autonoomia austamine",
        lines: {
          rahulik: ["Ma tahaksin meie vahel asja rahulikumaks saada.", "Kas sa oleksid valmis millalgi rääkima?"],
          sõbralik: ["See sõprus on mulle tähtis ja ma ei taha, et see nii jääks.", "Mis oleks sinu jaoks esimene samm?"],
          julgem: ["Ma tahan selle ära parandada, aga mitte sind tagant kiirustada.", "Millal sul oleks sobiv rääkida?"],
          viisakas: ["Kui sa oled valmis, tahaksin sellest rahulikult rääkida.", "Ma austan, kui vajad aega."],
          otsekohene: ["Ma tahan suhte korda teha.", "Kas sa oled valmis minuga sellest rääkima?"],
          naljakam: ["Ma ei taha, et see tüli meie vahele püsielanikuks jääks.", "Kas räägime siis, kui sul sobib?"]
        }
      },
      {
        topic: "Vabandada ilma ennast õigustamata.",
        mission: "Jäta vabandusest välja aga-lause.",
        avoid: "Ära tee vabandust nii pikaks, et vastutus kaob ära.",
        theory: "vastutuse võtmine",
        lines: {
          rahulik: ["Ma ei taha vabandusse vabandusi peita.", "Mul on kahju, et ma nii tegin."],
          sõbralik: ["Ma ei hakka seda keerutama.", "Mul on kahju ja ma saan aru, miks see halb oli."],
          julgem: ["Ma ütlen selle ilma agata: ma tegin valesti.", "Vabandust."],
          viisakas: ["Vabandan oma käitumise pärast.", "Ma võtan selle eest vastutuse."],
          otsekohene: ["Ma eksisin. Mul on kahju.", "Ma ei õigusta seda."],
          naljakam: ["Ma jätan advokaadikõne vahele ja ütlen lihtsalt: vabandust.", "Ma tegin valesti."]
        }
      }
    ]
  },
  {
    category: "conflict",
    situation: "Mul on kellegagi tüli",
    icon: "🤝",
    variants: [
      {
        topic: "Arusaamatus sõbraga.",
        mission: "Küsi enne teise vaatenurka, kui hakkad enda oma kaitsma.",
        avoid: "Ära eelda kohe, et teine tegi meelega halvasti.",
        theory: "peegeldamine",
        lines: {
          rahulik: ["Mul on tunne, et me saime üksteisest valesti aru.", "Kuidas sina seda olukorda nägid?"],
          sõbralik: ["Ma ei taha, et see meie vahel suuremaks läheks.", "Räägime läbi, mis kumbki mõtles?"],
          julgem: ["Ma tahan selle arusaamatuse ära klaarida, mitte tülitseda.", "Mis sinu poolt juhtus?"],
          viisakas: ["Kas me saame selle rahulikult üle rääkida?", "Ma tahaksin aru saada, kus me üksteisest mööda läksime."],
          otsekohene: ["Me saime vist üksteisest valesti aru.", "Räägi oma pool ära."],
          naljakam: ["Meie sõnumid läksid vist eri kanalitesse.", "Proovime uuesti aru saada?"]
        }
      },
      {
        topic: "Solvumine.",
        mission: "Räägi oma tundest ilma teist inimesena ründamata.",
        avoid: "Ära ütle, et teine on halb inimene. Räägi konkreetsest juhtumist.",
        theory: "vägivallatu suhtlemine",
        lines: {
          rahulik: ["Kui see juhtus, siis ma solvusin.", "Ma tahaksin rääkida, mis mind häiris."],
          sõbralik: ["Ma tean, et sa võib-olla ei mõelnud halvasti, aga see tegi haiget.", "Kas sa kuulaksid korraks?"],
          julgem: ["Ma ütlen ausalt: see solvas mind.", "Ma tahan, et sa teaksid, miks."],
          viisakas: ["Ma tundsin end selles olukorras halvasti.", "Kas saame seda rahulikult arutada?"],
          otsekohene: ["See, mida sa ütlesid, solvas mind.", "Palun ära ütle seda mulle nii."],
          naljakam: ["Mu tunded said seal väikese müksu.", "Räägime, enne kui sellest suurem asi kasvab?"]
        }
      },
      {
        topic: "Kuulujutt.",
        mission: "Küsi otse ja rahulikult enne järelduste tegemist.",
        avoid: "Ära levita vastuseks uut kuulujuttu.",
        theory: "psühholoogiline turvalisus",
        lines: {
          rahulik: ["Ma kuulsin, et minu kohta räägiti midagi.", "Kas sa tead, kust see algas?"],
          sõbralik: ["Ma ei taha kohe järeldada, aga tahaks selgust.", "Kas sina kuulsid või ütlesid midagi selle kohta?"],
          julgem: ["Ma küsin otse, sest kuulujutud lähevad muidu suureks.", "Mis päriselt juhtus?"],
          viisakas: ["Kas ma võin selle kuuldu kohta küsida?", "Ma soovin enne aru saada, mitte süüdistada."],
          otsekohene: ["Kas sa rääkisid minu kohta seda?", "Ma tahan ausat vastust."],
          naljakam: ["Kuulujutu telefonimäng jõudis minuni ja heli oli halb.", "Mis versioon päriselt oli?"]
        }
      },
      {
        topic: "Grupitöö konflikt.",
        mission: "Nimeta konkreetne probleem ja küsi tööjaotuse parandust.",
        avoid: "Ära nimeta teist laisaks. Räägi tööjaotusest.",
        theory: "konkreetne käitumine, mitte isiku ründamine",
        lines: {
          rahulik: ["Mul on tunne, et töö pole meil võrdselt jagatud.", "Kuidas me saaksime selle õiglasemaks teha?"],
          sõbralik: ["Ma tahan, et grupitöö läheks hästi kõigil.", "Jagame ülesanded korra uuesti üle?"],
          julgem: ["Ma ei ole nõus, et kogu töö minu peale jääb.", "Kes mida päriselt teeb?"],
          viisakas: ["Kas saame tööjaotuse korraks üle vaadata?", "Mulle tundub, et see vajab täpsustamist."],
          otsekohene: ["Praegu pole tööjaotus aus.", "Teeme uue jaotuse."],
          naljakam: ["See grupitöö on praegu natuke ühe inimese sooloprojekt.", "Jagame rollid uuesti?"]
        }
      },
      {
        topic: "Nali, mis läks üle piiri.",
        mission: "Ütle piir rahulikult ja ilma solvamata.",
        avoid: "Ära tee vastuseks teist alandavat nalja.",
        theory: "piiride seadmine",
        lines: {
          rahulik: ["Kui sa teiste ees minu üle nalja tegid, oli mul halb tunne.", "Palun ära tee seda uuesti."],
          sõbralik: ["Ma saan aru, et see oli naljana mõeldud, aga mulle see ei sobinud.", "Võtame edaspidi teistmoodi."],
          julgem: ["See nali läks minu jaoks üle piiri.", "Ma tahan, et sa sellega arvestaksid."],
          viisakas: ["Palun ära tee selliseid nalju minu kohta.", "See pani mind ebamugavalt tundma."],
          otsekohene: ["See nali ei sobinud mulle.", "Ära tee seda uuesti."],
          naljakam: ["See nali sõitis minu piirist üle.", "Paneme talle pidurid peale?"]
        }
      },
      {
        topic: "Keegi ei arvesta minuga.",
        mission: "Räägi oma tundest ja palu konkreetset muutust.",
        avoid: "Ära kasuta sõnu alati või mitte kunagi, kui räägid ühest olukorrast.",
        theory: "vägivallatu suhtlemine",
        lines: {
          rahulik: ["Kui otsus tehti ilma minuta, tundsin, et minuga ei arvestata.", "Kas järgmine kord saame enne läbi rääkida?"],
          sõbralik: ["Ma tahaks ka sellistes asjades sõna saada.", "Kuidas me seda järgmine kord paremini teeme?"],
          julgem: ["Ma tahan, et minu arvamust ka kuulda võetaks.", "Teeme korra nii, et kõik saavad öelda?"],
          viisakas: ["Mulle tundus, et minu mõte jäi välja.", "Kas saame seda veel arutada?"],
          otsekohene: ["Minuga ei arvestatud selles otsuses.", "Ma tahan, et mu arvamus oleks ka sees."],
          naljakam: ["Ma olin selles plaanis nagu nähtamatu mööbliese.", "Kas lisame mind ka arutelusse?"]
        }
      },
      {
        topic: "Tahan rahulikult selgitada.",
        mission: "Sõnasta oma pool ilma süüdistava toonita.",
        avoid: "Ära tõsta häält selleks, et sind tõsiselt võetaks.",
        theory: "vägivallatu suhtlemine",
        lines: {
          rahulik: ["Ma tahan oma poole rahulikult ära seletada.", "Kas sa kuulaksid enne, kui vastad?"],
          sõbralik: ["Ma ei taha vaielda, tahan lihtsalt selgitada.", "Siis kuulan sinu poole ka ära."],
          julgem: ["Ma tahan, et minu versioon ka ära kuulataks.", "Pärast seda võid öelda, kuidas sina nägid."],
          viisakas: ["Kas ma võin oma vaatenurga lõpuni öelda?", "Siis saan ka sinu oma kuulata."],
          otsekohene: ["Kuula palun mu selgitus lõpuni.", "Siis räägime edasi."],
          naljakam: ["Ma esitan nüüd oma rahuliku versiooni, mitte draamaversiooni.", "Kas sobib?"]
        }
      },
      {
        topic: "Tahan piiri seada.",
        mission: "Ütle piir ilma ähvarduse või solvanguta.",
        avoid: "Ära jää vestlusse, kus sind alandatakse. Vajadusel otsi täiskasvanu abi.",
        theory: "piiride seadmine",
        lines: {
          rahulik: ["Ma ei taha, et minuga niimoodi räägitakse.", "Võime jätkata, kui toon on rahulikum."],
          sõbralik: ["Ma tahan rääkida, aga mitte nii, et me üksteist maha teeme.", "Võtame tempo maha?"],
          julgem: ["Ma panen siia piiri: minuga ei ole okei nii rääkida.", "Jätkame siis, kui räägime normaalselt."],
          viisakas: ["Palun räägime üksteisega austavalt.", "Kui see praegu ei õnnestu, võtame pausi."],
          otsekohene: ["Ära räägi minuga nii.", "Võime jätkata rahulikult või lõpetame praegu."],
          naljakam: ["See vestlus läks liiga teravaks.", "Paneme korraks helitugevuse maha?"]
        }
      },
      {
        topic: "Tahan ära kuulata.",
        mission: "Peegelda teise mõte ühe lausega tagasi enne vastamist.",
        avoid: "Ära katkesta ainult selleks, et end kohe kaitsta.",
        theory: "empaatiline kuulamine",
        lines: {
          rahulik: ["Ma tahan enne sinu poole ära kuulata.", "Mis sind selles kõige rohkem häiris?"],
          sõbralik: ["Räägi oma pool ära, ma proovin mitte vahele segada.", "Mis oli sinu jaoks kõige olulisem?"],
          julgem: ["Ma kuulan nüüd päriselt, mitte ainult ei oota oma järge.", "Mis ma pean teadma?"],
          viisakas: ["Palun selgita, kuidas sina seda nägid.", "Ma kuulan lõpuni."],
          otsekohene: ["Räägi, mis sinu jaoks juhtus.", "Ma ei sega vahele."],
          naljakam: ["Ma panen oma kaitsekõne korraks pausile.", "Sinu kord, räägi."]
        }
      },
      {
        topic: "Tahan tüli lõpetada ilma teist alandamata.",
        mission: "Paku vestlusele rahulik lõpetus, kui lahendus ei tule kohe.",
        avoid: "Ära nõua viimast sõna iga hinna eest.",
        theory: "vestluse pehme lõpetamine",
        lines: {
          rahulik: ["Ma ei taha seda tülina edasi vedada.", "Võtame pausi ja räägime hiljem rahulikumalt?"],
          sõbralik: ["Ma arvan, et praegu me ei jõua hea lahenduseni.", "Lõpetame selle korraks ilma üksteist solvamata."],
          julgem: ["Ma lõpetan selle vaidluse siin, enne kui me midagi halvasti ütleme.", "Räägime hiljem uuesti."],
          viisakas: ["Ma arvan, et meil on parem praegu paus teha.", "Jätkame siis, kui mõlemad oleme rahulikumad."],
          otsekohene: ["Ma ei jätka seda tüli praegu.", "Räägime hiljem."],
          naljakam: ["See vaidlus on juba liiga palju lisaosi saanud.", "Teeme hooajapausi?"]
        }
      }
    ]
  },
  {
    category: "teacher",
    situation: "Tahan rääkida õpetajaga",
    icon: "📘",
    variants: [
      {
        topic: "Ei saanud teemast aru.",
        mission: "Küsi õpetajalt üks täpsustav küsimus, kui sa ei saa aru.",
        avoid: "Ära alusta süüdistusega, et õpetaja ei seletanud üldse.",
        theory: "konkreetne abipalve",
        lines: {
          rahulik: ["Õpetaja, see teema jäi mul praegu poolikuks.", "Kas saaksite ühe näite veel tuua?"],
          sõbralik: ["Kas ma võin selle osa kohta korraks küsida?", "Mul jäi segaseks, kuidas see töötab."],
          julgem: ["Ma tahan sellest aru saada, aga praegu olen segaduses.", "Mis oleks kõige tähtsam osa?"],
          viisakas: ["Õpetaja, kas ma võin ühe asja üle küsida?", "Kas saaksite seda osa korraks uuesti seletada?"],
          otsekohene: ["Ma ei saanud sellest teemast aru.", "Kust ma peaksin uuesti alustama?"],
          naljakam: ["Mul läks selle teemaga väike sõlm sisse.", "Kas saaksite aidata selle lahti teha?"]
        }
      },
      {
        topic: "Tahan hinnet küsida.",
        mission: "Küsi hinde kohta nii, et eesmärk on aru saada, mitte vaielda.",
        avoid: "Ära alusta lausega, et hinne on ebaõiglane, enne kui tead põhjuseid.",
        theory: "õppimist toetav küsimus",
        lines: {
          rahulik: ["Ma tahaksin oma hinnet paremini mõista.", "Milline osa mõjutas seda kõige rohkem?"],
          sõbralik: ["Kas te saaksite mulle selgitada, mille eest ma punkte kaotasin?", "Tahaksin järgmine kord paremini teha."],
          julgem: ["Ma tahan teada, mida sellest hindest õppida.", "Mis on üks asi, mida parandada?"],
          viisakas: ["Kas ma võin oma hinde kohta küsida?", "Sooviksin aru saada, kuidas see kujunes."],
          otsekohene: ["Mille eest see hinne tuli?", "Mis koht oli kõige nõrgem?"],
          naljakam: ["Mu hinne ja mina vajame selgitavat vestlust.", "Mis talle kõige rohkem mõju avaldas?"]
        }
      },
      {
        topic: "Töö parandamise kohta küsimine.",
        mission: "Küsi parandamiseks üks selge järgmine samm.",
        avoid: "Ära eelda, et parandamine on automaatselt võimalik.",
        theory: "konkreetne abipalve",
        lines: {
          rahulik: ["Kas ma saan seda tööd kuidagi parandada?", "Millest oleks kõige mõistlikum alustada?"],
          sõbralik: ["Ma tahaksin selle töö paremaks teha.", "Mis osa vajab kõige rohkem muutmist?"],
          julgem: ["Ma olen valmis parandama, kui tean, mida teha.", "Mis oleks esimene paranduse koht?"],
          viisakas: ["Kas oleks võimalik see töö uuesti üle vaadata, kui ma parandused teen?", "Millised parandused oleksid kõige olulisemad?"],
          otsekohene: ["Mida ma pean parandama, et töö oleks parem?", "Kas piisab ühest osast või rohkemast?"],
          naljakam: ["See töö vajab vist väikest remonti.", "Milline nurk kõigepealt korda teha?"]
        }
      },
      {
        topic: "Tahan öelda, et jäin maha.",
        mission: "Ütle ausalt, et jäid maha, ja küsi konkreetset kohta.",
        avoid: "Ära oota, et õpetaja arvab ise ära, mis sul segane on.",
        theory: "mittehäbistav sõnastus",
        lines: {
          rahulik: ["Ma ei jõudnud viimases tunnis hästi kaasa.", "Millise osa peaksin kodus üle vaatama?"],
          sõbralik: ["Mul läks see teema natuke käest ära.", "Kas saaksite öelda, kust järgi võtta?"],
          julgem: ["Ma jäin maha ja tahan selle ära parandada.", "Mis on kõige tähtsam osa, mida õppida?"],
          viisakas: ["Õpetaja, ma jäin selles teemas maha.", "Kas saaksite soovitada, millest alustada?"],
          otsekohene: ["Ma jäin selles teemas maha.", "Mis materjali pean järgi tegema?"],
          naljakam: ["Ma jäin selle teemaga rongist maha.", "Millisest peatusest oleks targem peale tulla?"]
        }
      },
      {
        topic: "Tahan paluda uut selgitust.",
        mission: "Küsi selgitust viisil, mis ütleb, mis sind aitaks.",
        avoid: "Ära ütle lihtsalt, et teema on mõttetu.",
        theory: "selge vajaduse sõnastamine",
        lines: {
          rahulik: ["Kas te saaksite seda veel ühe näite abil seletada?", "Näite pealt oleks mul lihtsam aru saada."],
          sõbralik: ["Kas me võiksime selle koha korra aeglasemalt läbi teha?", "Ma tahan kindel olla, et sain õigesti aru."],
          julgem: ["Ma vajan teistsugust selgitust, sest praegune ei jõudnud kohale.", "Kas saab võtta selle sammudeks?"],
          viisakas: ["Kas ma võin paluda uut selgitust?", "Mul oleks abi, kui näeksin ühte lahenduskäiku."],
          otsekohene: ["Palun seletage seda teistmoodi.", "Mis on esimene samm?"],
          naljakam: ["Mu mõte jäi eelmise selgituse ukse taha.", "Kas proovime teise võtmega?"]
        }
      },
      {
        topic: "Tahan rääkida murest.",
        mission: "Küsi rääkimiseks sobivat aega, kui teema pole kiireloomuline.",
        avoid: "Ära räägi väga isiklikku asja klassi ees, kui seda saab privaatsemalt teha.",
        theory: "psühholoogiline turvalisus",
        lines: {
          rahulik: ["Mul on üks mure, millest oleks parem rahulikult rääkida.", "Kas teil oleks täna või homme mõni hetk?"],
          sõbralik: ["Kas ma saaksin teiega korraks eraldi rääkida?", "See pole väga pikk jutt, aga klassi ees ei tahaks."],
          julgem: ["Mul on asi, millest ma ei taha üksi jääda.", "Kas teil oleks aega mind kuulata?"],
          viisakas: ["Õpetaja, kas oleks võimalik leida hetk privaatsemaks vestluseks?", "Mul on üks mure, mida sooviksin jagada."],
          otsekohene: ["Mul on mure ja ma tahaksin sellest rääkida.", "Millal oleks sobiv aeg?"],
          naljakam: ["Mul on peas väike segaduse koosolek.", "Kas saaksin teiega korraks rahulikult rääkida?"]
        }
      },
      {
        topic: "Tahan küsida järeleaitamist.",
        mission: "Küsi lisatuge enne, kui teema liiga suureks kasvab.",
        avoid: "Ära tee abi küsimisest häbiasja.",
        theory: "konkreetne abipalve",
        lines: {
          rahulik: ["Ma arvan, et mul oleks vaja natuke järeleaitamist.", "Kas koolis on aeg, kus saaks seda harjutada?"],
          sõbralik: ["Ma tahaksin selle teema tugevamaks saada.", "Kas te oskate soovitada, kuidas harjutada?"],
          julgem: ["Ma küsin abi enne, kui täiesti maha jään.", "Kas on võimalik lisaselgitust saada?"],
          viisakas: ["Kas oleks võimalik küsida järeleaitamise või lisaharjutuste kohta?", "Ma tahaksin paremini järjele saada."],
          otsekohene: ["Mul on vaja selles teemas lisatuge.", "Kuidas ma seda saan?"],
          naljakam: ["Mul oleks vaja sellele teemale väike lisatreening teha.", "Kus ja kuidas seda saaks?"]
        }
      },
      {
        topic: "Tahan küsida tähtaja kohta.",
        mission: "Küsi tähtaja kohta ausalt ja võimalikult vara.",
        avoid: "Ära jäta seda viimasele minutile, kui saad varem rääkida.",
        theory: "vastutuse võtmine",
        lines: {
          rahulik: ["Ma ei pruugi seda tähtajaks korralikult valmis jõuda.", "Kas oleks võimalik tähtaega arutada?"],
          sõbralik: ["Ma tahan töö hästi teha, aga ajaga läheb kitsaks.", "Kas on mõni lahendus?"],
          julgem: ["Ma küsin enne tähtaega, mitte pärast hilinemist.", "Kas mul oleks võimalik natuke lisaaega saada?"],
          viisakas: ["Kas oleks võimalik tähtaja osas erandit arutada?", "Ma saan öelda, mis seis mul praegu on."],
          otsekohene: ["Ma ei jõua seda tähtajaks valmis.", "Kas saan tähtaja pikendust küsida?"],
          naljakam: ["Tähtaeg jookseb minust kiiremini.", "Kas oleks võimalus tempot korraks arutada?"]
        }
      },
      {
        topic: "Tahan selgitada puudumist või hilinemist.",
        mission: "Selgita lühidalt ja küsi, kuidas edasi teha.",
        avoid: "Ära kasuta pikka lugu, kui piisab ausast selgitusest.",
        theory: "vastutuse võtmine",
        lines: {
          rahulik: ["Vabandust hilinemise pärast.", "Kuidas ma saan puudunud osa järgi teha?"],
          sõbralik: ["Ma jäin täna hiljaks ja tahan aru saada, mis mul vahele jäi.", "Kust oleks mõistlik alustada?"],
          julgem: ["Ma tahan selle puudumise ise korda ajada.", "Mis ülesanded pean järgi tegema?"],
          viisakas: ["Vabandust, et puudusin.", "Kas saaksite öelda, mida peaksin järgi õppima?"],
          otsekohene: ["Ma puudusin eelmisest tunnist.", "Mis mul teha jäi?"],
          naljakam: ["Ma jõudsin tunnile hiljem kui plaanis.", "Kuidas ma ülejäänud rongile järgi saan?"]
        }
      },
      {
        topic: "Tahan viisakalt eriarvamust väljendada.",
        mission: "Väljenda eriarvamust ilma õpetajat ründamata.",
        avoid: "Ära muuda eriarvamust isiklikuks vaidluseks.",
        theory: "autonoomia austamine",
        lines: {
          rahulik: ["Ma näen seda natuke teistmoodi.", "Kas ma võin oma mõtte lühidalt öelda?"],
          sõbralik: ["Mul tekkis teine arusaam.", "Kas ma võin küsida, kus ma valesti mõtlen?"],
          julgem: ["Ma ei ole selles kohas päris nõus.", "Kas ma saan oma põhjenduse öelda?"],
          viisakas: ["Ma sooviksin viisakalt teise vaatenurga välja pakkuda.", "Kas see sobib?"],
          otsekohene: ["Ma arvan teisiti.", "Kas ma võin selgitada, miks?"],
          naljakam: ["Mu mõte läks siin teise rada pidi.", "Kas ma võin näidata, kuhu ta jooksis?"]
        }
      }
    ]
  },
  {
    category: "topic",
    situation: "Tahan lihtsalt head teemat",
    icon: "✨",
    variants: [
      {
        topic: "Muusika.",
        mission: "Küsi muusika kohta nii, et teise maitse jääb austatuks.",
        avoid: "Ära tee teise maitse üle nalja.",
        theory: "avatud küsimus",
        lines: {
          rahulik: ["Mis muusikat sa viimasel ajal kuulad?", "Kas sul on mõni lugu, mida sa ei väsi kuulamast?"],
          sõbralik: ["Kas sul on praegu mõni lemmikartist?", "Kuidas sa selle avastasid?"],
          julgem: ["Mis lugu sa paneksid mängima, kui peaksid oma tuju kirjeldama?", "Miks just see?"],
          viisakas: ["Kas võin küsida, millist muusikat sulle meeldib kuulata?", "Kas see sõltub pigem tujust või päevast?"],
          otsekohene: ["Mis lugu on praegu sinu playlistis kõige ees?", "Kas soovitaksid seda?"],
          naljakam: ["Mis laul on sul peas kinni nagu reklaam, mis ei lahku?", "Kas see on hea või juba ohtlikult tüütu?"]
        }
      },
      {
        topic: "Filmid ja sarjad.",
        mission: "Küsi soovitust ja lase teisel vabalt öelda ka ei.",
        avoid: "Ära tee teise lemmikut maha.",
        theory: "madala riskiga algus",
        lines: {
          rahulik: ["Mis filmi või sarja sa viimati lõpuni vaatasid?", "Kas see oli pigem hea või lihtsalt taustaks?"],
          sõbralik: ["Kas sul on mõni sari, mida sa päriselt soovitaksid?", "Mis selles hea on?"],
          julgem: ["Mis film on sinu meelest liiga vähe tähelepanu saanud?", "Kellele sa seda soovitaksid?"],
          viisakas: ["Kas võin küsida, mida sa viimasel ajal vaadanud oled?", "Kas seda tasub alustada?"],
          otsekohene: ["Anna üks hea sari või film.", "Mis žanr see on?"],
          naljakam: ["Mis sari röövis su aja nii, et sa ei kahetse väga?", "Kas see oli süüdi väärt?"]
        }
      },
      {
        topic: "Sport ja trenn.",
        mission: "Küsi liikumise kohta ilma keha või välimust kommenteerimata.",
        avoid: "Ära räägi teise kehast või vormist.",
        theory: "mittehäbistav sõnastus",
        lines: {
          rahulik: ["Kas sul on mõni spordiala või trenn, mis sulle meeldib?", "Mis selle juures hea tunne on?"],
          sõbralik: ["Kas sa teed midagi liikumise või trenni mõttes?", "Kas pigem seltskonna või enesetunde pärast?"],
          julgem: ["Mis spordiala sa prooviksid isegi siis, kui alguses ei oska?", "Mis selles lahe tundub?"],
          viisakas: ["Kas võin küsida, kas sul on mõni lemmiktrenn või liikumisviis?", "Mis teeb selle sinu jaoks meeldivaks?"],
          otsekohene: ["Mis trenn sulle kõige vähem tüütu tundub?", "Kas teeksid seda üksi või koos teistega?"],
          naljakam: ["Mis spordiala näeb kõrvalt lihtne välja, aga ilmselt pole üldse?", "Kas prooviksid seda nalja pärast?"]
        }
      },
      {
        topic: "Mängud, YouTube, TikTok ja striimerid.",
        mission: "Küsi sisu kohta, aga ära nõua kontode või privaatsete asjade jagamist.",
        avoid: "Ära suru teist oma telefoni või kontot näitama.",
        theory: "piiride austamine",
        lines: {
          rahulik: ["Mis mäng või kanal sul viimasel ajal taustal käib?", "Mis selles mõnus on?"],
          sõbralik: ["Kas sa vaatad mõnda YouTube'i kanalit või striimerit rohkem kui teisi?", "Mis nende stiili heaks teeb?"],
          julgem: ["Mis mängu sa soovitaksid inimesele, kes tahab lihtsalt lõõgastuda?", "Miks just seda?"],
          viisakas: ["Kas võin küsida, millist sisu sulle meeldib vaadata?", "Kas see on pigem meelelahutus või õppimiseks ka?"],
          otsekohene: ["Mis mäng või video sul viimati aja ära kaotas?", "Kas see oli seda väärt?"],
          naljakam: ["Mis video pani sind vaatama veel ühe ja siis veel ühe?", "Kas algoritm võitis sind ära?"]
        }
      },
      {
        topic: "Hobid ja huviringid.",
        mission: "Küsi tegevuse kohta, mitte selle kohta, kui hea keegi selles on.",
        avoid: "Ära võrdle teist kellegi osavamaga.",
        theory: "psühholoogiline turvalisus",
        lines: {
          rahulik: ["Mis hobi sul on või mida tahaksid proovida?", "Mis sind selle juures tõmbab?"],
          sõbralik: ["Kas sa käid mõnes huviringis?", "Mis seal kõige toredam on?"],
          julgem: ["Kui sa saaksid kohe ühe uue oskuse alustada, mis see oleks?", "Mis sind selle juures huvitab?"],
          viisakas: ["Kas võin küsida, millega sa vabal ajal tegeled?", "Kas see on pigem rahulik või aktiivne asi?"],
          otsekohene: ["Mis hobi sul kõige rohkem aega võtab?", "Kas sa soovitaksid seda teistele?"],
          naljakam: ["Mis hobi kõlab kõrvalt imelikult, aga tegelikult on väga mõnus?", "Kas sul on mõni kandidaat?"]
        }
      },
      {
        topic: "Kool.",
        mission: "Hoia kooliteema kergena ja väldi inimeste halvustamist.",
        avoid: "Ära kasuta vestlust õpetaja või klassikaaslase halvustamiseks.",
        theory: "mittehäbistav sõnastus",
        lines: {
          rahulik: ["Mis kooliaine sul praegu kõige normaalsem tundub?", "Kas põhjus on teemas, tempos või milleski muus?"],
          sõbralik: ["Mis tunnis sul viimasel ajal kõige rohkem nalja või huvi on olnud?", "Mis selle eriliseks tegi?"],
          julgem: ["Kui saaksid ühe kooliasja paremaks muuta, mis see oleks?", "Kuidas see päriselt aitaks?"],
          viisakas: ["Kas võin küsida, mis aine sul praegu kõige paremini läheb?", "Mis sind selles aitab?"],
          otsekohene: ["Mis kooliasi sul hetkel kõige rohkem energiat võtab?", "Kas see on töömaht või teema ise?"],
          naljakam: ["Kui koolipäev oleks mäng, mis level täna oli?", "Kas bossivõitlus oli juba ära?"]
        }
      },
      {
        topic: "Nädalavahetus ja vaba aeg.",
        mission: "Küsi puhkuse kohta ilma hinnanguid andmata.",
        avoid: "Ära ütle, et teise viis puhata on ajaraisk.",
        theory: "avatud küsimus",
        lines: {
          rahulik: ["Mida sa tavaliselt teed, kui sul on päriselt vaba aeg?", "Kas see aitab puhata või lihtsalt aega täita?"],
          sõbralik: ["Mis oleks sinu ideaalne nädalavahetus?", "Kas pigem kodus, sõpradega või kuskil väljas?"],
          julgem: ["Kui sul oleks täiesti vaba päev, ilma kohustusteta, mida sa teeksid?", "Mis osa oleks kõige parem?"],
          viisakas: ["Kas võin küsida, kuidas sa tavaliselt nädalavahetusel puhkad?", "Kas sul on mõni kindel rutiin?"],
          otsekohene: ["Mis plaan sul nädalavahetuseks on?", "Kas pigem puhkus või tegutsemine?"],
          naljakam: ["Kui nädalavahetus oleks toit, kas see oleks pitsa, supp või energiajook?", "Miks just see?"]
        }
      },
      {
        topic: "Toit ja reisid.",
        mission: "Küsi kergeid eelistusi, mitte isiklikke plaane või aadresse.",
        avoid: "Ära küsi täpseid aadresse või reisiplaane.",
        theory: "turvaline tutvumisteema",
        lines: {
          rahulik: ["Mis toit sul alati tuju paremaks teeb?", "Kas see on pigem kodune või väljast ostetud asi?"],
          sõbralik: ["Kui saaksid homme kuskile reisida, kuhu läheksid?", "Kas pigem linn, meri või mäed?"],
          julgem: ["Mis riigi toitu sa tahaksid päriselt proovida?", "Mis selles huvitav tundub?"],
          viisakas: ["Kas võin küsida, kas sulle meeldib pigem uusi toite proovida või kindlaid lemmikuid võtta?", "Mis on üks kindel lemmik?"],
          otsekohene: ["Mis toit võidab sinu jaoks peaaegu alati?", "Kas magus või soolane?"],
          naljakam: ["Kui peaksid ühe toidu nädalaks tiimikaaslaseks valima, mis see oleks?", "Kas see oleks usaldusväärne?"]
        }
      },
      {
        topic: "Naljakad ja kas-pigem küsimused.",
        mission: "Küsi naljakas küsimus, mis ei pane kedagi piinlikku olukorda.",
        avoid: "Ära tee valikuid, mis puudutavad keha, raha või väga isiklikke asju.",
        theory: "turvaline huumor",
        lines: {
          rahulik: ["Kas pigem elaksid nädal ilma muusikata või nädal ilma videodeta?", "Kumb oleks raskem?"],
          sõbralik: ["Kas pigem oskaksid ühe päevaga hästi joonistada või pilli mängida?", "Kumma valiksid?"],
          julgem: ["Kas pigem oleksid ühe päeva õpetaja või koolidirektor?", "Mis sa esimesena muudaksid?"],
          viisakas: ["Kas sobib üks kas-pigem küsimus?", "Kas pigem reisiksid ajas tagasi või näeksid ühe päeva tulevikku?"],
          otsekohene: ["Kas pigem alati liiga vara või alati napilt õigel ajal?", "Kumb on sinu stiil?"],
          naljakam: ["Kas pigem räägiksid päev otsa ainult lauldes või ainult väga pidulikult?", "Kumb oleks vähem katastroof?"]
        }
      },
      {
        topic: "Tulevik, sõprus, lemmikloomad ja väikesed sügavamad küsimused.",
        mission: "Küsi väike sügavam küsimus ainult siis, kui vestlus tundub turvaline.",
        avoid: "Ära küsi kohe väga rasket või isiklikku asja.",
        theory: "psühholoogiline turvalisus",
        lines: {
          rahulik: ["Mis on üks asi, mida tahaksid aasta pärast paremini osata?", "Mis oleks väike esimene samm?"],
          sõbralik: ["Mis teeb sinu jaoks sõbra päriselt heaks sõbraks?", "Kas see on rohkem kuulamine, huumor või ausus?"],
          julgem: ["Kui sa saaksid tuleviku-minult ühe nõuande, mida loodaksid kuulda?", "Mis teema kohta see oleks?"],
          viisakas: ["Kas sul on mõni loom, kes sulle eriti meeldib?", "Mis selle looma juures lahe on?"],
          otsekohene: ["Mis väike asi teeb su päeva tavaliselt paremaks?", "Kas see töötab alati või ainult vahel?"],
          naljakam: ["Kui su tuleviku-sina saadaks sulle ühe lühikese sõnumi, mis seal võiks olla?", "Kas see oleks hoiatus või julgustus?"]
        }
      }
    ]
  }
];

export const cards = situationDefinitions.flatMap((definition, situationIndex) =>
  definition.variants.flatMap((variant, variantIndex) =>
    toneOrder.map((tone, toneIndex) => {
      const line = variant.lines[tone];

      return {
        id: situationIndex * 60 + variantIndex * toneOrder.length + toneIndex + 1,
        category: definition.category,
        situation: definition.situation,
        tone,
        firstLine: line[0],
        followUp: line[1],
        topic: variant.topic,
        mission: variant.mission,
        avoid: variant.avoid,
        theory: variant.theory
      };
    })
  )
);

export const situations = situationDefinitions.map(({ situation, icon }) => ({
  label: situation,
  icon
}));
