// A1 Gün 9 - Gün 23 (Her güne özel 23 adet benzersiz A1 kelimesi)
const GUNLER_PARCA_2 = [
    {
        gun: 9, baslik: "Clothes & Accessories", turkce: "Kıyafetler ve Aksesuarlar",
        kelimeler: [
            { en: "Shirt", tr: "Gömlek", img: "👔" }, { en: "T-shirt", tr: "Tişört", img: "👕" },
            { en: "Pants", tr: "Pantolon", img: "👖" }, { en: "Dress", tr: "Elbise", img: "👗" },
            { en: "Skirt", tr: "Etek", img: "🩱" }, { en: "Coat", tr: "Kaban / Palto", img: "🧥" },
            { en: "Jacket", tr: "Ceket", img: "🧥" }, { en: "Sweater", tr: "Kazak", img: "🧶" },
            { en: "Shoes", tr: "Ayakkabı", img: "👟" }, { en: "Boots", tr: "Bot / Çizme", img: "👢" },
            { en: "Socks", tr: "Çorap", img: "🧦" }, { en: "Hat", tr: "Şapka", img: "🎩" },
            { en: "Cap", tr: "Kep / Şapka", img: "🧢" }, { en: "Glasses", tr: "Gözlük", img: "👓" },
            { en: "Watch", tr: "Kol saati", img: "⌚" }, { en: "Bag", tr: "Çanta", img: "👜" },
            { en: "Belt", tr: "Kemer", img: "🎗️" }, { en: "Gloves", tr: "Eldiven", img: "🧤" },
            { en: "Scarf", tr: "Atkı", img: "🧣" }, { en: "Ring", tr: "Yüzük", img: "💍" },
            { en: "Pocket", tr: "Cep", img: "👖" }, { en: "Button", tr: "Düğme", img: "🔘" },
            { en: "Wear", tr: "Giymek", img: "🧍" }
        ]
    },
    {
        gun: 10, baslik: "My House & Rooms", turkce: "Evim ve Odalar",
        kelimeler: [
            { en: "House", tr: "Ev", img: "🏠" }, { en: "Home", tr: "Yuva / Ev", img: "🏡" },
            { en: "Room", tr: "Oda", img: "🚪" }, { en: "Kitchen", tr: "Mutfak", img: "🍳" },
            { en: "Bedroom", tr: "Yatak odası", img: "🛏️" }, { en: "Bathroom", tr: "Banyo", img: "🛁" },
            { en: "Living room", tr: "Oturma odası", img: "🛋️" }, { en: "Garden", tr: "Bahçe", img: "🌻" },
            { en: "Door", tr: "Kapı", img: "🚪" }, { en: "Window", tr: "Pencere", img: "🪟" },
            { en: "Wall", tr: "Duvar", img: "🧱" }, { en: "Floor", tr: "Zemin / Kat", img: "🪵" },
            { en: "Roof", tr: "Çatı", img: "🏚️" }, { en: "Stairs", tr: "Merdiven", img: "🪜" },
            { en: "Bed", tr: "Yatak", img: "🛏️" }, { en: "Table", tr: "Masa", img: "🪑" },
            { en: "Chair", tr: "Sandalye", img: "🪑" }, { en: "Sofa", tr: "Koltuk / Kanepe", img: "🛋️" },
            { en: "Lamp", tr: "Lamba", img: "🛋️" }, { en: "Mirror", tr: "Ayna", img: "🪞" },
            { en: "Key", tr: "Anahtar", img: "🔑" }, { en: "Clock", tr: "Duvar saati", img: "🕰️" },
            { en: "Balcony", tr: "Balkon", img: "🏢" }
        ]
    },
    {
        gun: 11, baslik: "Kitchen & Tableware", turkce: "Mutfak Eşyaları",
        kelimeler: [
            { en: "Plate", tr: "Tabak", img: "🍽️" }, { en: "Cup", tr: "Fincan", img: "☕" },
            { en: "Glass", tr: "Bardak", img: "🥛" }, { en: "Spoon", tr: "Kaşık", img: "🥄" },
            { en: "Fork", tr: "Çatal", img: "🍴" }, { en: "Knife", tr: "Bıçak", img: "🔪" },
            { en: "Bowl", tr: "Kase", img: "🥣" }, { en: "Bottle", tr: "Şişe", img: "🍾" },
            { en: "Pot", tr: "Tencere", img: "🍲" }, { en: "Pan", tr: "Tava", img: "🍳" },
            { en: "Fridge", tr: "Buzdolabı", img: "🧊" }, { en: "Oven", tr: "Fırın", img: "🔥" },
            { en: "Sink", tr: "Lavabo", img: "🚰" }, { en: "Napkin", tr: "Peçete", img: "🧻" },
            { en: "Teapot", tr: "Çaydanlık", img: "🫖" }, { en: "Tray", tr: "Tepsi", img: "🍱" },
            { en: "Jar", tr: "Kavanoz", img: "🫙" }, { en: "Box", tr: "Kutu", img: "📦" },
            { en: "Basket", tr: "Sepet", img: "🧺" }, { en: "Cook", tr: "Yemek pişirmek", img: "👨‍🍳" },
            { en: "Wash", tr: "Yıkamak", img: "🧼" }, { en: "Cut", tr: "Kesmek", img: "✂️" },
            { en: "Pour", tr: "Dökmek / Doldurmak", img: "🫗" }
        ]
    },
    {
        gun: 12, baslik: "School & Classroom", turkce: "Okul ve Sınıf",
        kelimeler: [
            { en: "School", tr: "Okul", img: "🏫" }, { en: "Class", tr: "Sınıf / Ders", img: "🧑‍🏫" },
            { en: "Teacher", tr: "Öğretmen", img: "👩‍🏫" }, { en: "Student", tr: "Öğrenci", img: "🧑‍🎓" },
            { en: "Book", tr: "Kitap", img: "📖" }, { en: "Notebook", tr: "Defter", img: "📓" },
            { en: "Pen", tr: "Tükenmez kalem", img: "🖊️" }, { en: "Pencil", tr: "Kurşun kalem", img: "✏️" },
            { en: "Eraser", tr: "Silgi", img: "🧽" }, { en: "Ruler", tr: "Cetvel", img: "📏" },
            { en: "Desk", tr: "Sıra / Çalışma masası", img: "🪑" }, { en: "Board", tr: "Tahta", img: "📋" },
            { en: "Map", tr: "Harita", img: "🗺️" }, { en: "Paper", tr: "Kağıt", img: "📄" },
            { en: "Page", tr: "Sayfa", img: "📃" }, { en: "Word", tr: "Kelime", img: "🔤" },
            { en: "Sentence", tr: "Cümle", img: "💬" }, { en: "Question", tr: "Soru", img: "❓" },
            { en: "Answer", tr: "Cevap", img: "💡" }, { en: "Homework", tr: "Ev ödevi", img: "📝" },
            { en: "Exam", tr: "Sınav", img: "📄" }, { en: "Lesson", tr: "Ders", img: "📚" },
            { en: "Study", tr: "Ders çalışmak", img: "🤓" }
        ]
    },
    {
        gun: 13, baslik: "Time, Days & Months", turkce: "Zaman, Günler ve Aylar",
        kelimeler: [
            { en: "Time", tr: "Zaman / Saat", img: "⏰" }, { en: "Hour", tr: "Saat (süre)", img: "⌛" },
            { en: "Minute", tr: "Dakika", img: "⏱️" }, { en: "Day", tr: "Gün", img: "☀️" },
            { en: "Week", tr: "Hafta", img: "🗓️" }, { en: "Month", tr: "Ay", img: "📅" },
            { en: "Year", tr: "Yıl", img: "🎆" }, { en: "Monday", tr: "Pazartesi", img: "1️⃣" },
            { en: "Tuesday", tr: "Salı", img: "2️⃣" }, { en: "Wednesday", tr: "Çarşamba", img: "3️⃣" },
            { en: "Thursday", tr: "Perşembe", img: "4️⃣" }, { en: "Friday", tr: "Cuma", img: "5️⃣" },
            { en: "Saturday", tr: "Cumartesi", img: "6️⃣" }, { en: "Sunday", tr: "Pazar", img: "7️⃣" },
            { en: "Morning", tr: "Sabah", img: "🌅" }, { en: "Afternoon", tr: "Öğleden sonra", img: "🌤️" },
            { en: "Evening", tr: "Akşam", img: "🌆" }, { en: "Night", tr: "Gece", img: "🌃" },
            { en: "Yesterday", tr: "Dün", img: "⬅️" }, { en: "Tomorrow", tr: "Yarın", img: "➡️" },
            { en: "Now", tr: "Şimdi", img: "👇" }, { en: "Weekend", tr: "Hafta sonu", img: "🎉" },
            { en: "Birthday", tr: "Doğum günü", img: "🎂" }
        ]
    },
    {
        gun: 14, baslik: "Weather & Seasons", turkce: "Hava Durumu ve Mevsimler",
        kelimeler: [
            { en: "Weather", tr: "Hava durumu", img: "🌦️" }, { en: "Sun", tr: "Güneş", img: "☀️" },
            { en: "Sunny", tr: "Güneşli", img: "😎" }, { en: "Rain", tr: "Yağmur", img: "🌧️" },
            { en: "Rainy", tr: "Yağmurlu", img: "☔" }, { en: "Cloud", tr: "Bulut", img: "☁️" },
            { en: "Cloudy", tr: "Bulutlu", img: "🌥️" }, { en: "Wind", tr: "Rüzgar", img: "💨" },
            { en: "Windy", tr: "Rüzgarlı", img: "🍃" }, { en: "Snow", tr: "Kar", img: "❄️" },
            { en: "Snowy", tr: "Karlı", img: "⛄" }, { en: "Storm", tr: "Fırtına", img: "⛈️" },
            { en: "Hot", tr: "Sıcak", img: "🥵" }, { en: "Cold", tr: "Soğuk", img: "🥶" },
            { en: "Warm", tr: "Ilık", img: "🌡️" }, { en: "Cool", tr: "Serin", img: "🧊" },
            { en: "Spring", tr: "İlkbahar", img: "🌸" }, { en: "Summer", tr: "Yaz", img: "🏖️" },
            { en: "Autumn", tr: "Sonbahar", img: "🍂" }, { en: "Winter", tr: "Kış", img: "🎿" },
            { en: "Sky", tr: "Gökyüzü", img: "🌌" }, { en: "Umbrella", tr: "Şemsiye", img: "☂️" },
            { en: "Season", tr: "Mevsim", img: "🌍" }
        ]
    },
    {
        gun: 15, baslik: "Nature & Environment", turkce: "Doğa ve Çevre",
        kelimeler: [
            { en: "Tree", tr: "Ağaç", img: "🌳" }, { en: "Flower", tr: "Çiçek", img: "🌺" },
            { en: "Grass", tr: "Çimen", img: "🌱" }, { en: "Leaf", tr: "Yaprak", img: "🍃" },
            { en: "Forest", tr: "Orman", img: "🌲" }, { en: "Mountain", tr: "Dağ", img: "⛰️" },
            { en: "Hill", tr: "Tepe", img: "🏞️" }, { en: "River", tr: "Nehir", img: "🏞️" },
            { en: "Lake", tr: "Göl", img: "🦆" }, { en: "Sea", tr: "Deniz", img: "🌊" },
            { en: "Ocean", tr: "Okyanus", img: "🐋" }, { en: "Beach", tr: "Plaj / Kumsal", img: "🏖️" },
            { en: "Island", tr: "Ada", img: "🏝️" }, { en: "Stone", tr: "Taş", img: "🪨" },
            { en: "Sand", tr: "Kum", img: "⏳" }, { en: "Earth", tr: "Dünya / Toprak", img: "🌎" },
            { en: "Moon", tr: "Ay", img: "🌕" }, { en: "Fire", tr: "Ateş", img: "🔥" },
            { en: "Air", tr: "Hava", img: "🌬️" }, { en: "Plant", tr: "Bitki", img: "🪴" },
            { en: "Farm", tr: "Çiftlik", img: "🚜" }, { en: "Field", tr: "Tarla / Alan", img: "🌾" },
            { en: "World", tr: "Dünya", img: "🌐" }
        ]
    },
    {
        gun: 16, baslik: "City & Places", turkce: "Şehir ve Mekanlar",
        kelimeler: [
            { en: "City", tr: "Şehir", img: "🏙️" }, { en: "Town", tr: "Kasaba", img: "🏘️" },
            { en: "Village", tr: "Köy", img: "🏡" }, { en: "Street", tr: "Cadde / Sokak", img: "🛣️" },
            { en: "Road", tr: "Yol", img: "🛤️" }, { en: "Park", tr: "Park", img: "🏞️" },
            { en: "Shop", tr: "Dükkan / Mağaza", img: "🏪" }, { en: "Market", tr: "Pazar / Market", img: "🛒" },
            { en: "Bank", tr: "Banka", img: "🏦" }, { en: "Hotel", tr: "Otel", img: "🏨" },
            { en: "Restaurant", tr: "Restoran", img: "🍴" }, { en: "Cafe", tr: "Kafe", img: "☕" },
            { en: "Library", tr: "Kütüphane", img: "📚" }, { en: "Museum", tr: "Müze", img: "🏛️" },
            { en: "Cinema", tr: "Sinema", img: "🎬" }, { en: "Zoo", tr: "Hayvanat bahçesi", img: "🦁" },
            { en: "Airport", tr: "Havalimanı", img: "🛫" }, { en: "Station", tr: "İstasyon / Durak", img: "🚉" },
            { en: "Bridge", tr: "Köprü", img: "🌉" }, { en: "Building", tr: "Bina", img: "🏢" },
            { en: "Office", tr: "Ofis", img: "💼" }, { en: "Pharmacy", tr: "Eczane", img: "💊" },
            { en: "Place", tr: "Yer / Mekan", img: "📍" }
        ]
    },
    {
        gun: 17, baslik: "Transport & Vehicles", turkce: "Ulaşım ve Araçlar",
        kelimeler: [
            { en: "Car", tr: "Araba", img: "🚗" }, { en: "Bus", tr: "Otobüs", img: "🚌" },
            { en: "Train", tr: "Tren", img: "🚆" }, { en: "Plane", tr: "Uçak", img: "✈️" },
            { en: "Bike", tr: "Bisiklet", img: "🚲" }, { en: "Boat", tr: "Tekne", img: "⛵" },
            { en: "Ship", tr: "Gemi", img: "🚢" }, { en: "Taxi", tr: "Taksi", img: "🚕" },
            { en: "Truck", tr: "Kamyon", img: "🚚" }, { en: "Subway", tr: "Metro", img: "🚇" },
            { en: "Helicopter", tr: "Helikopter", img: "🚁" }, { en: "Ticket", tr: "Bilet", img: "🎫" },
            { en: "Driver", tr: "Şoför / Sürücü", img: "🧑‍✈️" }, { en: "Wheel", tr: "Tekerlek", img: "🛞" },
            { en: "Engine", tr: "Motor", img: "⚙️" }, { en: "Traffic", tr: "Trafik", img: "🚦" },
            { en: "Drive", tr: "Araba sürmek", img: "🚘" }, { en: "Ride", tr: "Binmek (bisiklet/at)", img: "🚴" },
            { en: "Fly", tr: "Uçmak", img: "🕊️" }, { en: "Walk", tr: "Yürümek", img: "🚶" },
            { en: "Stop", tr: "Durmak", img: "🛑" }, { en: "Go", tr: "Gitmek", img: "🟢" },
            { en: "Arrive", tr: "Varmak", img: "🏁" }
        ]
    },
    {
        gun: 18, baslik: "Daily Actions (Verbs 1)", turkce: "Günlük Eylemler 1",
        kelimeler: [
            { en: "Eat", tr: "Yemek yemek", img: "🍽️" }, { en: "Drink", tr: "İçmek", img: "🥤" },
            { en: "Sleep", tr: "Uyumak", img: "😴" }, { en: "Wake up", tr: "Uyanmak", img: "⏰" },
            { en: "Run", tr: "Koşmak", img: "🏃" }, { en: "Jump", tr: "Zıplamak", img: "🦘" },
            { en: "Sit", tr: "Oturmak", img: "🪑" }, { en: "Stand", tr: "Ayakta durmak", img: "🧍" },
            { en: "Open", tr: "Açmak", img: "🔓" }, { en: "Close", tr: "Kapatmak", img: "🔒" },
            { en: "Look", tr: "Bakmak", img: "👀" }, { en: "See", tr: "Görmek", img: "👁️" },
            { en: "Hear", tr: "Duymak", img: "👂" }, { en: "Say", tr: "Söylemek", img: "🗣️" },
            { en: "Tell", tr: "Anlatmak", img: "💬" }, { en: "Ask", tr: "Sormak", img: "❓" },
            { en: "Give", tr: "Vermek", img: "🎁" }, { en: "Take", tr: "Almak", img: "🤲" },
            { en: "Come", tr: "Gelmek", img: "👋" }, { en: "Play", tr: "Oynamak", img: "⚽" },
            { en: "Work", tr: "Çalışmak", img: "💼" }, { en: "Rest", tr: "Dinlenmek", img: "🛋️" },
            { en: "Live", tr: "Yaşamak", img: "🏡" }
        ]
    },
    {
        gun: 19, baslik: "Useful Actions (Verbs 2)", turkce: "Günlük Eylemler 2",
        kelimeler: [
            { en: "Make", tr: "Yapmak / Üretmek", img: "🛠️" }, { en: "Do", tr: "Yapmak", img: "✅" },
            { en: "Find", tr: "Bulmak", img: "🔍" }, { en: "Lose", tr: "Kaybetmek", img: "❓" },
            { en: "Show", tr: "Göstermek", img: "👉" }, { en: "Start", tr: "Başlamak", img: "▶️" },
            { en: "Finish", tr: "Bitirmek", img: "🏁" }, { en: "Wait", tr: "Beklemek", img: "⏳" },
            { en: "Send", tr: "Göndermek", img: "📨" }, { en: "Bring", tr: "Getirmek", img: "📦" },
            { en: "Carry", tr: "Taşımak", img: "🎒" }, { en: "Push", tr: "İtmek", img: "🫸" },
            { en: "Pull", tr: "Çekmek", img: "🫷" }, { en: "Draw", tr: "Çizmek", img: "🎨" },
            { en: "Sing", tr: "Şarkı söylemek", img: "🎤" }, { en: "Dance", tr: "Dans etmek", img: "💃" },
            { en: "Swim", tr: "Yüzmek", img: "🏊" }, { en: "Climb", tr: "Tırmanmak", img: "🧗" },
            { en: "Laugh", tr: "Gülmek", img: "😂" }, { en: "Cry", tr: "Ağlamak", img: "😢" },
            { en: "Love", tr: "Sevmek", img: "❤️" }, { en: "Like", tr: "Beğenmek", img: "👍" },
            { en: "Want", tr: "İstemek", img: "🌟" }
        ]
    },
    {
        gun: 20, baslik: "Jobs & Professions", turkce: "Meslekler",
        kelimeler: [
            { en: "Nurse", tr: "Hemşire", img: "👩‍⚕️" }, { en: "Police", tr: "Polis", img: "👮" },
            { en: "Firefighter", tr: "İtfaiyeci", img: "🧑‍🚒" }, { en: "Pilot", tr: "Pilot", img: "👨‍✈️" },
            { en: "Chef", tr: "Şef / Aşçı", img: "👨‍🍳" }, { en: "Farmer", tr: "Çiftçi", img: "🧑‍🌾" },
            { en: "Artist", tr: "Sanatçı", img: "🧑‍🎨" }, { en: "Singer", tr: "Şarkıcı", img: "🧑‍🎤" },
            { en: "Actor", tr: "Oyuncu", img: "🎭" }, { en: "Writer", tr: "Yazar", img: "✍️" },
            { en: "Engineer", tr: "Mühendis", img: "👷" }, { en: "Dentist", tr: "Diş hekimi", img: "🦷" },
            { en: "Waiter", tr: "Garson", img: "🤵" }, { en: "Builder", tr: "İnşaat ustası", img: "🧱" },
            { en: "Tailor", tr: "Terzi", img: "🧵" }, { en: "Barber", tr: "Berber", img: "💈" },
            { en: "Postman", tr: "Postacı", img: "📮" }, { en: "Scientist", tr: "Bilim insanı", img: "🔬" },
            { en: "Soldier", tr: "Asker", img: "🪖" }, { en: "King", tr: "Kral", img: "🤴" },
            { en: "Queen", tr: "Kraliçe", img: "👸" }, { en: "Job", tr: "Meslek / İş", img: "💼" },
            { en: "Team", tr: "Takım / Ekip", img: "🤝" }
        ]
    },
    {
        gun: 21, baslik: "Hobbies, Sports & Music", turkce: "Hobiler, Spor ve Müzik",
        kelimeler: [
            { en: "Sport", tr: "Spor", img: "🏅" }, { en: "Football", tr: "Futbol", img: "⚽" },
            { en: "Basketball", tr: "Basketbol", img: "🏀" }, { en: "Tennis", tr: "Tenis", img: "🎾" },
            { en: "Game", tr: "Oyun", img: "🎮" }, { en: "Toy", tr: "Oyuncak", img: "🧸" },
            { en: "Ball", tr: "Top", img: "🏐" }, { en: "Music", tr: "Müzik", img: "🎵" },
            { en: "Song", tr: "Şarkı", img: "🎶" }, { en: "Guitar", tr: "Gitar", img: "🎸" },
            { en: "Piano", tr: "Piyano", img: "🎹" }, { en: "Drum", tr: "Davul", img: "🥁" },
            { en: "Picture", tr: "Resim / Fotoğraf", img: "🖼️" }, { en: "Photo", tr: "Fotoğraf", img: "📸" },
            { en: "Movie", tr: "Film", img: "🎥" }, { en: "Story", tr: "Hikaye", img: "📕" },
            { en: "Party", tr: "Parti", img: "🥳" }, { en: "Gift", tr: "Hediye", img: "🎁" },
            { en: "Ballon", tr: "Balon", img: "🎈" }, { en: "Hobby", tr: "Hobi", img: "🧩" },
            { en: "Win", tr: "Kazanmak", img: "🏆" }, { en: "Race", tr: "Yarış", img: "🏎️" },
            { en: "Fun", tr: "Eğlence", img: "🎪" }
        ]
    },
    {
        gun: 22, baslik: "Technology & Everyday Objects", turkce: "Teknoloji ve Günlük Eşyalar",
        kelimeler: [
            { en: "Phone", tr: "Telefon", img: "📱" }, { en: "Computer", tr: "Bilgisayar", img: "💻" },
            { en: "Screen", tr: "Ekran", img: "🖥️" }, { en: "Camera", tr: "Kamera", img: "📷" },
            { en: "Radio", tr: "Radyo", img: "📻" }, { en: "Television", tr: "Televizyon", img: "📺" },
            { en: "Internet", tr: "İnternet", img: "🌐" }, { en: "Email", tr: "E-posta", img: "📧" },
            { en: "Message", tr: "Mesaj", img: "💬" }, { en: "Letter", tr: "Mektup / Harf", img: "✉️" },
            { en: "Money", tr: "Para", img: "💵" }, { en: "Coin", tr: "Madeni para", img: "🪙" },
            { en: "Card", tr: "Kart", img: "💳" }, { en: "Price", tr: "Fiyat", img: "🏷️" },
            { en: "Gift", tr: "Armağan", img: "🎀" }, { en: "Paper", tr: "Belge / Kağıt", img: "📑" },
            { en: "Scissors", tr: "Makas", img: "✂️" }, { en: "Brush", tr: "Fırça", img: "🪥" },
            { en: "Soap", tr: "Sabun", img: "🧼" }, { en: "Towel", tr: "Havlu", img: "🧖" },
            { en: "Pillow", tr: "Yastık", img: "🛏️" }, { en: "Blanket", tr: "Battaniye", img: "🛌" },
            { en: "Thing", tr: "Şey / Nesne", img: "📦" }
        ]
    },
    {
        gun: 23, baslik: "Adjectives & Opposites", turkce: "Sıfatlar ve Zıt Anlamlılar",
        kelimeler: [
            { en: "Big", tr: "Büyük", img: "🐘" }, { en: "Small", tr: "Küçük", img: "🐜" },
            { en: "Tall", tr: "Uzun (boy)", img: "🦒" }, { en: "Short", tr: "Kısa", img: "📏" },
            { en: "Long", tr: "Uzun (mesafe)", img: "🛣️" }, { en: "New", tr: "Yeni", img: "🆕" },
            { en: "Old", tr: "Eski / Yaşlı", img: "🏛️" }, { en: "Young", tr: "Genç", img: "🧒" },
            { en: "Good", tr: "İyi", img: "👍" }, { en: "Bad", tr: "Kötü", img: "👎" },
            { en: "Happy", tr: "Mutlu", img: "😄" }, { en: "Sad", tr: "Üzgün", img: "😢" },
            { en: "Angry", tr: "Kızgın", img: "😠" }, { en: "Beautiful", tr: "Güzel", img: "🦋" },
            { en: "Ugly", tr: "Çirkin", img: "👹" }, { en: "Rich", tr: "Zengin", img: "💰" },
            { en: "Poor", tr: "Fakir", img: "🪙" }, { en: "Right", tr: "Doğru / Sağ", img: "➡️" },
            { en: "Left", tr: "Sol", img: "⬅️" }, { en: "Wrong", tr: "Yanlış", img: "❌" },
            { en: "True", tr: "Gerçek / Doğru", img: "✔️" }, { en: "False", tr: "Yanlış / Sahte", img: "✖️" },
            { en: "Best", tr: "En iyi", img: "🥇" }
        ]
    }
];
