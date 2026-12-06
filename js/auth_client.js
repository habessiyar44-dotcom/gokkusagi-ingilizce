const API_BASE = window.location.origin.startsWith("http") ? window.location.origin : "http://localhost:8090";
let authToken = localStorage.getItem("gokkusagi_jwt_token") || null;
let seciliKayitYontemi = null;
let aktifFirebaseIdToken = null;

const FIREBASE_CONFIG = {
    apiKey: "",
    authDomain: "BURAYA_AUTH_DOMAIN_YAPISTIR",
    projectId: "BURAYA_PROJECT_ID_YAPISTIR"
};

let firebaseHazir = false;
if (FIREBASE_CONFIG.apiKey && typeof firebase !== "undefined") {
    try {
        firebase.initializeApp(FIREBASE_CONFIG);
        firebaseHazir = true;
    } catch (e) {
        console.error("Firebase baslatma hatasi:", e);
    }
}

async function sosyalPlatformSec(yontem) {
    seciliKayitYontemi = yontem;
    aktifFirebaseIdToken = null;
    document.getElementById("auth-mesaj").classList.add("gizli");
    document.getElementById("kayit-detay-alani").classList.remove("gizli");

    const baslik = document.getElementById("kayit-yontem-baslik");
    const sosyalAlan = document.getElementById("sosyal-kayit-alanlari");
    const telAlan = document.getElementById("telefon-kayit-alanlari");

    if (yontem === "google" || yontem === "facebook") {
        telAlan.classList.add("gizli");
        sosyalAlan.classList.remove("gizli");
        baslik.innerHTML = yontem === "google"
            ? '<span style="color:#ea4335;">G</span> Google Hesabı ile Devam Et'
            : '<span style="color:#1877f2;">f</span> Facebook Hesabı ile Devam Et';

        if (firebaseHazir) {
            try {
                const provider = yontem === "google"
                    ? new firebase.auth.GoogleAuthProvider()
                    : new firebase.auth.FacebookAuthProvider();
                provider.setCustomParameters({ prompt: "select_account" });
                const result = await firebase.auth().signInWithPopup(provider);
                aktifFirebaseIdToken = await result.user.getIdToken();
                document.getElementById("kayit-sosyal-email").value = result.user.email || "";
                document.getElementById("kayit-sosyal-email").readOnly = true;
                document.getElementById("kayit-sosyal-isim").value = result.user.displayName || "";
                document.getElementById("kayit-sosyal-sifre").focus();
                authMesajGoster("✅ Google hesabın seçildi! Şimdi sadece 6 rakamlı şifre belirleyip 'Hesabı Oluştur'a bas.");
            } catch (err) {
                console.error("OAuth Hatasi:", err);
                authMesajGoster("Google Giriş Hatası (" + (err.code || "hata") + "): " + err.message);
            }
        } else {
            document.getElementById("kayit-sosyal-email").readOnly = false;
            document.getElementById("kayit-sosyal-email").placeholder = yontem === "google"
                ? "Gmail Adresin (Örn: melikcan@gmail.com)"
                : "Facebook E-posta Adresin";
            authMesajGoster("ℹ️ Firebase anahtarı henüz boş olduğu için manuel mod açık. E-posta, ad ve 6 rakamlı şifre girerek devam edebilirsin.");
        }
    } else if (yontem === "phone") {
        sosyalAlan.classList.add("gizli");
        telAlan.classList.remove("gizli");
        baslik.innerHTML = "📱 Telefon Numarası ile Yeni Hesap";
    }
}

async function telefonKoduGonder() {
    const phone = document.getElementById("kayit-telefon").value.trim();
    if (!phone) {
        authMesajGoster("Lütfen telefon numaranızı girin.");
        return;
    }
    try {
        const res = await fetch(API_BASE + "/api/auth/phone/send-code", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ phone })
        });
        const data = await res.json();
        if (!res.ok) {
            authMesajGoster(data.detail || "Kod gönderilemedi.");
            return;
        }
        document.getElementById("auth-mesaj").classList.add("gizli");
        const bilgi = document.getElementById("sms-bilgi-kutusu");
        bilgi.classList.remove("gizli");
        bilgi.textContent = "📩 Doğrulama Kodu Gönderildi! (Test Kodu: " + data.demo_code + ")";
    } catch (e) {
        authMesajGoster("Sunucuya bağlanılamadı!");
    }
}

async function dogrulanmisKayitTamamla() {
    if (!seciliKayitYontemi) return;

    if (seciliKayitYontemi === "phone") {
        const phone = document.getElementById("kayit-telefon").value.trim();
        const code = document.getElementById("kayit-sms-kod").value.trim();
        const username = document.getElementById("kayit-tel-isim").value.trim();
        const password = document.getElementById("kayit-tel-sifre").value.trim();

        if (!/^\d{6}$/.test(password)) {
            authMesajGoster("Şifre sadece 6 rakamdan oluşmalıdır! (Örn: 123456)");
            return;
        }
        try {
            const res = await fetch(API_BASE + "/api/auth/phone/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ phone, code, username, password, avatar: seciliAvatar })
            });
            const data = await res.json();
            if (!res.ok) {
                authMesajGoster(data.detail || "Kayıt tamamlanamadı.");
                return;
            }
            backendOturumBaslat(data);
        } catch (e) {
            authMesajGoster("Sunucuya bağlanılamadı!");
        }
    } else {
        const email = document.getElementById("kayit-sosyal-email").value.trim();
        const username = document.getElementById("kayit-sosyal-isim").value.trim();
        const password = document.getElementById("kayit-sosyal-sifre").value.trim();

        if (!/^\d{6}$/.test(password)) {
            authMesajGoster("Şifre sadece 6 rakamdan oluşmalıdır! (Örn: 123456)");
            return;
        }
        try {
            const res = await fetch(API_BASE + "/api/auth/social", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    provider: seciliKayitYontemi,
                    firebase_id_token: aktifFirebaseIdToken,
                    email,
                    username,
                    password,
                    avatar: seciliAvatar
                })
            });
            const data = await res.json();
            if (!res.ok) {
                authMesajGoster(data.detail || "Hesap oluşturulamadı.");
                return;
            }
            backendOturumBaslat(data);
        } catch (e) {
            authMesajGoster("Sunucuya bağlanılamadı!");
        }
    }
}

kullaniciGirisYap = async function(e) {
    e.preventDefault();
    const username = document.getElementById("giris-kadi").value.trim();
    const password = document.getElementById("giris-sifre").value.trim();

    if (!/^\d{6}$/.test(password)) {
        authMesajGoster("Şifre sadece 6 rakamdan oluşmalıdır!");
        return;
    }

    try {
        const res = await fetch(API_BASE + "/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password })
        });
        const data = await res.json();
        if (!res.ok) {
            authMesajGoster(data.detail || "Giriş başarısız.");
            return;
        }
        backendOturumBaslat(data);
    } catch (err) {
        authMesajGoster("Sunucuya bağlanılamadı!");
    }
};

function backendOturumBaslat(data) {
    authToken = data.token;
    localStorage.setItem("gokkusagi_jwt_token", authToken);
    aktifKullaniciAdi = data.user.username;
    tumIlerleme = data.progress || varsayilanIlerlemeOlustur();

    girisEkrani.classList.add("gizli");
    anaEkran.classList.remove("gizli");
    dogaArkaplan.classList.remove("gizli");

    const rozetler = {
        google: "🔴 " + data.user.username + " (Google)",
        facebook: "🔵 " + data.user.username + " (Facebook)",
        phone: "📱 " + data.user.username
    };
    document.getElementById("aktif-kullanici-rozet").textContent = rozetler[data.user.provider] || (data.user.avatar + " " + data.user.username);

    kaldiginYerKartiniGuncelle();
    anaSayfaCiz();
}

ilerlemeyiKaydet = async function() {
    if (!authToken) return;
    try {
        await fetch(API_BASE + "/api/progress", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + authToken
            },
            body: JSON.stringify({ progress: tumIlerleme })
        });
    } catch (e) {}
};

kullaniciCikisYap = function() {
    podcastDurdur();
    authToken = null;
    aktifKullaniciAdi = null;
    localStorage.removeItem("gokkusagi_jwt_token");
    haritaEkrani.classList.add("gizli");
    dersEkrani.classList.add("gizli");
    finalEkrani.classList.add("gizli");
    anaEkran.classList.add("gizli");
    dogaArkaplan.classList.remove("gizli");
    girisEkrani.classList.remove("gizli");
};

(async function oturumKontrolEt() {
    if (!authToken) return;
    try {
        const res = await fetch(API_BASE + "/api/me", {
            headers: { "Authorization": "Bearer " + authToken }
        });
        if (res.ok) {
            const data = await res.json();
            backendOturumBaslat({ token: authToken, user: data.user, progress: data.progress });
        } else {
            kullaniciCikisYap();
        }
    } catch (e) {}
})();