# Simulacija blagajničkog poslovanja

**Alat:** Microsoft Excel · **Datoteke:** [Simulacija_blagajnickog_poslovanja.xlsx](Simulacija_blagajnickog_poslovanja.xlsx) · [PDF pregled](Simulacija_blagajnickog_poslovanja_pregled.pdf)

## Ukratko (za razgovor, 30 sekundi)

Napravila sam u Excelu simulaciju jedne smjene na blagajni poslovnice. Svaka transakcija (uplata, isplata, plaćanje računa, mjenjački posao, prodaja biljega i obrazaca) upisuje se u blagajnički dnevnik koji sam računa tekući saldo. Na kraju smjene gotovina se broji po apoenima, Excel uspoređuje prebrojano sa saldom iz dnevnika i pokazuje je li blagajna usklađena ili postoji manjak ili višak. Na kraju je dnevno izvješće i zapisnik o primopredaji blagajne. Naknade za plaćanje računa uzela sam iz cjenika Fine, a transakcije od 10.000 € i više Excel sam označava za prijavu prema propisima o sprječavanju pranja novca.

## Zašto baš ovaj projekt

U oglasu za djelatnika poslovnice prvi su poslovi: *uplate, isplate, razmjena, izrada blagajničke i trezorske dokumentacije, kontrolni procesi blagajničkog poslovanja, mjenjački poslovi te maloprodaja biljega, obrazaca i ostalih vrijednosti*. Projekt prolazi upravo kroz te korake.

## Listovi u datoteci i što rade

### 1. Upute
Opis svrhe, popis listova i ključnih formula. Žuta polja su za unos, ostalo računaju formule.

### 2. Postavke
| Postavka | Vrijednost | Objašnjenje |
|---|---|---|
| Početno stanje (dotacija iz trezora) | 5.000,00 € | Gotovina koju blagajnik dobiva iz trezora na početku smjene. **Trezor** je zaštićena prostorija/sef u kojem poslovnica čuva glavninu gotovine; blagajne dobivaju „dotaciju” i na kraju dana vraćaju višak („odvod”). |
| Naknada za plaćanje računa do 33,33 € | 0,66 € | Cjenik Fine (fina.hr, 2. 12. 2026.) |
| Naknada iznad 33,33 € | 1,98 %, najviše 12,98 € | Cjenik Fine |
| Provizija mjenjačnice | 0 % | Fina mijenja novac **bez provizije** – zarađuje samo na razlici tečajeva |
| Prag SPNFT | 10.000 € | Gotovinske transakcije od 10.000 € i više prijavljuju se Uredu za sprječavanje pranja novca |

Napomena: kod **uplate ili isplate na vlastiti račun** naknadu ne naplaćuje Fina nego banka u kojoj klijent ima račun – zato u dnevniku uz polog na vlastiti račun nema reda „Naknada”.

### 3. Tečajna lista
Za šest valuta (USD, GBP, CHF, BAM, HUF, CZK) postoje tri tečaja. Tečaj je izražen kao **broj jedinica strane valute za 1 euro** (tako HNB i ECB iskazuju tečajeve od uvođenja eura 1. 1. 2023.).

| Tečaj | Kada se koristi | Formula u projektu |
|---|---|---|
| **Kupovni** | Poslovnica **kupuje (otkupljuje)** valutu od stranke | srednji × 1,015 |
| **Srednji** | Referentni tečaj (npr. ECB/HNB) | upisuje se |
| **Prodajni** | Poslovnica **prodaje** valutu stranci | srednji × 0,985 |

Zašto je kupovni *veći* broj? Jer je tečaj „koliko dolara za 1 euro”. Kad poslovnica otkupljuje dolare, za 1 € traži više dolara (stranka dobije manje eura); kad prodaje, za 1 € daje manje dolara. Ta razlika (engl. *spread*) je zarada mjenjačnice. Tečajevi u projektu su izmišljeni – **nije** riječ o službenoj tečajnoj listi Fine.

### 4. Mjenjačnica
Svaki mjenjački posao u jednom redu:
- **Otkup** – stranka donosi npr. 300 USD i dobiva eure → iz blagajne izlazi euro (**isplata**). Formula: `EUR = iznos valute / kupovni tečaj` → 300 / 1,1774 = **254,80 €**.
- **Prodaja** – stranka kupuje npr. 200 GBP i plaća eurima → u blagajnu ulazi euro (**uplata**). Formula: `EUR = iznos valute / prodajni tečaj` → 200 / 0,8570 = **233,37 €**.
- Tečaj se automatski dohvaća iz Tečajne liste funkcijom `VLOOKUP` (traži oznaku valute i vraća kupovni ili prodajni tečaj, ovisno o vrsti posla – funkcija `IF`).

### 5. Blagajnički dnevnik
Kronološki popis svih transakcija smjene (25 redova: plaćanje računa, naknade, polozi pazara, isplate, mjenjački poslovi, prodaja biljega i obrazaca).

| Stupac | Što znači |
|---|---|
| Uplata / Isplata | Gotovina koja ulazi u blagajnu / izlazi iz nje |
| Saldo | `prethodni saldo + uplata − isplata` – stanje gotovine nakon svake transakcije |
| SPNFT kontrola | `IF(MAX(uplata; isplata) >= 10.000; "PRIJAVA UREDU"; "")` – crveno se označava transakcija koju treba prijaviti |

Naknada za plaćanje računa računa se iz iznosa računa u redu iznad:
`=IF(iznos<=33,33; 0,66; MIN(ROUND(iznos×1,98 %; 2); 12,98))` – npr. račun za struju 86,40 € → naknada 1,71 €.

U primjeru je jedna transakcija označena: **polog 11.500 € na vlastiti račun (prodaja vozila)** – stranka se identificira, bilježi se podrijetlo novca i transakcija se prijavljuje Uredu.

**Završno stanje po dnevniku: 5.765,62 €.**

### 6. Specifikacija gotovine
Na kraju smjene blagajnik broji gotovinu po **apoenima** (apoen = nominalna vrijednost novčanice ili kovanice):
- novčanice: 500, 200, 100, 50, 20, 10, 5 €
- kovanice: 2, 1 €, 50, 20, 10, 5, 2, 1 cent

Iznos = apoen × broj komada. Excel zbraja novčanice i kovanice posebno (`SUMIF`), zatim:
- **Razlika = prebrojana gotovina − saldo po dnevniku**
- **Status:** 0 → USKLAĐENO (zeleno), više od 0 → VIŠAK, manje od 0 → MANJAK (crveno).

Probaj: promijeni broj novčanica od 10 € za jedan manje – status odmah postaje „MANJAK −10,00 €”.

### 7. Manjak-višak
Evidencija razlika kroz 5 radnih dana s uzrokom i postupkom. Primjeri:
- **Manjak 10 €** – stranci je greškom isplaćeno 10 € više → zapisnik o manjku, obavijest voditelju, pokušaj kontakta sa strankom.
- **Višak 0,50 €** – stranka nije uzela ostatak → zapisnik o višku, postupak prema uputi.

Pravilo: razlika se **ne skriva, ne pokriva vlastitim novcem i ne prenosi u sljedeći dan** – evidentira se i odmah javlja voditelju.

### 8. Primopredaja
Dnevno izvješće o prometu: početno stanje, ukupne uplate i isplate, završno stanje, prebrojano, razlika, broj transakcija po vrsti (`COUNTIF`), naplaćene naknade, broj SPNFT oznaka, promjena stanja strane valute po valutama (`SUMIFS` – zbraja otkupljeno i prodano za svaku valutu). Na dnu je **zapisnik o primopredaji**: tko je predao, tko preuzeo (trezor), kontrola voditelja i napomena.

## Excel funkcije korištene u projektu

| Funkcija | Čemu služi | Primjer iz projekta |
|---|---|---|
| `SUM` | Zbroj raspona | Ukupno uplate |
| `IF` | Uvjet „ako – onda – inače” | Otkup ili prodaja → koji tečaj |
| `VLOOKUP` | Traži vrijednost u tablici | Tečaj za valutu |
| `ROUND` | Zaokruživanje na 2 decimale (cente) | Protuvrijednost u EUR |
| `MIN` / `MAX` | Najmanja / najveća vrijednost | Naknada najviše 12,98 € |
| `SUMIF` / `SUMIFS` | Zbroj uz jedan / više uvjeta | Novčanice ukupno; otkup USD |
| `COUNTIF` | Broji redove koji zadovoljavaju uvjet | Broj mjenjačkih poslova |
| Uvjetno oblikovanje | Boja ćelije ovisno o vrijednosti | Crveno „MANJAK”, zeleno „USKLAĐENO” |
| Provjera valjanosti podataka | Padajući izbornik | Otkup / Prodaja |

## Što sam naučila
- redoslijed rada blagajnika: dotacija → transakcije → brojanje → usklađivanje → primopredaja;
- razliku kupovnog, srednjeg i prodajnog tečaja i zašto mjenjačnica može raditi bez provizije;
- da se svaka razlika u blagajni evidentira i prijavljuje, a velike gotovinske transakcije prijavljuju Uredu;
- povezivanje listova u Excelu tako da se promjena na jednom mjestu automatski vidi u izvješću.

## Moguća pitanja na razgovoru
- **Što ako na kraju smjene fali novca?** – Ponovno prebrojim, provjerim dnevnik i zadnje transakcije (najčešće pogrešan ostatak ili zamijenjen apoen), evidentiram razliku i odmah javim voditelju prema proceduri. Ne pokrivam razliku sama.
- **Kako prepoznati krivotvorenu novčanicu?** – *Osjeti – pogledaj – nagni*: reljefni tisak, vodeni žig i zaštitna nit na svjetlu, hologram i „smaragdni broj” koji mijenja boju kad se novčanica nagne. Sumnjivu novčanicu zadržim prema proceduri, stranci izdam potvrdu i javim voditelju.
- **Zašto je kupovni tečaj veći od prodajnog?** – jer se tečaj iskazuje kao broj jedinica strane valute za 1 euro.

*Svi podaci (stranke, iznosi, tečajevi) izmišljeni su; naknade za plaćanje računa preuzete su s fina.hr.*
