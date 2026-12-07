const CONFIG = {
  CSV_URL: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRJ41KtsYCa_fjSoR5ktyaF-tJIki9FrUWBPi45d4-qhcm19BZBolPBzwzSu6367rZTZEKNj57vXXS0/pub?output=csv",              // Google Sheets > Dosya > Web'de yayınla > CSV linki. Boşsa mock veri yüklenir.
  FORM_URL: "https://forms.gle/aXK8mYA4FTLrX2rW7",   // Hoca kayıt Google Forms linki
  WHATSAPP_NUMBER: "905373420161"               // Aracı WhatsApp numarası (başında + olmadan)
};

const MOCK_CSV = `ID,Cinsiyet,Sehir,Ilce,Uzmanlik,Calisma_Sekli,Ozet,Tarih
H-101,Kadın,İstanbul,Bağcılar,"Hafızlık, Tashih","Gündüzlü","8 yıllık tecrübe, hafızlık ve tashih derslerinde deneyimli.",2026-11-20
H-102,Erkek,Ankara,Keçiören,"Hafızlık","Yatılı","Yatılı hafızlık kurslarında 12 yıl görev yaptı. Disiplinli ve sabırlı.",2026-11-22
H-103,Kadın,Konya,Selçuklu,"4-6 Yaş, Elif-Ba","Gündüzlü","Okul öncesi çocuklara Kur'an eğitimi, oyunla öğretim.",2026-11-25
H-104,Erkek,Bursa,Osmangazi,"Arapça, Tecvid","Fark etmez","İlahiyat mezunu. Arapça ve tecvid dersleri, esnek çalışma.",2026-11-26
H-105,Kadın,İzmir,Buca,"Arapça, Hafızlık","Yatılı","Kız yatılı kurslarında 5 yıl tecrübe, Arapça alt yapısı güçlü.",2026-11-28
H-106,Erkek,İstanbul,Esenyurt,"Tecvid, Gençler","Gündüzlü","Genç ve yetişkin gruplara tecvid, akıcı okuma dersleri.",2026-12-01
H-107,Kadın,Gaziantep,Şahinbey,"4-6 Yaş, Hafızlık","Fark etmez","Çocuklarla çalışmaya yatkın, hafızlık hazırlık grupları deneyimi var.",2026-12-03
H-108,Erkek,Kayseri,Melikgazi,"Hafızlık, Arapça","Yatılı","Hafız, 10 yıllık görev. Yatılı kurumda kalmaya uygun.",2026-12-05`;

const $ = id => document.getElementById(id);
let DATA = [];

// Tırnak içi virgül/satır sonu ve "" kaçışını destekleyen CSV parser
function parseCSV(text) {
  text = text.replace(/^\uFEFF/, "");
  const rows = [];
  let row = [], field = "", inQ = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQ) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; } else inQ = false;
      } else field += c;
    } else if (c === '"') inQ = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); field = "";
      if (row.some(v => v.trim() !== "")) rows.push(row);
      row = [];
    } else field += c;
  }
  row.push(field);
  if (row.some(v => v.trim() !== "")) rows.push(row);
  if (!rows.length) return [];
  const head = rows[0].map(h => h.trim());
  return rows.slice(1).map(r => {
    const o = {};
    head.forEach((h, i) => o[h] = (r[i] || "").trim());
    return o;
  }).filter(o => o.ID);
}

async function loadData() {
  if (CONFIG.CSV_URL) {
    try {
      const res = await fetch(CONFIG.CSV_URL);
      if (!res.ok) throw new Error(res.status);
      const rows = parseCSV(await res.text());
      if (rows.length) return rows;
    } catch (e) { console.warn("CSV yüklenemedi, mock veri kullanılıyor:", e); }
  }
  return parseCSV(MOCK_CSV);
}

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
}

function fmtDate(s) {
  const d = new Date(s);
  return isNaN(d) ? s : d.toLocaleDateString("tr-TR", { day: "numeric", month: "short", year: "numeric" });
}

const waLink = msg => `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
const idLabel = id => "#" + id.replace(/^#/, "");

function card(h) {
  const c = el("article", "card");
  const head = el("div", "head");
  head.append(el("span", "code", idLabel(h.ID)), el("span", "date", fmtDate(h.Tarih)));
  const tags = el("div", "tags");
  if (h.Cinsiyet) tags.append(el("span", "tag", h.Cinsiyet));
  if (h.Calisma_Sekli) tags.append(el("span", "tag", h.Calisma_Sekli));
  const skills = el("div", "skills");
  h.Uzmanlik.split(/[,;]/).map(s => s.trim()).filter(Boolean)
    .forEach(s => skills.append(el("span", "pill", s)));
  const a = el("a", "wa", "WhatsApp ile İletişim Talep Et");
  a.target = "_blank"; a.rel = "noopener";
  a.href = waLink(`Merhaba, ${idLabel(h.ID)} kodlu hoca profili (${h.Sehir}/${h.Ilce} - ${h.Uzmanlik}) ile görüşmek istiyoruz. Kurumumuz: `);
  c.append(head, tags, el("div", "loc", `${h.Sehir} / ${h.Ilce}`), skills, el("p", "sum", h.Ozet), a);
  return c;
}

const norm = s => (s || "").toLocaleLowerCase("tr-TR");

function render() {
  const q = norm($("q").value.trim()), g = $("fGender").value, city = $("fCity").value, mode = $("fMode").value;
  const res = DATA.filter(h =>
    (!g || h.Cinsiyet === g) &&
    (!city || h.Sehir === city) &&
    (!mode || h.Calisma_Sekli === mode) &&
    (!q || norm(`${h.Ilce} ${h.Uzmanlik} ${h.Ozet}`).includes(q))
  ).sort((a, b) => (b.Tarih || "").localeCompare(a.Tarih || ""));
  const list = $("list");
  list.replaceChildren(...res.map(card));
  $("empty").hidden = res.length > 0;
  $("count").textContent = `${res.length} hoca listeleniyor`;
}

(async function init() {
  $("fab").href = CONFIG.FORM_URL;
  $("manage").href = waLink("Merhaba, hoca kaydımı güncellemek/kaldırmak istiyorum. Kod (varsa): ");
  DATA = await loadData();
  const cities = [...new Set(DATA.map(h => h.Sehir).filter(Boolean))].sort((a, b) => a.localeCompare(b, "tr"));
  $("fCity").append(...cities.map(c => { const o = el("option", "", c); o.value = c; return o; }));
  ["q", "fGender", "fCity", "fMode"].forEach(id => $(id).addEventListener("input", render));
  render();
})();
