// --- KULLANICI HESAP VE KALDIĞI YERDEN DEVAM SİSTEMİ ---
const girisEkrani = document.getElementById("giris-ekrani");
let aktifKullaniciAdi = localStorage.getItem("gokkusagi_aktif_kullanici") || null;
let seciliAvatar = "🦁";

// Avatar seçim butonları
document.querySelectorAll(".avatar-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".avatar-btn").forEach(b => b.classList.remove("secili"));
        btn.classList.add("secili");
        seciliAvatar = btn.dataset.avatar;
    });
});

function hesaplariGetir() {
    return JSON.parse(localStorage.getItem("gokkusagi_hesaplar")) || {};
}

function hesaplariKaydet(hesaplar) {
    localStorage.setItem("gokkusagi_hesaplar", JSON.stringify(hesaplar));
}

function varsayilanIlerlemeOlustur() {
    return {
        A1: { tamamlananGunler: [], gunYildizlari: {}, finalGecti: false },
        A2: { tamamlananGunler: [], gunYildizlari: {}, finalGecti: false },
        B1: { tamamlananGunler: [], gunYildizlari: {}, finalGecti: false },
        B2: { tamamlananGunler: [], gunYildizlari: {}, finalGecti: false },
        C1: { tamamlananGunler: [], gunYildizlari: {}, finalGecti: false },
        sonKonum: { seviye: "A1", gun: 1 }
    };
}

function authSekmeDegistir(tip) {
    const mesajEl = document.getElementById("auth-mesaj");
    mesajEl.classList.add("gizli");
    if (tip === "giris") {
        document.getElementById("sekme-giris").classList.add("aktif");
        document.getElementById("sekme-kayit").classList.remove("aktif");
        document.getElementById("giris-formu").classList.remove("gizli");
        document.getElementById("kayit-formu").classList.add("gizli");
    } else {
        document.getElementById("sekme-kayit").classList.add("aktif");
        document.getElementById("sekme-giris").classList.remove("aktif");
        document.getElementById("kayit-formu").classList.remove("gizli");
        document.getElementById("giris-formu").classList.add("gizli");
    }
}

function authMesajGoster(metin) {
    const mesajEl = document.getElementById("auth-mesaj");
    mesajEl.textContent = metin;
    mesajEl.classList.remove("gizli");
}

function kullaniciKayitOl(e) {
    e.preventDefault();
    const kadi = document.getElementById("kayit-kadi").value.trim();
    const sifre = document.getElementById("kayit-sifre").value.trim();
    if (!kadi || !sifre) return;

    const hesaplar = hesaplariGetir();
    const anahtar = kadi.toLowerCase();
    if (hesaplar[anahtar]) {
        authMesajGoster("Bu kullanıcı adı zaten alınmış! Başka bir isim seç veya Giriş Yap sekmesine geç.");
        return;
    }

    hesaplar[anahtar] = {
        kullaniciAdi: kadi,
        sifre: sifre,
        avatar: seciliAvatar,
        ilerleme: varsayilanIlerlemeOlustur()
    };
    hesaplariKaydet(hesaplar);
    oturumAc(anahtar);
}

function kullaniciGirisYap(e) {
    e.preventDefault();
    const kadi = document.getElementById("giris-kadi").value.trim();
    const sifre = document.getElementById("giris-sifre").value.trim();
    const hesaplar = hesaplariGetir();
    const anahtar = kadi.toLowerCase();

    if (!hesaplar[anahtar]) {
        authMesajGoster("Böyle bir hesap bulunamadı! Önce 'Yeni Hesap Aç' sekmesinden hesap oluştur.");
        return;
    }
    if (hesaplar[anahtar].sifre !== sifre) {
        authMesajGoster("Şifre hatalı! Lütfen tekrar dene.");
        return;
    }
    oturumAc(anahtar);
}

function oturumAc(anahtar) {
    const hesaplar = hesaplariGetir();
    const hesap = hesaplar[anahtar];
    if (!hesap) return;

    aktifKullaniciAdi = anahtar;
    localStorage.setItem("gokkusagi_aktif_kullanici", anahtar);
    tumIlerleme = hesap.ilerleme || varsayilanIlerlemeOlustur();

    girisEkrani.classList.add("gizli");
    anaEkran.classList.remove("gizli");
    dogaArkaplan.classList.remove("gizli");

    document.getElementById("aktif-kullanici-rozet").textContent = `${hesap.avatar} ${hesap.kullaniciAdi}`;
    kaldiginYerKartiniGuncelle();
    anaSayfaCiz();
}

function kullaniciCikisYap() {
    podcastDurdur();
    aktifKullaniciAdi = null;
    localStorage.removeItem("gokkusagi_aktif_kullanici");
    haritaEkrani.classList.add("gizli");
    dersEkrani.classList.add("gizli");
    finalEkrani.classList.add("gizli");
    anaEkran.classList.add("gizli");
    dogaArkaplan.classList.remove("gizli");
    girisEkrani.classList.remove("gizli");
    kayitliHesaplariListele();
}

function kayitliHesaplariListele() {
    const hesaplar = hesaplariGetir();
    const liste = Object.keys(hesaplar);
    const kutu = document.getElementById("kayitli-hesaplar-kutusu");
    if (liste.length === 0) {
        kutu.classList.add("gizli");
        return;
    }
    kutu.classList.remove("gizli");
    kutu.innerHTML = `<div style="font-size:0.85rem; color:#388e3c; font-weight:700; margin-bottom:6px;">Kayıtlı Hesaplar (Hızlı Seçim):</div>` +
        liste.map(k => `<button type="button" class="hizli-hesap-btn" onclick="document.getElementById('giris-kadi').value='${hesaplar[k].kullaniciAdi}'; document.getElementById('giris-sifre').focus();">${hesaplar[k].avatar} ${hesaplar[k].kullaniciAdi}</button>`).join("");
}

function kaldiginYerKartiniGuncelle() {
    const kart = document.getElementById("kaldigin-yer-kart");
    if (!tumIlerleme || !tumIlerleme.sonKonum) {
        kart.classList.add("gizli");
        return;
    }
    const { seviye, gun } = tumIlerleme.sonKonum;
    kart.classList.remove("gizli");
    kart.innerHTML = `
        <div style="text-align:left;">
            <div style="font-size:0.82rem; font-weight:800; color:#e65100;">📌 KALDIĞIN YER</div>
            <div style="font-size:1.1rem; font-weight:900; color:#3e2723;">${seviye} Seviyesi • ${gun}. Gün</div>
        </div>
        <button class="hud-geri-btn" style="background:linear-gradient(135deg,#ff9800,#ef6c00); border-color:#fff;" onclick="kaldiginYerdenDevamEt()">
            Devam Et ▶
        </button>
    `;
}

function kaldiginYerdenDevamEt() {
    if (!tumIlerleme || !tumIlerleme.sonKonum) return;
    aktifSeviyeKodu = tumIlerleme.sonKonum.seviye || "A1";
    haritaAc();
}
function noelKizak3DSVG() {
    return `
    <div class="kizak-govde-anim">
        <svg viewBox="0 0 320 130" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="kizakKirmizi" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#ff5252"/>
                    <stop offset="50%" stop-color="#d50000"/>
                    <stop offset="100%" stop-color="#7f0000"/>
                </linearGradient>
                <linearGradient id="altinMetal" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#fff59d"/>
                    <stop offset="50%" stop-color="#ffd600"/>
                    <stop offset="100%" stop-color="#ff8f00"/>
                </linearGradient>
                <linearGradient id="geyikGovde" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#a1887f"/>
                    <stop offset="60%" stop-color="#6d4c41"/>
                    <stop offset="100%" stop-color="#3e2723"/>
                </linearGradient>
                <radialGradient id="yuzIsik" cx="40%" cy="35%" r="60%">
                    <stop offset="0%" stop-color="#ffe0b2"/>
                    <stop offset="100%" stop-color="#e6a176"/>
                </radialGradient>
            </defs>

            <!-- Sihirli Yıldız Tozu İzi -->
            <circle class="parilti-iz" cx="18" cy="95" r="5" fill="#fff59d"/>
            <circle class="parilti-iz" cx="35" cy="105" r="4" fill="#ffd54f"/>
            <circle class="parilti-iz" cx="10" cy="78" r="3" fill="#ffffff"/>

            <!-- Dizgin İpleri (Altın) -->
            <path d="M 122 68 Q 175 78 225 62" fill="none" stroke="url(#altinMetal)" stroke-width="2.5"/>
            <path d="M 122 68 Q 205 82 275 60" fill="none" stroke="url(#altinMetal)" stroke-width="2"/>

            <!-- 1. REN GEYİĞİ (Arka) -->
            <g transform="translate(195, 38)">
                <line class="geyik-bacak-ters" x1="18" y1="36" x2="10" y2="58" stroke="#4e342e" stroke-width="5" stroke-linecap="round"/>
                <line class="geyik-bacak" x1="42" y1="36" x2="52" y2="58" stroke="#4e342e" stroke-width="5" stroke-linecap="round"/>
                <ellipse cx="30" cy="28" rx="22" ry="12" fill="url(#geyikGovde)"/>
                <ellipse cx="48" cy="16" rx="10" ry="8" fill="url(#geyikGovde)"/>
                <path d="M 46 9 L 42 -4 M 44 2 L 38 0 M 50 9 L 55 -4 M 52 2 L 58 0" stroke="#ffd54f" stroke-width="2.5" stroke-linecap="round"/>
                <circle cx="57" cy="16" r="3" fill="#ff1744"/>
            </g>

            <!-- 2. REN GEYİĞİ (Ön Lider - Parlayan Kırmızı Burunlu) -->
            <g transform="translate(248, 34)">
                <line class="geyik-bacak" x1="18" y1="36" x2="8" y2="60" stroke="#5d4037" stroke-width="5" stroke-linecap="round"/>
                <line class="geyik-bacak-ters" x1="44" y1="36" x2="56" y2="60" stroke="#5d4037" stroke-width="5" stroke-linecap="round"/>
                <ellipse cx="31" cy="28" rx="24" ry="13" fill="url(#geyikGovde)"/>
                <ellipse cx="50" cy="15" rx="11" ry="8.5" fill="url(#geyikGovde)"/>
                <path d="M 48 8 L 43 -6 M 45 1 L 38 -1 M 52 8 L 58 -6 M 54 1 L 61 -1" stroke="#ffe082" stroke-width="2.8" stroke-linecap="round"/>
                <circle cx="60" cy="15" r="4" fill="#ff1744"/>
                <circle cx="51" cy="13" r="1.8" fill="#111"/>
            </g>

            <!-- Hediye Çuvalı ve Paketler -->
            <ellipse cx="56" cy="56" rx="22" ry="20" fill="#2e7d32"/>
            <rect x="44" y="34" width="16" height="16" rx="3" fill="#2979ff" stroke="#ffd600" stroke-width="2"/>
            <rect x="62" y="38" width="14" height="14" rx="3" fill="#ff9100" stroke="#fff" stroke-width="1.5"/>

            <!-- NOEL BABA (3D Gölgeli) -->
            <g transform="translate(76, 22)">
                <!-- Gövde -->
                <ellipse cx="22" cy="34" rx="18" ry="20" fill="url(#kizakKirmizi)"/>
                <rect x="5" y="34" width="34" height="6" rx="2" fill="#212121"/>
                <rect x="18" y="33" width="8" height="8" rx="1.5" fill="url(#altinMetal)"/>
                <!-- Kafa & Sakal -->
                <circle cx="24" cy="15" r="11" fill="url(#yuzIsik)"/>
                <path d="M 13 16 Q 24 34 35 16 Z" fill="#ffffff"/>
                <!-- Kırmızı Şapka -->
                <path d="M 13 10 Q 24 -6 36 10 Z" fill="url(#kizakKirmizi)"/>
                <rect x="12" y="8" width="24" height="5" rx="2.5" fill="#ffffff"/>
                <circle cx="38" cy="9" r="4" fill="#ffffff"/>
                <circle cx="27" cy="13" r="1.6" fill="#212"/>
            </g>

            <!-- 3D KIRMIZI & ALTIN KIZAK -->
            <path d="M 32 58 Q 40 94 75 94 L 122 94 Q 138 94 142 72 L 116 72 Q 112 80 96 80 L 66 80 Q 52 80 46 58 Z"
                  fill="url(#kizakKirmizi)" stroke="url(#altinMetal)" stroke-width="3.5"/>
            <!-- Altın Kızak Kızak-Rayı -->
            <path d="M 24 106 L 136 106 Q 154 106 156 90" fill="none" stroke="url(#altinMetal)" stroke-width="5.5" stroke-linecap="round"/>
            <line x1="56" y1="94" x2="56" y2="106" stroke="url(#altinMetal)" stroke-width="4"/>
            <line x1="112" y1="94" x2="112" y2="106" stroke="url(#altinMetal)" stroke-width="4"/>
        </svg>
    </div>`;
}
// Çoklu Seviye (A1 - C1) Motoru: Noel Baba Kızağı Animasyonu, Kar Yağışı & Önceki Gün Bağlantılı Podcast
const anaEkran = document.getElementById("ana-ekran");
const dogaArkaplan = document.getElementById("doga-arkaplan");
const seviyeAlani = document.getElementById("seviye-alani");
const haritaEkrani = document.getElementById("harita-ekrani");
const dersEkrani = document.getElementById("ders-ekrani");
const finalEkrani = document.getElementById("final-ekrani");

let tumIlerleme = JSON.parse(localStorage.getItem("gokkusagi_tum_ilerleme")) || {
    A1: { tamamlananGunler: [], gunYildizlari: {}, finalGecti: false },
    A2: { tamamlananGunler: [], gunYildizlari: {}, finalGecti: false },
    B1: { tamamlananGunler: [], gunYildizlari: {}, finalGecti: false },
    B2: { tamamlananGunler: [], gunYildizlari: {}, finalGecti: false },
    C1: { tamamlananGunler: [], gunYildizlari: {}, finalGecti: false }
};
if (!tumIlerleme.B2) tumIlerleme.B2 = { tamamlananGunler: [], gunYildizlari: {}, finalGecti: false };
if (!tumIlerleme.C1) tumIlerleme.C1 = { tamamlananGunler: [], gunYildizlari: {}, finalGecti: false };

function ilerlemeyiKaydet() {
    if (aktifKullaniciAdi) {
        const hesaplar = hesaplariGetir();
        if (hesaplar[aktifKullaniciAdi]) {
            hesaplar[aktifKullaniciAdi].ilerleme = tumIlerleme;
            hesaplariKaydet(hesaplar);
        }
    }
}

let aktifSeviyeKodu = "A1";
let kizakGecisBilgisi = null; // { baslangicGun: number, hedefGun: number }

function seviyeVerisiGetir(kod) {
    if (kod === "A1") return { kod: "A1", baslik: "A1 İngilizce", adaAdi: "A1 Başlangıç Adası", sonrakiSeviye: "A2", gunler: [...GUNLER_PARCA_1, ...GUNLER_PARCA_2], finalSinavi: FINAL_SINAVI };
    if (kod === "A2") return { kod: "A2", baslik: "A2 İngilizce", adaAdi: "A2 Gelişim Adası", sonrakiSeviye: "B1", gunler: A2_DATA.gunler, finalSinavi: A2_DATA.finalSinavi };
    if (kod === "B1") return { kod: "B1", baslik: "B1 İngilizce", adaAdi: "B1 Macera Adası", sonrakiSeviye: "B2", gunler: B1_DATA.gunler, finalSinavi: B1_DATA.finalSinavi };
    if (kod === "B2") return { kod: "B2", baslik: "B2 İngilizce", adaAdi: "B2 Uzmanlık Adası", sonrakiSeviye: "C1", gunler: B2_DATA.gunler, finalSinavi: B2_DATA.finalSinavi };
    if (kod === "C1") return { kod: "C1", baslik: "C1 İngilizce", adaAdi: "C1 Ustalık Adası", sonrakiSeviye: "C2", gunler: C1_DATA.gunler, finalSinavi: C1_DATA.finalSinavi };
    return null;
}

function gunAcikMi(seviyeKod, gunNo) {
    if (gunNo === 1) return true;
    return tumIlerleme[seviyeKod].tamamlananGunler.includes(gunNo - 1);
}

// --- 3 YILDIZ SİSTEMİ ---
function yildizSayisiHesapla(dogru, toplam) {
    const oran = (dogru / toplam) * 100;
    if (oran === 100) return 3;
    if (oran >= 75) return 2;
    if (oran >= 50) return 1;
    return 0;
}

function yildizIkonlariUret(yildizSayisi, boyut = "1.3rem") {
    let html = `<span style="font-size:${boyut}; letter-spacing:2px; display:inline-flex; gap:2px;">`;
    for (let i = 1; i <= 3; i++) {
        html += i <= yildizSayisi
            ? `<span style="color:#ffd600; text-shadow:0 2px 5px rgba(0,0,0,0.4);">★</span>`
            : `<span style="color:rgba(150,150,150,0.45);">☆</span>`;
    }
    html += `</span>`;
    return html;
}

// --- SESLENDİRME VE TEK TUŞ DURAKLAT/DEVAM MOTORU ---
function kelimeOku(metin) {
    podcastDurdur();
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(metin);
    u.lang = "en-US";
    u.rate = 0.88;
    u.pitch = 1.06;
    window.speechSynthesis.speak(u);
}

let podcastCumleler = [];
let podcastIndex = 0;
let podcastOynuyor = false;
let podcastDuraklatildi = false;

function podcastButonlariniGuncelle() {
    const btnToggle = document.getElementById("btn-pod-toggle");
    if (!btnToggle) return;
    if (podcastDuraklatildi) {
        btnToggle.innerHTML = "▶ Devam Et";
        btnToggle.style.background = "linear-gradient(135deg, #00c853, #2e7d32)";
    } else {
        btnToggle.innerHTML = "⏸ Duraklat";
        btnToggle.style.background = "linear-gradient(135deg, #fb8c00, #ef6c00)";
    }
}

function podcastCumlesiOku() {
    if (!podcastOynuyor || podcastDuraklatildi) return;
    if (podcastIndex >= podcastCumleler.length) {
        podcastOynuyor = false;
        podcastDuraklatildi = false;
        podcastVurguGuncelle(-1);
        podcastButonlariniGuncelle();
        return;
    }

    podcastVurguGuncelle(podcastIndex);
    const cumleObj = podcastCumleler[podcastIndex];
    const u = new SpeechSynthesisUtterance(cumleObj.en);
    u.lang = "en-US";
    const hizHaritasi = { A1: 0.85, A2: 0.90, B1: 0.95, B2: 1.0, C1: 1.04 };
    u.rate = hizHaritasi[aktifSeviyeKodu] || 0.92;
    u.pitch = 1.03;

    u.onend = () => {
        if (podcastOynuyor && !podcastDuraklatildi) {
            podcastIndex++;
            podcastCumlesiOku();
        }
    };
    window.speechSynthesis.speak(u);
}

function podcastBaslat() {
    if (podcastOynuyor && !podcastDuraklatildi) return;
    if (podcastDuraklatildi) {
        podcastDuraklatAkilli();
        return;
    }
    window.speechSynthesis.cancel();
    podcastIndex = 0;
    podcastOynuyor = true;
    podcastDuraklatildi = false;
    podcastButonlariniGuncelle();
    podcastCumlesiOku();
}

function podcastDuraklatAkilli() {
    if (!podcastOynuyor && !podcastDuraklatildi) return;
    if (!podcastDuraklatildi) {
        podcastDuraklatildi = true;
        window.speechSynthesis.pause();
    } else {
        podcastDuraklatildi = false;
        podcastOynuyor = true;
        window.speechSynthesis.resume();
        if (!window.speechSynthesis.speaking) podcastCumlesiOku();
    }
    podcastButonlariniGuncelle();
}

function podcastDurdur() {
    podcastOynuyor = false;
    podcastDuraklatildi = false;
    podcastIndex = 0;
    window.speechSynthesis.cancel();
    podcastVurguGuncelle(-1);
    podcastButonlariniGuncelle();
}

function podcastVurguGuncelle(aktifIdx) {
    document.querySelectorAll(".cumle-satiri").forEach((el, idx) => {
        if (idx === aktifIdx) {
            el.classList.add("aktif-cumle");
            el.scrollIntoView({ behavior: "smooth", block: "nearest" });
        } else {
            el.classList.remove("aktif-cumle");
        }
    });
}

// --- HER GÜNE ÖZGÜ VE ÖNCEKİ GÜNÜN KELİMELERİNİ DE İÇEREN KOÇ PODCAST ÜRETİCİ ---
const KOC_SENARYOLARI = [
    { yer: "a sunlit coastal harbor", k1: "Oliver", k2: "Sophia", olay: "organizing a maritime exhibition" },
    { yer: "the grand city archive", k1: "Liam", k2: "Chloe", olay: "researching forgotten manuscripts" },
    { yer: "an alpine observatory", k1: "Noah", k2: "Elena", olay: "tracking seasonal weather shifts" },
    { yer: "the botanical conservatory", k1: "Lucas", k2: "Mila", olay: "documenting rare plant species" },
    { yer: "a bustling central station", k1: "Ethan", k2: "Hannah", olay: "coordinating an international summit" },
    { yer: "a riverside innovation hub", k1: "Mason", k2: "Clara", olay: "designing a sustainable prototype" },
    { yer: "the acoustic concert hall", k1: "Leo", k2: "Zoe", olay: "rehearsing for an evening performance" },
    { yer: "a historic hilltop museum", k1: "Jack", k2: "Nora", olay: "curating artifacts from ancient trade routes" },
    { yer: "a modern culinary studio", k1: "Julian", k2: "Maya", olay: "testing traditional recipes with a twist" },
    { yer: "the diplomatic conference center", k1: "Arthur", k2: "Iris", olay: "drafting a cross-cultural agreement" }
];

function yediDakikalikPodcastUret(gunObj, seviyeKod) {
    const seviyeObj = seviyeVerisiGetir(seviyeKod);
    const k = gunObj.kelimeler;
    // Bir önceki günün kelimelerini de al (Gün > 1 ise)
    const oncekiGunObj = gunObj.gun > 1 ? seviyeObj.gunler.find(g => g.gun === gunObj.gun - 1) : null;
    const oncekiKelimeler = oncekiGunObj ? oncekiGunObj.kelimeler : [];

    const senaryoIdx = (gunObj.gun * 7 + seviyeKod.charCodeAt(1)) % KOC_SENARYOLARI.length;
    const s = KOC_SENARYOLARI[senaryoIdx];
    const cumleler = [];

    if (seviyeKod === "B2") {
        cumleler.push(
            {
                en: `In ${s.yer}, ${s.k1} and ${s.k2} spent the entire morning ${s.olay}, unaware of how ${gunObj.baslik.toLowerCase()} would test their judgment.`,
                tr: `${s.yer} mekanında ${s.k1} ve ${s.k2}, ${gunObj.turkce.toLowerCase()} konusunun muhakemelerini nasıl sınayacağından habersiz tüm sabahı ${s.olay} ile geçirdiler.`
            },
            {
                en: `Drawing on lessons they had already mastered earlier, they approached every new detail with sharp focus.`,
                tr: `Daha önce ustalaştıkları derslerden güç alarak her yeni ayrıntıya keskin bir odakla yaklaştılar.`
            }
        );
    } else if (seviyeKod === "C1") {
        cumleler.push(
            {
                en: `Against the backdrop of ${s.yer}, ${s.k1} engaged ${s.k2} in a nuanced dialogue regarding ${gunObj.baslik.toLowerCase()} while ${s.olay}.`,
                tr: `${s.yer} atmosferinde ${s.k1}, ${s.olay} sırasında ${s.k2} ile ${gunObj.turkce.toLowerCase()} üzerine ince ayrıntılı bir diyaloğa girdi.`
            },
            {
                en: `Rather than relying on superficial assumptions, both speakers synthesized prior insights with fresh analytical perspectives.`,
                tr: `Yüzeysel varsayımlara dayanmak yerine her iki konuşmacı da önceki kazanımlarını taze analitik bakış açılarıyla birleştirdi.`
            }
        );
    } else {
        cumleler.push(
            {
                en: `It was a crisp morning at ${s.yer}, where ${s.k1} met ${s.k2} while ${s.olay}.`,
                tr: `${s.yer} konumunda serin bir sabahtı ve ${s.k1}, ${s.olay} sırasında ${s.k2} ile buluştu.`
            },
            {
                en: `Their conversation naturally revolved around ${gunObj.baslik.toLowerCase()}, connecting yesterday's ideas with today's discoveries.`,
                tr: `Sohbetleri doğal bir şekilde ${gunObj.turkce.toLowerCase()} etrafında şekillendi ve dünkü fikirleri bugünün keşifleriyle birleştirdi.`
            }
        );
    }

    for (let i = 0; i < k.length; i += 2) {
        const w1 = k[i];
        const w2 = k[i + 1] || k[0];
        const prevW = oncekiKelimeler.length > 0 ? oncekiKelimeler[i % oncekiKelimeler.length] : null;

        if (seviyeKod === "B2") {
            cumleler.push(
                {
                    en: `${s.k1} pointed out that "${w1.en}" directly shapes how people interpret "${w2.en}" under pressure.`,
                    tr: `${s.k1}, baskı altındayken "${w1.tr}" (${w1.en}) kavramının insanların "${w2.tr}" (${w2.en}) algısını doğrudan şekillendirdiğine dikkat çekti.`
                },
                {
                    en: prevW
                        ? `Building on "${prevW.en}" from their previous session, ${s.k2} illustrated why "${w1.en}" cannot be overlooked.`
                        : `${s.k2} illustrated with concrete evidence why "${w1.en}" and "${w2.en}" belong at the center of their plan.`,
                    tr: prevW
                        ? `Önceki oturumdaki "${prevW.tr}" (${prevW.en}) kavramının üzerine inşa ederek, ${s.k2} "${w1.tr}" olgusunun neden göz ardı edilemeyeceğini örneklendirdi.`
                        : `${s.k2}, "${w1.tr}" ve "${w2.tr}" kavramlarının neden planlarının merkezinde yer alması gerektiğini somut kanıtlarla açıkladı.`
                }
            );
        } else if (seviyeKod === "C1") {
            cumleler.push(
                {
                    en: `${s.k1} contended that "${w1.en}" serves as an indispensable catalyst whenever "${w2.en}" is scrutinized.`,
                    tr: `${s.k1}, "${w2.tr}" (${w2.en}) mercek altına alındığında "${w1.tr}" (${w1.en}) unsurunun vazgeçilmez bir katalizör görevi gördüğünü savundu.`
                },
                {
                    en: prevW
                        ? `Recalling their earlier analysis of "${prevW.en}", ${s.k2} demonstrated how "${w1.en}" and "${w2.en}" reinforce long-term coherence.`
                        : `${s.k2} demonstrated how "${w1.en}" and "${w2.en}" reinforce intellectual rigor and long-term coherence.`,
                    tr: prevW
                        ? `Daha önceki "${prevW.tr}" (${prevW.en}) analizlerini hatırlatan ${s.k2}, "${w1.tr}" ve "${w2.tr}" kavramlarının uzun vadeli tutarlılığı nasıl güçlendirdiğini ortaya koydu.`
                        : `${s.k2}, "${w1.tr}" ve "${w2.tr}" kavramlarının entelektüel titizliği ve uzun vadeli tutarlılığı nasıl güçlendirdiğini ortaya koydu.`
                }
            );
        } else {
            cumleler.push(
                {
                    en: `${s.k1} noticed "${w1.en}" first and asked ${s.k2} how it relates to "${w2.en}".`,
                    tr: `${s.k1} önce "${w1.tr}" (${w1.en}) detayını fark etti ve ${s.k2}'ya bunun "${w2.tr}" (${w2.en}) ile nasıl bağlantılı olduğunu sordu.`
                },
                {
                    en: prevW
                        ? `"Just like '${prevW.en}' from yesterday," replied ${s.k2}, "'${w1.en}' and '${w2.en}' make everything much clearer."`
                        : `"When you put '${w1.en}' and '${w2.en}' together," replied ${s.k2}, "the whole picture becomes much clearer."`,
                    tr: prevW
                        ? `${s.k2}, "Tıpkı dünkü '${prevW.tr}' (${prevW.en}) gibi, '${w1.tr}' ve '${w2.tr}' her şeyi çok daha netleştiriyor," diye yanıtladı.`
                        : `${s.k2}, "'${w1.tr}' ve '${w2.tr}' kavramlarını bir araya getirdiğinde tüm tablo çok daha netleşiyor," diye yanıtladı.`
                }
            );
        }
    }

    cumleler.push({
        en: `By the time they left ${s.yer}, every single term from today's session had become second nature to both of them.`,
        tr: `${s.yer} mekanından ayrıldıklarında, bugünkü oturumda geçen her bir terim ikisi için de son derece doğal hale gelmişti.`
    });

    return cumleler;
}

function onDakikalikFinalPodcastUret(finalObj, seviyeKod) {
    const k = finalObj.kelimeler50;
    const cumleler = [
        {
            en: `This culminating expedition unites Oliver, Sophia, and Leo as they navigate the final trials of ${seviyeKod}.`,
            tr: `Bu doruk noktası niteliğindeki keşif yolculuğu, ${seviyeKod} seviyesinin final sınavlarını aşarken Oliver, Sophia ve Leo'yu bir araya getiriyor.`
        }
    ];

    for (let i = 0; i < k.length; i += 2) {
        const w1 = k[i];
        const w2 = k[i + 1] || k[0];
        cumleler.push(
            {
                en: `At stage ${Math.floor(i / 2) + 1}, they applied "${w1.en}" to resolve a complex scenario centered on "${w2.en}".`,
                tr: `${Math.floor(i / 2) + 1}. aşamada, "${w2.tr}" (${w2.en}) merkezli karmaşık bir senaryoyu çözmek için "${w1.tr}" (${w1.en}) bilgisini uyguladılar.`
            },
            {
                en: `Sophia noted: "Mastering '${w1.en}' alongside '${w2.en}' proves we are ready for the next horizon."`,
                tr: `Sophia şu notu düştü: "'${w1.en}' (${w1.tr}) ile '${w2.en}' (${w2.tr}) kavramlarına hakim olmak bir sonraki ufka hazır olduğumuzu kanıtlıyor."`
            }
        );
    }

    if (finalObj.podcastOzetCumleleri) {
        finalObj.podcastOzetCumleleri.forEach(c => cumleler.push(c));
    }
    return cumleler;
}

// --- 1. EKRAN: ANA SAYFA (A1, A2, B1, B2, C1 TAMAMI AKTİF) ---
const SEVIYE_LISTESI = [
    { id: "A1", kod: "A1", etiket: "Başlangıç Seviyesi (23 Gün + Final)", ikon: "🌱", renk: "renk-a1", hazir: true },
    { id: "A2", kod: "A2", etiket: "Temel İletişim (23 Gün + Final)", ikon: "🌿", renk: "renk-a2", hazir: true },
    { id: "B1", kod: "B1", etiket: "Orta Seviye Macera (23 Gün + Final)", ikon: "🌳", renk: "renk-b1", hazir: true },
    { id: "B2", kod: "B2", etiket: "İleri Orta Seviye (23 Gün + Final)", ikon: "🌈", renk: "renk-b2", hazir: true },
    { id: "C1", kod: "C1", etiket: "Ustalık Seviyesi (23 Gün + Final)", ikon: "🦋", renk: "renk-c1", hazir: true }
];

function anaSayfaCiz() {
    seviyeAlani.innerHTML = "";
    SEVIYE_LISTESI.forEach(s => {
        const btn = document.createElement("button");
        btn.className = `seviye-kutu ${s.renk}`;
        const tamamSayisi = tumIlerleme[s.id] ? tumIlerleme[s.id].tamamlananGunler.length : 0;

        btn.innerHTML = `
            <span class="kutu-ikon">${s.ikon}</span>
            <div>
                <div class="kutu-kod">${s.kod}</div>
                <div class="kutu-etiket">${s.etiket} • (${tamamSayisi}/23 Gün)</div>
            </div>
        `;
        btn.onclick = () => {
            const veri = seviyeVerisiGetir(s.id);
            if (!veri || veri.gunler.length === 0) {
                alert(`${s.kod} kelime paketi yükleniyor!`);
                return;
            }
            aktifSeviyeKodu = s.id;
            kizakGecisBilgisi = null;
            haritaAc();
        };
        seviyeAlani.appendChild(btn);
    });
}

// --- 2. EKRAN: 23 GÜNLÜK ADA HARİTASI + KAR YAĞIŞI + NOEL BABA KIZAĞI ---
const PC_KOORD = [
    { x: 17, y: 15 }, { x: 31, y: 16 }, { x: 45, y: 14 }, { x: 59, y: 12 }, { x: 74, y: 14 }, { x: 87, y: 20 },
    { x: 88, y: 35 }, { x: 73, y: 37 }, { x: 58, y: 35 }, { x: 43, y: 37 }, { x: 28, y: 36 }, { x: 15, y: 42 },
    { x: 16, y: 57 }, { x: 31, y: 59 }, { x: 46, y: 57 }, { x: 61, y: 59 }, { x: 76, y: 57 }, { x: 88, y: 64 },
    { x: 82, y: 79 }, { x: 67, y: 81 }, { x: 52, y: 80 }, { x: 37, y: 82 }, { x: 23, y: 83 }
];

const MOBIL_KOORD = [
    { x: 32, y: 9 },  { x: 68, y: 13 }, { x: 32, y: 17 }, { x: 68, y: 21 }, { x: 32, y: 25 },
    { x: 68, y: 29 }, { x: 32, y: 33 }, { x: 68, y: 37 }, { x: 32, y: 41 }, { x: 68, y: 45 },
    { x: 32, y: 49 }, { x: 68, y: 53 }, { x: 32, y: 57 }, { x: 68, y: 61 }, { x: 32, y: 65 },
    { x: 68, y: 69 }, { x: 32, y: 73 }, { x: 68, y: 77 }, { x: 32, y: 81 }, { x: 68, y: 85 },
    { x: 32, y: 89 }, { x: 65, y: 93 }, { x: 45, y: 96.5 }
];

function karTaneleriOlusturHTML() {
    let html = `<div class="kar-kapsayici">`;
    for (let i = 0; i < 42; i++) {
        const sol = Math.random() * 100;
        const sure = 4 + Math.random() * 6;
        const gecikme = Math.random() * 5;
        const boyut = 0.8 + Math.random() * 1.1;
        html += `<span class="kar-tanesi" style="left:${sol}%; animation-duration:${sure}s; animation-delay:-${gecikme}s; font-size:${boyut}rem;">❄️</span>`;
    }
    html += `</div>`;
    return html;
}

function haritaAc() {
    podcastDurdur();
    anaEkran.classList.add("gizli");
    dogaArkaplan.classList.add("gizli");
    dersEkrani.classList.add("gizli");
    finalEkrani.classList.add("gizli");
    haritaEkrani.classList.remove("gizli");

    const seviyeObj = seviyeVerisiGetir(aktifSeviyeKodu);
    const sevIlerleme = tumIlerleme[aktifSeviyeKodu];
    const mobil = window.innerWidth <= 768;
    const koord = PC_KOORD;

    let dugumlerHTML = "";
    let yolNoktalari = [];

    for (let i = 0; i < 23; i++) {
        const gunNo = i + 1;
        const pos = koord[i];
        yolNoktalari.push(`${pos.x * 10} ${pos.y * 7.6}`);

        const tamamlandi = sevIlerleme.tamamlananGunler.includes(gunNo);
        const acik = gunAcikMi(aktifSeviyeKodu, gunNo);
        const kazanilanYildiz = sevIlerleme.gunYildizlari[gunNo] || 0;

        let sinif = "kilitli";
        let daireIcerik = `<span style="position:absolute; top:-14px; background:#fff; border-radius:8px; padding:0 4px; font-size:0.8rem;">🔒</span>${gunNo}`;
        let daireStil = "background: radial-gradient(circle at 30% 30%, #90a4ae, #455a64); border-color: #cfd8dc; opacity: 0.85;";

        if (tamamlandi) {
            sinif = "tamam";
            daireIcerik = `${gunNo}`;
            daireStil = "";
        } else if (acik) {
            sinif = "acik";
            daireIcerik = `${gunNo}`;
            daireStil = "animation: nabiz 1.6s infinite;";
        }

        dugumlerHTML += `
            <div class="gun-dugumu ${sinif}" style="left:${pos.x}%; top:${pos.y}%;" onclick="gunAc(${gunNo})">
                <div class="gun-daire" style="${daireStil}">${daireIcerik}</div>
                <div class="gun-etiket">
                    ${gunNo}. Gün<br>
                    ${tamamlandi ? yildizIkonlariUret(kazanilanYildiz, "0.85rem") : (acik ? "▶ Açık" : "🔒 Kilitli")}
                </div>
            </div>
        `;
    }

    const finalAcik = sevIlerleme.tamamlananGunler.includes(23);
    yolNoktalari.push(`120 640`);
    dugumlerHTML += `
        <div class="gun-dugumu final-dugum" style="left: 12%; top: 84%; ${finalAcik ? "" : "filter: grayscale(0.7); opacity: 0.85;"}" onclick="finalSinaviniAc()">
            <div class="gun-daire">${finalAcik ? "🎆" : "🔒"}</div>
            <div class="gun-etiket">🎆 ${aktifSeviyeKodu} FİNAL</div>
        </div>
    `;

    // Noel Baba ve 2 Ren Geyiği Kızağı Konumu
    let baslangicPos = koord[0];
    let hedefPos = koord[0];

    if (kizakGecisBilgisi) {
        baslangicPos = koord[kizakGecisBilgisi.baslangicGun - 1] || koord[0];
        hedefPos = kizakGecisBilgisi.hedefGun <= 23
            ? koord[kizakGecisBilgisi.hedefGun - 1]
            : { x: 12, y: 84 };
    } else {
        // Mevcut en son açık günün üzerinde bekle
        let sonAcikGun = 1;
        for (let g = 23; g >= 1; g--) {
            if (gunAcikMi(aktifSeviyeKodu, g)) { sonAcikGun = g; break; }
        }
        baslangicPos = koord[sonAcikGun - 1];
        hedefPos = baslangicPos;
    }

    const svgPath = "M " + yolNoktalari.join(" L ");
    const toplamYildiz = Object.values(sevIlerleme.gunYildizlari).reduce((a, b) => a + b, 0);

    const adaArkaPlan = {
        A1: "radial-gradient(circle at 50% 25%, #64b5f6 0%, #1e88e5 50%, #0d47a1 100%)",
        A2: "radial-gradient(circle at 50% 25%, #4dd0e1 0%, #0097a7 50%, #006064 100%)",
        B1: "radial-gradient(circle at 50% 25%, #9575cd 0%, #5e35b1 50%, #311b92 100%)",
        B2: "radial-gradient(circle at 50% 25%, #f06292 0%, #c2185b 50%, #880e4f 100%)",
        C1: "radial-gradient(circle at 50% 25%, #ffb74d 0%, #ef6c00 50%, #bf360c 100%)"
    }[aktifSeviyeKodu];

    haritaEkrani.style.background = adaArkaPlan;

    haritaEkrani.innerHTML = `
        <div class="harita-ust-bar">
            <div class="hud-profil">🎅 Öğrenci • ${aktifSeviyeKodu}</div>
            <div class="hud-baslik-tabela">
                <h2>👑 ${seviyeObj.baslik}</h2>
                <span>❄️ Kış Macerası • 23 Gün + Final</span>
            </div>
            <div style="display:flex; gap:8px; align-items:center;">
                <div class="hud-yildiz">⭐ ${toplamYildiz} / 69 Yıldız</div>
                <button class="hud-geri-btn" onclick="anaSayfayaDon()">⬅ Seviyeler</button>
            </div>
        </div>

        <div class="ada-sahnesi" style="background: radial-gradient(circle at 50% 45%, #e8f5e9 0%, #a5d6a7 50%, #66bb6a 100%);">
            ${karTaneleriOlusturHTML()}

            <svg class="ada-yol-svg" viewBox="0 0 1000 760" preserveAspectRatio="none">
                <path d="${svgPath}" fill="none" stroke="#d7ccc8" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" />
                <path d="${svgPath}" fill="none" stroke="#ffffff" stroke-width="11" stroke-dasharray="12 12" stroke-linecap="round" stroke-linejoin="round" />
            </svg>

            <div class="ada-dekor dekor-ev">🏡</div>
            <div class="ada-dekor dekor-tabela">❄️ ${seviyeObj.adaAdi}</div>
            <div class="ada-dekor dekor-degirmen">🌬️</div>
            <div class="ada-dekor dekor-fener">🗼</div>
            <div class="ada-dekor dekor-pazar">🎪</div>
            <div class="ada-dekor dekor-kopru">🌉</div>
            <div class="ada-dekor dekor-kale">🏰</div>
            <div class="ada-dekor dekor-kale-etiket">🎆 ${aktifSeviyeKodu} Final Kalesi</div>

            <!-- 3D Noel Baba Kızağı -->
            <div id="noel-kizak" class="noel-kizak-3d" style="left:${baslangicPos.x}%; top:${baslangicPos.y}%;">
                ${noelKizak3DSVG()}
            </div>

            ${dugumlerHTML}
        </div>

        <div class="harita-alt-bar">
            🎅 Günü bitir, kar yağışı altında Noel Baba'nın kızağıyla bir sonraki güne uç!
        </div>
    `;

            // Noel Baba'ya yakınlaş, birlikte yeni güne git ve orada dur
    if (kizakGecisBilgisi) {
        const hedefGunNo = kizakGecisBilgisi.hedefGun;
        const adaEl = document.querySelector(".ada-sahnesi");
        const kizakEl = document.getElementById("noel-kizak");

        if (adaEl && kizakEl) {
            adaEl.style.transformOrigin = `${baslangicPos.x}% ${baslangicPos.y}%`;
            adaEl.style.transform = "scale(1.45)";

            setTimeout(() => {
                adaEl.style.transformOrigin = `${hedefPos.x}% ${hedefPos.y}%`;
                kizakEl.style.left = `${hedefPos.x}%`;
                kizakEl.style.top = `${hedefPos.y}%`;
            }, 450);

            setTimeout(() => {
                adaEl.style.transform = "scale(1)";
                const tumDugumler = document.querySelectorAll(".gun-dugumu");
                if (tumDugumler[hedefGunNo - 1]) {
                    tumDugumler[hedefGunNo - 1].classList.add("yeni-acilan-vurgu");
                }
            }, 3300);
        }
        kizakGecisBilgisi = null;
    }
}

// --- 3. EKRAN: GÜNLÜK 3 AŞAMALI SIRALI DERS AKIŞI ---
let seciliGunObj = null;
let gunlukAsamaYildizlari = { asama1: 0, asama2: 0, asama3: 0 };
let testKontrolEdildi = false;

function gunAc(gunNo) {
    if (!gunAcikMi(aktifSeviyeKodu, gunNo)) {
        alert(`🔒 ${aktifSeviyeKodu} - ${gunNo}. Gün henüz kilitli! Önce ${gunNo - 1}. Günü tamamlamalısın.`);
        return;
    }

    const seviyeObj = seviyeVerisiGetir(aktifSeviyeKodu);
    const gunObj = seviyeObj.gunler.find(g => g.gun === gunNo);
    if (!gunObj) return;

    seciliGunObj = gunObj; tumIlerleme.sonKonum = { seviye: aktifSeviyeKodu, gun: gunNo }; ilerlemeyiKaydet();
    testKontrolEdildi = false;
    gunlukAsamaYildizlari = { asama1: 0, asama2: 0, asama3: 0 };

    haritaEkrani.classList.add("gizli");
    dersEkrani.classList.remove("gizli");
    window.scrollTo(0, 0);
    asama1KelimeEzberCiz();
}

function asamaCubuguHTML(aktifNo) {
    return `
        <div class="asama-cubugu">
            <span class="asama-adim ${aktifNo === 1 ? "aktif" : ""}">
                1. Kelime Ezber ${yildizIkonlariUret(gunlukAsamaYildizlari.asama1, "1rem")}
            </span>
            <span class="asama-adim ${aktifNo === 2 ? "aktif" : ""}">
                2. Görselli Yazma Testi ${yildizIkonlariUret(gunlukAsamaYildizlari.asama2, "1rem")}
            </span>
            <span class="asama-adim ${aktifNo === 3 ? "aktif" : ""}">
                3. 7 Dk Hikaye Podcast ${yildizIkonlariUret(gunlukAsamaYildizlari.asama3, "1rem")}
            </span>
        </div>
    `;
}

function asama1KelimeEzberCiz() {
    podcastDurdur();
    let kartlarHTML = "";
    seciliGunObj.kelimeler.forEach(k => {
        kartlarHTML += `
            <div class="ezber-kart">
                <div class="ezber-sol">
                    <span class="ezber-gorsel">${k.img}</span>
                    <div>
                        <div class="ezber-ing">${k.en}</div>
                        <div class="ezber-tr">${k.tr}</div>
                    </div>
                </div>
                <button class="ses-btn" onclick="kelimeOku('${k.en.replace(/'/g, "\\'")}')" title="Dinle">🔊</button>
            </div>
        `;
    });

    dersEkrani.innerHTML = `
        <div class="ders-kapsayici">
            <div class="ders-ust-bar">
                <button class="hud-geri-btn" onclick="haritaAc()">⬅ Haritaya Dön</button>
                <div class="hud-yildiz">${aktifSeviyeKodu} • ${seciliGunObj.gun}. Gün (Adım 1 / 3)</div>
            </div>

            ${asamaCubuguHTML(1)}

            <div class="bolum-karti">
                <div class="bolum-baslik">
                    <h2>📚 ${aktifSeviyeKodu} - ${seciliGunObj.gun}. Gün: ${seciliGunObj.baslik}</h2>
                    <p>${seciliGunObj.turkce} — Yanındaki 🔊 tuşuna basarak dinle ve ezberle!</p>
                </div>
                <div class="kelime-listesi-izgara">${kartlarHTML}</div>
                <button class="ana-aksiyon-btn" onclick="asama1TamamlaVeTesteGec()">Ezberledim, Görsel Teste Geç ➔</button>
            </div>
        </div>
    `;
}

function asama1TamamlaVeTesteGec() {
    gunlukAsamaYildizlari.asama1 = 3;
    testKontrolEdildi = false;
    asama2GorselTestCiz();
}

function asama2GorselTestCiz() {
    window.scrollTo(0, 0);
    let testKartlariHTML = "";
    seciliGunObj.kelimeler.forEach((k, idx) => {
        testKartlariHTML += `
            <div class="gorsel-test-kart" id="test-kart-${idx}">
                <div class="buyuk-foto-kutu">
                    <span class="buyuk-emoji">${k.img}</span>
                    <span class="ipucu-tr">${k.tr}</span>
                </div>
                <input type="text" class="yazma-input" id="yazma-inp-${idx}" placeholder="İngilizcesini yaz..." autocomplete="off">
                <div class="geri-bildirim-metin" id="bildirim-${idx}"></div>
            </div>
        `;
    });

    dersEkrani.innerHTML = `
        <div class="ders-kapsayici">
            <div class="ders-ust-bar">
                <button class="hud-geri-btn" onclick="asama1KelimeEzberCiz()">⬅ Kelimelere Dön</button>
                <div class="hud-yildiz">${aktifSeviyeKodu} • ${seciliGunObj.gun}. Gün (Adım 2 / 3)</div>
            </div>

            <div id="asama-cubugu-kapsayici">${asamaCubuguHTML(2)}</div>

            <div class="bolum-karti">
                <div class="bolum-baslik">
                    <h2>🖼️ Görsellere Bak ve İngilizcesini Yaz</h2>
                    <div style="margin:8px 0;">${yildizIkonlariUret(gunlukAsamaYildizlari.asama2, "1.8rem")}</div>
                    <p>Hepsini yazıp kontrol et: %50 = 1 Yıldız • %75 = 2 Yıldız • %100 = 3 Yıldız!</p>
                </div>
                <div class="gorsel-test-izgara">${testKartlariHTML}</div>
                <div id="test-sonuc-alani"></div>
                <button id="kontrol-et-btn" class="ana-aksiyon-btn" onclick="gunlukTestiKontrolEt()">Hepsini Kontrol Et ✅</button>
                <button id="podcaste-gec-btn" class="ana-aksiyon-btn yesil gizli" onclick="asama3PodcastCiz()">7 Dk Hikaye Podcast'ine Geç 🎧 ➔</button>
            </div>
        </div>
    `;
}

function gunlukTestiKontrolEt() {
    let dogruSayisi = 0;
    const toplam = seciliGunObj.kelimeler.length;

    seciliGunObj.kelimeler.forEach((k, idx) => {
        const girilen = document.getElementById(`yazma-inp-${idx}`).value.trim().toLowerCase();
        const beklenen = k.en.trim().toLowerCase();
        const kart = document.getElementById(`test-kart-${idx}`);
        const bildirim = document.getElementById(`bildirim-${idx}`);

        kart.classList.remove("dogru", "yanlis");
        if (girilen === beklenen) {
            dogruSayisi++;
            kart.classList.add("dogru");
            bildirim.style.color = "#2e7d32";
            bildirim.textContent = "✔ Doğru!";
        } else {
            kart.classList.add("yanlis");
            bildirim.style.color = "#c62828";
            bildirim.textContent = `✘ Doğrusu: ${k.en}`;
        }
    });

    testKontrolEdildi = true;
    const kazanilanYildiz = yildizSayisiHesapla(dogruSayisi, toplam);
    gunlukAsamaYildizlari.asama2 = kazanilanYildiz;

    const sevIlerleme = tumIlerleme[aktifSeviyeKodu];
    const oncekiEnYuksek = sevIlerleme.gunYildizlari[seciliGunObj.gun] || 0;
    if (kazanilanYildiz > oncekiEnYuksek) {
        sevIlerleme.gunYildizlari[seciliGunObj.gun] = kazanilanYildiz;
        ilerlemeyiKaydet();
    }

    document.getElementById("asama-cubugu-kapsayici").innerHTML = asamaCubuguHTML(2);

    const mesajlar = {
        0: "Yarısından azını bildin, bu aşamada yıldız kazanamadın.",
        1: "En az yarısını bildin ve 1 Yıldız kazandın!",
        2: "%75 ve üzeri başarıyla 2 Yıldız kazandın!",
        3: "Mükemmel! Hepsini doğru bildin ve 3 Yıldız kazandın!"
    };

    const sonucAlani = document.getElementById("test-sonuc-alani");
    sonucAlani.innerHTML = `
        <div class="sonuc-ozet-kutu" style="text-align:center;">
            <div style="margin-bottom:8px;">${yildizIkonlariUret(kazanilanYildiz, "2.6rem")}</div>
            <h3>Sonuç: ${toplam} kelimeden ${dogruSayisi} doğru! (${kazanilanYildiz} / 3 Yıldız)</h3>
            <p style="margin-top:6px; font-weight:700; color:#1b5e20;">${mesajlar[kazanilanYildiz]}</p>
        </div>
    `;
    document.getElementById("podcaste-gec-btn").classList.remove("gizli");
    sonucAlani.scrollIntoView({ behavior: "smooth" });
}

function asama3PodcastCiz() {
    if (!testKontrolEdildi) {
        alert("Önce Görselli Yazma Testini doldurup 'Hepsini Kontrol Et' butonuna basmalısın!");
        return;
    }
    window.scrollTo(0, 0);
    podcastDurdur();
    podcastCumleler = yediDakikalikPodcastUret(seciliGunObj, aktifSeviyeKodu);

    let altyaziHTML = "";
    podcastCumleler.forEach((c, i) => {
        altyaziHTML += `
            <div class="cumle-satiri" id="cumle-${i}">
                <div class="cumle-ing">${c.en}</div>
                <div class="cumle-tr">${c.tr}</div>
            </div>
        `;
    });

    dersEkrani.innerHTML = `
        <div class="ders-kapsayici">
            <div class="ders-ust-bar">
                <button class="hud-geri-btn" onclick="asama2GorselTestCiz()">⬅ Teste Dön</button>
                <div class="hud-yildiz">${aktifSeviyeKodu} • ${seciliGunObj.gun}. Gün (Adım 3 / 3)</div>
            </div>

            ${asamaCubuguHTML(3)}

            <div class="bolum-karti">
                <div class="bolum-baslik">
                    <h2>🎧 7 Dakikalık ${aktifSeviyeKodu} Hikaye Podcast'i</h2>
                    <p>Bugünün kelimeleri + önceki günün kelimeleri tek hikayede! Duraklat (⏸) tuşu üçgene (▶) döner.</p>
                </div>

                <div class="podcast-kontrol-panel">
                    <div>
                        <strong>🎙️ ${seciliGunObj.baslik}</strong>
                        <div style="font-size:0.85rem; color:#ffe082;">Süre: ~7 Dakika • Özgün Koç Hikayesi</div>
                    </div>
                    <div class="podcast-butonlar">
                        <button class="pod-btn pod-baslat" onclick="podcastBaslat()">▶ Başlat</button>
                        <button id="btn-pod-toggle" class="pod-btn pod-duraklat" onclick="podcastDuraklatAkilli()">⏸ Duraklat</button>
                        <button class="pod-btn pod-durdur" onclick="podcastDurdur()">⏹ Başa Dön</button>
                    </div>
                </div>

                <div class="altyazi-akisi">${altyaziHTML}</div>

                <button class="ana-aksiyon-btn yesil" onclick="gunuTamamla()">
                    ${seciliGunObj.gun}. Günü Bitir ve Noel Baba Kızağıyla İlerle 🦌🛷🎅
                </button>
            </div>
        </div>
    `;
}

function gunuTamamla() {
    podcastDurdur();
    const sevIlerleme = tumIlerleme[aktifSeviyeKodu];
    if (!sevIlerleme.tamamlananGunler.includes(seciliGunObj.gun)) {
        sevIlerleme.tamamlananGunler.push(seciliGunObj.gun);
    }
    if (sevIlerleme.gunYildizlari[seciliGunObj.gun] === undefined) {
        sevIlerleme.gunYildizlari[seciliGunObj.gun] = gunlukAsamaYildizlari.asama2;
    }
    ilerlemeyiKaydet();

    // Noel Baba kızağı için başlangıç ve hedef gün bilgisini ayarla
    tumIlerleme.sonKonum = { seviye: aktifSeviyeKodu, gun: Math.min(23, seciliGunObj.gun + 1) }; ilerlemeyiKaydet(); kizakGecisBilgisi = {
        baslangicGun: seciliGunObj.gun,
        hedefGun: seciliGunObj.gun + 1
    };
    haritaAc();
}

// --- 4. EKRAN: SEVİYE SONU BÜYÜK FİNAL SINAVI ---
function finalSinaviniAc() {
    const sevIlerleme = tumIlerleme[aktifSeviyeKodu];
    if (!sevIlerleme.tamamlananGunler.includes(23)) {
        alert(`🔒 Havai Fişekli ${aktifSeviyeKodu} Final Günü henüz kilitli! Önce 1'den 23'e kadar tüm günleri sırayla tamamlamalısın.`);
        return;
    }

    const seviyeObj = seviyeVerisiGetir(aktifSeviyeKodu);
    const finalObj = seviyeObj.finalSinavi;
    if (!finalObj) return;

    podcastDurdur();
    haritaEkrani.classList.add("gizli");
    dersEkrani.classList.add("gizli");
    finalEkrani.classList.remove("gizli");
    window.scrollTo(0, 0);

    let kelime50HTML = "";
    finalObj.kelimeler50.forEach((k, idx) => {
        kelime50HTML += `
            <div class="gorsel-test-kart" id="final-kart-${idx}">
                <div class="buyuk-foto-kutu">
                    <span class="buyuk-emoji">${k.img}</span>
                    <span class="ipucu-tr">${k.tr}</span>
                </div>
                <input type="text" class="yazma-input" id="final-inp-${idx}" placeholder="İngilizcesi..." autocomplete="off">
                <div class="geri-bildirim-metin" id="final-bildirim-${idx}"></div>
            </div>
        `;
    });

    podcastCumleler = onDakikalikFinalPodcastUret(finalObj, aktifSeviyeKodu);
    let finalPodcastHTML = "";
    podcastCumleler.forEach((c, i) => {
        finalPodcastHTML += `
            <div class="cumle-satiri" id="cumle-${i}">
                <div class="cumle-ing">${c.en}</div>
                <div class="cumle-tr">${c.tr}</div>
            </div>
        `;
    });

    let podSoruHTML = "";
    finalObj.podcastSorulari.forEach((s, sIdx) => {
        let secHTML = s.secenekler.map((sec, oIdx) => `
            <label class="secenek-label">
                <input type="radio" name="pod-soru-${sIdx}" value="${oIdx}"> ${sec}
            </label>
        `).join("");
        podSoruHTML += `<div class="soru-kart" id="pod-soru-kart-${sIdx}"><p>${s.soru}</p>${secHTML}<div id="pod-soru-sonuc-${sIdx}" class="geri-bildirim-metin"></div></div>`;
    });

    let okumaSoruHTML = "";
    finalObj.okumaSorulari.forEach((s, sIdx) => {
        let secHTML = s.secenekler.map((sec, oIdx) => `
            <label class="secenek-label">
                <input type="radio" name="okuma-soru-${sIdx}" value="${oIdx}"> ${sec}
            </label>
        `).join("");
        okumaSoruHTML += `<div class="soru-kart" id="okuma-soru-kart-${sIdx}"><p>${s.soru}</p>${secHTML}<div id="okuma-soru-sonuc-${sIdx}" class="geri-bildirim-metin"></div></div>`;
    });

    finalEkrani.innerHTML = `
        <div class="ders-kapsayici">
            <div class="ders-ust-bar">
                <button class="hud-geri-btn" onclick="haritaAc()">⬅ Haritaya Dön</button>
                <div class="hud-yildiz">🎆 ${aktifSeviyeKodu} Büyük Final Sınavı</div>
            </div>

            <div class="bolum-karti">
                <div class="bolum-baslik">
                    <h2>1️⃣ Bölüm: 50 Temel ${aktifSeviyeKodu} Kelimesi</h2>
                    <p>Görsellere bakarak en önemli 50 kelimenin İngilizcesini yaz.</p>
                </div>
                <div class="gorsel-test-izgara">${kelime50HTML}</div>
            </div>

            <div class="bolum-karti">
                <div class="bolum-baslik">
                    <h2>2️⃣ Bölüm: 10 Dakikalık ${aktifSeviyeKodu} Final Podcast & Sorular</h2>
                    <p>50 kelimenin geçtiği hikayeyi dinle ve aşağıdaki 5 soruyu cevapla.</p>
                </div>
                <div class="podcast-kontrol-panel">
                    <div>
                        <strong>🎙️ ${aktifSeviyeKodu} Final Hikayesi (10 Dakika)</strong>
                        <div style="font-size:0.85rem; color:#ffe082;">50 Temel Kelime Dahil</div>
                    </div>
                    <div class="podcast-butonlar">
                        <button class="pod-btn pod-baslat" onclick="podcastBaslat()">▶ Başlat</button>
                        <button id="btn-pod-toggle" class="pod-btn pod-duraklat" onclick="podcastDuraklatAkilli()">⏸ Duraklat</button>
                        <button class="pod-btn pod-durdur" onclick="podcastDurdur()">⏹ Başa Dön</button>
                    </div>
                </div>
                <div class="altyazi-akisi" style="margin-bottom:18px;">${finalPodcastHTML}</div>
                ${podSoruHTML}
            </div>

            <div class="bolum-karti">
                <div class="bolum-baslik">
                    <h2>3️⃣ Bölüm: Okuma Parçası</h2>
                    <p>Paragrafı dikkatlice oku ve soruları cevapla.</p>
                </div>
                <div class="okuma-paragrafi">${finalObj.okumaParagrafi}</div>
                ${okumaSoruHTML}
            </div>

            <div class="bolum-karti">
                <button class="ana-aksiyon-btn" onclick="finalSinaviniBitir()">🏁 Sınavı Bitir ve Puanımı Gör</button>
                <div id="final-sonuc-raporu"></div>
            </div>
        </div>
    `;
}

function finalSinaviniBitir() {
    podcastDurdur();
    const seviyeObj = seviyeVerisiGetir(aktifSeviyeKodu);
    const finalObj = seviyeObj.finalSinavi;

    let dogruKelime = 0;
    let yanlisListesi = [];

    finalObj.kelimeler50.forEach((k, idx) => {
        const girilen = document.getElementById(`final-inp-${idx}`).value.trim().toLowerCase();
        const beklenen = k.en.trim().toLowerCase();
        const kart = document.getElementById(`final-kart-${idx}`);
        const bildirim = document.getElementById(`final-bildirim-${idx}`);
        kart.classList.remove("dogru", "yanlis");

        if (girilen === beklenen) {
            dogruKelime++;
            kart.classList.add("dogru");
            bildirim.style.color = "#2e7d32";
            bildirim.textContent = "✔ Doğru";
        } else {
            kart.classList.add("yanlis");
            bildirim.style.color = "#c62828";
            bildirim.textContent = `✘ Doğrusu: ${k.en}`;
            yanlisListesi.push(`Kelime (${k.tr}): Senin cevabın "${girilen || "Boş"}" → Doğrusu: <strong>${k.en}</strong>`);
        }
    });

    let dogruPod = 0;
    finalObj.podcastSorulari.forEach((s, sIdx) => {
        const secilen = document.querySelector(`input[name="pod-soru-${sIdx}"]:checked`);
        const sonucDiv = document.getElementById(`pod-soru-sonuc-${sIdx}`);
        if (secilen && Number(secilen.value) === s.dogruIndex) {
            dogruPod++;
            sonucDiv.style.color = "#2e7d32";
            sonucDiv.textContent = "✔ Doğru!";
        } else {
            sonucDiv.style.color = "#c62828";
            sonucDiv.textContent = `✘ Doğrusu: ${s.secenekler[s.dogruIndex]}`;
            yanlisListesi.push(`Podcast Soru ${sIdx + 1} → Doğrusu: <strong>${s.secenekler[s.dogruIndex]}</strong>`);
        }
    });

    let dogruOkuma = 0;
    finalObj.okumaSorulari.forEach((s, sIdx) => {
        const secilen = document.querySelector(`input[name="okuma-soru-${sIdx}"]:checked`);
        const sonucDiv = document.getElementById(`okuma-soru-sonuc-${sIdx}`);
        if (secilen && Number(secilen.value) === s.dogruIndex) {
            dogruOkuma++;
            sonucDiv.style.color = "#2e7d32";
            sonucDiv.textContent = "✔ Doğru!";
        } else {
            sonucDiv.style.color = "#c62828";
            sonucDiv.textContent = `✘ Doğrusu: ${s.secenekler[s.dogruIndex]}`;
            yanlisListesi.push(`Okuma Soru ${sIdx + 1} → Doğrusu: <strong>${s.secenekler[s.dogruIndex]}</strong>`);
        }
    });

    const toplamPuan = Math.round(dogruKelime + (dogruPod * 5) + (dogruOkuma * 6.25));
    const finalYildizi = yildizSayisiHesapla(toplamPuan, 100);
    const gectiMi = toplamPuan >= 50;

    if (gectiMi) {
        tumIlerleme[aktifSeviyeKodu].finalGecti = true;
        ilerlemeyiKaydet();
        havaiFisekBaslat();
    }

    const raporDiv = document.getElementById("final-sonuc-raporu");
    raporDiv.innerHTML = `
        <div class="sonuc-ozet-kutu" style="border-color: ${gectiMi ? "#2e7d32" : "#c62828"};">
            <div style="text-align:center; margin-bottom:8px;">${yildizIkonlariUret(finalYildizi, "3rem")}</div>
            <h2 style="font-size:2rem; color:${gectiMi ? "#1b5e20" : "#b71c1c"}; text-align:center;">
                ${gectiMi ? `🎆 TEBRİKLER! ${aktifSeviyeKodu} SEVİYESİNİ GEÇTİN!` : "😔 50 Puan Altında Kaldın"}
            </h2>
            <p style="font-size:1.4rem; font-weight:900; text-align:center; margin:10px 0;">
                Toplam Puanın: ${toplamPuan} / 100 (${finalYildizi} / 3 Yıldız)
            </p>
            <p style="text-align:center; font-weight:700; margin-bottom:16px;">
                ${gectiMi ? `🎉 Havai fişekler senin için patlıyor! ${seviyeObj.sonrakiSeviye} seviyesine hazırsın!` : "Geçmek için en az 50 puan almalısın. Yanlışlarını inceleyip tekrar dene!"}
            </p>
            ${yanlisListesi.length > 0 ? `
                <div style="background:white; padding:14px; border-radius:16px; border:2px solid #ffcdd2;">
                    <h4 style="color:#c62828; margin-bottom:8px;">Yanlışların ve Doğru Cevapları:</h4>
                    <ul style="padding-left:20px; line-height:1.6;">
                        ${yanlisListesi.map(y => `<li>${y}</li>`).join("")}
                    </ul>
                </div>
            ` : `<p style="text-align:center; color:#2e7d32; font-weight:800;">Mükemmel! Hiç yanlışın yok! 🌟</p>`}
            <button class="ana-aksiyon-btn yesil" onclick="anaSayfayaDon()">Ana Sayfaya Dön 🏠</button>
        </div>
    `;
    raporDiv.scrollIntoView({ behavior: "smooth" });
}

function havaiFisekBaslat() {
    const canvas = document.getElementById("havai-fisek-canvas");
    canvas.classList.remove("gizli");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let parcaciklar = [];
    const renkler = ["#ff1744", "#ffea00", "#00e676", "#00b0ff", "#d500f9", "#ff9100"];

    function patlamaOlustur() {
        const x = Math.random() * canvas.width;
        const y = Math.random() * (canvas.height * 0.55);
        const renk = renkler[Math.floor(Math.random() * renkler.length)];
        for (let i = 0; i < 45; i++) {
            const aci = (Math.PI * 2 * i) / 45;
            const hiz = 2 + Math.random() * 5;
            parcaciklar.push({ x, y, vx: Math.cos(aci) * hiz, vy: Math.sin(aci) * hiz, alpha: 1, renk });
        }
    }

    let sayac = 0;
    const interval = setInterval(() => {
        patlamaOlustur();
        sayac++;
        if (sayac > 12) clearInterval(interval);
    }, 450);

    function ciz() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        parcaciklar.forEach((p, idx) => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.06;
            p.alpha -= 0.015;
            if (p.alpha <= 0) parcaciklar.splice(idx, 1);
            else {
                ctx.globalAlpha = p.alpha;
                ctx.fillStyle = p.renk;
                ctx.beginPath();
                ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
                ctx.fill();
            }
        });
        if (parcaciklar.length > 0 || sayac <= 12) requestAnimationFrame(ciz);
        else canvas.classList.add("gizli");
    }
    ciz();
}

function anaSayfayaDon() {
    podcastDurdur();
    haritaEkrani.classList.add("gizli");
    dersEkrani.classList.add("gizli");
    finalEkrani.classList.add("gizli");
    anaEkran.classList.remove("gizli");
    dogaArkaplan.classList.remove("gizli");
    kaldiginYerKartiniGuncelle(); anaSayfaCiz();
}

window.addEventListener("resize", () => {
    if (!haritaEkrani.classList.contains("gizli")) haritaAc();
});

kaldiginYerKartiniGuncelle(); anaSayfaCiz();


if (aktifKullaniciAdi && hesaplariGetir()[aktifKullaniciAdi]) {
    oturumAc(aktifKullaniciAdi);
} else {
    girisEkrani.classList.remove("gizli");
    anaEkran.classList.add("gizli");
    kayitliHesaplariListele();
}






// Çift dilli podcast ekranı oluşturucu
function podcastCiftDilliYukle(seviyeKodu, gunNo) {
    const veri = seviyePodcastGetir(seviyeKodu, gunNo);
    const baslikEl = document.getElementById("podcast-baslik") || document.querySelector(".podcast-baslik");
    if (baslikEl) baslikEl.textContent = veri.baslik;

    const metinAlani = document.getElementById("podcast-metin-alani") || document.getElementById("podcast-transkript");
    if (!metinAlani) return veri;

    metinAlani.innerHTML = "";
    veri.cumleler.forEach((satir, idx) => {
        const kutu = document.createElement("div");
        kutu.className = "podcast-cumle-kutu";
        kutu.dataset.index = idx;

        const enDiv = document.createElement("div");
        enDiv.className = "podcast-satir-en";
        // Kelimelere tıklanabilirlik korunsun
        enDiv.innerHTML = satir.en.split(" ").map(k => '<span class="tiklanabilir-kelime" onclick="kelimeAnlamiGoster(this)">' + k + '</span>').join(" ");

        const trDiv = document.createElement("div");
        trDiv.className = "podcast-satir-tr";
        trDiv.textContent = satir.tr;

        kutu.appendChild(enDiv);
        kutu.appendChild(trDiv);
        metinAlani.appendChild(kutu);
    });
    return veri;
}