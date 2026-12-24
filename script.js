const UYGULAMA_ISMI = "Türkiye Bilgi Yarışması";

// Toplam 45 soru
const sorularHavuzu = [
  { soru: "Türkiye'nin yüzölçümü bakımından en büyük ili hangisidir?", cevap: "Konya" },
  { soru: "Türkiye'nin en doğusunda bulunan il hangisidir?", cevap: "Iğdır" },
  { soru: "Pamukkale Travertenleri hangi ilimizdedir?", cevap: "Denizli" },
  { soru: "Türkiye'de çay üretimiyle en çok tanınan ilimiz hangisidir?", cevap: "Rize" },
  { soru: "Türkiye'nin nüfus bakımından en kalabalık ili hangisidir?", cevap: "İstanbul" },
  { soru: "Türkiye'nin fındık üretimiyle en çok tanınan ili hangisidir?", cevap: "Ordu" },
  { soru: "Saat Kulesi ile ünlü olan ilimiz hangisidir?", cevap: "İzmir" },
  { soru: "Türkiye'nin en büyük adası olan Gökçeada hangi ilimize bağlıdır?", cevap: "Çanakkale" },
  { soru: "Türkiye'de tarihi Balıklıgöl hangi ilimizdedir?", cevap: "Şanlıurfa" },
  { soru: "Türkiye'nin mermer üretimiyle tanınan illerinden biri hangisidir?", cevap: "Afyonkarahisar" },
  { soru: "Çatalhöyük hangi ilimizdedir?", cevap: "Konya" },
  { soru: "Türkiye'de zeytin üretimiyle öne çıkan illerimizden biri hangisidir?", cevap: "Balıkesir" },
  { soru: "Türkiye'nin en güneyindeki ili hangisidir?", cevap: "Hatay" },
  { soru: "Kapadokya denildiğinde en çok hangi ilimiz akla gelir?", cevap: "Nevşehir" },
  { soru: "Türkiye'nin en yüksek nüfuslu ikinci ili hangisidir?", cevap: "Ankara" },
  { soru: "Hasankeyf tarihi yerleşimi hangi ilimizdedir?", cevap: "Batman" },
  { soru: "Türkiye'de bakır işlemeciliğiyle ünlü ilimiz hangisidir?", cevap: "Gaziantep" },
  { soru: "Kangal köpeğiyle ünlü ilimiz hangisidir?", cevap: "Sivas" },
  { soru: "Türkiye'de incir üretimiyle meşhur olan ilimiz hangisidir?", cevap: "Aydın" },
  { soru: "Türkiye'nin önemli liman şehirlerinden biri olan İskenderun hangi ilimize bağlıdır?", cevap: "Hatay" },
  { soru: "Amasya elmasıyla tanınan ilimiz hangisidir?", cevap: "Amasya" },
  { soru: "Nemrut Krater Gölü hangi ilimizdedir?", cevap: "Bitlis" },
  { soru: "Türkiye'de kiraz üretimiyle tanınan illerimizden biri hangisidir?", cevap: "İzmir" },
  { soru: "Türkiye'de portakal üretimiyle tanınan ilimiz hangisidir?", cevap: "Antalya" },
  { soru: "Uludağ hangi ilimizdedir?", cevap: "Bursa" },
  { soru: "Türkiye'de pamuğuyla tanınan illerimizden biri hangisidir?", cevap: "Adana" },
  { soru: "Türkiye'nin önemli kayak merkezlerinden Palandöken hangi ilimizdedir?", cevap: "Erzurum" },
  { soru: "Türkiye'de kayısısıyla meşhur olan ilimiz hangisidir?", cevap: "Malatya" },
  { soru: "Türkiye'de elmasıyla tanınan illerimizden biri hangisidir?", cevap: "Isparta" },
  { soru: "Türkiye'de tarihi Selimiye Camii hangi ilimizdedir?", cevap: "Edirne" },
  { soru: "Türkiye'nin başkenti hangi ildir?", cevap: "Ankara" },
  { soru: "Boğaz Köprüsü ile tanınan ilimiz hangisidir?", cevap: "İstanbul" },
  { soru: "Anıtkabir hangi ilimizdedir?", cevap: "Ankara" },
  { soru: "Kız Kulesi hangi ilimizdedir?", cevap: "İstanbul" },
  { soru: "Türkiye'nin meşhur döneriyle tanınan şehirlerinden biri hangisidir?", cevap: "Bursa" },
  { soru: "Türkiye'nin meşhur çiğ köftesiyle tanınan illerinden biri hangisidir?", cevap: "Şanlıurfa" },
  { soru: "Türkiye'nin meşhur sucuk ve pastırmasıyla tanınan ili hangisidir?", cevap: "Kayseri" },
  { soru: "Sabiha Gökçen Havalimanı hangi ilimizdedir?", cevap: "İstanbul" },
  { soru: "Türkiye'nin meşhur çay bahçeleriyle tanınan ili hangisidir?", cevap: "Rize" },
  { soru: "Türkiye'nin önemli kayak merkezlerinden Erciyes hangi ilimizdedir?", cevap: "Kayseri" },
  { soru: "Tarsus Şelalesi hangi ilimizdedir?", cevap: "Mersin" },
  { soru: "Göbeklitepe hangi ilimizdedir?", cevap: "Şanlıurfa" },
  { soru: "Karacadağ Kayak Merkezi hangi ilimizdedir?", cevap: "Diyarbakır" },
  { soru: "Muradiye Şelalesi hangi ilimizdedir?", cevap: "Van" },
  { soru: "Munzur Vadisi Millî Parkı hangi ilimizdedir?", cevap: "Tunceli" }
];

// Komşu illerin birbirinden ayrışması için farklı renk paleti
const ilRenkPaleti = [
  "#2563eb", "#0d9488", "#d97706", "#7c3aed", "#db2777",
  "#4f46e5", "#0284c7", "#059669", "#ea580c", "#9333ea",
  "#e11d48", "#1d4ed8", "#0f766e", "#b45309", "#6d28d9"
];

const GEOJSON_URL = "https://raw.githubusercontent.com/cihadturhan/tr-geojson/master/geo/tr-cities-utf8.json";

let puan = 0;
let can = 3;
let soruKuyrugu = [];
let aktifSoru = null;
let oyunAktif = true;
let turSonlandi = false;
let sesAcik = true;
let audioCtx = null;
let muzikTimer = null;

const uygulamaIsmiEl = document.getElementById("uygulama-ismi");
const sayfaBasligiEl = document.getElementById("sayfa-basligi");
const puanEl = document.getElementById("puan");
const canEl = document.getElementById("can");
const soruMetniEl = document.getElementById("soru-metni");
const devamButon = document.getElementById("devam-buton");
const tekrarButon = document.getElementById("tekrar-buton");
const ayarlarButon = document.getElementById("ayarlar-buton");
const ayarlarMenu = document.getElementById("ayarlar-menu");
const sesButon = document.getElementById("ses-buton");
const hakkindaButon = document.getElementById("hakkinda-buton");
const hakkindaPencere = document.getElementById("hakkinda-pencere");
const hakkindaKapat = document.getElementById("hakkinda-kapat");
const hakkindaIcerik = document.getElementById("hakkinda-icerik");
const seciliIlEl = document.getElementById("secili-il");
const illerGrubu = document.getElementById("iller-grubu");
const isimlerGrubu = document.getElementById("isimler-grubu");

function markaBilgileriniUygula() {
  if (uygulamaIsmiEl) {
    uygulamaIsmiEl.textContent = UYGULAMA_ISMI;
  }
  if (sayfaBasligiEl) {
    sayfaBasligiEl.textContent = UYGULAMA_ISMI;
  }
  if (hakkindaIcerik) {
    hakkindaIcerik.innerHTML = `
      <p><strong>Uygulama:</strong> ${UYGULAMA_ISMI}</p>
      <p><strong>Geliştirici / Hazırlayan:</strong> Miraç Armanç Arslan</p>
      <p><strong>Proje Amacı:</strong> Kullanıcının Türkiye haritası, iller, coğrafya ve genel kültür bilgileri üzerinde oynayarak öğrenmesini sağlamaktır.</p>
      <p>Bu oyunda siz değerli kullanıcılarımızı oynayarak öğrenmeye teşvik ediyoruz. Oyunda yaş sınırlaması yoktur; isteyen her kullanıcı dilediği gibi oyunun keyfini çıkarabilir.</p>
      <p>İyi günler dileriz!</p>
    `;
  }
}

function sesMotoruHazirla() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
}

function notaCal(frekans, sure, tip = "sine", gecikme = 0, kazanc = 0.08) {
  if (!sesAcik || !audioCtx) return;

  const simdi = audioCtx.currentTime + gecikme;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = tip;
  osc.frequency.setValueAtTime(frekans, simdi);

  gain.gain.setValueAtTime(0.0001, simdi);
  gain.gain.exponentialRampToValueAtTime(kazanc, simdi + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, simdi + sure);

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start(simdi);
  osc.stop(simdi + sure + 0.03);
}

function dogruSesi() {
  notaCal(523.25, 0.14, "triangle", 0, 0.12);
  notaCal(659.25, 0.14, "triangle", 0.1, 0.12);
  notaCal(783.99, 0.24, "triangle", 0.2, 0.14);
}

function yanlisSesi() {
  notaCal(220, 0.18, "sawtooth", 0, 0.1);
  notaCal(164.81, 0.28, "sawtooth", 0.14, 0.1);
}

function muzikBaslat() {
  muzikDurdur();
  if (!sesAcik) return;

  const melodi = [261.63, 329.63, 392.00, 329.63, 293.66, 349.23, 440.00, 392.00];
  let adim = 0;

  muzikTimer = setInterval(() => {
    if (sesAcik && oyunAktif) {
      notaCal(melodi[adim % melodi.length], 0.22, "sine", 0, 0.035);
      adim++;
    }
  }, 420);
}

function muzikDurdur() {
  if (muzikTimer) {
    clearInterval(muzikTimer);
    muzikTimer = null;
  }
}

function haritaRenkleriniSifirla() {
  document.querySelectorAll(".il-sinir").forEach((el) => {
    el.classList.remove("il-dogru", "il-yanlis");
  });
}

function dogruIliVurgula(ilAdi) {
  const hedefYol = document.querySelector(`.il-sinir[data-il="${CSS.escape(ilAdi)}"]`);
  if (hedefYol) {
    hedefYol.classList.add("il-dogru");
  }
}

function koordinatYansit(lon, lat) {
  const minLon = 25.6;
  const maxLon = 44.9;
  const minLat = 35.8;
  const maxLat = 42.2;

  const x = ((lon - minLon) / (maxLon - minLon)) * 960 + 20;
  const y = ((maxLat - lat) / (maxLat - minLat)) * 460 + 20;
  return { x, y };
}

function halkaYoluOlustur(noktalar) {
  return noktalar
    .map(([lon, lat], i) => {
      const { x, y } = koordinatYansit(lon, lat);
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ") + " Z";
}

function poligonMerkeziBul(noktalar) {
  let toplamX = 0;
  let toplamY = 0;
  let adet = 0;

  noktalar.forEach(([lon, lat]) => {
    const { x, y } = koordinatYansit(lon, lat);
    toplamX += x;
    toplamY += y;
    adet++;
  });

  return adet ? { x: toplamX / adet, y: toplamY / adet } : { x: 500, y: 250 };
}

function geometriYoluOlustur(geometri) {
  let d = "";
  let enBuyukMerkez = { x: 500, y: 250 };
  let enFazlaNokta = 0;

  const poligonListesi =
    geometri.type === "Polygon"
      ? [geometri.coordinates]
      : geometri.type === "MultiPolygon"
        ? geometri.coordinates
        : [];

  poligonListesi.forEach((poligon) => {
    poligon.forEach((halka) => {
      d += " " + halkaYoluOlustur(halka);
      if (halka.length > enFazlaNokta) {
        enFazlaNokta = halka.length;
        enBuyukMerkez = poligonMerkeziBul(halka);
      }
    });
  });

  return { d: d.trim(), merkez: enBuyukMerkez };
}

async function svgHaritayiYukle() {
  try {
    seciliIlEl.textContent = "Harita yükleniyor...";
    const yanit = await fetch(GEOJSON_URL);
    if (!yanit.ok) throw new Error("Harita verisi alınamadı");
    const geojson = await yanit.json();

    illerGrubu.innerHTML = "";
    isimlerGrubu.innerHTML = "";
    const svgNS = "http://www.w3.org/2000/svg";

    geojson.features.forEach((ozellik, index) => {
      const ilAdi = ozellik.properties?.name || ozellik.properties?.NAME || "Bilinmeyen";
      const { d, merkez } = geometriYoluOlustur(ozellik.geometry);
      if (!d) return;

      const renk = ilRenkPaleti[index % ilRenkPaleti.length];
      const yol = document.createElementNS(svgNS, "path");
      yol.setAttribute("d", d);
      yol.setAttribute("class", "il-sinir");
      yol.setAttribute("data-il", ilAdi);
      yol.style.fill = renk;

      const yazi = document.createElementNS(svgNS, "text");
      yazi.setAttribute("x", merkez.x.toFixed(1));
      yazi.setAttribute("y", merkez.y.toFixed(1));
      yazi.setAttribute("class", "il-adi-svg");
      yazi.textContent = ilAdi;

      yol.addEventListener("mouseenter", () => {
        seciliIlEl.textContent = ilAdi;
      });

      yol.addEventListener("click", () => {
        seciliIlEl.textContent = ilAdi;
        sesMotoruHazirla();
        if (sesAcik && !muzikTimer && oyunAktif) {
          muzikBaslat();
        }
        if (!oyunAktif || turSonlandi) return;
        cevapKontrol(ilAdi, yol);
      });

      illerGrubu.appendChild(yol);
      isimlerGrubu.appendChild(yazi);
    });

    seciliIlEl.textContent = "-";
  } catch (hata) {
    seciliIlEl.textContent = "Harita yüklenemedi (internet bağlantısını kontrol et)";
  }
}

function soruKuyrugunuKaristir() {
  soruKuyrugu = [...sorularHavuzu];
  for (let i = soruKuyrugu.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [soruKuyrugu[i], soruKuyrugu[j]] = [soruKuyrugu[j], soruKuyrugu[i]];
  }
}

function ekranGuncelle() {
  puanEl.textContent = puan;
  canEl.textContent = can;
}

function sonrakiRasgeleSoruyuGoster() {
  if (soruKuyrugu.length === 0) {
    soruKuyrugunuKaristir();
  }
  turSonlandi = false;
  devamButon.style.display = "none";
  haritaRenkleriniSifirla();
  aktifSoru = soruKuyrugu.pop();
  soruMetniEl.textContent = aktifSoru.soru;
}

function cevapKontrol(secilenIl, yolEl) {
  if (!aktifSoru || turSonlandi) return;

  if (secilenIl === aktifSoru.cevap) {
    puan += 15;
    turSonlandi = true;
    yolEl.classList.add("il-dogru");
    dogruSesi();
    ekranGuncelle();
    soruMetniEl.textContent = `Doğru cevap! (${aktifSoru.cevap})`;
    devamButon.style.display = "inline-block";
  } else {
    can--;
    turSonlandi = true;
    yolEl.classList.add("il-yanlis");
    dogruIliVurgula(aktifSoru.cevap);
    yanlisSesi();
    ekranGuncelle();

    if (can <= 0) {
      oyunBitti(`Yanlış cevap! Doğru cevap: ${aktifSoru.cevap}. Canın bitti!`);
    } else {
      soruMetniEl.textContent = `Yanlış cevap! Doğru cevap: ${aktifSoru.cevap}`;
      devamButon.style.display = "inline-block";
    }
  }
}

function oyunBitti(mesaj) {
  oyunAktif = false;
  turSonlandi = true;
  devamButon.style.display = "none";
  muzikDurdur();
  soruMetniEl.textContent = `${mesaj} Toplam Puanın: ${puan}`;
  tekrarButon.style.display = "inline-block";
}

function oyunuSifirlaVeBaslat() {
  sesMotoruHazirla();
  puan = 0;
  can = 3;
  oyunAktif = true;
  turSonlandi = false;
  tekrarButon.style.display = "none";
  devamButon.style.display = "none";
  seciliIlEl.textContent = "-";
  haritaRenkleriniSifirla();
  soruKuyrugunuKaristir();
  ekranGuncelle();
  sonrakiRasgeleSoruyuGoster();
  muzikBaslat();
}

function hakkindaPenceresiniAc() {
  ayarlarMenu.classList.remove("acik");
  hakkindaPencere.classList.add("acik");
  hakkindaPencere.setAttribute("aria-hidden", "false");
}

function hakkindaPenceresiniKapat() {
  hakkindaPencere.classList.remove("acik");
  hakkindaPencere.setAttribute("aria-hidden", "true");
}

devamButon.addEventListener("click", () => {
  if (!oyunAktif) return;
  sonrakiRasgeleSoruyuGoster();
});

ayarlarButon.addEventListener("click", (e) => {
  e.stopPropagation();
  ayarlarMenu.classList.toggle("acik");
});

hakkindaButon.addEventListener("click", hakkindaPenceresiniAc);
hakkindaKapat.addEventListener("click", hakkindaPenceresiniKapat);

hakkindaPencere.addEventListener("click", (e) => {
  if (e.target === hakkindaPencere) {
    hakkindaPenceresiniKapat();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && hakkindaPencere.classList.contains("acik")) {
    hakkindaPenceresiniKapat();
  }
});

document.addEventListener("click", (e) => {
  if (!ayarlarMenu.contains(e.target) && e.target !== ayarlarButon) {
    ayarlarMenu.classList.remove("acik");
  }
});

sesButon.addEventListener("click", () => {
  sesMotoruHazirla();
  sesAcik = !sesAcik;
  sesButon.textContent = sesAcik ? "🔊 Ses Açık" : "🔇 Ses Kapalı";
  if (!sesAcik) {
    muzikDurdur();
  } else if (oyunAktif) {
    muzikBaslat();
  }
});

tekrarButon.addEventListener("click", oyunuSifirlaVeBaslat);

markaBilgileriniUygula();
svgHaritayiYukle();
soruKuyrugunuKaristir();
ekranGuncelle();
sonrakiRasgeleSoruyuGoster();
