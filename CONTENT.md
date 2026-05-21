# JutuStarter – CONTENT.md

## 1. Rakenduse eesmärk

JutuStarter aitab teismelisel valida olukorra järgi:

- sobiva esimese lause;
- jätkuküsimuse;
- vestlusteema;
- väikese suhtlemisväljakutse;
- ühe asja, mida vältida;
- lühikese teooriapõhise nipi.

Rakendus toetab austavat, turvalist ja loomulikku suhtlemist.

## 2. Sisu põhimõtted

1. Laused peavad kõlama loomulikult, mitte õpetajalikult.
2. Rakendus ei tohi survestada teist inimest rääkima.
3. Rakendus ei tohi õpetada manipuleerimist.
4. Alguses tuleb eelistada madala riskiga teemasid.
5. Sügavamad küsimused sobivad alles siis, kui kontakt on juba olemas.
6. Teismelisele tuleb jätta valik ja väärikus.
7. Konfliktis tuleb rääkida konkreetsest käitumisest, mitte rünnata inimest.
8. Abi küsimine peab olema normaalne, mitte häbiasi.
9. “Ei” ütlemine peab olema lubatud.
10. Keeruliste olukordade puhul tuleb suunata usaldusväärse täiskasvanu poole.

## 3. Teooriad, millele sisu toetub

### Carl Rogers – empaatiline kuulamine

Sisu peaks aitama kuulata, peegeldada ja mõista enne nõu andmist.

Näide:

```text
“Kas sa tahad rääkida või tahad, et ma lihtsalt kuulan?”
```

### Motiveeriv intervjueerimine

Sisu kasutab avatud küsimusi ja autonoomiat toetavat sõnastust.

Näide:

```text
“Mis oleks sinu jaoks praegu kõige lihtsam esimene samm?”
```

### Marshall Rosenberg – vägivallatu suhtlemine

Sisu aitab öelda keerulisi asju ilma süüdistamata.

Näide:

```text
“Kui see juhtus, siis mul oli halb tunne. Ma tahaksin, et edaspidi…”
```

### Psühholoogiline turvalisus

Sisu peab vähendama häbi, hirmu ja alandamise tunnet.

Näide:

```text
“Ma ei taha tülitseda. Ma tahan aru saada, mis juhtus.”
```

### Teismelise autonoomia

Sisu ei käsuta, vaid annab valikuid.

Näide:

```text
“Sa võid öelda seda pehmelt või otse. Vali, mis sulle sobib.”
```

## 4. Andmestruktuur

Iga suhtluskaart koosneb järgmistest väljadest:

- id
- category
- situation
- tone
- firstLine
- followUp
- topic
- mission
- avoid
- theory

Näide JavaScripti objektina:

```js
{
  id: 1,
  category: "start",
  situation: "Tahan vestlust alustada",
  tone: "rahulik",
  firstLine: "Kuule, kas sa said aru, mis meil järgmiseks teha jäi?",
  followUp: "Mis osa sellest sulle kõige lihtsam või raskem tundus?",
  topic: "Kool, tunnid, kodutöö, järgmine vahetund.",
  mission: "Küsi täna ühelt klassikaaslaselt üks lihtne küsimus koolipäeva kohta.",
  avoid: "Ära alusta liiga isiklikult, kui te veel hästi ei tunne.",
  theory: "Madal risk + avatud küsimus"
}
```

## 5. Olukorrad

Esimeses versioonis on järgmised olukorrad:

1. Tahan vestlust alustada
2. Jutt jäi seisma
3. Tahan küsida abi
4. Tahan öelda “ei”
5. Tahan vabandada
6. Mul on kellegagi tüli
7. Tahan rääkida õpetajaga
8. Tahan lihtsalt head teemat

## 6. Toonid

Võimalikud toonid:

- rahulik
- sõbralik
- julgem
- viisakas
- otsekohene
- naljakam
- aus
- pehme
- selge
- lihtne
- keskmine
- sügavam

Kõiki toone ei pea kasutama igas olukorras.

---

# 7. Sisukaardid

## 7.1 Tahan vestlust alustada

### Kaart 1

**category:** start  
**situation:** Tahan vestlust alustada  
**tone:** rahulik

**Esimene lause:**  
“Kuule, kas sa said aru, mis meil järgmiseks teha jäi?”

**Jätkuküsimus:**  
“Mis osa sellest sulle kõige lihtsam või raskem tundus?”

**Teema:**  
Kool, tunnid, kodutöö, järgmine vahetund.

**Väike väljakutse:**  
Küsi täna ühelt klassikaaslaselt üks lihtne küsimus koolipäeva kohta.

**Mida vältida:**  
Ära alusta liiga isiklikult, kui te veel hästi ei tunne.

**Teoorianipp:**  
Alusta madala riskiga teemast. See aitab teisel inimesel turvaliselt vestlusse tulla.

### Kaart 2

**category:** start  
**situation:** Tahan vestlust alustada  
**tone:** sõbralik

**Esimene lause:**  
“Mis sa täna pärast kooli teed?”

**Jätkuküsimus:**  
“Kas see on sul tavaline päev või midagi teistsugust?”

**Teema:**  
Trenn, kodu, sõbrad, vaba aeg.

**Väike väljakutse:**  
Alusta ühe inimesega väikest vestlust ilma telefonis olemata.

**Mida vältida:**  
Ära suru vestlust edasi, kui teine annab väga lühikesi vastuseid.

**Teoorianipp:**  
Hea kontakt algab päris huvist, mitte täiuslikust lausest.

### Kaart 3

**category:** start  
**situation:** Tahan vestlust alustada  
**tone:** julgem

**Esimene lause:**  
“Ma pole sinuga eriti rääkinud, aga sa tundud huvitav inimene. Kuidas sul päev läheb?”

**Jätkuküsimus:**  
“Mis sul täna kõige parem või kõige tüütum asi oli?”

**Teema:**  
Päev, kool, huvialad, naljakad juhtumised.

**Väike väljakutse:**  
Räägi ühe inimesega, kellega sa tavaliselt ei räägi.

**Mida vältida:**  
Ära tee alguses liiga tugevat nalja teise inimese kohta.

**Teoorianipp:**  
Julgem algus töötab paremini siis, kui see jätab teisele inimesele võimaluse rahulikult vastata või mitte vastata.

---

## 7.2 Jutt jäi seisma

### Kaart 4

**category:** continue  
**situation:** Jutt jäi seisma  
**tone:** rahulik

**Esimene lause:**  
“Mul jooksis mõte korraks kinni, aga küsin midagi lihtsat.”

**Jätkuküsimus:**  
“Mis sul viimasel ajal kõige rohkem aega võtab?”

**Teema:**  
Hobid, kool, trenn, mängud, muusika.

**Väike väljakutse:**  
Harjuta täna vestluses ühte jätkuküsimust.

**Mida vältida:**  
Ära täida vaikust paanikaga. Väike paus on normaalne.

**Teoorianipp:**  
Vestlust ei pea kogu aeg kiiresti edasi lükkama. Mõnikord aitab rahulik jätkuküsimus.

### Kaart 5

**category:** continue  
**situation:** Jutt jäi seisma  
**tone:** naljakam

**Esimene lause:**  
“Olgu, teen nüüd täiesti suvalise küsimuse.”

**Jätkuküsimus:**  
“Kas sa pigem elaksid nädal ilma telefonita või nädal ilma muusikata?”

**Teema:**  
“Kas pigem…” küsimused.

**Väike väljakutse:**  
Küsi kelleltki üks naljakas “kas pigem” küsimus.

**Mida vältida:**  
Ära tee nalja teise inimese välimuse, pere või nõrkuste kohta.

**Teoorianipp:**  
Huumor aitab siis, kui see ei alanda ega pane teist inimest ebamugavasse olukorda.

### Kaart 6

**category:** continue  
**situation:** Jutt jäi seisma  
**tone:** sõbralik

**Esimene lause:**  
“Muide, mis sul viimasel ajal midagi head on olnud?”

**Jätkuküsimus:**  
“Mis selle heaks tegi?”

**Teema:**  
Päeva head hetked, väikesed õnnestumised.

**Väike väljakutse:**  
Küsi täna ühelt inimeselt, mis tal hästi läks.

**Mida vältida:**  
Ära sunni inimest positiivne olema, kui tal on tegelikult raske.

**Teoorianipp:**  
Avatud ja kerge küsimus annab teisele võimaluse valida, kui palju ta tahab jagada.

---

## 7.3 Tahan küsida abi

### Kaart 7

**category:** help  
**situation:** Tahan küsida abi  
**tone:** viisakas

**Esimene lause:**  
“Kas sa saaksid mulle seda korraks seletada?”

**Jätkuküsimus:**  
“Kuidas sina sellest aru said?”

**Teema:**  
Õppimine, ülesanne, tööjuhend.

**Väike väljakutse:**  
Küsi täna abi enne, kui täielikult alla annad.

**Mida vältida:**  
Ära ütle enda kohta “ma olen loll”. Ütle pigem: “Ma ei saanud sellest osast veel aru.”

**Teoorianipp:**  
Abi küsimine on oskus. See ei näita nõrkust, vaid valmisolekut õppida.

### Kaart 8

**category:** help  
**situation:** Tahan küsida abi  
**tone:** otsekohene

**Esimene lause:**  
“Ma jäin siin kinni. Kas sa saad näidata, kust alustada?”

**Jätkuküsimus:**  
“Mis oleks esimene samm?”

**Teema:**  
Probleemi algus, lihtsam esimene samm.

**Väike väljakutse:**  
Küsi abi ühe konkreetse asja kohta, mitte kogu ülesande kohta.

**Mida vältida:**  
Ära oota liiga kaua, kui sa tegelikult ei saa edasi.

**Teoorianipp:**  
Konkreetne abipalve teeb aitamise lihtsamaks.

### Kaart 9

**category:** help  
**situation:** Tahan küsida abi  
**tone:** rahulik

**Esimene lause:**  
“Ma ei saanud sellest osast veel aru. Kas sa saad korraks aidata?”

**Jätkuküsimus:**  
“Kas ma peaksin alustama näitest või reeglist?”

**Teema:**  
Õppimise alguspunkt, segane koht, esimene samm.

**Väike väljakutse:**  
Ütle täna vähemalt üks kord ausalt: “Ma ei saanud veel aru.”

**Mida vältida:**  
Ära tee nalja enda oskuste üle viisil, mis paneb sind end halvemini tundma.

**Teoorianipp:**  
Selge abipalve loob turvalise võimaluse õppida ilma häbitundeta.

---

## 7.4 Tahan öelda “ei”

### Kaart 10

**category:** boundary  
**situation:** Tahan öelda “ei”  
**tone:** pehme

**Esimene lause:**  
“Ma täna ei saa, aga aitäh kutsumast.”

**Jätkuküsimus:**  
“Äkki mõni teine päev sobib paremini?”

**Teema:**  
Piirid, aeg, oma vajadused.

**Väike väljakutse:**  
Harjuta täna ütlema üks väike “ei” viisakalt.

**Mida vältida:**  
Ära valeta keerulist vabandust, kui piisab lihtsast ja viisakast vastusest.

**Teoorianipp:**  
Piiride seadmine võib olla rahulik ja sõbralik.

### Kaart 11

**category:** boundary  
**situation:** Tahan öelda “ei”  
**tone:** otsekohene

**Esimene lause:**  
“Ma ei taha seda teha.”

**Jätkuküsimus:**  
“Loodan, et saad aru. Asi pole sinus, see lihtsalt ei sobi mulle.”

**Teema:**  
Isiklikud piirid.

**Väike väljakutse:**  
Kirjuta endale üks lause, millega saad rahulikult keelduda.

**Mida vältida:**  
Ära vabanda lõputult selle eest, et sul on piirid.

**Teoorianipp:**  
Selge “ei” võib olla lühike. Kõike ei pea pikalt põhjendama.

### Kaart 12

**category:** boundary  
**situation:** Tahan öelda “ei”  
**tone:** viisakas

**Esimene lause:**  
“Aitäh pakkumast, aga ma jätan selle seekord vahele.”

**Jätkuküsimus:**  
“Võib-olla teine kord.”

**Teema:**  
Keeldumine, oma aeg, viisakus.

**Väike väljakutse:**  
Ütle üks väike keeldumine ilma end halvasti tundmata.

**Mida vältida:**  
Ära anna ebamäärast lootust, kui sa tegelikult ei taha osaleda.

**Teoorianipp:**  
Viisakus ei tähenda, et pead enda piiridest loobuma.

---

## 7.5 Tahan vabandada

### Kaart 13

**category:** apology  
**situation:** Tahan vabandada  
**tone:** aus

**Esimene lause:**  
“Mul on kahju, et ma nii ütlesin.”

**Jätkuküsimus:**  
“Kas sa tahad rääkida, mis sind kõige rohkem häiris?”

**Teema:**  
Vastutus, parandamine, usalduse taastamine.

**Väike väljakutse:**  
Kui oled kellelegi halvasti öelnud, proovi vabandada ilma “aga”-ta.

**Mida vältida:**  
Ära alusta vabandust enda õigustamisega.

**Teoorianipp:**  
Hea vabandus võtab vastutuse ega lükka süüd teise inimese peale.

### Kaart 14

**category:** apology  
**situation:** Tahan vabandada  
**tone:** rahulik

**Esimene lause:**  
“Ma mõtlesin selle peale ja saan aru, et see võis sulle halvasti mõjuda.”

**Jätkuküsimus:**  
“Mida ma saaksin järgmisel korral paremini teha?”

**Teema:**  
Leppimine, mõistmine, teine võimalus.

**Väike väljakutse:**  
Harjuta ühte vabandust nii, et sa ei süüdista teist inimest.

**Mida vältida:**  
Ära ütle: “Vabandust, kui sa solvusid.” See võib kõlada nii, nagu süü oleks teisel.

**Teoorianipp:**  
Vabandamine töötab paremini, kui see keskendub sinu käitumisele, mitte teise inimese reaktsioonile.

### Kaart 15

**category:** apology  
**situation:** Tahan vabandada  
**tone:** selge

**Esimene lause:**  
“Ma tegin vea. Mul on kahju.”

**Jätkuküsimus:**  
“Kas on midagi, mida saan praegu parandada?”

**Teema:**  
Vastutus ja parandamine.

**Väike väljakutse:**  
Kui vabandad, ütle vähemalt üks konkreetne asi, mille eest vastutuse võtad.

**Mida vältida:**  
Ära lisa kohe: “Aga sina tegid ka…”

**Teoorianipp:**  
Lühike ja konkreetne vastutus võib olla tugevam kui pikk seletus.

---

## 7.6 Mul on kellegagi tüli

### Kaart 16

**category:** conflict  
**situation:** Mul on kellegagi tüli  
**tone:** rahulik

**Esimene lause:**  
“Ma ei taha tülitseda. Ma tahan aru saada, mis meie vahel juhtus.”

**Jätkuküsimus:**  
“Mis sind selles olukorras kõige rohkem häiris?”

**Teema:**  
Arusaamatus, tunded, ootused.

**Väike väljakutse:**  
Proovi ühes pingelises olukorras enne kuulata ja alles siis vastata.

**Mida vältida:**  
Ära alusta sõnadega “Sina alati…” või “Sina mitte kunagi…”.

**Teoorianipp:**  
Räägi konkreetsest olukorrast, mitte inimese iseloomust.

### Kaart 17

**category:** conflict  
**situation:** Mul on kellegagi tüli  
**tone:** selge

**Esimene lause:**  
“Kui sa teiste ees minu üle nalja tegid, siis mul oli halb tunne.”

**Jätkuküsimus:**  
“Kas sa saad aru, miks see mind häiris?”

**Teema:**  
Piirid, austus, naljad.

**Väike väljakutse:**  
Ütle üks piir rahulikult ja ilma solvamata.

**Mida vältida:**  
Ära ründa inimese iseloomu. Räägi konkreetsest käitumisest.

**Teoorianipp:**  
Vägivallatu suhtlemine algab olukorra kirjeldamisest, mitte süüdistusest.

### Kaart 18

**category:** conflict  
**situation:** Mul on kellegagi tüli  
**tone:** pehme

**Esimene lause:**  
“Mul on tunne, et me saime üksteisest valesti aru.”

**Jätkuküsimus:**  
“Kuidas sina seda olukorda nägid?”

**Teema:**  
Arusaamatus ja teise vaatenurk.

**Väike väljakutse:**  
Küsi ühe konflikti puhul enne teise vaatenurka, kui hakkad enda oma kaitsma.

**Mida vältida:**  
Ära eelda kohe, et teine tegi meelega halvasti.

**Teoorianipp:**  
Teise vaatenurga küsimine vähendab kaitsepositsiooni ja aitab kontakti taastada.

---

## 7.7 Tahan rääkida õpetajaga

### Kaart 19

**category:** teacher  
**situation:** Tahan rääkida õpetajaga  
**tone:** viisakas

**Esimene lause:**  
“Õpetaja, kas ma võin ühe asja üle küsida?”

**Jätkuküsimus:**  
“Ma ei saanud sellest osast täpselt aru. Kas saaksite korra uuesti seletada?”

**Teema:**  
Õppimine, ülesanne, hinne, abi küsimine.

**Väike väljakutse:**  
Küsi õpetajalt üks täpsustav küsimus, kui sa ei saa aru.

**Mida vältida:**  
Ära alusta süüdistusega “Te ei seletanud seda üldse.”

**Teoorianipp:**  
Selge ja viisakas küsimus aitab õpetajal sind paremini aidata.

### Kaart 20

**category:** teacher  
**situation:** Tahan rääkida õpetajaga  
**tone:** julgem

**Esimene lause:**  
“Mul on tunne, et ma jäin selles teemas maha. Mida ma peaksin esimesena üle vaatama?”

**Jätkuküsimus:**  
“Kas on üks konkreetne asi, millest alustada?”

**Teema:**  
Õppimisplaan, järeleaitamine, töö parandamine.

**Väike väljakutse:**  
Küsi abi enne kontrolltööd, mitte alles pärast halba hinnet.

**Mida vältida:**  
Ära tee end väiksemaks. Abi küsimine ei tähenda, et sa oled nõrk.

**Teoorianipp:**  
Autonoomiat toetav abipalve aitab leida esimese sammu, mitte ei jäta sind kogu probleemiga üksi.

### Kaart 21

**category:** teacher  
**situation:** Tahan rääkida õpetajaga  
**tone:** rahulik

**Esimene lause:**  
“Kas ma saaksin pärast tundi korraks küsida ühe asja kohta?”

**Jätkuküsimus:**  
“Ma tahaksin aru saada, mida ma peaksin parandama.”

**Teema:**  
Tagasiside, parandamine, õppimine.

**Väike väljakutse:**  
Küsi tagasisidet ühe konkreetse asja kohta.

**Mida vältida:**  
Ära küsi ainult “Miks ma sellise hinde sain?” Küsi pigem, mida saad parandada.

**Teoorianipp:**  
Konkreetne küsimus aitab saada konkreetset tagasisidet.

---

## 7.8 Tahan lihtsalt head teemat

### Kaart 22

**category:** topic  
**situation:** Tahan lihtsalt head teemat  
**tone:** lihtne

**Esimene lause:**  
“Mis muusikat sa viimasel ajal kuulad?”

**Jätkuküsimus:**  
“Kuidas sa selle artisti leidsid?”

**Teema:**  
Muusika.

**Väike väljakutse:**  
Küsi kelleltki üks küsimus tema lemmikmuusika kohta.

**Mida vältida:**  
Ära tee teise maitse üle nalja.

**Teoorianipp:**  
Hea teema on selline, millele teisel on lihtne vastata.

### Kaart 23

**category:** topic  
**situation:** Tahan lihtsalt head teemat  
**tone:** keskmine

**Esimene lause:**  
“Mis asi sind viimasel ajal kõige rohkem naerma ajas?”

**Jätkuküsimus:**  
“Miks see nii naljakas oli?”

**Teema:**  
Naljakad juhtumised.

**Väike väljakutse:**  
Jaga ise ka üks väike naljakas lugu.

**Mida vältida:**  
Ära muuda vestlust võistluseks, kelle lugu on parem.

**Teoorianipp:**  
Väike eneseavamine aitab vestlusel vastastikuseks muutuda.

### Kaart 24

**category:** topic  
**situation:** Tahan lihtsalt head teemat  
**tone:** sügavam

**Esimene lause:**  
“Millal sa tunned, et sind päriselt kuulatakse?”

**Jätkuküsimus:**  
“Mis inimene tavaliselt hästi kuulab?”

**Teema:**  
Sõprus, kuulamine, usaldus.

**Väike väljakutse:**  
Kuula kedagi täna vähemalt üks minut ilma katkestamata.

**Mida vältida:**  
Ära küsi sügavat küsimust inimeselt, kellega kontakt on veel väga õrn.

**Teoorianipp:**  
Sügavamad küsimused sobivad siis, kui suhe on juba piisavalt turvaline.

---

# 8. Soovitatav teisendus failiks `src/data/cards.js`

Codex võib selle Markdown-faili põhjal luua JavaScripti massiivi kujul:

```js
export const cards = [
  {
    id: 1,
    category: "start",
    situation: "Tahan vestlust alustada",
    tone: "rahulik",
    firstLine: "Kuule, kas sa said aru, mis meil järgmiseks teha jäi?",
    followUp: "Mis osa sellest sulle kõige lihtsam või raskem tundus?",
    topic: "Kool, tunnid, kodutöö, järgmine vahetund.",
    mission: "Küsi täna ühelt klassikaaslaselt üks lihtne küsimus koolipäeva kohta.",
    avoid: "Ära alusta liiga isiklikult, kui te veel hästi ei tunne.",
    theory: "Alusta madala riskiga teemast. See aitab teisel inimesel turvaliselt vestlusse tulla."
  }
];
```

## 9. Ohutusmärge

Rakenduse jaluses või tulemusekaardi all peab olema tekst:

```text
Kui olukord on seotud kiusamise, ähvardamise, vägivalla või väga raske enesetundega, räägi usaldusväärse täiskasvanuga. Hädaolukorras helista 112. Eestis saab abi ka lasteabi telefonilt 116 111.
```

## 10. Testimise küsimused sisu kohta

Teismelistega testides küsi:

1. Kas need laused kõlavad normaalselt?
2. Kas mõni lause kõlab liiga õpetajalikult?
3. Kas mõni lause kõlab liiga lapsikult?
4. Kas sa kasutaksid mõnda neist päriselt?
5. Milline olukord on puudu?
6. Milline teema tundub ebamugav?
7. Kas mõni soovitus tundub liiga pealetükkiv?
8. Kas mõni soovitus aitaks päriselt vestlust alustada?
