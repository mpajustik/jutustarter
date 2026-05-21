# JutuStarter – PRODUCT_IDEA.md

## 1. Rakenduse nimi

**JutuStarter**

## 2. Ühe lausega idee

JutuStarter on lihtne veebirakendus, mis aitab teismelisel valida olukorra järgi sobiva esimese lause, jätkuküsimuse, vestlusteema ja väikese suhtlemisväljakutse.

## 3. Põhiprobleem

Paljudel teismelistel on suhtlemisel raskusi mitte sellepärast, et nad ei tahaks suhelda, vaid sellepärast, et nad ei tea, kuidas vestlust alustada, jätkata või keerulisi mõtteid rahulikult sõnastada.

Tüüpilised olukorrad:

- “Ma ei tea, mida öelda.”
- “Jutt jäi seisma.”
- “Ma tahaks abi küsida, aga ei julge.”
- “Ma tahan öelda ei, aga ei taha teist solvata.”
- “Ma peaks vabandama, aga ei oska alustada.”
- “Mul on kellegagi tüli ja ma ei taha asja hullemaks teha.”
- “Ma tahan õpetajaga rääkida, aga ei tea, kuidas viisakalt küsida.”

## 4. Rakenduse eesmärk

Rakenduse eesmärk on anda teismelisele kiiresti kasutatav ja loomulikult kõlav suhtlemisabi.

Rakendus aitab kasutajal saada:

1. sobiva esimese lause;
2. jätkuküsimuse;
3. vestlusteema;
4. väikese suhtlemisväljakutse;
5. ühe soovituse, mida vältida;
6. lühikese teooriapõhise nipi.

## 5. Sihtrühm

### Peamine sihtrühm

12–16-aastased noored.

### Teisene sihtrühm

17–19-aastased noored, kes vajavad veidi täiskasvanulikumat suhtlemisabi.

### Kolmas sihtrühm

Õpetajad, klassijuhatajad, noorsootöötajad ja huvijuhid, kes saavad rakendust kasutada suhtlemisoskuste harjutamiseks.

## 6. Kasutusolukorrad

Rakendus sobib kasutamiseks:

- klassijuhatajatunnis;
- inimeseõpetuses;
- noorsootöös;
- grupitööde alustamiseks;
- suhtlemisoskuste treeningus;
- iseseisvaks kasutamiseks telefonis;
- konfliktide ennetamisel ja rahulikul lahendamisel;
- uute klasside või gruppide tutvumistegevustes.

## 7. Peamine kasutajateekond

1. Kasutaja avab rakenduse.
2. Rakendus küsib: “Mis olukord sul praegu on?”
3. Kasutaja valib olukorra.
4. Kasutaja valib tooni.
5. Rakendus kuvab soovituskaardi.
6. Kasutaja saab kopeerida esimese lause, võtta uue variandi või valida uue olukorra.

## 8. MVP funktsioonid

Esimene versioon peab sisaldama:

- avalehte;
- olukorra valikut;
- toonivalikut;
- soovituskaarti;
- nuppu “Kopeeri esimene lause”;
- nuppu “Anna teine variant”;
- nuppu “Vali uus olukord”;
- lokaalses failis hoitavaid sisukaarte;
- ohutusmärget rakenduse lõpus.

## 9. MVP olukorrad

Esimeses versioonis on järgmised olukorrad:

1. Tahan vestlust alustada
2. Jutt jäi seisma
3. Tahan küsida abi
4. Tahan öelda “ei”
5. Tahan vabandada
6. Mul on kellegagi tüli
7. Tahan rääkida õpetajaga
8. Tahan lihtsalt head teemat

## 10. Toonid

Rakendus võiks toetada järgmisi toone:

- rahulik;
- sõbralik;
- julgem;
- viisakas;
- otsekohene;
- naljakam.

Kõik toonid ei pea sobima iga olukorraga. Näiteks “naljakam” ei pruugi sobida vabandamise või tõsise tüli korral.

## 11. Rakenduse teooriapõhi

Rakenduse sisu toetub järgmistele suhtlemisteooriatele ja põhimõtetele:

### Carl Rogers – empaatiline kuulamine

Rakendus aitab kasutajal kuulata, peegeldada ja mõista enne nõu andmist või hinnangu andmist.

### Motiveeriv intervjueerimine

Rakendus kasutab avatud küsimusi ja autonoomiat toetavat sõnastust.

### Marshall Rosenberg – vägivallatu suhtlemine

Rakendus aitab keerulisi asju öelda ilma süüdistamata, keskendudes olukorrale, tundele, vajadusele ja palvele.

### Psühholoogiline turvalisus

Rakendus vähendab häbi, hirmu ja alandamise tunnet. Sisu peab aitama rääkida nii, et teine inimene ei tunneks end rünnatuna.

### Teismelise autonoomia austamine

Rakendus ei käsuta ega moraalitse. See annab kasutajale valikuid ja aitab säilitada väärikust.

### Praktilised valmislaused

Rakendus ei õpeta ainult teooriat, vaid annab kohe kasutatavaid lauseid.

### Päriselulised suhtlemismissioonid

Rakendus julgustab väikeste sammudega suhtlemist päriselus harjutama.

## 12. Mida rakendus ei tee

Esimene versioon ei sisalda:

- kasutajakontosid;
- andmebaasi;
- AI vestlusrobotit;
- isiklike vestluste salvestamist;
- punktisüsteemi;
- sotsiaalmeedia funktsioone;
- privaatsete sõnumite saatmist teistele kasutajatele;
- romantiliste suhete manipuleerimise juhiseid;
- kiusamise, survestamise või varjatud mõjutamise nõuandeid.

## 13. Tehniline lahendus esimese versiooni jaoks

Soovitatav tehniline lahendus:

- React;
- Vite;
- tavaline CSS;
- lokaalne JavaScripti andmefail;
- ilma backendita;
- ilma andmebaasita;
- ilma kasutajakontodeta.

Soovitatav failistruktuur:

```text
src/
  main.jsx
  App.jsx
  styles.css
  data/
    cards.js
```

## 14. Rakenduse visuaalne stiil

Rakendus peaks olema:

- mobiilisõbralik;
- lihtne;
- kiire;
- noortepärane, aga mitte lapsik;
- rahulik;
- kaartidega ülesehitusega;
- suure ja loetava tekstiga;
- hea kontrastiga;
- ilma üleliigse mürata.

Soovitatavad värvid:

```text
Taust: #F7F7FB
Kaart: #FFFFFF
Põhivärv: #6C63FF
Teine värv: #00A896
Tekst: #1F2937
Hele tekst: #6B7280
Hoiatus: #F59E0B
```

## 15. Avalehe tekst

Pealkiri:

```text
JutuStarter
```

Alapealkiri:

```text
Vahel on kõige raskem just esimene lause.
```

Selgitus:

```text
Vali olukord ja saad lihtsa soovituse: mida öelda, mida edasi küsida, mis teemal rääkida ja mida päriselus proovida.
```

Nupp:

```text
Alusta
```

## 16. Kvaliteedikriteeriumid

Rakendus on õnnestunud, kui:

- kasutaja saab sobiva soovituse vähem kui 10 sekundiga;
- laused kõlavad teismelise jaoks loomulikult;
- sisu ei mõju moraalilugemisena;
- rakendus toetab austavat suhtlemist;
- rakendus ei julgusta manipuleerimist;
- rakendus on telefonis mugav;
- õpetaja saab seda kasutada klassijuhatajatunnis;
- kasutaja ei pea sisestama tundlikke isikuandmeid.

## 17. Testimise küsimused teismelistele

Rakendust testides küsida:

1. Kas need laused kõlavad normaalselt?
2. Kas mõni lause kõlab liiga õpetajalikult?
3. Kas sa kasutaksid seda päriselt?
4. Millised olukorrad on puudu?
5. Millised nupud või tekstid on segased?
6. Kas mõni soovitus tundub liiga pealetükkiv?
7. Kas mõni soovitus tundub liiga lapsik?
8. Kas rakendus näeb telefonis piisavalt hea välja?

## 18. Hilisemad võimalikud edasiarendused

Hiljem võib lisada:

- õpetaja vaate;
- klassijuhatajatunni harjutused;
- rollimängud;
- AI-põhise sõnastusabi;
- kasutaja lemmiklausete salvestamise;
- rohkem olukordi;
- sügavamad teemakaardid;
- eesti ja inglise keele valiku;
- vanuse järgi kohandatud sisu;
- ligipääsetavuse parandused.

## 19. Peamine arendusotsus

Esimene versioon peab olema pigem lihtne ja turvaline kui tehniliselt keeruline.

Kõige tähtsam ei ole AI ega andmebaas, vaid see, kas sisu kõlab teismelise jaoks loomulikult ja aitab päriselt suhtlemist alustada.
