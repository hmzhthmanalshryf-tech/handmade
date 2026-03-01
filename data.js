// Mock Data for 20 Handmade Products
const productsData = [
    {
        id: 1,
        name: { ar: "شمعة معطرة باللافندر", en: "Lavender Scented Candle" },
        description: {
            ar: "شمعة صويا طبيعية 100% معطرة بزيت اللافندر العطري النقي، تساعد على الاسترخاء والهدوء.",
            en: "100% natural soy candle scented with pure lavender essential oil, perfect for relaxation and calmness."
        },
        price: 450.00,
        category: "candles",
        image: "assets/images/product-1.jpg",
        isFeatured: true,
        isBestSeller: true,
        stock: 50
    },
    {
        id: 2,
        name: { ar: "شمعة برائحة الفانيليا والكراميل", en: "Vanilla Caramel Candle" },
        description: {
            ar: "شمعة يدوية الصنع برائحة دافئة تجمع بين حلاوة الفانيليا والكراميل.",
            en: "Handmade candle with a warm scent combining the sweetness of vanilla and caramel."
        },
        price: 540.00,
        category: "candles",
        image: "assets/images/product-2.jpg",
        isFeatured: false,
        isBestSeller: true,
        stock: 30
    },
    {
        id: 3,
        name: { ar: "شمعة برائحة خشب الصندل", en: "Sandalwood Scented Candle" },
        description: {
            ar: "شمعة فاخرة برائحة خشب الصندل العميقة والدافئة.",
            en: "Luxury candle with the deep and warm scent of sandalwood."
        },
        price: 600.00,
        category: "candles",
        image: "assets/images/product-3.jpg",
        isFeatured: true,
        isBestSeller: false,
        stock: 45
    },
    {
        id: 4,
        name: { ar: "شمعة برائحة الورد الجوري", en: "Damask Rose Candle" },
        description: {
            ar: "شمعة رومانسية برائحة الورد الجوري الطبيعي.",
            en: "Romantic candle with the scent of natural Damask rose."
        },
        price: 480.00,
        category: "candles",
        image: "assets/images/product-4.jpg",
        isFeatured: false,
        isBestSeller: false,
        stock: 20
    },
    {
        id: 5,
        name: { ar: "طقم أساور خرز بوهيمي", en: "Bohemian Bead Bracelets Set" },
        description: {
            ar: "طقم مكون من 3 أساور مصممة يدويًا بخرز ملون بستايل بوهيمي مميز.",
            en: "Set of 3 handmade bracelets with colorful beads in a unique bohemian style."
        },
        price: 360.00,
        category: "accessories",
        image: "assets/images/product-5.jpg",
        isFeatured: true,
        isBestSeller: false,
        stock: 100
    },
    {
        id: 6,
        name: { ar: "سلسلة فضة مع حجر الفيروز", en: "Silver Necklace with Turquoise Stone" },
        description: {
            ar: "سلسلة أنيقة من الفضة عيار 925 مزينة بحجر الفيروز الطبيعي.",
            en: "Elegant 925 silver necklace adorned with a natural turquoise stone."
        },
        price: 1450.00,
        category: "accessories",
        image: "assets/images/product-6.jpg",
        isFeatured: true,
        isBestSeller: true,
        stock: 15
    },
    {
        id: 7,
        name: { ar: "أقراط نحاسية يدوية", en: "Handmade Copper Earrings" },
        description: {
            ar: "أقراط نحاسية بتصميم هندسي فريد، مشغولة يدويًا بدقة.",
            en: "Copper earrings with a unique geometric design, meticulously handcrafted."
        },
        price: 660.00,
        category: "accessories",
        image: "assets/images/product-7.jpg",
        isFeatured: false,
        isBestSeller: false,
        stock: 25
    },
    {
        id: 8,
        name: { ar: "خاتم فضة كلاسيكي", en: "Classic Silver Ring" },
        description: {
            ar: "خاتم فضة بسيط وأنيق يناسب الاستخدام اليومي.",
            en: "Simple and elegant silver ring suitable for daily wear."
        },
        price: 840.00,
        category: "accessories",
        image: "assets/images/product-8.jpg",
        isFeatured: false,
        isBestSeller: true,
        stock: 40
    },
    {
        id: 9,
        name: { ar: "لوحة خشبية محفورة", en: "Engraved Wooden Wall Art" },
        description: {
            ar: "لوحة جدارية من الخشب الطبيعي محفورة بعبارات تحفيزية.",
            en: "Natural wood wall art engraved with motivational quotes."
        },
        price: 1050.00,
        category: "woodwork",
        image: "assets/images/product-9.jpg",
        isFeatured: true,
        isBestSeller: false,
        stock: 10
    },
    {
        id: 10,
        name: { ar: "صندوق مجوهرات خشبي", en: "Wooden Jewelry Box" },
        description: {
            ar: "صندوق مجوهرات مصنوع من خشب الجوز الفاخر مع بطانة مخملية.",
            en: "Jewelry box made of premium walnut wood with a velvet lining."
        },
        price: 1650.00,
        category: "woodwork",
        image: "assets/images/product-10.jpg",
        isFeatured: false,
        isBestSeller: true,
        stock: 8
    },
    {
        id: 11,
        name: { ar: "حامل شموع خشبي", en: "Wooden Candle Holder" },
        description: {
            ar: "حامل شموع بتصميم ريفي يضيف لمسة دافئة لمنزلك.",
            en: "Rustic style candle holder adds a warm touch to your home."
        },
        price: 540.00,
        category: "woodwork",
        image: "assets/images/product-11.jpg",
        isFeatured: false,
        isBestSeller: false,
        stock: 20
    },
    {
        id: 12,
        name: { ar: "صينية تقديم خشبية", en: "Wooden Serving Tray" },
        description: {
            ar: "صينية تقديم أنيقة مصنوعة من خشب البلوط المتين.",
            en: "Elegant serving tray made of durable oak wood."
        },
        price: 1200.00,
        category: "woodwork",
        image: "assets/images/product-12.jpg",
        isFeatured: true,
        isBestSeller: true,
        stock: 12
    },
    {
        id: 13,
        name: { ar: "مج مطبوع بتصميم رمضاني", en: "Printed Mug (Ramadan Design)" },
        description: {
            ar: "مج سيراميك عالي الجودة مطبوع عليه تصميم رمضاني مميز.",
            en: "High-quality ceramic mug printed with a unique Ramadan design."
        },
        price: 300.00,
        category: "mugs",
        image: "assets/images/product-13.jpg",
        isFeatured: false,
        isBestSeller: false,
        stock: 60
    },
    {
        id: 14,
        name: { ar: "مج سحري مخصص", en: "Custom Magic Mug" },
        description: {
            ar: "مج سحري يظهر الصورة عند إضافة مشروب ساخن.",
            en: "Magic mug that reveals your custom image when hot liquid is added."
        },
        price: 450.00,
        category: "mugs",
        image: "assets/images/product-14.jpg",
        isFeatured: true,
        isBestSeller: true,
        stock: 35
    },
    {
        id: 15,
        name: { ar: "مج بتصميم كوفي لافرز", en: "Coffee Lovers Mug" },
        description: {
            ar: "مج أبيض كلاسيكي مطبوع عليه اقتباس لمحبي القهوة.",
            en: "Classic white mug printed with a quote for coffee lovers."
        },
        price: 240.00,
        category: "mugs",
        image: "assets/images/product-15.jpg",
        isFeatured: false,
        isBestSeller: true,
        stock: 80
    },
    {
        id: 16,
        name: { ar: "تيشرت قطن بطباعة DTF", en: "Cotton T-shirt with DTF Print" },
        description: {
            ar: "تيشرت قطن 100% مريح بطباعة DTF عالية الجودة.",
            en: "Comfortable 100% cotton T-shirt with high-quality DTF print."
        },
        price: 750.00,
        category: "apparel",
        image: "assets/images/product-16.jpg",
        isFeatured: true,
        isBestSeller: true,
        stock: 50
    },
    {
        id: 17,
        name: { ar: "هودي شتوي מטبوع", en: "Printed Winter Hoodie" },
        description: {
            ar: "هودي شتوي دافئ بتصميم عصري مطبوع.",
            en: "Warm winter hoodie with a modern printed design."
        },
        price: 1350.00,
        category: "apparel",
        image: "assets/images/product-17.jpg",
        isFeatured: true,
        isBestSeller: false,
        stock: 25
    },
    {
        id: 18,
        name: { ar: "حقيبة قماشية (Tote Bag)", en: "Canvas Tote Bag" },
        description: {
            ar: "حقيبة قماشية عملية وصديقة للبيئة مطبوعة بتصميم فني.",
            en: "Practical and eco-friendly canvas tote bag printed with an artistic design."
        },
        price: 360.00,
        category: "bags",
        image: "assets/images/product-18.jpg",
        isFeatured: false,
        isBestSeller: true,
        stock: 100
    },
    {
        id: 19,
        name: { ar: "حقيبة مكياج قماشية صغيرة", en: "Small Canvas Makeup Bag" },
        description: {
            ar: "حقيبة صغيرة بزمام لتنظيم المكياج أو الأدوات الصغيرة.",
            en: "Small zippered bag for organizing makeup or small items."
        },
        price: 240.00,
        category: "bags",
        image: "assets/images/product-19.jpg",
        isFeatured: false,
        isBestSeller: false,
        stock: 40
    },
    {
        id: 20,
        name: { ar: "حقيبة قماشية بتطريز يدوي", en: "Hand-embroidered Tote Bag" },
        description: {
            ar: "حقيبة قماشية مميزة مع تفاصيل تطريز يدوية جميلة.",
            en: "Unique canvas tote bag with beautiful hand-embroidered details."
        },
        price: 750.00,
        category: "bags",
        image: "assets/images/product-20.jpg",
        isFeatured: true,
        isBestSeller: false,
        stock: 15
    }
];
