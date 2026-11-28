window.DOKUM_MENU = {
  SHOP_CONFIG: {
    name: "Döküm",
    subtitle: "Smash & Craft Burger",
    location: "Beşiktaş, İstanbul",
    hours: "12:00 – 00:00",
    wifiName: "Dokum_Misafir",
    wifiPass: "dokum2026",
    instagram: "@dokumburger",
    currency: "₺",
    heroImage: "images/hero.jpg",
    heroCaption: "Yüksek ısı döküm ızgarada günlük çekim %100 dana smash köfteler ve ev yapımı brioche ekmek."
  },
  CATEGORIES: [
    { id: "smash-burger", name: "Smash Burgerler" },
    { id: "tavuk-burger", name: "Tavuk Burgerler" },
    { id: "yan-urun", name: "Çıtırlar & Yanlar" },
    { id: "soslar", name: "Ev Yapımı Soslar" },
    { id: "icecek-tatli", name: "İçecekler & Tatlı" }
  ],
  DIETARY_FILTERS: [
    { id: "all", label: "Tümü" },
    { id: "bestseller", label: "Çok Satan" },
    { id: "acili", label: "Acılı" },
    { id: "tavuk", label: "Tavuk" },
    { id: "vejetaryen", label: "Vejetaryen" },
    { id: "glutensiz", label: "Glutensiz" }
  ],
  MENU_ITEMS: [
    {
      id: "classic-smash",
      category: "smash-burger",
      name: "Classic Smash",
      price: 285,
      portion: "120 gr",
      shortDesc: "Çift kat smash dana köfte, erimiş cheddar, kornişon turşu, ince soğan ve Döküm sos.",
      detailDesc: "Yüksek ısı döküm yüzeyde kenarları çıtırlaştırılmış %100 dana döş-kaburga köfte, çift cheddar peyniri ve günlük brioche ekmekle.",
      image: "images/classic-smash.jpg",
      featured: true,
      bestseller: true,
      tags: [],
      allergens: ["Glüten", "Süt", "Yumurta", "Hardal"],
      options: [
        "Menü Yap (+95 ₺ • Patates + İçecek)",
        "Ekstra Smash Köfte + Cheddar (+110 ₺)",
        "Ekstra Cheddar (+35 ₺)",
        "Glutensiz Ekmek (+35 ₺)"
      ]
    },
    {
      id: "double-truffle-smash",
      category: "smash-burger",
      name: "Double Truffle Smash",
      price: 365,
      portion: "2×90 gr",
      shortDesc: "Çift 90 gr smash köfte, sote kestane mantarı, çıtır soğan, eski kaşar ve trüf mayo.",
      detailDesc: "180 gr toplam et gramajı, karamelize mantar, İtalyan siyah trüflü ev yapımı mayonez ve çıtır arpacık soğanla zenginleştirilmiş imza burger.",
      image: "images/truffle-smash.jpg",
      featured: true,
      bestseller: true,
      tags: [],
      allergens: ["Glüten", "Süt", "Yumurta"],
      options: [
        "Menü Yap (+95 ₺ • Patates + İçecek)",
        "Ekstra Cheddar (+35 ₺)",
        "Glutensiz Ekmek (+35 ₺)"
      ]
    },
    {
      id: "smoked-bbq-bacon",
      category: "smash-burger",
      name: "Smoked BBQ & Bacon",
      price: 345,
      portion: "150 gr",
      shortDesc: "Döküm smash köfte, çıtır dana füme kaburga, cheddar, karamelize soğan ve isli BBQ.",
      detailDesc: "Meşe odununda tütsülenmiş çıtır dana füme kaburga dilimleri, erimiş olgun cheddar ve ev yapımı isli barbekü sos dengesi.",
      featured: false,
      bestseller: true,
      tags: [],
      allergens: ["Glüten", "Süt", "Yumurta", "Hardal"],
      options: [
        "Menü Yap (+95 ₺ • Patates + İçecek)",
        "Ekstra Dana Füme Kaburga (+55 ₺)",
        "Ekstra Cheddar (+35 ₺)",
        "Glutensiz Ekmek (+35 ₺)"
      ]
    },
    {
      id: "jalapeno-ates-smash",
      category: "smash-burger",
      name: "Jalapeño Ateş Smash",
      price: 315,
      portion: "120 gr",
      shortDesc: "Çift kat smash köfte, köz jalapeño biber, cheddar ve acı chipotle mayonez.",
      detailDesc: "Turşu yerine közlenmiş taze jalapeño dilimleri ve isli acı chipotle sosla hazırlanan yüksek tempolu acı burger.",
      featured: false,
      bestseller: false,
      tags: ["acili"],
      allergens: ["Glüten", "Süt", "Yumurta"],
      options: [
        "Menü Yap (+95 ₺ • Patates + İçecek)",
        "Ekstra Jalapeño (+20 ₺)",
        "Ekstra Cheddar (+35 ₺)",
        "Glutensiz Ekmek (+35 ₺)"
      ]
    },
    {
      id: "dokum-cheese-tekli",
      category: "smash-burger",
      name: "Döküm Cheese Tekli",
      price: 245,
      portion: "90 gr",
      shortDesc: "Tek kat 90 gr smash köfte, çift cheddar, doğranmış beyaz soğan, ketçap ve hardal.",
      detailDesc: "Hafif porsiyon tercih edenler için klasik Amerikan usulü sade ve dengeli tek kat cheeseburger.",
      featured: false,
      bestseller: false,
      tags: [],
      allergens: ["Glüten", "Süt", "Yumurta", "Hardal"],
      options: [
        "Menü Yap (+95 ₺ • Patates + İçecek)",
        "Ekstra Cheddar (+35 ₺)",
        "Glutensiz Ekmek (+35 ₺)"
      ]
    },
    {
      id: "citir-mantar-hellim",
      category: "smash-burger",
      name: "Çıtır Mantar & Hellim",
      price: 290,
      portion: "140 gr",
      shortDesc: "Panko kaplı kızarmış kültür mantarı, ızgara Kıbrıs hellimi, roka ve ballı hardal.",
      detailDesc: "Etsiz ama yüksek dokulu ve doyurucu alternatif; dışı çıtır panko kaplı portobello/kültür mantarı ve ızgara hellim peyniri.",
      featured: false,
      bestseller: false,
      tags: ["vejetaryen"],
      allergens: ["Glüten", "Süt", "Yumurta", "Hardal"],
      options: [
        "Menü Yap (+95 ₺ • Patates + İçecek)",
        "Glutensiz Ekmek (+35 ₺)"
      ]
    },
    {
      id: "nashville-acili-tavuk",
      category: "tavuk-burger",
      name: "Nashville Acılı Tavuk",
      price: 295,
      portion: "150 gr",
      shortDesc: "Ayran marineli çıtır tavuk but, acı cayenne yağı, taze coleslaw ve kornişon turşu.",
      detailDesc: "12 saat baharatlı ayran (buttermilk) içinde dinlendirilmiş tavuk but fileto; acı biber yağı ve serinletici lahana salatasıyla.",
      image: "images/crispy-chicken.jpg",
      featured: true,
      bestseller: true,
      tags: ["tavuk", "acili"],
      allergens: ["Glüten", "Süt", "Yumurta"],
      options: [
        "Menü Yap (+95 ₺ • Patates + İçecek)",
        "Orta Acı / Ekstra Acı Seçimi",
        "Ekstra Cheddar (+35 ₺)",
        "Glutensiz Ekmek (+35 ₺)"
      ]
    },
    {
      id: "balli-hardalli-tavuk",
      category: "tavuk-burger",
      name: "Çıtır Ballı Hardallı Tavuk",
      price: 275,
      portion: "150 gr",
      shortDesc: "Çıtır kaplamalı tavuk fileto, marul, domates, turşu ve ev yapımı ballı hardal sos.",
      detailDesc: "Acısız çıtır tavuk sevenler için hafif tatlımsı tane hardallı sosla dengelenmiş tavuk burger.",
      featured: false,
      bestseller: false,
      tags: ["tavuk"],
      allergens: ["Glüten", "Süt", "Yumurta", "Hardal"],
      options: [
        "Menü Yap (+95 ₺ • Patates + İçecek)",
        "Ekstra Cheddar (+35 ₺)",
        "Glutensiz Ekmek (+35 ₺)"
      ]
    },
    {
      id: "izgara-kekikli-tavuk",
      category: "tavuk-burger",
      name: "Izgara Limon-Kekikli Tavuk",
      price: 265,
      portion: "150 gr",
      shortDesc: "Dökümde ızgara limon-kekik marineli tavuk göğüs, avokado ezmesi ve roka.",
      detailDesc: "Kızartma yerine döküm ızgarada mühürlenmiş hafif ve protein odaklı tavuk burger seçeneği.",
      featured: false,
      bestseller: false,
      tags: ["tavuk"],
      allergens: ["Glüten", "Yumurta"],
      options: [
        "Menü Yap (+95 ₺ • Patates + İçecek)",
        "Ekstra Cheddar (+35 ₺)",
        "Glutensiz Ekmek (+35 ₺)"
      ]
    },
    {
      id: "truflu-parmesan-patates",
      category: "yan-urun",
      name: "Trüflü Parmesan Patates",
      price: 165,
      portion: "",
      shortDesc: "İnce kesim çıtır patates, rendelenmiş olgun parmesan, taze maydanoz ve trüf yağı.",
      detailDesc: "İki aşamalı kızartmayla çıtırlığı korunan patatesler üzerine taze rendelenmiş parmesan ve yanında trüflü mayonez ile.",
      image: "images/truffle-fries.jpg",
      featured: true,
      bestseller: true,
      tags: ["vejetaryen", "glutensiz"],
      allergens: ["Süt", "Yumurta"],
      options: [
        "Paylaşımlık Büyük Boy (+60 ₺)",
        "Ekstra Trüflü Mayonez (+45 ₺)"
      ]
    },
    {
      id: "klasik-citir-patates",
      category: "yan-urun",
      name: "Klasik Çıtır Patates",
      price: 115,
      portion: "",
      shortDesc: "Deniz tuzu ile harmanlanmış ince kesim kızarmış patates.",
      detailDesc: "Dışı altın sarısı çıtır, içi yumuşak günlük taze patates kızartması.",
      featured: false,
      bestseller: false,
      tags: ["vejetaryen", "glutensiz"],
      allergens: [],
      options: [
        "Paylaşımlık Büyük Boy (+45 ₺)",
        "Eritilmiş Cheddar Sos (+40 ₺)"
      ]
    },
    {
      id: "cajun-patates",
      category: "yan-urun",
      name: "Baharatlı Cajun Patates",
      price: 125,
      portion: "",
      shortDesc: "İsli kırmızı biber, sarımsak tozu ve acı baharatlı cajun harmanlı patates.",
      detailDesc: "Kızgın sepette kendi hazırladığımız acı-aromatik Cajun baharatıyla harmanlanarak sıcak servis edilir.",
      featured: false,
      bestseller: false,
      tags: ["vejetaryen", "acili", "glutensiz"],
      allergens: [],
      options: [
        "Paylaşımlık Büyük Boy (+45 ₺)",
        "Acı Chipotle Mayo (+35 ₺)"
      ]
    },
    {
      id: "sogan-halkasi",
      category: "yan-urun",
      name: "Çıtır Soğan Halkası",
      price: 135,
      portion: "8'li",
      shortDesc: "İnce kaplamalı bütün beyaz soğan halkaları, yanında ballı hardal sos.",
      detailDesc: "Hamuru ağırlaştırmayan hafif panko kaplamalı 8 adet çıtır soğan halkası.",
      featured: false,
      bestseller: false,
      tags: ["vejetaryen"],
      allergens: ["Glüten", "Süt", "Hardal"],
      options: [
        "12'li Büyük Porsiyon (+45 ₺)"
      ]
    },
    {
      id: "tavuk-tenders",
      category: "yan-urun",
      name: "Çıtır Tavuk Tenders",
      price: 195,
      portion: "5'li",
      shortDesc: "Ayran marineli 5 adet tavuk bonfile şerit, yanında Döküm imza sos.",
      detailDesc: "Tek başına atıştırmalık veya masa paylaşımı için çıtır tavuk bonfile dilimleri.",
      featured: false,
      bestseller: false,
      tags: ["tavuk"],
      allergens: ["Glüten", "Süt", "Yumurta", "Hardal"],
      options: [
        "8'li Paylaşımlık (+85 ₺)",
        "Nashville Acı Yağı Gezdirme (+20 ₺)"
      ]
    },
    {
      id: "dokum-imza-sos",
      category: "soslar",
      name: "Döküm İmza Sos",
      price: 35,
      portion: "",
      shortDesc: "Kornişon parçacıklı, sarımsaklı, hafif tütsülenmiş klasik burger sosu.",
      detailDesc: "Ev yapımı mayonez bazında turşu suyu, tatlı paprika ve tane hardalla hazırlanır.",
      featured: false,
      bestseller: false,
      tags: ["vejetaryen", "glutensiz"],
      allergens: ["Yumurta", "Hardal"],
      options: []
    },
    {
      id: "truflu-mayonez",
      category: "soslar",
      name: "Trüflü Mayonez",
      price: 45,
      portion: "",
      shortDesc: "Siyah trüf aromalı kadifemsi sarımsaklı mayonez.",
      detailDesc: "Özellikle parmesan patates ve Double Truffle Smash için uyumlu yoğun dip sos.",
      featured: false,
      bestseller: false,
      tags: ["vejetaryen", "glutensiz"],
      allergens: ["Yumurta"],
      options: []
    },
    {
      id: "aci-chipotle-mayo",
      category: "soslar",
      name: "Acı Chipotle Mayo",
      price: 35,
      portion: "",
      shortDesc: "İsli chipotle biberi ve lime suyu ile dengelenmiş acı mayonez.",
      detailDesc: "Dumanlı acılık ve taze misket limonu ferahlığını birleştiren el yapımı dip sos.",
      featured: false,
      bestseller: false,
      tags: ["vejetaryen", "acili", "glutensiz"],
      allergens: ["Yumurta"],
      options: []
    },
    {
      id: "balli-hardal",
      category: "soslar",
      name: "Ballı Hardal",
      price: 35,
      portion: "",
      shortDesc: "Tane Dijon hardalı ve çiçek balı ile hazırlanan tatlı-keskin sos.",
      detailDesc: "Çıtır tavuk ve soğan halkalarının yanında dengeli eşlikçi.",
      featured: false,
      bestseller: false,
      tags: ["vejetaryen", "glutensiz"],
      allergens: ["Hardal"],
      options: []
    },
    {
      id: "zencefilli-limonata",
      category: "icecek-tatli",
      name: "Ev Yapımı Zencefilli Limonata",
      price: 130,
      portion: "",
      shortDesc: "Taze sıkım limon, rendelenmiş kök zencefil ve taze nane.",
      detailDesc: "Burger sonrası damağı tazelemek için hafif zencefil dokunuşlu soğuk ev yapımı limonata.",
      featured: false,
      bestseller: false,
      tags: ["vejetaryen", "glutensiz"],
      allergens: [],
      options: ["Maden Sulu Hazırlık (+15 ₺)"]
    },
    {
      id: "kola-zero",
      category: "icecek-tatli",
      name: "Kola / Kola Zero",
      price: 85,
      portion: "330 ml",
      shortDesc: "Buzlu bardak ve taze limon dilimi ile soğuk kutu servis.",
      detailDesc: "Klasik veya şekersiz (Zero) seçeneğiyle soğuk servis.",
      featured: false,
      bestseller: false,
      tags: ["vejetaryen", "glutensiz"],
      allergens: [],
      options: ["Klasik Kola", "Kola Zero"]
    },
    {
      id: "yayik-ayran",
      category: "icecek-tatli",
      name: "Yayık Ayran",
      price: 75,
      portion: "300 ml",
      shortDesc: "Soğuk köpüklü geleneksel yoğurt ayranı.",
      detailDesc: "Acılı burgerlerin yanında serinletici ve yoğun kıvamlı yayık ayran.",
      featured: false,
      bestseller: false,
      tags: ["vejetaryen", "glutensiz"],
      allergens: ["Süt"],
      options: ["Naneli / Sade"]
    },
    {
      id: "sicak-brownie",
      category: "icecek-tatli",
      name: "Sıcak Brownie & Vanilya Dondurma",
      price: 210,
      portion: "",
      shortDesc: "Fırından sıcak %70 bitter çikolatalı brownie ve tek top Madagascar vanilya dondurma.",
      detailDesc: "Döküm tavada ılık servis edilen yoğun çikolatalı brownie üzerine soğuk vanilyalı dondurma.",
      featured: false,
      bestseller: false,
      tags: ["vejetaryen"],
      allergens: ["Glüten", "Süt", "Yumurta"],
      options: ["Dondurmasız Sade (-35 ₺)"]
    }
  ]
};
