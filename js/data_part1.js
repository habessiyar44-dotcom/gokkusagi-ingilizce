// Gün 1 - Gün 8 (Her güne özel 23 adet benzersiz A1 kelimesi + 7 Dk İnteraktif Podcast)
const GUNLER_PARCA_1 = [
    {
        gun: 1, baslik: "Greetings & Polite Words", turkce: "Selamlaşma ve Nezaket",
        kelimeler: [
            { en: "Hello", tr: "Merhaba", img: "👋" }, { en: "Hi", tr: "Selam", img: "🙋" },
            { en: "Good morning", tr: "Günaydın", img: "🌅" }, { en: "Good afternoon", tr: "Tünaydın", img: "☀️" },
            { en: "Good evening", tr: "İyi akşamlar", img: "🌆" }, { en: "Good night", tr: "İyi geceler", img: "🌙" },
            { en: "Goodbye", tr: "Hoşça kal", img: "🚶" }, { en: "Please", tr: "Lütfen", img: "🙏" },
            { en: "Thank you", tr: "Teşekkür ederim", img: "💐" }, { en: "Sorry", tr: "Üzgünüm / Özür dilerim", img: "😔" },
            { en: "Excuse me", tr: "Affedersiniz", img: "☝️" }, { en: "Yes", tr: "Evet", img: "✅" },
            { en: "No", tr: "Hayır", img: "❌" }, { en: "Welcome", tr: "Hoş geldiniz", img: "🤗" },
            { en: "Friend", tr: "Arkadaş", img: "🤝" }, { en: "Name", tr: "İsim", img: "🏷️" },
            { en: "Smile", tr: "Gülümsemek", img: "😊" }, { en: "Help", tr: "Yardım", img: "🆘" },
            { en: "Fine", tr: "İyi", img: "👍" }, { en: "Great", tr: "Harika", img: "🌟" },
            { en: "Today", tr: "Bugün", img: "📅" }, { en: "Nice", tr: "Hoş / Güzel", img: "🌷" },
            { en: "Meet", tr: "Tanışmak", img: "👥" }
        ]
    },
    {
        gun: 2, baslik: "People & Family", turkce: "İnsanlar ve Aile",
        kelimeler: [
            { en: "Mother", tr: "Anne", img: "👩" }, { en: "Father", tr: "Baba", img: "👨" },
            { en: "Sister", tr: "Kız kardeş", img: "👧" }, { en: "Brother", tr: "Erkek kardeş", img: "👦" },
            { en: "Baby", tr: "Bebek", img: "👶" }, { en: "Child", tr: "Çocuk", img: "🧒" },
            { en: "Grandmother", tr: "Büyükanne", img: "👵" }, { en: "Grandfather", tr: "Büyükbaba", img: "👴" },
            { en: "Family", tr: "Aile", img: "👨‍👩‍👧‍👦" }, { en: "Boy", tr: "Erkek çocuk", img: "🧑" },
            { en: "Girl", tr: "Kız çocuk", img: "👧" }, { en: "Man", tr: "Adam", img: "🧔" },
            { en: "Woman", tr: "Kadın", img: "👩‍🦰" }, { en: "Person", tr: "Kişi", img: "🧍" },
            { en: "People", tr: "İnsanlar", img: "👨‍👩‍👧" }, { en: "Uncle", tr: "Amca / Dayı", img: "👨‍🦱" },
            { en: "Aunt", tr: "Teyze / Hala", img: "👩‍🦱" }, { en: "Cousin", tr: "Kuzen", img: "🧑‍🤝‍🧑" },
            { en: "Parents", tr: "Ebeveynler", img: "👫" }, { en: "Son", tr: "Erkek evlat", img: "👦" },
            { en: "Daughter", tr: "Kız evlat", img: "👧" }, { en: "Neighbor", tr: "Komşu", img: "🏘️" },
            { en: "Guest", tr: "Misafir", img: "🎁" }
        ]
    },
    {
        gun: 3, baslik: "Numbers & Basic Math", turkce: "Sayılar ve Miktarlar",
        kelimeler: [
            { en: "Zero", tr: "Sıfır", img: "0️⃣" }, { en: "One", tr: "Bir", img: "1️⃣" },
            { en: "Two", tr: "İki", img: "2️⃣" }, { en: "Three", tr: "Üç", img: "3️⃣" },
            { en: "Four", tr: "Dört", img: "4️⃣" }, { en: "Five", tr: "Beş", img: "5️⃣" },
            { en: "Six", tr: "Altı", img: "6️⃣" }, { en: "Seven", tr: "Yedi", img: "7️⃣" },
            { en: "Eight", tr: "Sekiz", img: "8️⃣" }, { en: "Nine", tr: "Dokuz", img: "9️⃣" },
            { en: "Ten", tr: "On", img: "🔟" }, { en: "Eleven", tr: "On bir", img: "🕚" },
            { en: "Twelve", tr: "On iki", img: "🕛" }, { en: "Twenty", tr: "Yirmi", img: "2️⃣0️⃣" },
            { en: "Thirty", tr: "Otuz", img: "3️⃣0️⃣" }, { en: "Forty", tr: "Kırk", img: "4️⃣0️⃣" },
            { en: "Fifty", tr: "Elli", img: "5️⃣0️⃣" }, { en: "Hundred", tr: "Yüz", img: "💯" },
            { en: "First", tr: "Birinci", img: "🥇" }, { en: "Second", tr: "İkinci", img: "🥈" },
            { en: "Third", tr: "Üçüncü", img: "🥉" }, { en: "Many", tr: "Çok (sayılabilen)", img: "🔢" },
            { en: "Number", tr: "Sayı / Numara", img: "#️⃣" }
        ]
    },
    {
        gun: 4, baslik: "Colors & Shapes", turkce: "Renkler ve Şekiller",
        kelimeler: [
            { en: "Red", tr: "Kırmızı", img: "🟥" }, { en: "Blue", tr: "Mavi", img: "🟦" },
            { en: "Green", tr: "Yeşil", img: "🟩" }, { en: "Yellow", tr: "Sarı", img: "🟨" },
            { en: "Orange", tr: "Turuncu", img: "🟧" }, { en: "Purple", tr: "Mor", img: "🟪" },
            { en: "Pink", tr: "Pembe", img: "🩷" }, { en: "Black", tr: "Siyah", img: "⬛" },
            { en: "White", tr: "Beyaz", img: "⬜" }, { en: "Brown", tr: "Kahverengi", img: "🟫" },
            { en: "Gray", tr: "Gri", img: "🩶" }, { en: "Gold", tr: "Altın rengi", img: "🪙" },
            { en: "Silver", tr: "Gümüş rengi", img: "🥈" }, { en: "Circle", tr: "Daire", img: "⭕" },
            { en: "Square", tr: "Kare", img: "🔲" }, { en: "Triangle", tr: "Üçgen", img: "🔺" },
            { en: "Star", tr: "Yıldız", img: "⭐" }, { en: "Heart", tr: "Kalp", img: "❤️" },
            { en: "Light", tr: "Açık (renk) / Işık", img: "💡" }, { en: "Dark", tr: "Koyu / Karanlık", img: "🌑" },
            { en: "Bright", tr: "Parlak", img: "✨" }, { en: "Rainbow", tr: "Gökkuşağı", img: "🌈" },
            { en: "Color", tr: "Renk", img: "🎨" }
        ]
    },
    {
        gun: 5, baslik: "Animals", turkce: "Hayvanlar",
        kelimeler: [
            { en: "Cat", tr: "Kedi", img: "🐱" }, { en: "Dog", tr: "Köpek", img: "🐶" },
            { en: "Bird", tr: "Kuş", img: "🐦" }, { en: "Fish", tr: "Balık", img: "🐟" },
            { en: "Horse", tr: "At", img: "🐴" }, { en: "Cow", tr: "İnek", img: "🐮" },
            { en: "Sheep", tr: "Koyun", img: "🐑" }, { en: "Chicken", tr: "Tavuk", img: "🐔" },
            { en: "Duck", tr: "Ördek", img: "🦆" }, { en: "Rabbit", tr: "Tavşan", img: "🐰" },
            { en: "Mouse", tr: "Fare", img: "🐭" }, { en: "Lion", tr: "Aslan", img: "🦁" },
            { en: "Tiger", tr: "Kaplan", img: "🐯" }, { en: "Elephant", tr: "Fil", img: "🐘" },
            { en: "Monkey", tr: "Maymun", img: "🐵" }, { en: "Bear", tr: "Ayı", img: "🐻" },
            { en: "Frog", tr: "Kurbağa", img: "🐸" }, { en: "Turtle", tr: "Kaplumbağa", img: "🐢" },
            { en: "Snake", tr: "Yılan", img: "🐍" }, { en: "Bee", tr: "Arı", img: "🐝" },
            { en: "Butterfly", tr: "Kelebek", img: "🦋" }, { en: "Ant", tr: "Karınca", img: "🐜" },
            { en: "Wolf", tr: "Kurt", img: "🐺" }
        ]
    },
    {
        gun: 6, baslik: "Fruits & Vegetables", turkce: "Meyveler ve Sebzeler",
        kelimeler: [
            { en: "Apple", tr: "Elma", img: "🍎" }, { en: "Banana", tr: "Muz", img: "🍌" },
            { en: "Strawberry", tr: "Çilek", img: "🍓" }, { en: "Grapes", tr: "Üzüm", img: "🍇" },
            { en: "Watermelon", tr: "Karpuz", img: "🍉" }, { en: "Lemon", tr: "Limon", img: "🍋" },
            { en: "Peach", tr: "Şeftali", img: "🍑" }, { en: "Cherry", tr: "Kiraz", img: "🍒" },
            { en: "Pear", tr: "Armut", img: "🍐" }, { en: "Pineapple", tr: "Ananas", img: "🍍" },
            { en: "Kiwi", tr: "Kivi", img: "🥝" }, { en: "Melon", tr: "Kavun", img: "🍈" },
            { en: "Tomato", tr: "Domates", img: "🍅" }, { en: "Potato", tr: "Patates", img: "🥔" },
            { en: "Carrot", tr: "Havuç", img: "🥕" }, { en: "Cucumber", tr: "Salatalık", img: "🥒" },
            { en: "Onion", tr: "Soğan", img: "🧅" }, { en: "Garlic", tr: "Sarımsak", img: "🧄" },
            { en: "Corn", tr: "Mısır", img: "🌽" }, { en: "Pepper", tr: "Biber", img: "🫑" },
            { en: "Mushroom", tr: "Mantar", img: "🍄" }, { en: "Olive", tr: "Zeytin", img: "🫒" },
            { en: "Salad", tr: "Salata", img: "🥗" }
        ]
    },
    {
        gun: 7, baslik: "Food & Drinks", turkce: "Yiyecekler ve İçecekler",
        kelimeler: [
            { en: "Water", tr: "Su", img: "💧" }, { en: "Milk", tr: "Süt", img: "🥛" },
            { en: "Tea", tr: "Çay", img: "🍵" }, { en: "Coffee", tr: "Kahve", img: "☕" },
            { en: "Juice", tr: "Meyve suyu", img: "🧃" }, { en: "Bread", tr: "Ekmek", img: "🍞" },
            { en: "Cheese", tr: "Peynir", img: "🧀" }, { en: "Egg", tr: "Yumurta", img: "🥚" },
            { en: "Butter", tr: "Tereyağı", img: "🧈" }, { en: "Honey", tr: "Bal", img: "🍯" },
            { en: "Meat", tr: "Et", img: "🥩" }, { en: "Rice", tr: "Pirinç / Pilav", img: "🍚" },
            { en: "Soup", tr: "Çorba", img: "🍲" }, { en: "Pizza", tr: "Pizza", img: "🍕" },
            { en: "Sandwich", tr: "Sandviç", img: "🥪" }, { en: "Cake", tr: "Kek / Pasta", img: "🍰" },
            { en: "Cookie", tr: "Kurabiye", img: "🍪" }, { en: "Ice cream", tr: "Dondurma", img: "🍨" },
            { en: "Chocolate", tr: "Çikolata", img: "🍫" }, { en: "Sugar", tr: "Şeker", img: "🍬" },
            { en: "Salt", tr: "Tuz", img: "🧂" }, { en: "Breakfast", tr: "Kahvaltı", img: "🥞" },
            { en: "Dinner", tr: "Akşam yemeği", img: "🍽️" }
        ]
    },
    {
        gun: 8, baslik: "Body & Health", turkce: "Vücudumuz ve Sağlık",
        kelimeler: [
            { en: "Head", tr: "Baş / Kafa", img: "🗣️" }, { en: "Face", tr: "Yüz", img: "🙂" },
            { en: "Eye", tr: "Göz", img: "👁️" }, { en: "Ear", tr: "Kulak", img: "👂" },
            { en: "Nose", tr: "Burun", img: "👃" }, { en: "Mouth", tr: "Ağız", img: "👄" },
            { en: "Tooth", tr: "Diş", img: "🦷" }, { en: "Hair", tr: "Saç", img: "💇" },
            { en: "Hand", tr: "El", img: "✋" }, { en: "Finger", tr: "Parmak", img: "☝️" },
            { en: "Arm", tr: "Kol", img: "💪" }, { en: "Leg", tr: "Bacak", img: "🦵" },
            { en: "Foot", tr: "Ayak", img: "🦶" }, { en: "Knee", tr: "Diz", img: "🧎" },
            { en: "Back", tr: "Sırt", img: "🔙" }, { en: "Stomach", tr: "Mide / Karın", img: "🤢" },
            { en: "Neck", tr: "Boyun", img: "🧣" }, { en: "Shoulder", tr: "Omuz", img: "🤷" },
            { en: "Doctor", tr: "Doktor", img: "🩺" }, { en: "Hospital", tr: "Hastane", img: "🏥" },
            { en: "Medicine", tr: "İlaç", img: "💊" }, { en: "Sick", tr: "Hasta", img: "🤒" },
            { en: "Healthy", tr: "Sağlıklı", img: "🏃" }
        ]
    }
];
