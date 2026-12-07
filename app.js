const CONFIG = {
  CSV_URL: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRJ41KtsYCa_fjSoR5ktyaF-tJIki9FrUWBPi45d4-qhcm19BZBolPBzwzSu6367rZTZEKNj57vXXS0/pub?output=csv",
  FORM_URL: "https://forms.gle/aXK8mYA4FTLrX2rW7",
  WHATSAPP_NUMBER: "905373420161"
};

const MOCK_CSV = `ID,Ad,Cinsiyet,Sehir,Ilce,Uzmanlik,Calisma_Sekli,Ozet,Tarih
H-101,Ayşe Kaya,Kadın,İstanbul,Bağcılar,"Hafızlık, Tashih-i Huruf",Gündüzlü,"İlahiyat mezunu, 7 yıldır kız hafızlık sınıflarında görev yapıyorum. Özellikle yeni başlayan gruplarda takip ve ezber disiplini konusunda tecrübeliyim.",2026-12-06
H-102,Mehmet Demir,Erkek,Ankara,Keçiören,"Hafızlık, Tecvid",Yatılı,"Hafızım, 11 yıldır yatılı erkek Kur'an kurslarında hocalık yaptım. İcazetli, öğrenci rehberliği ve akşam etüt takibine uygunum.",2026-12-05
H-103,Zeynep Arslan,Kadın,Konya,Selçuklu,"4-6 Yaş, Elif-Ba",Gündüzlü,"Çocuk gelişimi ön lisans + DİB 4-6 yaş sertifikam var. 4 yıldır okul öncesi gruplara oyun ve etkinlik destekli Kur'an eğitimi veriyorum.",2026-12-04
H-104,Ahmet Yılmaz,Erkek,Bursa,Osmangazi,"Arapça, Tecvid, Gençler",Fark etmez,"İlahiyat ve Arapça hazırlık mezunuyum. Ortaokul-lise gençlik gruplarına Arapça, yüzüne okuma ve temel dini bilgiler dersleri veriyorum.",2026-12-03
H-105,Fatma Çelik,Kadın,İzmir,Buca,"Hafızlık, Arapça",Yatılı,"Kız yatılı kurslarında 6 yıl belletmenlik ve hafızlık hocalığı yaptım. Yatılı kalmaya engelim yok, uzun vadeli görev arıyorum.",2026-12-01
H-106,Ömer Faruk Aydın,Erkek,İstanbul,Esenyurt,"Tecvid, Yetişkinler, Elif-Ba",Gündüzlü,"Akşam ve hafta sonu dahil yetişkin gruplara sıfırdan Elif-Ba, tecvid ve mahreç dersleri veriyorum. 5 yıl fahri öğreticilik tecrübem var.",2026-11-29
H-107,Hatice Şahin,Kadın,Gaziantep,Şahinbey,"4-6 Yaş, Hafızlık Hazırlık",Fark etmez,"5 yıllık tecrübe. Çocuklarla iletişimi güçlü, veli takibi düzenli. Hafızlık hazırlık ve 4-6 yaş sınıflarında çalışabilirim.",2026-11-27
H-108,İbrahim Koç,Erkek,Kayseri,Melikgazi,"Hafızlık, Tashih-i Huruf, Arapça",Yatılı,"14 yıllık yatılı kurs tecrübesi. Aşere-Takrib eğitimi aldım; hafızlık tamamlama ve tashih-i huruf gruplarında görev alabilirim.",2026-11-25`;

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
  if (h.Cinsiyet) c.dataset.gender = h.Cinsiyet;

  const head = el("div", "head");
  const identity = el("div", "identity");
  identity.append(el("span", "gdot"));
  if (h.Ad) identity.append(el("span", "name", h.Ad));
  identity.append(el("span", "code", idLabel(h.ID)));
  head.append(identity, el("span", "date", fmtDate(h.Tarih)));

  const meta = el("div", "meta");
  meta.append(el("span", "loc", `${h.Sehir} / ${h.Ilce}`));
  if (h.Cinsiyet) meta.append(el("span", "tag", h.Cinsiyet));
  if (h.Calisma_Sekli) meta.append(el("span", "tag", h.Calisma_Sekli));

  const skills = el("div", "skills");
  h.Uzmanlik.split(/[,;]/).map(s => s.trim()).filter(Boolean)
    .forEach(s => skills.append(el("span", "pill", s)));

  const a = el("a", "wa", "WhatsApp ile İletişim Talep Et");
  a.target = "_blank"; a.rel = "noopener";
  const who = h.Ad ? `${idLabel(h.ID)} (${h.Ad})` : `${idLabel(h.ID)} kodlu`;
  a.href = waLink(`Merhaba, ${who} hoca profili (${h.Sehir}/${h.Ilce} - ${h.Uzmanlik}) ile görüşmek istiyoruz. Kurumumuz: `);

  c.append(head, meta, skills, el("p", "sum", h.Ozet), a);
  return c;
}

const norm = s => (s || "").toLocaleLowerCase("tr-TR");

function render() {
  const q = norm($("q").value.trim()), g = $("fGender").value, city = $("fCity").value, mode = $("fMode").value;
  const res = DATA.filter(h =>
    (!g || h.Cinsiyet === g) &&
    (!city || h.Sehir === city) &&
    (!mode || h.Calisma_Sekli === mode) &&
    (!q || norm(`${h.Ad || ""} ${h.Ilce} ${h.Uzmanlik} ${h.Ozet}`).includes(q))
  ).sort((a, b) => (b.Tarih || "").localeCompare(a.Tarih || ""));
  $("list").replaceChildren(...res.map(card));
  $("empty").hidden = res.length > 0;
  $("count").textContent = `${res.length} hoca listeleniyor`;
}

function setupPWA() {
  let deferred = null;
  window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferred = e; });
  $("pwaBtn").addEventListener("click", async () => {
    if (deferred) { deferred.prompt(); await deferred.userChoice; deferred = null; }
    else $("pwaDialog").showModal();
  });
  $("pwaClose").addEventListener("click", () => $("pwaDialog").close());
  $("pwaDialog").addEventListener("click", e => { if (e.target === $("pwaDialog")) $("pwaDialog").close(); });
}

(async function init() {
  $("fab").href = CONFIG.FORM_URL;
  $("heroForm").href = CONFIG.FORM_URL;
  $("manage").href = waLink("Merhaba, hoca kaydımı güncellemek/kaldırmak istiyorum. Kod (varsa): ");
  setupPWA();
  DATA = await loadData();
  const cities = [...new Set(DATA.map(h => h.Sehir).filter(Boolean))].sort((a, b) => a.localeCompare(b, "tr"));
  $("fCity").append(...cities.map(c => { const o = el("option", "", c); o.value = c; return o; }));
  ["q", "fGender", "fCity", "fMode"].forEach(id => $(id).addEventListener("input", render));
  render();
})();
