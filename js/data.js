const SEVIYELER = [
    {
        id: "A1",
        kod: "A1",
        etiket: "Başlangıç Seviyesi",
        ikon: "🌱",
        renkSinifi: "renk-a1",
        aktifMi: true,
        toplamGun: 23
    },
    { id: "A2", kod: "A2", etiket: "Temel İletişim (Yakında)", ikon: "🌿", renkSinifi: "renk-a2", aktifMi: false, toplamGun: 23 },
    { id: "B1", kod: "B1", etiket: "Orta Seviye Macera (Yakında)", ikon: "🌳", renkSinifi: "renk-b1", aktifMi: false, toplamGun: 23 },
    { id: "B2", kod: "B2", etiket: "İleri Orta Seviye (Yakında)", ikon: "🌈", renkSinifi: "renk-b2", aktifMi: false, toplamGun: 23 },
    { id: "C1", kod: "C1", etiket: "Ustalık Seviyesi (Yakında)", ikon: "🦋", renkSinifi: "renk-c1", aktifMi: false, toplamGun: 23 }
];

// PC (Yatay Ada Yolu) için 23 gün koordinatları (%)
const PC_KOORDINATLAR = [
    { x: 17, y: 15 }, { x: 31, y: 16 }, { x: 45, y: 14 }, { x: 59, y: 12 }, { x: 74, y: 14 }, { x: 87, y: 20 },
    { x: 88, y: 35 }, { x: 73, y: 37 }, { x: 58, y: 35 }, { x: 43, y: 37 }, { x: 28, y: 36 }, { x: 15, y: 42 },
    { x: 16, y: 57 }, { x: 31, y: 59 }, { x: 46, y: 57 }, { x: 61, y: 59 }, { x: 76, y: 57 }, { x: 88, y: 64 },
    { x: 82, y: 79 }, { x: 67, y: 81 }, { x: 52, y: 80 }, { x: 37, y: 82 }, { x: 23, y: 83 }
];

// Telefon (Dikey Ada Yolu) için 23 gün koordinatları (%)
const MOBIL_KOORDINATLAR = [
    { x: 32, y: 9 },  { x: 68, y: 13 }, { x: 32, y: 17 }, { x: 68, y: 21 }, { x: 32, y: 25 },
    { x: 68, y: 29 }, { x: 32, y: 33 }, { x: 68, y: 37 }, { x: 32, y: 41 }, { x: 68, y: 45 },
    { x: 32, y: 49 }, { x: 68, y: 53 }, { x: 32, y: 57 }, { x: 68, y: 61 }, { x: 32, y: 65 },
    { x: 68, y: 69 }, { x: 32, y: 73 }, { x: 68, y: 77 }, { x: 32, y: 81 }, { x: 68, y: 85 },
    { x: 32, y: 89 }, { x: 65, y: 93 }, { x: 45, y: 96.5 }
];


// ==========================================
// SEVİYEYE ÖZEL ÇİFT DİLLİ (EN + TR) PODCASTLER
// ==========================================
const SEVIYE_PODCASTLERI = {
    "A1": [
        {
            baslik: "A1 - My Morning Routine (Sabah Rutinim)",
            cumleler: [
                { en: "Hello! My name is Leo.", tr: "Merhaba! Benim adım Leo." },
                { en: "I wake up at seven o'clock every morning.", tr: "Her sabah saat yedide uyanırım." },
                { en: "I wash my face and brush my teeth.", tr: "Yüzümü yıkarım ve dişlerimi fırçalarım." },
                { en: "Then, I eat bread, cheese, and an egg for breakfast.", tr: "Sonra kahvaltıda ekmek, peynir ve bir yumurta yerim." },
                { en: "I drink a glass of warm milk.", tr: "Bir bardak ılık süt içerim." },
                { en: "I take my blue bag and walk to school.", tr: "Mavi çantamı alırım ve okula yürürüm." },
                { en: "The sun is bright and I feel very happy.", tr: "Güneş parlak ve kendimi çok mutlu hissediyorum." }
            ]
        },
        {
            baslik: "A1 - My Little Cat (Küçük Kedim)",
            cumleler: [
                { en: "I have a small white cat.", tr: "Küçük beyaz bir kedim var." },
                { en: "Her name is Luna.", tr: "Onun adı Luna." },
                { en: "Luna likes to sleep on my warm bed.", tr: "Luna benim sıcak yatağımda uyumayı sever." },
                { en: "She drinks water from a green bowl.", tr: "Yeşil bir kaseden su içer." },
                { en: "In the afternoon, we play with a red ball.", tr: "Öğleden sonra kırmızı bir topla oynarız." },
                { en: "She runs fast and jumps high.", tr: "Hızlı koşar ve yükseğe zıplar." }
            ]
        }
    ],
    "A2": [
        {
            baslik: "A2 - A Trip to the Weekend Market (Hafta Sonu Pazarı Gezisi)",
            cumleler: [
                { en: "Last Saturday, I went to the open market with my grandmother.", tr: "Geçen Cumartesi büyükannemle açık pazara gittim." },
                { en: "The market was crowded and full of colorful fruits.", tr: "Pazar kalabalıktı ve renkli meyvelerle doluydu." },
                { en: "First, we bought fresh apples, bananas, and sweet strawberries.", tr: "İlk olarak taze elmalar, muzlar ve tatlı çilekler aldık." },
                { en: "Then, my grandmother chose some tomatoes and green peppers for dinner.", tr: "Sonra büyükannem akşam yemeği için biraz domates ve yeşil biber seçti." },
                { en: "Before we went home, we drank fresh orange juice at a small cafe.", tr: "Eve gitmeden önce küçük bir kafede taze portakal suyu içtik." },
                { en: "It was a tiring day, but we enjoyed every minute of it.", tr: "Yorucu bir gündü ama her dakikasından keyif aldık." }
            ]
        }
    ],
    "B1": [
        {
            baslik: "B1 - Learning a New Skill (Yeni Bir Beceri Öğrenmek)",
            cumleler: [
                { en: "Learning a foreign language requires patience and daily practice.", tr: "Yabancı bir dil öğrenmek sabır ve günlük pratik gerektirir." },
                { en: "At first, remembering new words can feel difficult and slow.", tr: "Başlangıçta yeni kelimeleri hatırlamak zor ve yavaş hissettirebilir." },
                { en: "However, listening to short stories every day helps your brain adapt naturally.", tr: "Ancak her gün kısa hikayeler dinlemek beyninizin doğal olarak uyum sağlamasına yardımcı olur." },
                { en: "Even if you make mistakes, you should never give up speaking.", tr: "Hata yapsanız bile konuşmaktan asla vazgeçmemelisiniz." },
                { en: "Over time, sentences that once seemed complicated become completely clear.", tr: "Zamanla bir zamanlar karmaşık görünen cümleler tamamen anlaşılır hale gelir." }
            ]
        }
    ],
    "B2": [
        {
            baslik: "B2 - The Impact of Digital Habits (Dijital Alışkanlıkların Etkisi)",
            cumleler: [
                { en: "Modern technology has transformed how we communicate and access information.", tr: "Modern teknoloji iletişim kurma ve bilgiye erişme biçimimizi kökten değiştirdi." },
                { en: "While smartphones offer instant connectivity, constant notifications can fragment our attention.", tr: "Akıllı telefonlar anında bağlantı sunsa da sürekli bildirimler dikkatimizi parçalayabilir." },
                { en: "Researchers suggest setting clear boundaries between work and personal downtime.", tr: "Araştırmacılar iş ile kişisel dinlenme zamanı arasına net sınırlar koymayı öneriyor." },
                { en: "By managing screen time intentionally, individuals can boost both creativity and mental clarity.", tr: "Ekran süresini bilinçli yöneterek bireyler hem yaratıcılığı hem de zihinsel berraklığı artırabilir." }
            ]
        }
    ],
    "C1": [
        {
            baslik: "C1 - Cognitive Flexibility in a Changing World (Değişen Dünyada Bilişsel Esneklik)",
            cumleler: [
                { en: "Cognitive flexibility refers to the mental capacity to switch between contrasting concepts seamlessly.", tr: "Bilişsel esneklik, zıt kavramlar arasında sorunsuzca geçiş yapabilme zihinsel kapasitesini ifade eder." },
                { en: "In an era defined by rapid technological disruption, rigid thinking often impedes innovation.", tr: "Hızlı teknolojik dönüşümlerle tanımlanan bir çağda katı düşünce yapısı çoğu zaman yeniliği engeller." },
                { en: "Cultivating intellectual humility allows professionals to re-evaluate assumptions when confronted with new evidence.", tr: "Entelektüel alçakgönüllülük geliştirmek, profesyonellerin yeni kanıtlarla karşılaştıklarında varsayımlarını yeniden değerlendirmelerine olanak tanır." },
                { en: "Ultimately, adaptability remains one of the most decisive predictors of long-term resilience.", tr: "Nihayetinde uyum sağlayabilme becerisi, uzun vadeli dayanıklılığın en belirleyici göstergelerinden biri olmayı sürdürmektedir." }
            ]
        }
    ],
    "C2": [
        {
            baslik: "C2 - Epistemology and the Architecture of Knowledge (Epistemoloji ve Bilginin Mimarisi)",
            cumleler: [
                { en: "The demarcation between empirical observation and theoretical abstraction has preoccupied philosophers for centuries.", tr: "Ampirik gözlem ile kuramsal soyutlama arasındaki sınır çizgisi yüzyıllardır filozofları meşgul etmiştir." },
                { en: "What we perceive as objective certainty is frequently mediated by linguistic frameworks and cognitive biases.", tr: "Nesnel kesinlik olarak algıladığımız olgular, sıklıkla dilsel çerçeveler ve bilişsel önyargılar aracılığıyla şekillenir." },
                { en: "Consequently, rigorous inquiry demands not merely the accumulation of data, but the perpetual interrogation of our own premises.", tr: "Dolayısıyla titiz bir sorgulama, yalnızca veri biriktirmeyi değil, kendi öncüllerimizin de sürekli olarak irdelenmesini gerektirir." }
            ]
        }
    ]
};

function seviyePodcastGetir(seviyeKodu, gunNo) {
    const temizSeviye = (seviyeKodu || "A1").toUpperCase().trim();
    const havuz = SEVIYE_PODCASTLERI[temizSeviye] || SEVIYE_PODCASTLERI["A1"];
    const indeks = Math.abs((gunNo || 1) - 1) % havuz.length;
    return havuz[indeks];
}