# Kontrola naloga za plaćanje (HUB-3A)

**Alat:** Microsoft Excel · **Datoteke:** [Kontrola_naloga_HUB-3A.xlsx](Kontrola_naloga_HUB-3A.xlsx) · [PDF pregled](Kontrola_naloga_HUB-3A_pregled.pdf)

## Ukratko (za razgovor, 30 sekundi)

U Excel sam unijela 30 primjera naloga za plaćanje HUB-3A i napravila automatsku kontrolu svakog podatka: IBAN-a platitelja i primatelja (kontrolni broj MOD 97), iznosa, modela i poziva na broj, šifre namjene, datuma izvršenja i naziva. Za svaki nalog Excel ispiše ISPRAVAN ili ODBIJEN i razlog odbijanja, a na kraju je zbirni pregled po vrsti plaćanja. Od 30 naloga 12 sam namjerno napravila s tipičnim greškama – kontrola ih je sve pronašla.

## Zašto baš ovaj projekt

Oglas: *„prihvaćanje, provjera ispravnosti i unos podataka s naloga za plaćanje … obavljanje kontrole i svih drugih poslova propisanih uputom za bezgotovinski platni promet”*. Na šalteru se nalog prije izvršenja provjerava – neispravan se vraća stranci uz objašnjenje što treba ispraviti.

## Što je HUB-3A

**HUB** = Hrvatska udruga banaka, koja je propisala izgled naloga. **HUB-3A** je *nalog za nacionalna plaćanja* (plaćanja u eurima unutar Hrvatske) – klasična „uplatnica”. **HUB-3** je univerzalni nalog (i za gotovinske uplate i isplate). Na nalogu je i **2D barkod (PDF417)** u kojem su svi podaci, pa se nalog može skenirati.

## Podaci na nalogu i pravila kontrole

| Podatak | Što se provjerava u projektu | Zašto |
|---|---|---|
| **Platitelj** (ime, adresa) | Ne smije biti prazno | Zna se tko plaća |
| **IBAN platitelja** | 21 znak, počinje s HR, ostalo znamenke, MOD 97 = 1 | Zaštita od pogrešnog upisa |
| **Primatelj** (naziv, adresa) | Ne smije biti prazno | Zna se kome ide novac |
| **IBAN primatelja** | Isto kao gore | Novac ne smije otići na krivi račun |
| **Iznos** | Veći od 0, najviše 2 decimale | Euro ima samo cente |
| **Model** | Mora biti u šifrarniku (HR00, HR01, HR68, HR99) | Određuje pravila poziva na broj |
| **Poziv na broj primatelja** | Do 22 znaka, samo znamenke i crtica, najviše 3 dijela P1-P2-P3; kod HR99 mora biti prazan | Primatelj po njemu prepoznaje uplatu (npr. broj računa, OIB) |
| **Šifra namjene** | Mora biti u šifrarniku (ISO 20022) | Vrsta plaćanja (plaća, porez, režije…) |
| **Opis plaćanja** | Slobodan tekst | Za čitljivost |
| **Datum izvršenja** | Ne smije biti prije datuma zaprimanja | Nalog se ne može izvršiti u prošlosti |

## IBAN i kontrolni broj MOD 97 – objašnjeno do kraja

**IBAN** (*International Bank Account Number* – međunarodni broj bankovnog računa) u Hrvatskoj ima **21 znak**:

`HR 17 2360000 1101234565`

| Dio | Primjer | Značenje |
|---|---|---|
| Oznaka države | HR | Hrvatska (ISO kod) |
| Kontrolni broj | 17 | Dvije znamenke koje se izračunaju iz ostatka IBAN-a |
| VBDI | 2360000 | **Vodeći broj banke** (7 znamenki) – npr. 2360000 Zagrebačka banka, 2340009 PBZ, 2402006 Erste, 2484008 RBA |
| Broj računa | 1101234565 | 10 znamenki – račun klijenta u banci |

VBDI + broj računa zajedno čine **BBAN** (*Basic Bank Account Number*, nacionalni broj računa, 17 znamenki).

**Postupak provjere (ISO 7064, MOD 97-10)** – svaki korak vidljiv je na listu *IBAN kontrola*:
1. Prva četiri znaka (HR + kontrolni broj) premjeste se na kraj: `23600001101234565` + `HR17`.
2. Slova se zamijene brojevima (A = 10, B = 11 … **H = 17, R = 27**): `23600001101234565` + `1727` + `17`.
3. Dobiveni 23-znamenkasti broj podijeli se s 97. **Ako je ostatak 1, IBAN je ispravan.**

Excel ne može točno računati s brojem od 23 znamenke (preciznost je 15 znamenki), pa se ostatak računa **u dijelovima**: ostatak prvih 9 znamenki, taj ostatak se „zalijepi” ispred sljedećih 7 znamenki i opet dijeli s 97, pa još jednom. Matematički je rezultat isti.

Što MOD 97 otkriva: **svaku pogrešno upisanu znamenku i gotovo svaku zamjenu dviju susjednih znamenki** – najčešće greške pri prepisivanju.

## Model i poziv na broj

Poziv na broj ima do tri dijela odvojena crticom: **P1-P2-P3**. Model (HR + 2 znamenke) kaže kako se poziv na broj tumači i provjerava:

| Model | Značenje (pojednostavljeno u projektu) |
|---|---|
| HR00 | Poziv na broj bez kontrolnog broja; do 3 dijela |
| HR01 | Poziv na broj s kontrolnim brojem (u projektu se provjerava samo oblik) |
| HR68 | Uplata poreza i doprinosa: P1 = vrsta prihoda (4 znamenke), P2 = **OIB** uplatitelja |
| HR99 | **Bez** poziva na broj – polje mora ostati prazno |

## Šifra namjene (ISO 20022)

Četveroslovna oznaka vrste plaćanja prema međunarodnom standardu **ISO 20022** (standard za poruke u platnom prometu). Primjeri: **SALA** plaća, **TAXS** porez, **SUPP** plaćanje dobavljaču, **RENT** najamnina, **ELEC** struja, **WTER** voda, **GASB** plin, **PHON** telefon/internet, **INSU** osiguranje, **LOAN** kredit, **CHAR** donacija, **GOVT** plaćanje državi, **GDDS** kupnja robe, **SCVE** kupnja usluga, **OTHR** ostalo.

## 12 namjernih grešaka u primjeru

| Nalog | Greška | Kontrola koja ju je uhvatila |
|---|---|---|
| 3 | Dvije susjedne znamenke IBAN-a primatelja zamijenjene | IBAN primatelja (MOD 97 ≠ 1) |
| 6 | IBAN platitelja ima 20 znakova | IBAN platitelja (duljina) |
| 9 | Model HR99, a upisan poziv na broj | Poziv na broj |
| 12 | Slovo u pozivu na broj („12A45”) | Poziv na broj |
| 14 | Iznos 0,00 € | Iznos |
| 17 | Datum izvršenja 3 dana prije zaprimanja | Datum izvršenja |
| 20 | Šifra namjene „XXXX” | Šifra namjene |
| 22 | Nema primatelja | Nazivi |
| 25 | Poziv na broj dulji od 22 znaka | Poziv na broj |
| 27 | Iznos s 3 decimale (45,678) | Iznos |
| 29 | Model HR42 ne postoji u šifrarniku | Model |
| 30 | IBAN počinje s DE umjesto HR | IBAN platitelja |

**Rezultat:** 18 ispravnih, 12 odbijenih naloga.

## Listovi u datoteci
1. **Upute** – svrha i pravila.
2. **Nalozi** – unos (žuto) + 8 stupaca kontrole (TRUE zeleno / FALSE crveno) + STATUS + razlog odbijanja.
3. **IBAN kontrola** – MOD 97 korak po korak za oba IBAN-a.
4. **Šifrarnik** – modeli i šifre namjene.
5. **Zbirni pregled** – broj i iznos naloga po šifri namjene (`COUNTIFS`, `SUMIFS`), udio ispravnih, broj grešaka po razlogu (`COUNTIF` s džokerom `*`).

## Ključne Excel formule
- Čišćenje IBAN-a: `UPPER(SUBSTITUTE(IBAN;" ";""))` – velika slova, bez razmaka.
- Samo znamenke: `SUMPRODUCT(LEN(x)-LEN(SUBSTITUTE(x;{"0";"1";…;"9"};"")))=LEN(x)` – broji koliko je znamenki i uspoređuje s duljinom.
- Ostatak: `MOD(VALUE(…);97)`.
- Status: `IF(AND(sve kontrole);"ISPRAVAN";"ODBIJEN")`.
- Razlog: spajanje tekstova (`&`) za svaku kontrolu koja nije prošla.

## Što sam naučila
- strukturu IBAN-a i kako kontrolni broj štiti od grešaka;
- ulogu modela, poziva na broj i šifre namjene;
- da se neispravan nalog ne „popravlja” umjesto stranke, nego vraća uz objašnjenje (osim ako interna uputa kaže drukčije);
- kako napraviti kontrolu koja radi automatski i pokazuje razlog.

## Moguća pitanja na razgovoru
- **Koliko znakova ima hrvatski IBAN?** – 21: HR + 2 kontrolne + 7 VBDI + 10 broj računa.
- **Što je model HR99?** – plaćanje bez poziva na broj; polje poziva na broj ostaje prazno.
- **Stranka donese nalog s pogrešnim IBAN-om. Što radite?** – ne izvršavam ga; objasnim da broj računa nije ispravan i zamolim da provjeri podatke kod primatelja (npr. na računu za režije).

*Svi podaci su izmišljeni. IBAN-ovi su generirani s ispravnim kontrolnim brojem; pravila za modele su pojednostavljena za vježbu – u radu vrijede službena pravila i interna uputa.*
