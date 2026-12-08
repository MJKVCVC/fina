# Vodič kroz e-usluge za poduzetnike

**Alat:** Microsoft Word · **Datoteke:** [Vodic_kroz_e-usluge_za_poduzetnike.pdf](Vodic_kroz_e-usluge_za_poduzetnike.pdf) · [.docx](Vodic_kroz_e-usluge_za_poduzetnike.docx) · 6 stranica

## Ukratko (za razgovor, 30 sekundi)

Napravila sam vodič za male poduzetnike i obrtnike napisan jednostavnim jezikom: što je digitalni certifikat i koje vrste postoje, kako se korak po korak izdaje poslovni certifikat, kako radi fiskalizacija, razlika između e-potpisa, e-pečata i vremenskog žiga te što je e-račun i što donosi Fiskalizacija 2.0 (tko od kada mora izdavati i zaprimati e-račune). Na kraju su najčešća pitanja stranaka s odgovorima i pojmovnik od 24 kratice.

## Zašto baš ovaj projekt

Oglas: *„Informiranje korisnika o uslugama e-poslovanja, zaprimanje i obrada zahtjeva za izdavanje digitalnih certifikata te informiranje stranaka o proizvodima i uslugama Fine”*. Od 2026. vrlo je čest upit poduzetnika „moram li izdavati e-račune?”.

## Sadržaj vodiča

| Poglavlje | Što sadrži |
|---|---|
| 1. Digitalni certifikat | „Elektronička osobna iskaznica”, PKI – privatni i javni ključ, za što ga poduzetnik koristi |
| 2. Vrste poslovnih certifikata | Potpis i autentikacija, e-Pečat, fiskalizacija, aplikacijski, SSL/TLS, PSD2; mediji (USB, oblak, soft) |
| 3. Izdavanje korak po korak | 8 koraka: odabir → zahtjev i ugovor → podaci → identifikacija → plaćanje → preuzimanje → instalacija → obnova/opoziv |
| 4. Certifikat za fiskalizaciju | Demo i produkcijski, ZKI, JIR |
| 5. e-Potpis i srodno | Napredni i kvalificirani potpis, e-pečat, vremenski žig, Fina Validator, e-Arhiv |
| 6. e-Račun i Fiskalizacija 2.0 | Što je e-račun (XML, EN 16931), tablica rokova, informacijski posrednik, MIKROeRAČUN, B2G, AMS, primjer frizerskog salona |
| 7. Ostale e-usluge | START, e-RGFI, RSV, Info.BIZ/BON, e-Plaćanje, SEPA suglasnost, Faktoring, LEI, OSPD |
| 8. Najčešća pitanja | 6 pitanja stranaka i odgovori |
| 9. Pojmovnik | 24 kratice |

## Najvažnije – objašnjeno

### Digitalni certifikat
Elektronička potvrda identiteta osobe ili tvrtke koju izdaje izdavatelj certifikata (Fina od 2003.). Počiva na **PKI** (infrastruktura javnog ključa): **privatni ključ** je tajan (na USB-u, kartici ili u oblaku) i njime se potpisuje; **javni ključ** je u certifikatu i njime svatko provjerava potpis.

### Kvalificirani e-potpis
Prema europskoj uredbi **eIDAS** ima **istu pravnu snagu kao vlastoručni potpis** u cijeloj EU. Izrađuje se kvalificiranim certifikatom na kvalificiranom uređaju (Fina USB ili Fina e-Potpis Oblak).

### e-Pečat i vremenski žig
**e-Pečat** je elektronički pečat tvrtke (ne osobe). **Kvalificirani vremenski žig** dokazuje da je dokument postojao u određenom trenutku i da nije mijenjan.

### Fiskalizacija (računi građanima)
Program za blagajnu svaki račun građaninu šalje Poreznoj upravi. Na računu su **ZKI** (zaštitni kod izdavatelja – izračuna ga program) i **JIR** (jedinstveni identifikator računa – vrati ga Porezna uprava). Za to treba **certifikat za fiskalizaciju**; nakon zahtjeva stranka dobiva **referentni broj e-mailom i autorizacijski kod SMS-om** i s njima preuzima certifikat preko Fina CMS portala.

### e-Račun
**Nije PDF**, nego strukturirana **XML** datoteka prema europskoj normi **EN 16931** (hrvatska pravila: **HR CIUS**), koju programi automatski čitaju. Šalje se preko **informacijskog posrednika** (npr. **Fina e-Račun**).

### Fiskalizacija 2.0 (Zakon o fiskalizaciji, NN 89/25)
| Od kada | Tko | Što |
|---|---|---|
| 1. 1. 2026. | Obveznici PDV-a | Izdaju i zaprimaju e-račune (B2B, B2G) i fiskaliziraju ih |
| 1. 1. 2026. | Izvan sustava PDV-a | Zaprimaju e-račune |
| 1. 1. 2027. | Izvan sustava PDV-a | Izdaju e-račune |
| mjesečno | Svi | **eIzvještavanje** o naplati i odbijenim računima (do 20. u mjesecu) |

**MIKROeRAČUN** – besplatna aplikacija Porezne uprave (u e-Poreznoj) za subjekte izvan sustava PDV-a.

## Što sam naučila
- objasniti tehničke pojmove (PKI, XML, eIDAS) jednostavnim jezikom;
- postupak izdavanja certifikata – identifikacija i provjera ovlasti za zastupanje su ključni koraci na šalteru;
- rokove Fiskalizacije 2.0 i razliku između fiskalizacije računa građanima i e-računa među tvrtkama.

## Moguća pitanja na razgovoru
- **Obrtnik izvan sustava PDV-a pita mora li izdavati e-račune.** – Od 2026. mora ih moći zaprimati, a od 1. 1. 2027. i izdavati drugim poduzetnicima; može koristiti besplatni MIKROeRAČUN ili posrednika (Fina e-Račun).
- **Što treba donijeti za poslovni certifikat?** – Osobnu iskaznicu korisnika, zahtjev i ugovor potpisan od osobe ovlaštene za zastupanje, podatke o tvrtki i korisnicima; plaćanje prema cjeniku.
- **Stranka je izgubila USB s certifikatom.** – Odmah zatražiti opoziv certifikata, zatim izdavanje novog.
- **Kako provjeriti e-potpis na dokumentu?** – Besplatni Fina Validator.

*Podaci provjereni na fina.hr i porezna-uprava.gov.hr u prosincu 2026. Vodič nije službeni dokument Fine ni Porezne uprave.*
