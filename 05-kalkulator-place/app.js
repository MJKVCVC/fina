// Kalkulator obračuna plaće (bruto -> neto), pravila za 2026. u RH
// Sve konstante su na jednom mjestu kako bi se lako ažurirale kad se zakon promijeni.
const PRAVILA = {
  mioPrviStup: 0.15,          // doprinos za mirovinsko osiguranje, I. stup (generacijska solidarnost)
  mioDrugiStup: 0.05,         // doprinos za mirovinsko osiguranje, II. stup (individualna kapitalizirana štednja)
  zdravstveno: 0.165,         // doprinos za zdravstveno osiguranje – plaća ga poslodavac NA bruto
  osnovicaOdbitka: 600,       // osnovni osobni odbitak (EUR mjesečno)
  pragVisaStopa: 5000,        // mjesečna porezna osnovica iznad koje se primjenjuje viša stopa
  olaksicaDonjiPrag: 700,     // olakšica MIO I. stupa: do 700 € bruto umanjenje 300 €
  olaksicaGornjiPrag: 1300,   // od 700 do 1.300 € umanjenje = 0,5 × (1.300 − bruto)
  olaksicaMaks: 300,
};

// koeficijenti osobnog odbitka za djecu (1., 2., 3. ... dijete) – svako sljedeće dijete ima veći koeficijent
const KOEF_DJECA = [0.5, 0.7, 1.0, 1.4, 1.9, 2.5, 3.2, 4.0, 4.9, 5.9];
const KOEF_CLAN = 0.5;        // ostali uzdržavani član obitelji
const KOEF_INV_CLAN = 0.3;    // uvećanje za uzdržavanog člana/dijete s invaliditetom

const r2 = (x) => Math.round((x + Number.EPSILON) * 100) / 100;
const eur = (x) => x.toLocaleString("hr-HR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
const $ = (id) => document.getElementById(id);

function koefDjeca(n) {
  let k = 0;
  for (let i = 0; i < n; i++) {
    // za 11. i svako sljedeće dijete koeficijent raste za 1,1 (pojednostavljeno)
    k += i < KOEF_DJECA.length ? KOEF_DJECA[i] : KOEF_DJECA[KOEF_DJECA.length - 1] + 1.1 * (i - KOEF_DJECA.length + 1);
  }
  return k;
}

function izracunaj(p) {
  const bruto = Math.max(0, p.bruto);

  // 1) olakšica za niže plaće umanjuje OSNOVICU za MIO I. stup
  let umanjenje = 0;
  if (p.olaksicaNiska && bruto > 0) {
    if (bruto <= PRAVILA.olaksicaDonjiPrag) umanjenje = PRAVILA.olaksicaMaks;
    else if (bruto <= PRAVILA.olaksicaGornjiPrag) umanjenje = 0.5 * (PRAVILA.olaksicaGornjiPrag - bruto);
    umanjenje = Math.min(umanjenje, bruto);
  }
  const osnovicaPrvi = bruto - umanjenje;

  // 2) doprinosi IZ plaće (na teret radnika)
  const stopaPrvi = p.drugiStup ? PRAVILA.mioPrviStup : PRAVILA.mioPrviStup + PRAVILA.mioDrugiStup;
  const mio1 = r2(osnovicaPrvi * stopaPrvi);
  const mio2 = p.drugiStup ? r2(bruto * PRAVILA.mioDrugiStup) : 0;
  const doprinosi = r2(mio1 + mio2);

  // 3) dohodak
  const dohodak = r2(bruto - doprinosi);

  // 4) osobni odbitak
  const koef = 1 + koefDjeca(p.djeca) + p.clanovi * KOEF_CLAN + p.invaliditet + p.invClanovi * KOEF_INV_CLAN;
  const odbitak = r2(PRAVILA.osnovicaOdbitka * koef);

  // 5) porezna osnovica i porez
  const osnovica = Math.max(0, r2(dohodak - odbitak));
  const dioNiza = Math.min(osnovica, PRAVILA.pragVisaStopa);
  const dioVisa = Math.max(0, osnovica - PRAVILA.pragVisaStopa);
  const porezNiza = r2(dioNiza * p.nizaStopa / 100);
  const porezVisa = r2(dioVisa * p.visaStopa / 100);
  const porezPrije = r2(porezNiza + porezVisa);
  const oslobodjenje = r2(porezPrije * p.mladi);
  const porez = r2(porezPrije - oslobodjenje);

  // 6) neto i trošak poslodavca
  const neto = r2(dohodak - porez);
  const zdr = r2(bruto * PRAVILA.zdravstveno);
  const trosak = r2(bruto + zdr);

  return { bruto, umanjenje, osnovicaPrvi, stopaPrvi, mio1, mio2, doprinosi, dohodak, koef, odbitak,
           osnovica, dioNiza, dioVisa, porezNiza, porezVisa, porezPrije, oslobodjenje, porez, neto, zdr, trosak };
}

function procitaj() {
  const n = (id) => parseFloat($(id).value) || 0;
  return {
    bruto: n("bruto"), drugiStup: $("drugiStup").checked, olaksicaNiska: $("olaksicaNiska").checked,
    djeca: Math.max(0, Math.floor(n("djeca"))), clanovi: Math.max(0, Math.floor(n("clanovi"))),
    invaliditet: n("invaliditet"), invClanovi: Math.max(0, Math.floor(n("invClanovi"))),
    mladi: n("mladi"), nizaStopa: n("nizaStopa"), visaStopa: n("visaStopa"),
  };
}

function prikazi() {
  const p = procitaj();
  const r = izracunaj(p);
  const pct = (x) => (x * 100).toLocaleString("hr-HR", { maximumFractionDigits: 1 }) + " %";
  const redovi = [
    ["1.", "Bruto plaća", eur(r.bruto), "b"],
    ["2.", "Umanjenje osnovice za MIO I. stup (olakšica za niže plaće)", eur(r.umanjenje)],
    ["3.", "Osnovica za MIO I. stup (1 − 2)", eur(r.osnovicaPrvi)],
    ["4.", `Doprinos MIO I. stup (${pct(r.stopaPrvi)} od 3)`, eur(r.mio1)],
    ["5.", `Doprinos MIO II. stup (${p.drugiStup ? "5 %" : "radnik nije u II. stupu"} od 1)`, eur(r.mio2)],
    ["6.", "Ukupno doprinosi iz plaće (4 + 5)", eur(r.doprinosi), "b"],
    ["7.", "Dohodak (1 − 6)", eur(r.dohodak), "b"],
    ["8.", `Osobni odbitak (600 € × koeficijent ${r.koef.toLocaleString("hr-HR")})`, eur(r.odbitak)],
    ["9.", "Porezna osnovica (7 − 8, najmanje 0)", eur(r.osnovica), "b"],
    ["10.", `Porez po nižoj stopi ${p.nizaStopa} % (osnovica do 5.000 €)`, eur(r.porezNiza)],
    ["11.", `Porez po višoj stopi ${p.visaStopa} % (osnovica iznad 5.000 €)`, eur(r.porezVisa)],
    ["12.", "Oslobođenje poreza za mlade", "− " + eur(r.oslobodjenje)],
    ["13.", "Ukupno porez na dohodak (10 + 11 − 12)", eur(r.porez), "b"],
    ["14.", "NETO PLAĆA (7 − 13)", eur(r.neto), "n"],
    ["", "Doprinos za zdravstveno osiguranje 16,5 % (na plaću – plaća poslodavac)", eur(r.zdr)],
    ["", "Ukupni trošak poslodavca (bruto + zdravstveno)", eur(r.trosak), "b"],
  ];
  $("tablica").innerHTML = redovi.map(([rb, opis, iznos, cls]) =>
    `<tr class="${cls || ""}"><td class="rb">${rb}</td><td>${opis}</td><td class="iz">${iznos}</td></tr>`).join("");
  $("neto").textContent = eur(r.neto);
  const [g, m] = ($("razdoblje").value || "").split("-");
  $("meta").textContent = `${$("ime").value || "Radnik"} · obračun za ${m ? m + ". " + g + "." : "–"}`;

  // jednostavan stupčasti prikaz raspodjele troška poslodavca
  const dijelovi = [["Neto", r.neto, "#2e7d32"], ["Doprinosi MIO", r.doprinosi, "#1f3864"],
                    ["Porez", r.porez, "#c62828"], ["Zdravstveno", r.zdr, "#8e7cc3"]];
  $("graf").innerHTML = r.trosak > 0 ? dijelovi.map(([n, v, c]) =>
    `<div class="seg" style="flex:${v};background:${c}" title="${n}: ${eur(v)}"><span>${n}<br>${eur(v)}</span></div>`).join("") : "";
}

document.querySelectorAll("input,select").forEach((el) => el.addEventListener("input", prikazi));
$("izracunaj").addEventListener("click", prikazi);
$("ispis").addEventListener("click", () => window.print());
prikazi();

// izvoz za testiranje (Node)
if (typeof module !== "undefined") module.exports = { izracunaj };
