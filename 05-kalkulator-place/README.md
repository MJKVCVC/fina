# Web kalkulator obračuna plaće

**Alat:** HTML, CSS, JavaScript · objavljeno na GitHub Pages · **Aplikacija:** [otvori kalkulator](https://mjkvcvc.github.io/fina/05-kalkulator-place/)

## Ukratko (za razgovor, 30 sekundi)

Napravila sam web aplikaciju koja iz bruto plaće izračunava neto plaću prema pravilima za 2026.: doprinose za mirovinsko osiguranje za I. i II. stup (uz olakšicu za niže plaće), osobni odbitak s uzdržavanom djecom i članovima obitelji, porez na dohodak po nižoj i višoj stopi i olakšicu za mlade. Prikazuje obračunsku listu red po red, trošak poslodavca s doprinosom za zdravstveno osiguranje i grafički prikaz raspodjele, a obračunska lista može se ispisati. Aplikacija radi u pregledniku i objavljena je na GitHub Pages.

## Zašto je to relevantno za Finu
Fina vodi **COP – Centralizirani obračun plaća** za više od 2.000 institucija u državnim i javnim službama, a u poslovnici se zaprimaju i financijski izvještaji poslovnih subjekata. Razumijevanje kako nastaje neto plaća, što su doprinosi i porez pomaže u radu sa strankama.

## Obračun korak po korak (primjer: bruto 1.500 €, bez djece, stope 20 % / 30 %)

| Korak | Izračun | Iznos |
|---|---|---|
| 1. Bruto plaća | — | 1.500,00 € |
| 2. Olakšica za niže plaće | bruto je iznad 1.300 € → nema umanjenja | 0,00 € |
| 3. MIO I. stup 15 % | 1.500 × 15 % | 225,00 € |
| 4. MIO II. stup 5 % | 1.500 × 5 % | 75,00 € |
| 5. Dohodak | 1.500 − 225 − 75 | 1.200,00 € |
| 6. Osobni odbitak | 600 € × koeficijent 1 | 600,00 € |
| 7. Porezna osnovica | 1.200 − 600 | 600,00 € |
| 8. Porez na dohodak 20 % | 600 × 20 % | 120,00 € |
| 9. **Neto plaća** | 1.200 − 120 | **1.080,00 €** |
| Zdravstveno 16,5 % (poslodavac) | 1.500 × 16,5 % | 247,50 € |
| Ukupni trošak poslodavca | 1.500 + 247,50 | 1.747,50 € |

## Pojmovi – objašnjeni

| Pojam | Objašnjenje |
|---|---|
| **Bruto plaća** | Plaća prije odbitka doprinosa i poreza (piše u ugovoru o radu) |
| **Neto plaća** | Iznos koji radnik dobije na račun |
| **Doprinosi iz plaće** | Plaća ih radnik (obustavlja ih poslodavac) – za mirovinsko osiguranje, ukupno 20 % bruta |
| **MIO** | Mirovinsko osiguranje |
| **I. stup (15 %)** | Generacijska solidarnost – današnji radnici plaćaju današnje mirovine (HZMO) |
| **II. stup (5 %)** | Individualna kapitalizirana štednja na osobnom računu u obveznom mirovinskom fondu (izbor društva i fonda A/B/C radi se i preko REGOS-a u Fini) |
| Radnik nije u II. stupu | Svih 20 % ide u I. stup |
| **Olakšica za niže plaće** | Za bruto do 700 € osnovica za I. stup umanjuje se za 300 €; od 700 do 1.300 € za 0,5 × (1.300 − bruto). Radnik plaća manje doprinosa i dobiva veću neto plaću; razliku pokriva država |
| **Dohodak** | Bruto − doprinosi iz plaće |
| **Osobni odbitak** | Neoporezivi dio dohotka: osnovica 600 € × koeficijent. Koeficijent je 1 za radnika, a dodaje se 0,5 za 1. dijete, 0,7 za 2., 1,0 za 3., 1,4 za 4., 1,9 za 5. dijete…, 0,5 za drugog uzdržavanog člana, 0,3 ili 1,0 za invaliditet |
| **Porezna osnovica** | Dohodak − osobni odbitak (ne može biti manja od 0) |
| **Porez na dohodak** | Niža stopa do 5.000 € mjesečne osnovice, viša iznad. Stope određuje grad/općina prebivališta u zakonskom rasponu (niža 15–23 %, viša 25–33 %); ako nije odlučeno, 20 % i 30 % |
| **Prirez** | Ukinut od 2024. (umjesto njega gradovi sami određuju stope poreza) |
| **Olakšica za mlade** | Do 25 godina 100 % oslobođenje od poreza, od 26 do 30 godina 50 % |
| **Doprinos za zdravstveno osiguranje 16,5 %** | Plaća ga poslodavac **na** bruto (nije u neto obračunu radnika) |
| **Trošak poslodavca** | Bruto + 16,5 % |
| **JOPPD** | Obrazac kojim poslodavac Poreznoj upravi prijavljuje plaće, doprinose i porez (predaje se elektronički, potreban je certifikat) |

## Tehnički dio – kako aplikacija radi

| Datoteka | Uloga |
|---|---|
| `index.html` | Struktura stranice: obrazac za unos (bruto, II. stup, djeca, članovi, invaliditet, dob, stope) i prostor za obračunsku listu |
| `style.css` | Izgled: dvije kartice jedna uz drugu, na mobitelu jedna ispod druge (*responsive* dizajn, `@media`), posebna pravila za ispis (`@media print` – sakriva obrazac, ispisuje samo listu) |
| `app.js` | Logika: sve stope su u objektu `PRAVILA` na vrhu (lako se ažuriraju kad se zakon promijeni); funkcija `izracunaj()` računa korak po korak; `prikazi()` crta tablicu i graf; svaka promjena polja odmah preračunava (događaj `input`) |

- **HTML** (HyperText Markup Language) – jezik za strukturu web stranice.
- **CSS** (Cascading Style Sheets) – jezik za izgled (boje, raspored).
- **JavaScript** – programski jezik koji se izvršava u pregledniku i radi izračune.
- **GitHub** – servis za pohranu koda i praćenje izmjena (Git); **GitHub Pages** – besplatno objavljivanje web stranice izravno iz repozitorija.
- Zaokruživanje na cent: funkcija `r2()` (`Math.round(x × 100) / 100`).
- Izračun je provjeren na primjerima: 600 €, 1.000 € (olakšica), 1.500 €, 2.000 €, 8.000 € (viša stopa), 2 djece, radnik do 25 godina.

## Što sam naučila
- redoslijed obračuna: bruto → doprinosi → dohodak → odbitak → osnovica → porez → neto;
- razliku između doprinosa **iz** plaće (radnik) i **na** plaću (poslodavac);
- da porezne stope ovise o mjestu prebivališta;
- kako napisati i objaviti web aplikaciju.

## Moguća pitanja na razgovoru
- **Koja je razlika između bruto i neto plaće?** – bruto umanjen za doprinose za mirovinsko (20 %) i porez na dohodak.
- **Što je osobni odbitak?** – neoporezivi dio dohotka, 600 € uvećano za djecu i uzdržavane članove.
- **Što je II. stup?** – osobna mirovinska štednja u obveznom fondu, 5 % bruta.

*Izračun je informativan i služi za učenje; ne uključuje dodatke, prekovremeni rad ni neoporezive primitke.*
