const CONFIG = {
  CSV_URL: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRJ41KtsYCa_fjSoR5ktyaF-tJIki9FrUWBPi45d4-qhcm19BZBolPBzwzSu6367rZTZEKNj57vXXS0/pub?gid=0&single=true&output=csv",
  FORM_URL: "https://forms.gle/aXK8mYA4FTLrX2rW7",
  WHATSAPP_NUMBER: "905373420161"
};

const MOCK_CSV = `ID,Ad,Cinsiyet,Sehir,Ilce,Uzmanlik,Calisma_Sekli,Ozet,Tarih
H-101,Ayşe Kaya,Kadın,İstanbul,Bağcılar,"Hafızlık, Tashih-i Huruf",Gündüzlü,"İlahiyat mezunuyum, 7 yıldır kız hafızlık sınıflarında görev yapıyorum. Özellikle yeni başlayan gruplarda takip ve ezber disiplini konusunda tecrübeliyim.",2026-12-06
H-102,Mehmet Demir,Erkek,Ankara,Keçiören,"Hafızlık, Tecvid",Yatılı,"Hafızım, 11 yıldır yatılı erkek kurslarında hocalık yaptım. Akşam etüt takibi ve öğrenci rehberliğine alışkınım.",2026-12-06
H-103,Emine Yıldız,Kadın,İstanbul,Ümraniye,"Aşçılık, Mutfak",Gündüzlü,"10 yıl yatılı kız kursunda 120 kişilik günlük yemek çıkardım. Hijyen belgem var, ev yemeği tadında ve bereketli çalışırım.",2026-12-05
H-104,Zeynep Arslan,Kadın,Konya,Selçuklu,"4-6 Yaş, Elif-Ba",Gündüzlü,"Çocuk gelişimi ve DİB 4-6 yaş sertifikam var. Çocuklarla oyun ve etkinliklerle sevdirerek Kur'an öğretiyorum.",2026-12-05
H-105,Hasan Çetin,Erkek,Bursa,Osmangazi,"Belletmenlik, Öğrenci Rehberliği",Yatılı,"İlahiyat 4. sınıf öğrencisiyim. 3 yıldır yatılı kursta akşam belletmenliği yaptım, gençlerle iletişimim çok iyidir.",2026-12-04
H-106,Fatma Çelik,Kadın,İzmir,Buca,"Hafızlık, Arapça",Yatılı,"Kız yatılı kurslarında 6 yıl hocalık yaptım. Yatılı kalmaya engelim yok, huzurlu ve düzenli bir kurumda uzun vadeli çalışmak istiyorum.",2026-12-04
H-107,Mustafa Aksoy,Erkek,Kayseri,Melikgazi,"Servis / Şoförlük, Teknik Bakım",Gündüzlü,"SRC ve psikoteknik belgelerim tam. Kurs servisi, alışveriş ve binanın ufak tefek elektrik-tesisat işlerini de üstlenebilirim.",2026-12-03
H-108,Hatice Şahin,Kadın,Gaziantep,Şahinbey,"Temizlik, Kat Görevlisi, Çamaşırhane",Gündüzlü,"Titiz ve güvenilirim. Daha önce özel bir kız yurdunda 4 yıl kat ve çamaşırhane sorumlusu olarak çalıştım.",2026-12-03
H-109,Ahmet Yılmaz,Erkek,İstanbul,Esenyurt,"Arapça, Tecvid, Gençlik / İHL Destek",Fark etmez,"Arapça hazırlık ve ilahiyat mezunuyum. Ortaokul-lise gençlerine hem Kur'an hem okul derslerinde destek olabiliyorum.",2026-12-02
H-110,Merve Doğan,Kadın,Sakarya,Adapazarı,"Belletmenlik, Hafızlık Hazırlık",Yatılı,"Hafızım, 2 yıldır kız yurdunda ablalık ve hazırlık sınıfı takibi yapıyorum. Yatılı görev alabilirim.",2026-12-02
H-111,İbrahim Koç,Erkek,Trabzon,Ortahisar,"Hafızlık, Aşere-Takrib, Tashih-i Huruf",Yatılı,"14 yıllık yatılı kurs tecrübesi. Aşere-Takrib eğitimi aldım; hafızlık tamamlama ve tashih gruplarında görev alabilirim.",2026-12-01
H-112,Hacer Özkan,Kadın,Kocaeli,Gebze,"Mutfak Yardımcılığı, Temizlik",Gündüzlü,"Sabah erken saatte gelebilirim. Yemekhane hazırlığı, bulaşık ve ortak alan temizliğinde hızlı ve düzenliyim.",2026-12-01
H-113,Ömer Faruk Aydın,Erkek,İstanbul,Fatih,"Tecvid, Yetişkinler, Elif-Ba",Gündüzlü,"Akşam ve hafta sonu dahil yetişkinlere sıfırdan Elif-Ba ve tecvid dersleri veriyorum. 5 yıl fahri öğreticilik yaptım.",2026-11-30
H-114,Sümeyye Kılıç,Kadın,Ankara,Yenimahalle,"4-6 Yaş, Değerler Eğitimi",Gündüzlü,"Okul öncesi öğretmenliği mezunuyum. 4-6 yaş Kur'an kurslarında 5 yıllık tecrübem var, veli iletişimim güçlüdür.",2026-11-30
H-115,Yusuf Karaca,Erkek,Şanlıurfa,Haliliye,"Aşçılık, Kantin",Yatılı,"15 yıllık aşçıyım, kalabalık yurt mutfaklarında çalıştım. Yatılı kalabileceğim bir erkek kursunda görev arıyorum.",2026-11-29
H-116,Büşra Yavuz,Kadın,Samsun,İlkadım,"Hafızlık, Yaz Kur'an Kursu",Fark etmez,"Yeni mezun ilahiyatçıyım, hafızım. Enerjim yüksek, öğrenmeye ve ekiple uyumlu çalışmaya açığım.",2026-11-29
H-117,Ramazan Polat,Erkek,Erzurum,Yakutiye,"Yurt İdaresi, Muhasebe / Sekreterya",Gündüzlü,"8 yıl vakıf yurdu idareciliği ve öğrenci kayıt-muhasebe işlerini yürüttüm. Resmi yazışma ve veli takibinde tecrübeliyim.",2026-11-28
H-118,Elif Nur Şimşek,Kadın,Adana,Seyhan,"Elif-Ba, Tecvid, Yetişkinler",Gündüzlü,"Hanımlara yönelik gündüz mukabele, tecvid ve yüzüne okuma gruplarında 6 yıldır ders veriyorum.",2026-11-28
H-119,Bilal Güneş,Erkek,Diyarbakır,Kayapınar,"Hafızlık, Arapça",Yatılı,"Medrese ve ilahiyat eğitimliyim. Hem hafızlık hem klasik Arapça okutabilirim, yatılı kursta kalabilirim.",2026-11-27
H-120,Rukiye Kurt,Kadın,Konya,Meram,"Temizlik, Yemekhane",Gündüzlü,"Kendi evim gibi temizlerim. Meram civarındaki kız veya 4-6 yaş kurslarında tam zamanlı çalışabilirim.",2026-11-27
H-121,Salih Eren,Erkek,İstanbul,Başakşehir,"Güvenlik / Gece Nöbeti, Teknik Bakım",Yatılı,"Emekliyim, sağlığım yerinde. Yatılı erkek kursunda gece nöbeti, kapı kontrolü ve bahçe bakımını üstlenebilirim.",2026-11-26
H-122,Kübra Taş,Kadın,Bursa,Nilüfer,"4-6 Yaş, Hafızlık Hazırlık",Gündüzlü,"3 yıldır özel bir 4-6 yaş kursunda çalışıyorum. Çocuklara sabırlı ve şefkatli yaklaşırım.",2026-11-26
H-123,Enes Malik Özdemir,Erkek,Antalya,Kepez,"Belletmenlik, Gençlik / İHL Destek",Yatılı,"İHL mezunuyum, hafızım. Gençlerle spor, kamp ve akşam etütlerini severek organize ederim.",2026-11-25
H-124,Hülya Acar,Kadın,Eskişehir,Odunpazarı,"Aşçılık, Mutfak",Gündüzlü,"Hijyen ve aşçılık kalfalık belgem var. 4-6 yaş grubuna uygun sağlıklı, katkısız menüler hazırlayabiliyorum.",2026-11-25
H-125,Abdullah Korkmaz,Erkek,Malatya,Battalgazi,"Hafızlık, Tecvid",Yatılı,"9 yıl erkek hafızlık kursunda görev yaptım. Deprem sonrası yeni bir kurumda hizmete devam etmek istiyorum.",2026-11-24
H-126,Tuğba Aslan,Kadın,Kahramanmaraş,Onikişubat,"Sekreterya, Belletmenlik",Gündüzlü,"Bilgisayar ve ofis programlarına hakimim. Kayıt kabul, telefon trafiği ve öğrenci takibinde yardımcı olabilirim.",2026-11-24
H-127,İsmail Hakkı Bulut,Erkek,Rize,Merkez,"Hafızlık, Tashih-i Huruf",Yatılı,"Karadeniz'de 16 yıl yatılı kurslarda hafız yetiştirdim. Disiplinli ama sevgi temelli eğitim anlayışım var.",2026-11-23
H-128,Nursel Demirtaş,Kadın,Denizli,Pamukkale,"Temizlik, Çamaşırhane",Gündüzlü,"45 yaşındayım, sigara kullanmıyorum. Kurs temizliği ve çay-ikram işlerinde düzenli çalışabilirim.",2026-11-23
H-129,Furkan Tekin,Erkek,Sivas,Merkez,"Bahçe & Çevre Düzeni, Teknik Bakım",Fark etmez,"Kalorifer ateşçiliği, boya-badana ve bahçe işlerinden anlarım. Kursun her türlü bakım işinde elimden geleni yaparım.",2026-11-22
H-130,Zehra Kaplan,Kadın,Manisa,Yunusemre,"Arapça, 4-6 Yaş, Elif-Ba",Gündüzlü,"İlahiyat mezunuyum. Hem 4-6 yaş çocuklarla hem de yetişkin hanım gruplarıyla tecrübem var.",2026-11-22`;

const CAT_KEYS = {
  Hocalık: ["hafız", "4-6", "elif", "tecvid", "tashih", "arapça", "aşere", "genç", "yetişkin", "yaz kur", "değerler"],
  İdare: ["belletmen", "idare", "rehber", "muhasebe", "sekreter"],
  Mutfak: ["aşçı", "mutfak", "temizlik", "kat görevli", "çamaşır", "yemekhane", "kantin"],
  Destek: ["şoför", "servis", "teknik", "bakım", "güvenlik", "nöbet", "bahçe", "diğer"]
};

const $ = id => document.getElementById(id);
let DATA = [];
let activeCat = "";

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
    } catch (e) { console.warn("CSV yüklenemedi, örnek veriler gösteriliyor:", e); }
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
const norm = s => (s || "").toLocaleLowerCase("tr-TR");

function matchCat(h, cat) {
  if (!cat) return true;
  const hay = norm(`${h.Uzmanlik} ${h.Ozet}`);
  return (CAT_KEYS[cat] || []).some(k => hay.includes(k));
}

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

  const a = el("a", "wa", "WhatsApp'tan İletişim İste");
  a.target = "_blank"; a.rel = "noopener";
  const who = h.Ad ? `${idLabel(h.ID)} (${h.Ad})` : `${idLabel(h.ID)} kodlu`;
  a.href = waLink(`Selamün aleyküm, ${who} profili (${h.Sehir}/${h.Ilce} - ${h.Uzmanlik}) ile görüşmek istiyoruz. Kursumuz: `);

  c.append(head, meta, skills, el("p", "sum", h.Ozet), a);
  return c;
}

function render() {
  const q = norm($("q").value.trim()), g = $("fGender").value, city = $("fCity").value, mode = $("fMode").value;
  const res = DATA.filter(h =>
    matchCat(h, activeCat) &&
    (!g || h.Cinsiyet === g) &&
    (!city || h.Sehir === city) &&
    (!mode || h.Calisma_Sekli === mode) &&
    (!q || norm(`${h.Ad || ""} ${h.Sehir} ${h.Ilce} ${h.Uzmanlik} ${h.Ozet}`).includes(q))
  ).sort((a, b) => (b.Tarih || "").localeCompare(a.Tarih || ""));
  $("list").replaceChildren(...res.map(card));
  $("empty").hidden = res.length > 0;
  $("count").textContent = `${res.length} kişi listeleniyor`;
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
  $("manage").href = waLink("Selamün aleyküm, kaydımı güncellemek veya kaldırmak istiyorum. Kod (varsa): ");
  setupPWA();
  $("cats").addEventListener("click", e => {
    const btn = e.target.closest(".cat");
    if (!btn) return;
    activeCat = btn.dataset.cat;
    $("cats").querySelectorAll(".cat").forEach(b => b.classList.toggle("active", b === btn));
    render();
  });
  DATA = await loadData();
  const cities = [...new Set(DATA.map(h => h.Sehir).filter(Boolean))].sort((a, b) => a.localeCompare(b, "tr"));
  $("fCity").append(...cities.map(c => { const o = el("option", "", c); o.value = c; return o; }));
  ["q", "fGender", "fCity", "fMode"].forEach(id => $(id).addEventListener("input", render));
  render();
})();
