/**
 * VANTA — DROP 01: CONCRETE SILENCE
 * Centralized Owner Configuration & Bilingual (AR / EN) Product Data Model.
 * Single source of truth for all 18 products across 6 categories.
 *
 * OWNER CONFIGURATION NOTES:
 * - Edit whatsappNumber (international format without +) and whatsappDisplay here.
 * - Each available color variant maps 1-to-1 to its own dedicated JPG & WebP asset
 *   (zero cross-product image duplication).
 * - Size Guide measurements are marked "TBD" / "قيد التأكيد" until confirmed by the owner.
 */

const VANTA_CONFIG = {
  brandName: "VANTA",
  collectionName: "DROP 01 — CONCRETE SILENCE",
  siteUrl: "https://abdox2028-wq.github.io/vanta-demo/",
  whatsappNumber: "201123813905",
  whatsappDisplay: "01123813905",

  // 18-product catalog — single synchronized source of truth across AR & EN
  // Every available color variant uses its own dedicated, unique JPG & WebP asset.
  products: [
    // ================= 1. HOODIES (3) =================
    {
      id: "vnt-h1",
      category: "hoodies",
      priceNum: 1650,
      isNewArrival: true,
      name: { en: "Concrete Oversized Hoodie", ar: "هودي واسع ثقيل Concrete" },
      categoryLabel: { en: "Hoodies", ar: "هوديز" },
      priceLabel: { en: "1,650 EGP", ar: "1,650 ج.م" },
      tag: { en: "NEW", ar: "جديد" },
      availability: { en: "In Collection", ar: "ضمن التشكيلة" },
      fabric: { en: "Heavyweight loopback cotton fleece", ar: "قطن فليس ثقيل" },
      fit: { en: "Relaxed oversized dropped-shoulder cut", ar: "قصة واسعة بأكتاف ساقطة" },
      care: {
        en: "Wash cold inside out with similar dark colors. Lay flat or hang dry away from direct heat. Do not bleach.",
        ar: "يُغسل بماء بارد على الوجه الداخلي مع الألوان الداكنة. يُجفف مفروداً بعيداً عن الحرارة المباشرة. بدون مبيض."
      },
      description: {
        en: "Signature pullover hoodie crafted in structured heavyweight fleece with a double-layer hood and front kangaroo pocket.",
        ar: "هودي أساسي ثقيل بقصة واسعة مع كابيشون مزدوج الطبقة وجيب أمامي عملي."
      },
      sizes: ["S", "M", "L", "XL", "XXL"],
      unavailableSizes: ["XXL"],
      defaultSize: "L",
      variants: [
        {
          id: "vnt-h1-jet-black",
          name: { en: "Jet Black", ar: "أسود فاحم" },
          hex: "#141414",
          available: true,
          imageJpg: "images/hoodie-black.jpg",
          imageWebp: "images/hoodie-black.webp",
          alt: { en: "VANTA Concrete Oversized Hoodie in Jet Black", ar: "هودي واسع ثقيل Concrete باللون الأسود الفاحم" }
        },
        {
          id: "vnt-h1-raw-cream",
          name: { en: "Raw Cream", ar: "كريمي خام" },
          hex: "#EAE4D7",
          available: false,
          imageJpg: "",
          imageWebp: "",
          alt: { en: "VANTA Concrete Oversized Hoodie in Raw Cream", ar: "هودي واسع ثقيل Concrete باللون الكريمي الخام" }
        }
      ]
    },
    {
      id: "vnt-h2",
      category: "hoodies",
      priceNum: 1780,
      isNewArrival: false,
      name: { en: "Washed Charcoal Zip-Up Hoodie", ar: "هودي رمادي فحمي بسوستة" },
      categoryLabel: { en: "Hoodies", ar: "هوديز" },
      priceLabel: { en: "1,780 EGP", ar: "1,780 ج.م" },
      tag: { en: "DROP 01", ar: "الإصدار 01" },
      availability: { en: "In Collection", ar: "ضمن التشكيلة" },
      fabric: { en: "Washed heavyweight cotton fleece", ar: "قطن فليس ثقيل مغسول" },
      fit: { en: "Boxy full-zip silhouette with wide rib cuffs", ar: "قصة واسعة بسوستة كاملة وأساور عريضة" },
      care: {
        en: "Zip closed before washing cold inside out. Wash separately on first wash due to pigment finish. Hang dry.",
        ar: "أغلق السوستة قبل الغسيل بماء بارد على الوجه الداخلي. يُغسل منفرداً في أول غسلة بسبب الصبغة المغسولة."
      },
      description: {
        en: "Washed charcoal zip hoodie built for layering over boxy tees, finished with a matte metal zipper and split kangaroo pockets.",
        ar: "هودي بسوستة كاملة ولون فحمي مغسول مثالي للارتداء فوق التيشيرتات الواسعة."
      },
      sizes: ["S", "M", "L", "XL", "XXL"],
      unavailableSizes: [],
      defaultSize: "L",
      variants: [
        {
          id: "vnt-h2-washed-charcoal",
          name: { en: "Washed Charcoal", ar: "فحمي مغسول" },
          hex: "#46494C",
          available: true,
          imageJpg: "images/hoodie-charcoal.jpg",
          imageWebp: "images/hoodie-charcoal.webp",
          alt: { en: "VANTA Washed Charcoal Zip-Up Hoodie", ar: "هودي رمادي فحمي بسوستة من VANTA" }
        },
        {
          id: "vnt-h2-obsidian",
          name: { en: "Obsidian Black", ar: "أسود أوبسيديان" },
          hex: "#121212",
          available: false,
          imageJpg: "",
          imageWebp: "",
          alt: { en: "VANTA Zip-Up Hoodie in Obsidian Black", ar: "هودي بسوستة باللون الأسود" }
        },
        {
          id: "vnt-h2-slate-ash",
          name: { en: "Slate Ash", ar: "رمادي أردوازي" },
          hex: "#6C7278",
          available: false,
          imageJpg: "",
          imageWebp: "",
          alt: { en: "VANTA Zip-Up Hoodie in Slate Ash", ar: "هودي بسوستة باللون الرمادي الأردوازي" }
        }
      ]
    },
    {
      id: "vnt-h3",
      category: "hoodies",
      priceNum: 1720,
      isNewArrival: false,
      name: { en: "Ash Stone Heavyweight Hoodie", ar: "هودي حجري ثقيل Ash Stone" },
      categoryLabel: { en: "Hoodies", ar: "هوديز" },
      priceLabel: { en: "1,720 EGP", ar: "1,720 ج.م" },
      tag: { en: "CORE", ar: "أساسي" },
      availability: { en: "In Collection", ar: "ضمن التشكيلة" },
      fabric: { en: "Brushed heavyweight cotton fleece", ar: "قطن فليس ثقيل ناعم" },
      fit: { en: "Relaxed boxy architectural fit", ar: "قصة واسعة مريحة وثابتة" },
      care: {
        en: "Machine wash cold with light or neutral tones. Reshape while damp and dry flat.",
        ar: "يُغسل بماء بارد مع الألوان الفاتحة أو المحايدة. يُجفف مفروداً للحفاظ على القصة."
      },
      description: {
        en: "Muted stone-grey pullover hoodie designed for monochrome everyday layering with clean shoulder structure.",
        ar: "هودي بلون رمادي حجري هادئ مصمم للتنسيق الأحادي اليومي."
      },
      sizes: ["S", "M", "L", "XL"],
      unavailableSizes: ["S"],
      defaultSize: "L",
      variants: [
        {
          id: "vnt-h3-ash-stone",
          name: { en: "Ash Stone", ar: "رمادي حجري" },
          hex: "#B9B8B2",
          available: true,
          imageJpg: "images/hoodie-stone.jpg",
          imageWebp: "images/hoodie-stone.webp",
          alt: { en: "VANTA Ash Stone Heavyweight Hoodie in Ash Stone", ar: "هودي حجري ثقيل باللون الرمادي الحجري" }
        },
        {
          id: "vnt-h3-warm-taupe",
          name: { en: "Warm Taupe", ar: "بيج رمادي دافئ" },
          hex: "#8B8178",
          available: false,
          imageJpg: "",
          imageWebp: "",
          alt: { en: "VANTA Heavyweight Hoodie in Warm Taupe", ar: "هودي ثقيل باللون البيج الرمادي" }
        }
      ]
    },

    // ================= 2. T-SHIRTS (3) =================
    {
      id: "vnt-t1",
      category: "tees",
      priceNum: 850,
      isNewArrival: true,
      name: { en: "Monolith Boxy Heavy Tee", ar: "تيشيرت أوف وايت ثقيل Monolith" },
      categoryLabel: { en: "T-Shirts", ar: "تيشيرتات" },
      priceLabel: { en: "850 EGP", ar: "850 ج.م" },
      tag: { en: "NEW", ar: "جديد" },
      availability: { en: "In Collection", ar: "ضمن التشكيلة" },
      fabric: { en: "Heavyweight combed cotton jersey", ar: "قطن جيرسي ثقيل ممشط" },
      fit: { en: "Relaxed boxy cut with thick rib collar", ar: "قصة واسعة بياقة دائرية سميكة" },
      care: {
        en: "Machine wash cold with light colors. Do not tumble dry on high heat. Iron on low if needed.",
        ar: "يُغسل بماء بارد مع الألوان الفاتحة. تجنب التجفيف الحراري العالي. يُكوى على حرارة منخفضة."
      },
      description: {
        en: "Structured off-white boxy tee with clean drape and a dense collar designed for standalone wear or layering.",
        ar: "تيشيرت واسع بلون أوف وايت بخامة قطنية متماسكة وياقة دائرية كثيفة."
      },
      sizes: ["S", "M", "L", "XL", "XXL"],
      unavailableSizes: [],
      defaultSize: "L",
      variants: [
        {
          id: "vnt-t1-off-white",
          name: { en: "Off-White", ar: "أوف وايت" },
          hex: "#EFECE4",
          available: true,
          imageJpg: "images/tee-offwhite.jpg",
          imageWebp: "images/tee-offwhite.webp",
          alt: { en: "VANTA Monolith Boxy Heavy Tee in Off-White", ar: "تيشيرت ثقيل Monolith باللون الأوف وايت" }
        },
        {
          id: "vnt-t1-chalk-grey",
          name: { en: "Chalk Grey", ar: "رمادي فاتح" },
          hex: "#C8C8C4",
          available: false,
          imageJpg: "",
          imageWebp: "",
          alt: { en: "VANTA Monolith Boxy Tee in Chalk Grey", ar: "تيشيرت ثقيل باللون الرمادي الفاتح" }
        }
      ]
    },
    {
      id: "vnt-t2",
      category: "tees",
      priceNum: 940,
      isNewArrival: false,
      name: { en: "Concrete Grid Graphic Tee", ar: "تيشيرت جرافيك رمادي مغسول" },
      categoryLabel: { en: "T-Shirts", ar: "تيشيرتات" },
      priceLabel: { en: "940 EGP", ar: "940 ج.م" },
      tag: { en: "ARCHIVE", ar: "أرشيف" },
      availability: { en: "In Collection", ar: "ضمن التشكيلة" },
      fabric: { en: "Washed cotton jersey", ar: "قطن جيرسي مغسول" },
      fit: { en: "Loose streetwear cut", ar: "قصة Streetwear واسعة" },
      care: {
        en: "Always wash cold inside out to protect the front graphic. Do not iron directly over the print.",
        ar: "يُغسل بماء بارد على الوجه الداخلي لحماية الطباعة. لا يُكوى مباشرة على الرسمة."
      },
      description: {
        en: "Washed charcoal tee featuring minimalist architectural line geometry across the chest.",
        ar: "تيشيرت رمادي مغسول بطباعة هندسية بسيطة متناسقة مع هوية الإصدار."
      },
      sizes: ["S", "M", "L", "XL"],
      unavailableSizes: [],
      defaultSize: "L",
      variants: [
        {
          id: "vnt-t2-faded-charcoal",
          name: { en: "Faded Charcoal", ar: "فحمي مغسول" },
          hex: "#343638",
          available: true,
          imageJpg: "images/tee-graphic.jpg",
          imageWebp: "images/tee-graphic.webp",
          alt: { en: "VANTA Concrete Grid Graphic Tee in Faded Charcoal", ar: "تيشيرت جرافيك باللون الفحمي المغسول" }
        },
        {
          id: "vnt-t2-optic-white",
          name: { en: "Optic White", ar: "أبيض ناصع" },
          hex: "#F4F4F0",
          available: false,
          imageJpg: "",
          imageWebp: "",
          alt: { en: "VANTA Graphic Tee in Optic White", ar: "تيشيرت جرافيك باللون الأبيض" }
        },
        {
          id: "vnt-t2-vintage-brown",
          name: { en: "Vintage Brown", ar: "بني فينتاج" },
          hex: "#5A463A",
          available: false,
          imageJpg: "",
          imageWebp: "",
          alt: { en: "VANTA Graphic Tee in Vintage Brown", ar: "تيشيرت جرافيك باللون البني" }
        }
      ]
    },
    {
      id: "vnt-t3",
      category: "tees",
      priceNum: 790,
      isNewArrival: false,
      name: { en: "Obsidian Core Basic Tee", ar: "تيشيرت أساسي أسود مطفي" },
      categoryLabel: { en: "T-Shirts", ar: "تيشيرتات" },
      priceLabel: { en: "790 EGP", ar: "790 ج.م" },
      tag: { en: "CORE", ar: "أساسي" },
      availability: { en: "In Collection", ar: "ضمن التشكيلة" },
      fabric: { en: "Mid-to-heavy matte cotton jersey", ar: "قطن جيرسي مطفي متماسك" },
      fit: { en: "Relaxed everyday cut", ar: "قصة يومية واسعة ومريحة" },
      care: {
        en: "Wash cold with dark garments. Hang dry in shade to preserve deep black tone.",
        ar: "يُغسل بماء بارد مع الملابس الداكنة. يُجفف في الظل للحفاظ على درجة اللون الأسود."
      },
      description: {
        en: "Essential matte black streetwear tee built for daily rotation with clean hems and relaxed proportions.",
        ar: "تيشيرت Streetwear أسود فاحم للاستخدام اليومي بقصة مريحة وتقفيل نظيف."
      },
      sizes: ["S", "M", "L", "XL", "XXL"],
      unavailableSizes: ["XXL"],
      defaultSize: "L",
      variants: [
        {
          id: "vnt-t3-jet-black",
          name: { en: "Jet Black", ar: "أسود فاحم" },
          hex: "#111111",
          available: true,
          imageJpg: "images/tee-black.jpg",
          imageWebp: "images/tee-black.webp",
          alt: { en: "VANTA Obsidian Core Basic Tee in Jet Black", ar: "تيشيرت أساسي باللون الأسود الفاحم" }
        },
        {
          id: "vnt-t3-dark-slate",
          name: { en: "Dark Slate", ar: "رمادي داكن" },
          hex: "#43484E",
          available: false,
          imageJpg: "",
          imageWebp: "",
          alt: { en: "VANTA Basic Tee in Dark Slate", ar: "تيشيرت أساسي باللون الرمادي الداكن" }
        }
      ]
    },

    // ================= 3. SWEATPANTS (3) =================
    {
      id: "vnt-s1",
      category: "sweatpants",
      priceNum: 1380,
      isNewArrival: true,
      name: { en: "Void Baggy Heavy Sweatpants", ar: "سويت بانتس باجي ثقيل Void" },
      categoryLabel: { en: "Sweatpants", ar: "سويت بانتس" },
      priceLabel: { en: "1,380 EGP", ar: "1,380 ج.م" },
      tag: { en: "NEW", ar: "جديد" },
      availability: { en: "In Collection", ar: "ضمن التشكيلة" },
      fabric: { en: "Heavyweight loopback fleece", ar: "قطن فليس ثقيل" },
      fit: { en: "Wide baggy open-hem silhouette", ar: "قصة باجي واسعة بحافة مفتوحة" },
      care: {
        en: "Machine wash cold inside out with darks. Tie drawcord before washing. Hang dry.",
        ar: "يُغسل بماء بارد على الوجه الداخلي مع الألوان الداكنة. اربط رباط الخصر قبل الغسيل."
      },
      description: {
        en: "Full-drape baggy sweatpants with deep side pockets, tonal drawcord waist, and clean open-hem break.",
        ar: "سويت بانتس باجي واسع بجيوب جانبية عميقة وحزام خصر متناسق."
      },
      sizes: ["S", "M", "L", "XL", "XXL"],
      unavailableSizes: [],
      defaultSize: "L",
      variants: [
        {
          id: "vnt-s1-jet-black",
          name: { en: "Jet Black", ar: "أسود فاحم" },
          hex: "#141414",
          available: true,
          imageJpg: "images/sweat-baggy.jpg",
          imageWebp: "images/sweat-baggy.webp",
          alt: { en: "VANTA Void Baggy Heavy Sweatpants in Jet Black", ar: "سويت بانتس باجي ثقيل باللون الأسود الفاحم" }
        },
        {
          id: "vnt-s1-heather-grey",
          name: { en: "Heather Grey", ar: "رمادي ميلانج" },
          hex: "#9A9D9E",
          available: false,
          imageJpg: "",
          imageWebp: "",
          alt: { en: "VANTA Baggy Sweatpants in Heather Grey", ar: "سويت بانتس باجي باللون الرمادي" }
        },
        {
          id: "vnt-s1-stone",
          name: { en: "Stone", ar: "حجري" },
          hex: "#B6B0A4",
          available: false,
          imageJpg: "",
          imageWebp: "",
          alt: { en: "VANTA Baggy Sweatpants in Stone", ar: "سويت بانتس باجي باللون الحجري" }
        }
      ]
    },
    {
      id: "vnt-s2",
      category: "sweatpants",
      priceNum: 1320,
      isNewArrival: false,
      name: { en: "Axis Straight-Fit Sweatpants", ar: "سويت بانتس قصة مستقيمة Axis" },
      categoryLabel: { en: "Sweatpants", ar: "سويت بانتس" },
      priceLabel: { en: "1,320 EGP", ar: "1,320 ج.م" },
      tag: { en: "CORE", ar: "أساسي" },
      availability: { en: "In Collection", ar: "ضمن التشكيلة" },
      fabric: { en: "Brushed cotton fleece", ar: "قطن فليس ناعم" },
      fit: { en: "Clean straight-leg relaxed fit", ar: "قصة مستقيمة واسعة ومرتبة" },
      care: {
        en: "Wash cold on gentle cycle with similar neutral tones. Dry flat or hang dry.",
        ar: "يُغسل بماء بارد على دورة لطيفة مع الألوان المحايدة. يُجفف بعيداً عن الحرارة المباشرة."
      },
      description: {
        en: "Structured straight-leg fleece sweatpants offering everyday comfort with a sharp vertical line.",
        ar: "بنطال قطني بقصة مستقيمة تمنح راحة يومية ومظهراً متناسقاً مع السنيكرز."
      },
      sizes: ["S", "M", "L", "XL"],
      unavailableSizes: [],
      defaultSize: "L",
      variants: [
        {
          id: "vnt-s2-heather-grey",
          name: { en: "Heather Grey", ar: "رمادي فاتح" },
          hex: "#A5A8AA",
          available: true,
          imageJpg: "images/sweat-straight.jpg",
          imageWebp: "images/sweat-straight.webp",
          alt: { en: "VANTA Axis Straight-Fit Sweatpants in Heather Grey", ar: "سويت بانتس مستقيم باللون الرمادي الفاتح" }
        },
        {
          id: "vnt-s2-charcoal-ash",
          name: { en: "Charcoal Ash", ar: "رمادي فحمي" },
          hex: "#3C3E40",
          available: false,
          imageJpg: "",
          imageWebp: "",
          alt: { en: "VANTA Straight-Fit Sweatpants in Charcoal Ash", ar: "سويت بانتس مستقيم باللون الرمادي الفحمي" }
        },
        {
          id: "vnt-s2-oatmeal",
          name: { en: "Oatmeal", ar: "بيج شوفان" },
          hex: "#D6CFC3",
          available: false,
          imageJpg: "",
          imageWebp: "",
          alt: { en: "VANTA Straight-Fit Sweatpants in Oatmeal", ar: "سويت بانتس مستقيم باللون البيج" }
        }
      ]
    },
    {
      id: "vnt-s3",
      category: "sweatpants",
      priceNum: 1290,
      isNewArrival: false,
      name: { en: "Sector Cuffed Heavy Sweatpants", ar: "سويت بانتس بأساور سفلية Sector" },
      categoryLabel: { en: "Sweatpants", ar: "سويت بانتس" },
      priceLabel: { en: "1,290 EGP", ar: "1,290 ج.م" },
      tag: { en: "DROP 01", ar: "الإصدار 01" },
      availability: { en: "In Collection", ar: "ضمن التشكيلة" },
      fabric: { en: "Combed fleece with elastic ankle cuffs", ar: "قطن فليس بأساور كاحل مرنة" },
      fit: { en: "Relaxed thigh with structured ankle cuff", ar: "فخذ مريح مع أساور كاحل متماسكة" },
      care: {
        en: "Wash cold inside out with dark colors. Avoid high-heat drying to protect cuff elasticity.",
        ar: "يُغسل بماء بارد على الوجه الداخلي مع الألوان الداكنة. تجنب الحرارة العالية للحفاظ على مرونة الأساور."
      },
      description: {
        en: "Cuffed sweatpants tailored for clean sneaker stacking with concealed back pocket.",
        ar: "سويت بانتس بأساور سفلية متماسكة وجيب خلفي عملي."
      },
      sizes: ["S", "M", "L", "XL", "XXL"],
      unavailableSizes: ["S"],
      defaultSize: "L",
      variants: [
        {
          id: "vnt-s3-deep-navy",
          name: { en: "Deep Navy", ar: "كحلي داكن" },
          hex: "#1C2433",
          available: true,
          imageJpg: "images/sweat-cuffed.jpg",
          imageWebp: "images/sweat-cuffed.webp",
          alt: { en: "VANTA Sector Cuffed Heavy Sweatpants in Deep Navy", ar: "سويت بانتس بأساور سفلية باللون الكحلي الداكن" }
        },
        {
          id: "vnt-s3-jet-black",
          name: { en: "Jet Black", ar: "أسود فاحم" },
          hex: "#131313",
          available: false,
          imageJpg: "",
          imageWebp: "",
          alt: { en: "VANTA Cuffed Sweatpants in Jet Black", ar: "سويت بانتس بأساور باللون الأسود" }
        },
        {
          id: "vnt-s3-graphite",
          name: { en: "Graphite", ar: "جرافيت" },
          hex: "#505356",
          available: false,
          imageJpg: "",
          imageWebp: "",
          alt: { en: "VANTA Cuffed Sweatpants in Graphite", ar: "سويت بانتس بأساور باللون الجرافيت" }
        }
      ]
    },

    // ================= 4. PANTS & CARGOS (3) =================
    {
      id: "vnt-p1",
      category: "pants",
      priceNum: 1680,
      isNewArrival: true,
      name: { en: "Unit-02 Tactical Cargo Pants", ar: "بنطال كارجو عملي Unit-02" },
      categoryLabel: { en: "Pants & Cargos", ar: "بناطيل وكارجو" },
      priceLabel: { en: "1,680 EGP", ar: "1,680 ج.م" },
      tag: { en: "NEW", ar: "جديد" },
      availability: { en: "In Collection", ar: "ضمن التشكيلة" },
      fabric: { en: "Structured cotton ripstop twill", ar: "قطن ريبستوب متين" },
      fit: { en: "Loose straight cargo with articulated knees", ar: "قصة كارجو واسعة بجيوب جانبية كبيرة" },
      care: {
        en: "Empty pockets and fasten closures before washing cold. Hang dry. Warm iron if needed.",
        ar: "أفرغ الجيوب وأغلق الأزرار قبل الغسيل بماء بارد. يُجفف معلقاً."
      },
      description: {
        en: "Multi-pocket urban cargo pants featuring gusseted side pockets and adjustable hem toggles.",
        ar: "بنطال كارجو متعدد الجيوب بخامة متينة وحافة سفلية قابلة للتعديل."
      },
      sizes: ["S", "M", "L", "XL", "XXL"],
      unavailableSizes: [],
      defaultSize: "L",
      variants: [
        {
          id: "vnt-p1-olive",
          name: { en: "Tactical Olive", ar: "زيتوني" },
          hex: "#4B533E",
          available: true,
          imageJpg: "images/pants-cargo.jpg",
          imageWebp: "images/pants-cargo.webp",
          alt: { en: "VANTA Unit-02 Tactical Cargo Pants in Olive", ar: "بنطال كارجو عملي باللون الزيتوني" }
        },
        {
          id: "vnt-p1-khaki",
          name: { en: "Khaki", ar: "كاكي" },
          hex: "#9E9178",
          available: false,
          imageJpg: "",
          imageWebp: "",
          alt: { en: "VANTA Cargo Pants in Khaki", ar: "بنطال كارجو باللون الكاكي" }
        },
        {
          id: "vnt-p1-matte-black",
          name: { en: "Matte Black", ar: "أسود مطفي" },
          hex: "#161616",
          available: false,
          imageJpg: "",
          imageWebp: "",
          alt: { en: "VANTA Cargo Pants in Matte Black", ar: "بنطال كارجو باللون الأسود" }
        }
      ]
    },
    {
      id: "vnt-p2",
      category: "pants",
      priceNum: 1590,
      isNewArrival: false,
      name: { en: "Monolith Wide-Leg Trousers", ar: "بنطال واسع الأرجل Monolith" },
      categoryLabel: { en: "Pants & Cargos", ar: "بناطيل وكارجو" },
      priceLabel: { en: "1,590 EGP", ar: "1,590 ج.م" },
      tag: { en: "DROP 01", ar: "الإصدار 01" },
      availability: { en: "In Collection", ar: "ضمن التشكيلة" },
      fabric: { en: "Matte woven twill blend", ar: "تويل مطفي منسوج" },
      fit: { en: "Full wide-leg pleated cut", ar: "قصة واسعة بكسرات أمامية" },
      care: {
        en: "Gentle cold wash or dry clean. Steam or press on low heat to keep front pleats crisp.",
        ar: "غسيل لطيف بماء بارد أو تنظيف جاف. يُكوى بالبخار للحفاظ على الكسرات الأمامية."
      },
      description: {
        en: "Architectural wide-leg trousers with front pleats and fluid drape for elevated monochrome outfits.",
        ar: "بنطال واسع الأرجل بانسدال أنيق يتناغم مع الهوديز والجواكت."
      },
      sizes: ["S", "M", "L", "XL"],
      unavailableSizes: [],
      defaultSize: "L",
      variants: [
        {
          id: "vnt-p2-pitch-black",
          name: { en: "Pitch Black", ar: "أسود داكن" },
          hex: "#121212",
          available: true,
          imageJpg: "images/pants-wide.jpg",
          imageWebp: "images/pants-wide.webp",
          alt: { en: "VANTA Monolith Wide-Leg Trousers in Pitch Black", ar: "بنطال واسع الأرجل باللون الأسود الداكن" }
        },
        {
          id: "vnt-p2-iron-grey",
          name: { en: "Iron Grey", ar: "رمادي حديدي" },
          hex: "#4D4F52",
          available: false,
          imageJpg: "",
          imageWebp: "",
          alt: { en: "VANTA Wide-Leg Trousers in Iron Grey", ar: "بنطال واسع باللون الرمادي" }
        },
        {
          id: "vnt-p2-espresso",
          name: { en: "Dark Espresso", ar: "بني إسبريسو" },
          hex: "#382C26",
          available: false,
          imageJpg: "",
          imageWebp: "",
          alt: { en: "VANTA Wide-Leg Trousers in Dark Espresso", ar: "بنطال واسع باللون البني" }
        }
      ]
    },
    {
      id: "vnt-p3",
      category: "pants",
      priceNum: 1540,
      isNewArrival: false,
      name: { en: "Concrete Utility Work Pants", ar: "بنطال عمل عملي Utility" },
      categoryLabel: { en: "Pants & Cargos", ar: "بناطيل وكارجو" },
      priceLabel: { en: "1,540 EGP", ar: "1,540 ج.م" },
      tag: { en: "ARCHIVE", ar: "أرشيف" },
      availability: { en: "In Collection", ar: "ضمن التشكيلة" },
      fabric: { en: "Heavyweight double-knee duck canvas", ar: "كانفاس ثقيل مزدوج الركبة" },
      fit: { en: "Relaxed straight workwear silhouette", ar: "قصة مستقيمة واسعة للعمل اليومي" },
      care: {
        en: "Wash cold with similar neutral tones. Air dry to maintain canvas structure.",
        ar: "يُغسل بماء بارد مع الألوان المحايدة. يُجفف في الهواء للحفاظ على متانة الكانفاس."
      },
      description: {
        en: "Double-knee utility trousers engineered with reinforced panels, utility loop, and matte hardware.",
        ar: "بنطال Utility بخياطة مقوّاة وتصميم عملي بلون بيج رملي."
      },
      sizes: ["S", "M", "L", "XL", "XXL"],
      unavailableSizes: ["XXL"],
      defaultSize: "L",
      variants: [
        {
          id: "vnt-p3-sand-beige",
          name: { en: "Sand Beige", ar: "بيج رملي" },
          hex: "#C7B89E",
          available: true,
          imageJpg: "images/pants-utility.jpg",
          imageWebp: "images/pants-utility.webp",
          alt: { en: "VANTA Concrete Utility Work Pants in Sand Beige", ar: "بنطال عمل عملي باللون البيج الرملي" }
        },
        {
          id: "vnt-p3-washed-black",
          name: { en: "Washed Black", ar: "أسود مغسول" },
          hex: "#232325",
          available: false,
          imageJpg: "",
          imageWebp: "",
          alt: { en: "VANTA Utility Work Pants in Washed Black", ar: "بنطال عمل باللون الأسود المغسول" }
        },
        {
          id: "vnt-p3-clay-olive",
          name: { en: "Clay Olive", ar: "زيتوني طيني" },
          hex: "#6A6B58",
          available: false,
          imageJpg: "",
          imageWebp: "",
          alt: { en: "VANTA Utility Work Pants in Clay Olive", ar: "بنطال عمل باللون الزيتوني" }
        }
      ]
    },

    // ================= 5. OUTERWEAR (3) =================
    {
      id: "vnt-o1",
      category: "outerwear",
      priceNum: 2850,
      isNewArrival: false,
      name: { en: "Axis Technical Shell Jacket", ar: "جاكيت تقني أسود مطفي Axis" },
      categoryLabel: { en: "Outerwear", ar: "جواكت" },
      priceLabel: { en: "2,850 EGP", ar: "2,850 ج.م" },
      tag: { en: "DROP 01", ar: "الإصدار 01" },
      availability: { en: "In Collection", ar: "ضمن التشكيلة" },
      fabric: { en: "Matte technical nylon shell", ar: "نايلون تقني مطفي" },
      fit: { en: "Structured high-collar loose fit", ar: "قصة واسعة بياقة مرتفعة" },
      care: {
        en: "Wipe clean with a damp cloth or gentle cold wash. Do not use fabric softener. Do not iron.",
        ar: "يُنظف بقطعة قماش مبللة أو غسيل بارد لطيف. بدون منعم أقمشة. لا يُكوى."
      },
      description: {
        en: "Matte technical shell jacket with concealed storm placket, articulated sleeves, and drawcord hem.",
        ar: "جاكيت تقني أسود مطفي بسحاب مخفي وحافة سفلية قابلة للتعديل."
      },
      sizes: ["S", "M", "L", "XL", "XXL"],
      unavailableSizes: [],
      defaultSize: "L",
      variants: [
        {
          id: "vnt-o1-matte-black",
          name: { en: "Matte Black", ar: "أسود مطفي" },
          hex: "#131313",
          available: true,
          imageJpg: "images/jacket-shell.jpg",
          imageWebp: "images/jacket-shell.webp",
          alt: { en: "VANTA Axis Technical Shell Jacket in Matte Black", ar: "جاكيت تقني Axis باللون الأسود المطفي" }
        },
        {
          id: "vnt-o1-storm-grey",
          name: { en: "Storm Grey", ar: "رمادي عاصف" },
          hex: "#5A5E63",
          available: false,
          imageJpg: "",
          imageWebp: "",
          alt: { en: "VANTA Technical Shell Jacket in Storm Grey", ar: "جاكيت تقني باللون الرمادي" }
        },
        {
          id: "vnt-o1-dark-olive",
          name: { en: "Dark Olive", ar: "زيتوني داكن" },
          hex: "#384031",
          available: false,
          imageJpg: "",
          imageWebp: "",
          alt: { en: "VANTA Technical Shell Jacket in Dark Olive", ar: "جاكيت تقني باللون الزيتوني" }
        }
      ]
    },
    {
      id: "vnt-o2",
      category: "outerwear",
      priceNum: 2650,
      isNewArrival: false,
      name: { en: "Sector Matte Bomber Jacket", ar: "جاكيت بومبر أسود مطفي Sector" },
      categoryLabel: { en: "Outerwear", ar: "جواكت" },
      priceLabel: { en: "2,650 EGP", ar: "2,650 ج.م" },
      tag: { en: "ARCHIVE", ar: "أرشيف" },
      availability: { en: "In Collection", ar: "ضمن التشكيلة" },
      fabric: { en: "Matte ripstop nylon with quilted lining", ar: "نايلون ريبستوب مطفي ببطانة مبطنة" },
      fit: { en: "Relaxed boxy bomber cut", ar: "قصة بومبر واسعة ومحتشمة" },
      care: {
        en: "Spot clean or professional dry clean recommended. Keep away from direct high heat.",
        ar: "يُفضل التنظيف الموضعي أو التنظيف الجاف. يُحفظ بعيداً عن الحرارة المباشرة."
      },
      description: {
        en: "Structured monochrome bomber featuring matte hardware, ribbed collar, and utility pockets.",
        ar: "جاكيت بومبر أحادي اللون بسوستة معدنية داكنة وجيوب جانبية عملية."
      },
      sizes: ["S", "M", "L", "XL"],
      unavailableSizes: [],
      defaultSize: "L",
      variants: [
        {
          id: "vnt-o2-obsidian-black",
          name: { en: "Obsidian Black", ar: "أسود أوبسيديان" },
          hex: "#151515",
          available: true,
          imageJpg: "images/outerwear-bomber.jpg",
          imageWebp: "images/outerwear-bomber.webp",
          alt: { en: "VANTA Sector Matte Bomber Jacket in Obsidian Black", ar: "جاكيت بومبر Sector باللون الأسود" }
        },
        {
          id: "vnt-o2-dark-olive",
          name: { en: "Dark Olive", ar: "زيتوني داكن" },
          hex: "#3A4234",
          available: false,
          imageJpg: "",
          imageWebp: "",
          alt: { en: "VANTA Bomber Jacket in Dark Olive", ar: "جاكيت بومبر باللون الزيتوني" }
        },
        {
          id: "vnt-o2-chocolate",
          name: { en: "Chocolate Brown", ar: "بني شوكولاتة" },
          hex: "#3D2B22",
          available: false,
          imageJpg: "",
          imageWebp: "",
          alt: { en: "VANTA Bomber Jacket in Chocolate Brown", ar: "جاكيت بومبر باللون البني" }
        }
      ]
    },
    {
      id: "vnt-o3",
      category: "outerwear",
      priceNum: 2450,
      isNewArrival: false,
      name: { en: "Drift Technical Windbreaker", ar: "جاكيت ويندبريكر تقني Drift" },
      categoryLabel: { en: "Outerwear", ar: "جواكت" },
      priceLabel: { en: "2,450 EGP", ar: "2,450 ج.م" },
      tag: { en: "DROP 01", ar: "الإصدار 01" },
      availability: { en: "In Collection", ar: "ضمن التشكيلة" },
      fabric: { en: "Lightweight matte crinkle nylon", ar: "نايلون مطفي خفيف" },
      fit: { en: "Relaxed layering windbreaker cut", ar: "قصة واسعة مناسبة للطبقات" },
      care: {
        en: "Hand wash cold or gentle machine cycle. Hang dry. Do not iron or bleach.",
        ar: "غسيل يدوي بارد أو دورة لطيفة. يُجفف معلقاً. لا يُكوى ولا يُستخدم مبيض."
      },
      description: {
        en: "Lightweight urban windbreaker designed to layer smoothly over hoodies with storm hood.",
        ar: "جاكيت ويندبريكر عملي مصمم للارتداء فوق الهوديز مع كابيشون واقٍ."
      },
      sizes: ["S", "M", "L", "XL"],
      unavailableSizes: ["XL"],
      defaultSize: "L",
      variants: [
        {
          id: "vnt-o3-carbon-black",
          name: { en: "Carbon Black", ar: "أسود كربوني" },
          hex: "#191A1C",
          available: true,
          imageJpg: "images/outerwear-windbreaker.jpg",
          imageWebp: "images/outerwear-windbreaker.webp",
          alt: { en: "VANTA Drift Technical Windbreaker in Carbon Black", ar: "جاكيت ويندبريكر Drift باللون الأسود الكربوني" }
        },
        {
          id: "vnt-o3-concrete-grey",
          name: { en: "Concrete Grey", ar: "رمادي خرساني" },
          hex: "#76797C",
          available: false,
          imageJpg: "",
          imageWebp: "",
          alt: { en: "VANTA Windbreaker in Concrete Grey", ar: "جاكيت ويندبريكر باللون الرمادي" }
        },
        {
          id: "vnt-o3-deep-slate",
          name: { en: "Deep Slate", ar: "أردوازي داكن" },
          hex: "#2D3640",
          available: false,
          imageJpg: "",
          imageWebp: "",
          alt: { en: "VANTA Windbreaker in Deep Slate", ar: "جاكيت ويندبريكر باللون الأردوازي" }
        }
      ]
    },

    // ================= 6. ACCESSORIES (3) =================
    {
      id: "vnt-a1",
      category: "accessories",
      priceNum: 1150,
      isNewArrival: false,
      name: { en: "Unit-01 Utility Crossbody Bag", ar: "حقيبة كروس عملية Unit-01" },
      categoryLabel: { en: "Accessories", ar: "إكسسوارات" },
      priceLabel: { en: "1,150 EGP", ar: "1,150 ج.م" },
      tag: { en: "DROP 01", ar: "الإصدار 01" },
      availability: { en: "In Collection", ar: "ضمن التشكيلة" },
      fabric: { en: "Heavyweight matte canvas with alloy buckles", ar: "كانفاس ثقيل مطفي مع أبازيم معدنية" },
      fit: { en: "One Size (OS) · Adjustable strap", ar: "مقاس موحّد (OS) · حزام قابل للتعديل" },
      care: {
        en: "Spot clean only with mild soap and a damp cloth. Do not machine wash or tumble dry.",
        ar: "تنظيف موضعي فقط بقطعة قماش مبللة وصابون لطيف. لا تُغسل في الغسالة."
      },
      description: {
        en: "Compact architectural crossbody bag built for daily essentials with matte black hardware.",
        ar: "حقيبة كروس يومية متينة باللون الأسود المطفي مع تقسيم داخلي عملي."
      },
      sizes: ["OS"],
      unavailableSizes: [],
      defaultSize: "OS",
      variants: [
        {
          id: "vnt-a1-matte-black",
          name: { en: "Matte Black", ar: "أسود مطفي" },
          hex: "#141414",
          available: true,
          imageJpg: "images/acc-bag.jpg",
          imageWebp: "images/acc-bag.webp",
          alt: { en: "VANTA Unit-01 Utility Crossbody Bag in Matte Black", ar: "حقيبة كروس عملية باللون الأسود المطفي" }
        },
        {
          id: "vnt-a1-charcoal-slate",
          name: { en: "Charcoal Slate", ar: "رمادي فحمي" },
          hex: "#43464A",
          available: false,
          imageJpg: "",
          imageWebp: "",
          alt: { en: "VANTA Crossbody Bag in Charcoal Slate", ar: "حقيبة كروس باللون الرمادي" }
        },
        {
          id: "vnt-a1-olive",
          name: { en: "Tactical Olive", ar: "زيتوني عملي" },
          hex: "#49513D",
          available: false,
          imageJpg: "",
          imageWebp: "",
          alt: { en: "VANTA Crossbody Bag in Tactical Olive", ar: "حقيبة كروس باللون الزيتوني" }
        }
      ]
    },
    {
      id: "vnt-a2",
      category: "accessories",
      priceNum: 580,
      isNewArrival: false,
      name: { en: "Monochrome 6-Panel Cap", ar: "كاب أسود مطفي 6-Panel" },
      categoryLabel: { en: "Accessories", ar: "إكسسوارات" },
      priceLabel: { en: "580 EGP", ar: "580 ج.م" },
      tag: { en: "CORE", ar: "أساسي" },
      availability: { en: "In Collection", ar: "ضمن التشكيلة" },
      fabric: { en: "Brushed cotton twill", ar: "قطن تويل مطفي" },
      fit: { en: "One Size (OS) · Adjustable clasp", ar: "مقاس موحّد (OS) · قفل خلفي قابل للتعديل" },
      care: {
        en: "Hand wash gently in cold water or spot clean. Air dry away from direct sunlight.",
        ar: "غسيل يدوي لطيف بماء بارد أو تنظيف موضعي. يُجفف بعيداً عن الشمس المباشرة."
      },
      description: {
        en: "Minimalist unstructured 6-panel cap with tonal stitching and curved brim.",
        ar: "كاب بسيط بخياطة متناسقة بدون شعارات صارخة مناسب لكل الإطلالات اليومية."
      },
      sizes: ["OS"],
      unavailableSizes: [],
      defaultSize: "OS",
      variants: [
        {
          id: "vnt-a2-matte-black",
          name: { en: "Matte Black", ar: "أسود مطفي" },
          hex: "#141414",
          available: true,
          imageJpg: "images/acc-cap.jpg",
          imageWebp: "images/acc-cap.webp",
          alt: { en: "VANTA Monochrome 6-Panel Cap in Matte Black", ar: "كاب أسود مطفي 6-Panel من VANTA" }
        },
        {
          id: "vnt-a2-beige",
          name: { en: "Sand Beige", ar: "بيج رملي" },
          hex: "#C8B9A0",
          available: false,
          imageJpg: "",
          imageWebp: "",
          alt: { en: "VANTA 6-Panel Cap in Sand Beige", ar: "كاب باللون البيج الرملي" }
        },
        {
          id: "vnt-a2-navy",
          name: { en: "Dark Navy", ar: "كحلي داكن" },
          hex: "#1E2A3A",
          available: false,
          imageJpg: "",
          imageWebp: "",
          alt: { en: "VANTA 6-Panel Cap in Dark Navy", ar: "كاب باللون الكحلي الداكن" }
        },
        {
          id: "vnt-a2-burgundy",
          name: { en: "Deep Burgundy", ar: "نبيتي داكن" },
          hex: "#59222A",
          available: false,
          imageJpg: "",
          imageWebp: "",
          alt: { en: "VANTA 6-Panel Cap in Deep Burgundy", ar: "كاب باللون النبيتي الداكن" }
        }
      ]
    },
    {
      id: "vnt-a3",
      category: "accessories",
      priceNum: 490,
      isNewArrival: false,
      name: { en: "Ribbed Concrete Beanie", ar: "بيني شتوي مضلّع فحمي" },
      categoryLabel: { en: "Accessories", ar: "إكسسوارات" },
      priceLabel: { en: "490 EGP", ar: "490 ج.م" },
      tag: { en: "CORE", ar: "أساسي" },
      availability: { en: "In Collection", ar: "ضمن التشكيلة" },
      fabric: { en: "Heavyweight ribbed knit", ar: "تريكو مضلّع ثقيل" },
      fit: { en: "One Size (OS) · Cuffed fit", ar: "مقاس موحّد (OS) · قصة كلاسيكية" },
      care: {
        en: "Hand wash cold with mild detergent. Gently squeeze excess water and dry flat.",
        ar: "غسيل يدوي بماء بارد ومنظف لطيف. يُعصر برفق ويُجفف مفروداً."
      },
      description: {
        en: "Dense ribbed knit beanie engineered to retain structure and warmth through winter layering.",
        ar: "بيني شتوي رمادي فحمي بنسيج مضلّع كثيف يحافظ على شكله ويوفر دفئاً عملياً."
      },
      sizes: ["OS"],
      unavailableSizes: [],
      defaultSize: "OS",
      variants: [
        {
          id: "vnt-a3-dark-charcoal",
          name: { en: "Dark Charcoal", ar: "فحمي داكن" },
          hex: "#3A3C3F",
          available: true,
          imageJpg: "images/acc-beanie.jpg",
          imageWebp: "images/acc-beanie.webp",
          alt: { en: "VANTA Ribbed Concrete Beanie in Dark Charcoal", ar: "بيني شتوي مضلّع باللون الفحمي الداكن" }
        },
        {
          id: "vnt-a3-jet-black",
          name: { en: "Jet Black", ar: "أسود فاحم" },
          hex: "#121212",
          available: false,
          imageJpg: "",
          imageWebp: "",
          alt: { en: "VANTA Ribbed Beanie in Jet Black", ar: "بيني شتوي باللون الأسود الفاحم" }
        },
        {
          id: "vnt-a3-ash-grey",
          name: { en: "Ash Grey", ar: "رمادي فاتح" },
          hex: "#8E9092",
          available: false,
          imageJpg: "",
          imageWebp: "",
          alt: { en: "VANTA Ribbed Beanie in Ash Grey", ar: "بيني شتوي باللون الرمادي الفاتح" }
        }
      ]
    }
  ],

  translations: {
    en: {
      dir: "ltr",
      lang: "en",
      pageTitle: "VANTA | DROP 01 — CONCRETE SILENCE",
      langSwitchText: "عربي",
      langSwitchAria: "التبديل إلى العربية",
      skipLink: "Skip to main content",
      nav: {
        arrivals: "New Arrivals",
        collection: "Categories",
        products: "Collection",
        looks: "Complete the Fit",
        lookbook: "Lookbook",
        faq: "FAQ",
        story: "Story",
        headerCta: "Order on WhatsApp",
        mobileCta: "Order on WhatsApp",
        drawerNote: "VANTA — DROP 01: CONCRETE SILENCE. Architectural monochrome streetwear."
      },
      hero: {
        season: "FW26 · DROP 01 — CONCRETE SILENCE",
        title: "Engineered in Silence. Built in Weight.",
        copy: "Architectural modest streetwear silhouettes across 6 core categories — crafted in structured fleece, combed cotton, and matte technical shells.",
        ctaPrimary: "Explore Drop 01",
        ctaSecondary: "Order on WhatsApp",
        meta: "VANTA · DROP 01 — CONCRETE SILENCE · 18 PIECES"
      },
      arrivals: {
        eyebrow: "New Arrivals · Drop 01",
        heading: "Latest Drop Releases",
        sub: "Four signature silhouettes from DROP 01 — CONCRETE SILENCE. Tap any piece for Quick View."
      },
      collection: {
        eyebrow: "Featured Collection · 6 Categories",
        heading: "Explore by Category",
        sub: "Select any of the six categories below to filter the 18-piece collection directly.",
        filterLink: "Browse Category →",
        cards: [
          { cat: "hoodies", count: "01 · 3 Pieces", name: "Hoodies", img: "images/hoodie-black.jpg", webp: "images/hoodie-black.webp" },
          { cat: "tees", count: "02 · 3 Pieces", name: "T-Shirts", img: "images/tee-offwhite.jpg", webp: "images/tee-offwhite.webp" },
          { cat: "sweatpants", count: "03 · 3 Pieces", name: "Sweatpants", img: "images/sweat-baggy.jpg", webp: "images/sweat-baggy.webp" },
          { cat: "pants", count: "04 · 3 Pieces", name: "Pants & Cargos", img: "images/pants-cargo.jpg", webp: "images/pants-cargo.webp" },
          { cat: "outerwear", count: "05 · 3 Pieces", name: "Outerwear", img: "images/jacket-shell.jpg", webp: "images/jacket-shell.webp" },
          { cat: "accessories", count: "06 · 3 Pieces", name: "Accessories", img: "images/acc-bag.jpg", webp: "images/acc-bag.webp" }
        ]
      },
      catalog: {
        eyebrow: "Drop 01 — Concrete Silence",
        heading: "Full Streetwear Collection",
        sub: "Filter by category, size, or price, compare pieces, save favorites, and inquire directly via WhatsApp.",
        searchPlaceholder: "Search hoodies, cargos, fabrics, or colors...",
        searchAria: "Search Drop 01 collection",
        clearSearch: "Clear",
        colorFilterAll: "All Colors",
        sizeFilterAll: "All Sizes",
        priceFilterAll: "All Prices",
        priceUnder1000: "Under 1,000 EGP",
        price1000to2000: "1,000 – 2,000 EGP",
        priceOver2000: "2,000+ EGP",
        sortAria: "Sort products",
        sortDefault: "Sort: Featured",
        sortNewest: "Sort: Newest",
        sortLowHigh: "Price: Low to High",
        sortHighLow: "Price: High to Low",
        sortAlpha: "Name: A – Z",
        showingText: "Showing {shown} of {total} pieces",
        clearAllFilters: "Clear All",
        catAll: "All",
        catHoodies: "Hoodies",
        catTees: "T-Shirts",
        catSweatpants: "Sweatpants",
        catPants: "Pants & Cargos",
        catOuterwear: "Outerwear",
        catAccessories: "Accessories",
        colorLabel: "Color:",
        sizeLabel: "Size:",
        qtyLabel: "Qty:",
        sizeGuideBtn: "Size Guide",
        unavailableTag: "Unavailable",
        detailsBtn: "Quick View",
        quickAddBtn: "Quick Add",
        quickAddToast: "Selected {name} ({color} · {size}) — ready to inquire",
        shareBtn: "Share",
        orderBtn: "Order on WhatsApp",
        compareAdd: "Compare",
        compareAdded: "Comparing",
        compareBarText: "{count} selected to compare",
        compareOpenBtn: "Compare Now",
        compareClearBtn: "Clear",
        emptyTitle: "No matching pieces found",
        emptyText: "Try clearing your search term or resetting your active filters.",
        resetBtn: "Reset Filters",
        specFabric: "Fabric / Material:",
        specFit: "Fit & Construction:",
        specAvailability: "Status:",
        accDesc: "Description",
        accMaterial: "Material & Fit",
        accCare: "Product Care",
        accOrderInfo: "Ordering Note",
        orderDisclaimer: "Opening WhatsApp starts a direct inquiry with VANTA. Sending a message does not automatically confirm an order or payment.",
        copyLinkBtn: "Copy Product Link",
        copiedToast: "Product link copied",
        wishAddedToast: "Saved to Wishlist",
        wishRemovedToast: "Removed from Wishlist",
        compareLimitToast: "You can compare up to 3 products at once",
        relatedTitle: "You May Also Like",
        zoomIn: "Zoom",
        zoomOut: "Reset Zoom"
      },
      wishlist: {
        title: "Saved Wishlist",
        note: "Saved locally on this device.",
        emptyTitle: "Your wishlist is empty",
        emptyText: "Tap the heart icon on any VANTA piece to save it for later.",
        viewBtn: "Quick View",
        removeBtn: "Remove"
      },
      recent: {
        eyebrow: "Recently Viewed",
        heading: "Back to What You Explored"
      },
      compare: {
        title: "Compare Pieces",
        rowPrice: "Price",
        rowCategory: "Category",
        rowColors: "Available Colors",
        rowSizes: "Available Sizes",
        rowFabric: "Material",
        rowFit: "Fit",
        empty: "Select at least 2 products to compare."
      },
      sizeGuideModal: {
        eyebrow: "Preliminary Sizing Reference · Body Measurements (cm)",
        title: "VANTA Size Guide (cm)",
        preliminaryBanner: "Preliminary sizing reference. Actual fit may vary by product. Values below are unisex BODY measurements in centimeters (not finished garment dimensions).",
        bodyTableLabel: "Preliminary Reference Body Measurements (cm)",
        verifiedTableLabel: "Verified Garment Measurements (cm)",
        howTitle: "How to Measure Your Body (cm)",
        howChest: "Chest: Wrap a soft tape measure horizontally around the fullest part of your chest under the arms, keeping the tape level.",
        howWaist: "Waist: Measure around your natural waistline where you normally wear trousers or sweatpants, keeping one finger of ease.",
        howHips: "Hips: Stand with feet together and measure horizontally around the widest part of your hips and seat.",
        howAccessory: "Accessories (One Size): Adjustable straps or stretch rib-knit construction designed to fit most adult sizes.",
        chooseTitle: "How to Choose Your Size",
        chooseText: "Compare your body measurements in centimeters to the table below. If you fall between two sizes, choosing the larger size generally gives a more relaxed streetwear fit.",
        fitGuidanceTitle: "Product Fit & Silhouette Notes",
        availSizesLabel: "Available Sizes for This Piece:",
        measuredPropsLabel: "Garment Measurement Points (cm):",
        askSizingBtn: "Confirm Sizing on WhatsApp",
        pendingNote: "Garment-specific flat measurements are awaiting final owner confirmation. Use the preliminary unisex body chart above or message VANTA on WhatsApp for sizing help."
      },
      bag: {
        title: "Inquiry Bag",
        note: "Demo inquiry list saved on this device. No payment is processed online—send your selected pieces to VANTA on WhatsApp to confirm availability.",
        addBtn: "Add to Bag",
        addedToast: "Added {name} ({color} · {size}) to Inquiry Bag",
        removedToast: "Removed from Inquiry Bag",
        clearedToast: "Inquiry Bag cleared",
        emptyTitle: "Your inquiry bag is empty",
        emptyText: "Add any product with your chosen color and size to send a combined WhatsApp inquiry.",
        subtotalLabel: "Estimated Subtotal:",
        clearBtn: "Clear Bag",
        checkoutWaBtn: "Send Bag Inquiry on WhatsApp",
        disclaimer: "Sending this list opens WhatsApp with VANTA (01123813905). Color availability and order details are confirmed directly by our team."
      },
      gallery: {
        prevAria: "Previous image",
        nextAria: "Next image",
        fullscreenAria: "Open image in fullscreen",
        closeFullscreenAria: "Close fullscreen viewer",
        singleViewNote: "1 verified product photo available for this color",
        colorCountLabel: "{count} colors"
      },
      looksSection: {
        eyebrow: "Complete the Fit",
        heading: "Curated Monochrome Outfits",
        sub: "Coordinated combinations built directly from our 18-piece collection. Tap any piece to choose size and inquire.",
        quickViewBtn: "Quick View",
        outfits: [
          {
            title: "Outfit 01 — Concrete Dusk",
            subtitle: "Heavyweight pullover hoodie paired with loose cargo pants and matte crossbody.",
            productIds: ["vnt-h1", "vnt-p1", "vnt-a1"]
          },
          {
            title: "Outfit 02 — Studio Minimal",
            subtitle: "Boxy off-white tee layered with straight-fit fleece sweatpants and 6-panel cap.",
            productIds: ["vnt-t1", "vnt-s2", "vnt-a2"]
          },
          {
            title: "Outfit 03 — Technical Layer",
            subtitle: "Matte technical shell over wide-leg trousers and ribbed charcoal beanie.",
            productIds: ["vnt-o1", "vnt-p2", "vnt-a3"]
          }
        ]
      },
      story: {
        eyebrow: "Brand Philosophy",
        heading: "Form Stripped to Essential Weight.",
        lead: "VANTA is an architectural streetwear label built on restraint: monochrome palettes, relaxed oversized geometry, and zero visual noise.",
        text: "Inspired by raw concrete surfaces and quiet urban structure, DROP 01 focuses on proportion, drape, and deliberate garment construction made for everyday layering.",
        p1Label: "Core Categories",
        p2Label: "Drop 01 Pieces",
        p3Label: "Monochrome Focus"
      },
      lookbookSection: {
        eyebrow: "Editorial Lookbook",
        heading: "Concrete Silence — Visual Study",
        sub: "Explore one frame at a time. Swipe, use arrows, or tap any photograph to view fullscreen."
      },
      campaign: {
        eyebrow: "Seasonal Campaign",
        title: "Monochrome Utility for Quiet Streets",
        desc: "Structured silhouettes, muted concrete tones, and deliberate proportions designed to layer effortlessly from dusk to night.",
        ctaPrimary: "Browse Collection",
        ctaSecondary: "Contact on WhatsApp"
      },
      quality: {
        eyebrow: "Design Principles",
        heading: "Fabric, Fit & Construction",
        sub: "The core standards guiding every silhouette across DROP 01.",
        s1Title: "01 · Fabric Selection",
        s1Desc: "Category-specific materials chosen for each piece—from heavyweight fleece and combed jersey to structured twill, canvas, and matte nylon.",
        s2Title: "02 · Fit & Proportions",
        s2Desc: "Relaxed, modest oversized geometry with dropped shoulders, balanced chest width, and clean vertical drape.",
        s3Title: "03 · Garment Construction",
        s3Desc: "Focused attention on collar density, pocket structure, seam alignment, and matte tonal hardware.",
        s4Title: "04 · Color & Finishing",
        s4Desc: "Restrained monochrome and concrete-inspired neutrals finished without distracting logos or synthetic sheen."
      },
      faq: {
        eyebrow: "Frequently Asked Questions",
        heading: "Sizing, Fabrics & Ordering",
        items: [
          {
            q: "How do I place an order inquiry with VANTA?",
            a: "Select your preferred color, size, and quantity on any product, then tap 'Order on WhatsApp'. Your prefilled inquiry opens directly with VANTA at 01123813905. Sending a message does not automatically confirm an order or payment until our team replies."
          },
          {
            q: "How do VANTA garments fit?",
            a: "Most tops and outerwear feature a relaxed, oversized silhouette, while bottoms range from straight-fit to wide-leg and baggy. Check the Size Guide or message us on WhatsApp if you need help choosing."
          },
          {
            q: "Why are some color swatches disabled?",
            a: "Only colors with dedicated, verified product photography are enabled for selection. Disabled swatches represent colorways not currently available in this drop."
          },
          {
            q: "How should I care for VANTA pieces?",
            a: "Care varies by fabric. Open any product's Quick View and expand 'Product Care' for item-specific washing and maintenance guidance."
          },
          {
            q: "How can I contact VANTA directly?",
            a: "Reach us directly on WhatsApp at 01123813905 for sizing questions, product details, or order inquiries."
          }
        ]
      },
      contactSection: {
        eyebrow: "Direct Contact",
        heading: "Questions About Sizing or Drop 01?",
        sub: "Message the VANTA team directly on WhatsApp (01123813905) or continue exploring the full 18-piece catalog.",
        waBtn: "Chat on WhatsApp",
        browseBtn: "Browse Collection"
      },
      footer: {
        copy: "<strong>VANTA</strong> — DROP 01: CONCRETE SILENCE. Architectural monochrome streetwear.",
        navHeading: "Navigation",
        agencyHeading: "Contact & Studio",
        orderLink: "WhatsApp: 01123813905",
        sizeGuideLink: "Size Guide",
        agencyLink: "Built by Obsidian Agency",
        bottomLeft: "VANTA · DROP 01 — CONCRETE SILENCE",
        bottomRight: "Built by Obsidian Agency"
      },
      lookbook: [
        { src: "images/hero.jpg", webp: "images/hero.webp", category: "Editorial", caption: "LOOK 01 · EDITORIAL — Concrete Silence Architectural Hall", alt: "VANTA Look 01 monochrome architectural editorial" },
        { src: "images/campaign-wide.jpg", webp: "images/campaign-wide.webp", category: "Campaign", caption: "LOOK 02 · CAMPAIGN — Dusk Brutalist Plaza Study", alt: "VANTA Look 02 two models in concrete plaza" },
        { src: "images/story-editorial.jpg", webp: "images/story-editorial.webp", category: "Editorial", caption: "LOOK 03 · EDITORIAL — Structured Outerwear Silhouette", alt: "VANTA Look 03 monochrome outerwear portrait" },
        { src: "images/hoodie-charcoal.jpg", webp: "images/hoodie-charcoal.webp", category: "Outfit Styling", caption: "LOOK 04 · STYLING — Washed Charcoal Heavy Fleece", alt: "VANTA Look 04 washed charcoal zip hoodie" },
        { src: "images/tee-offwhite.jpg", webp: "images/tee-offwhite.webp", category: "Lifestyle", caption: "LOOK 05 · LIFESTYLE — Monolith Boxy Heavyweight Tee", alt: "VANTA Look 05 off-white boxy tee and black trousers" },
        { src: "images/pants-cargo.jpg", webp: "images/pants-cargo.webp", category: "Outfit Styling", caption: "LOOK 06 · STYLING — Unit-02 Tactical Cargo Proportions", alt: "VANTA Look 06 olive tactical cargo pants" },
        { src: "images/outerwear-windbreaker.jpg", webp: "images/outerwear-windbreaker.webp", category: "Campaign", caption: "LOOK 07 · CAMPAIGN — Drift Technical Windbreaker", alt: "VANTA Look 07 matte black windbreaker outdoors" },
        { src: "images/acc-bag.jpg", webp: "images/acc-bag.webp", category: "Product Details", caption: "LOOK 08 · DETAILS — Unit-01 Matte Hardware & Canvas", alt: "VANTA Look 08 utility crossbody bag detail on concrete block" }
      ]
    },

    ar: {
      dir: "rtl",
      lang: "ar",
      pageTitle: "VANTA | الإصدار الأول — CONCRETE SILENCE",
      langSwitchText: "EN",
      langSwitchAria: "Switch to English",
      skipLink: "الانتقال إلى المحتوى الرئيسي",
      nav: {
        arrivals: "وصل حديثاً",
        collection: "الأقسام",
        products: "الكتالوج",
        looks: "أكمل الإطلالة",
        lookbook: "اللوك بوك",
        faq: "الأسئلة الشائعة",
        story: "قصة البراند",
        headerCta: "اطلب عبر واتساب",
        mobileCta: "اطلب عبر واتساب",
        drawerNote: "VANTA — DROP 01: CONCRETE SILENCE. ملابس Streetwear أحادية اللون بخامات ثقيلة."
      },
      hero: {
        season: "شتاء 2026 · الإصدار الأول — CONCRETE SILENCE",
        title: "تصميم هادئ. خامات ثقيلة.",
        copy: "قصّات Streetwear واسعة ومحتشمة عبر 6 أقسام رئيسية بخامات فليس ثقيلة وقطن ممشط وأقمشة تقنية مطفية.",
        ctaPrimary: "تصفّح الإصدار الأول",
        ctaSecondary: "اطلب عبر واتساب",
        meta: "VANTA · الإصدار الأول — CONCRETE SILENCE · 18 قطعة"
      },
      arrivals: {
        eyebrow: "وصل حديثاً · الإصدار الأول",
        heading: "أحدث قطع الإصدار",
        sub: "أربع قطع أساسية من DROP 01 — CONCRETE SILENCE. اضغط على أي قطعة للمعاينة السريعة."
      },
      collection: {
        eyebrow: "المجموعات المميزة · 6 أقسام",
        heading: "تصفّح حسب القسم",
        sub: "اختر أي قسم من الأقسام الستة بالأسفل لتصفية الكتالوج مباشرة.",
        filterLink: "تصفّح القسم ←",
        cards: [
          { cat: "hoodies", count: "01 · 3 قطع", name: "هوديز", img: "images/hoodie-black.jpg", webp: "images/hoodie-black.webp" },
          { cat: "tees", count: "02 · 3 قطع", name: "تيشيرتات", img: "images/tee-offwhite.jpg", webp: "images/tee-offwhite.webp" },
          { cat: "sweatpants", count: "03 · 3 قطع", name: "سويت بانتس", img: "images/sweat-baggy.jpg", webp: "images/sweat-baggy.webp" },
          { cat: "pants", count: "04 · 3 قطع", name: "بناطيل وكارجو", img: "images/pants-cargo.jpg", webp: "images/pants-cargo.webp" },
          { cat: "outerwear", count: "05 · 3 قطع", name: "جواكت", img: "images/jacket-shell.jpg", webp: "images/jacket-shell.webp" },
          { cat: "accessories", count: "06 · 3 قطع", name: "إكسسوارات", img: "images/acc-bag.jpg", webp: "images/acc-bag.webp" }
        ]
      },
      catalog: {
        eyebrow: "الإصدار الأول — CONCRETE SILENCE",
        heading: "الكتالوج الكامل",
        sub: "فلتر حسب القسم أو المقاس أو السعر، قارن بين القطع، احفظ المفضلة، وتواصل مباشرة عبر واتساب.",
        searchPlaceholder: "ابحث عن هودي، كارجو، خامة، أو لون...",
        searchAria: "البحث في كتالوج الإصدار الأول",
        clearSearch: "مسح",
        colorFilterAll: "كل الألوان",
        sizeFilterAll: "كل المقاسات",
        priceFilterAll: "كل الأسعار",
        priceUnder1000: "أقل من 1,000 ج.م",
        price1000to2000: "1,000 – 2,000 ج.م",
        priceOver2000: "أكثر من 2,000 ج.م",
        sortAria: "ترتيب المنتجات",
        sortDefault: "الترتيب: الافتراضي",
        sortNewest: "الترتيب: الأحدث",
        sortLowHigh: "السعر: من الأقل للأعلى",
        sortHighLow: "السعر: من الأعلى للأقل",
        sortAlpha: "الاسم: أ – ي",
        showingText: "عرض {shown} من أصل {total} قطعة",
        clearAllFilters: "مسح الفلاتر",
        catAll: "الكل",
        catHoodies: "هوديز",
        catTees: "تيشيرتات",
        catSweatpants: "سويت بانتس",
        catPants: "بناطيل وكارجو",
        catOuterwear: "جواكت",
        catAccessories: "إكسسوارات",
        colorLabel: "اللون:",
        sizeLabel: "المقاس:",
        qtyLabel: "الكمية:",
        sizeGuideBtn: "دليل المقاسات",
        unavailableTag: "غير متاح",
        detailsBtn: "معاينة سريعة",
        quickAddBtn: "اختيار سريع",
        quickAddToast: "تم اختيار {name} ({color} · {size}) — جاهز للاستفسار",
        shareBtn: "مشاركة",
        orderBtn: "اطلب عبر واتساب",
        compareAdd: "مقارنة",
        compareAdded: "في المقارنة",
        compareBarText: "تم اختيار {count} للمقارنة",
        compareOpenBtn: "قارن الآن",
        compareClearBtn: "مسح",
        emptyTitle: "لا توجد قطع مطابقة لبحثك",
        emptyText: "جرّب مسح كلمة البحث أو إعادة ضبط الفلاتر النشطة.",
        resetBtn: "إعادة ضبط الفلاتر",
        specFabric: "الخامة / المادة:",
        specFit: "القصة والتفاصيل:",
        specAvailability: "الحالة:",
        accDesc: "الوصف",
        accMaterial: "الخامة والقصة",
        accCare: "العناية بالمنتج",
        accOrderInfo: "ملاحظة الطلب",
        orderDisclaimer: "فتح واتساب يبدأ استفساراً مباشراً مع فريق VANTA. إرسال الرسالة لا يعني تأكيد الطلب أو الدفع تلقائياً.",
        copyLinkBtn: "نسخ رابط المنتج",
        copiedToast: "تم نسخ رابط المنتج",
        wishAddedToast: "تم الحفظ في المفضلة",
        wishRemovedToast: "تمت الإزالة من المفضلة",
        compareLimitToast: "يمكنك مقارنة حتى 3 منتجات في نفس الوقت",
        relatedTitle: "قد يعجبك أيضاً",
        zoomIn: "تكبير",
        zoomOut: "إلغاء التكبير"
      },
      wishlist: {
        title: "قائمة المفضلة",
        note: "محفوظة محلياً على هذا الجهاز.",
        emptyTitle: "قائمة المفضلة فارغة",
        emptyText: "اضغط على أيقونة القلب في أي قطعة لحفظها والرجوع لها لاحقاً.",
        viewBtn: "معاينة سريعة",
        removeBtn: "إزالة"
      },
      recent: {
        eyebrow: "شاهدتها مؤخراً",
        heading: "القطع التي تصفّحتها مؤخراً"
      },
      compare: {
        title: "مقارنة المنتجات",
        rowPrice: "السعر",
        rowCategory: "القسم",
        rowColors: "الألوان المتاحة",
        rowSizes: "المقاسات المتاحة",
        rowFabric: "الخامة",
        rowFit: "القصة",
        empty: "اختر منتجين على الأقل للمقارنة."
      },
      sizeGuideModal: {
        eyebrow: "مرجع مقاسات أولي · قياسات الجسم (سم)",
        title: "دليل مقاسات VANTA (سم)",
        preliminaryBanner: "مرجع مقاسات أولي. قد يختلف التناسب الفعلي حسب كل قطعة. الأرقام أدناه تمثل قياسات الجسم (Body Measurements) بالسنتيمتر وليست أبعاد القطعة مفرودة.",
        bodyTableLabel: "جدول قياسات الجسم المرجعي الأولي (سم)",
        verifiedTableLabel: "قياسات القطعة المعتمدة (سم)",
        howTitle: "طريقة قياس الجسم الصحيحة (سم)",
        howChest: "الصدر: لف شريط القياس أفقياً حول أعرض جزء من الصدر أسفل الإبطين مع إبقاء الشريط مستوياً.",
        howWaist: "الخصر: قِس محيط الخصر الطبيعي في موضع ارتداء البنطال المعتاد مع ترك مساحة إصبع للراحة.",
        howHips: "الأرداف: قف مع ضم القدمين وقِس أفقياً حول أعرض منطقة في الأرداف والحوض.",
        howAccessory: "الإكسسوارات (مقاس موحّد OS): مزودة بحزام قابل للتعديل أو نسيج تريكو مرن يناسب معظم المقاسات.",
        chooseTitle: "كيف تختار مقاسك المناسب",
        chooseText: "قارن قياسات جسمك بالسنتيمتر مع الجدول أدناه. إذا كنت بين مقاسين، فإن اختيار المقاس الأكبر يمنحك عادةً قصة Streetwear أكثر راحة واتساعاً.",
        fitGuidanceTitle: "تفاصيل قصة القطعة",
        availSizesLabel: "المقاسات المتاحة لهذه القطعة:",
        measuredPropsLabel: "نقاط قياس القطعة المعتمدة (سم):",
        askSizingBtn: "تأكيد المقاس عبر واتساب",
        pendingNote: "قياسات القطعة مفرودةً بانتظار التأكيد النهائي من المالك. اعتمد على جدول قياسات الجسم الأولي أعلاه أو راسل فريق VANTA عبر واتساب."
      },
      bag: {
        title: "حقيبة الاستفسار",
        note: "قائمة استفسار تجريبية محفوظة على جهازك. لا يتم الدفع إلكترونياً — أرسل القطع المختارة إلى فريق VANTA عبر واتساب لتأكيد التوفر.",
        addBtn: "أضف للحقيبة",
        addedToast: "تمت إضافة {name} ({color} · {size}) إلى الحقيبة",
        removedToast: "تمت الإزالة من الحقيبة",
        clearedToast: "تم تفريغ الحقيبة",
        emptyTitle: "حقيبة الاستفسار فارغة",
        emptyText: "أضف أي قطعة باللون والمقاس المناسبين لإرسال استفسار مجمّع عبر واتساب.",
        subtotalLabel: "الإجمالي التقديري:",
        clearBtn: "تفريغ الحقيبة",
        checkoutWaBtn: "إرسال الحقيبة عبر واتساب",
        disclaimer: "إرسال هذه القائمة يفتح محادثة واتساب مباشرة مع فريق VANTA (01123813905). يتم تأكيد توفر الألوان وتفاصيل الطلب من خلال الفريق."
      },
      gallery: {
        prevAria: "الصورة السابقة",
        nextAria: "الصورة التالية",
        fullscreenAria: "عرض الصورة بملء الشاشة",
        closeFullscreenAria: "إغلاق العرض الكامل",
        singleViewNote: "تتوفر صورة منتج موثقة واحدة لهذا اللون حالياً",
        colorCountLabel: "{count} ألوان"
      },
      looksSection: {
        eyebrow: "أكمل الإطلالة",
        heading: "إطلالات متناسقة من الكتالوج",
        sub: "تنسيقات Streetwear جاهزة مختارة مباشرة من قطع الإصدار الأول. اضغط على أي قطعة لاختيار المقاس.",
        quickViewBtn: "معاينة",
        outfits: [
          {
            title: "إطلالة 01 — Concrete Dusk",
            subtitle: "هودي واسع ثقيل مع بنطال كارجو وحقيبة كروس عملية مطفية.",
            productIds: ["vnt-h1", "vnt-p1", "vnt-a1"]
          },
          {
            title: "إطلالة 02 — Studio Minimal",
            subtitle: "تيشيرت أوف وايت واسع مع سويت بانتس مستقيم وكاب أسود مطفي.",
            productIds: ["vnt-t1", "vnt-s2", "vnt-a2"]
          },
          {
            title: "إطلالة 03 — Technical Layer",
            subtitle: "جاكيت تقني مطفي فوق بنطال واسع وبيني شتوي مضلّع.",
            productIds: ["vnt-o1", "vnt-p2", "vnt-a3"]
          }
        ]
      },
      story: {
        eyebrow: "فلسفة البراند",
        heading: "بساطة التصميم وقوة الخامة.",
        lead: "تعتمد VANTA على الهدوء البصري: ألوان أحادية، قصّات واسعة ومحتشمة، وتفاصيل مدروسة بدون أي تعقيد.",
        text: "مستوحاة من الخامات الخرسانية والخطوط المعمارية الهادئة، تركز تشكيلة DROP 01 على توازن القصة وثبات الانسدال وجودة التقفيل للارتداء اليومي.",
        p1Label: "أقسام رئيسية",
        p2Label: "قطعة في الإصدار",
        p3Label: "هوية أحادية"
      },
      lookbookSection: {
        eyebrow: "اللوك بوك",
        heading: "دراسة بصرية — CONCRETE SILENCE",
        sub: "استعرض صورة واحدة في كل مرة. اسحب لليمين أو اليسار، أو اضغط على الصورة لفتحها بملء الشاشة."
      },
      campaign: {
        eyebrow: "الحملة الموسمية",
        title: "أزياء أحادية هادئة لشوارع المدينة",
        desc: "قصّات متوازنة ودرجات رمادية وداكنة مصممة للتنسيق اليومي بسهولة وأناقة غير متكلفة.",
        ctaPrimary: "تصفّح الكتالوج الكامل",
        ctaSecondary: "تواصل عبر واتساب"
      },
      quality: {
        eyebrow: "مبادئ التصميم",
        heading: "الخامات، القصة والتقفيل",
        sub: "المعايير الأساسية التي تحكم تصميم كل قطعة ضمن الإصدار الأول.",
        s1Title: "01 · اختيار الخامات",
        s1Desc: "خامات مخصصة لطبيعة كل قطعة — من الفليس الثقيل والقطن الممشط إلى التويل والكانفاس والنايلون التقني المطفي.",
        s2Title: "02 · القصة والأبعاد",
        s2Desc: "قصّات واسعة ومحتشمة بأكتاف ساقطة وأبعاد متوازنة تمنح انسدالاً مريحاً ومرتباً.",
        s3Title: "03 · جودة التقفيل",
        s3Desc: "اهتمام دقيق بثبات الياقات وبنية الجيوب وتناسق الخياطة مع إكسسوارات معدنية مطفية.",
        s4Title: "04 · الألوان والتشطيب",
        s4Desc: "درجات أسود ورمادي وألوان خرسانية هادئة بدون شعارات صارخة أو لمعان صناعي."
      },
      faq: {
        eyebrow: "الأسئلة الشائعة",
        heading: "المقاسات، الخامات والطلب",
        items: [
          {
            q: "كيف أستفسر أو أطلب قطعة من VANTA؟",
            a: "اختر اللون والمقاس والكمية على أي منتج، ثم اضغط على «اطلب عبر واتساب». ستفتح رسالة جاهزة مباشرة مع فريق VANTA على الرقم 01123813905. إرسال الرسالة لا يؤكد الطلب أو الدفع تلقائياً إلا بعد رد الفريق."
          },
          {
            q: "كيف تكون قصّات ومقاسات VANTA؟",
            a: "معظم الهوديز والتيشيرتات والجواكت بقصة واسعة (Oversized / Boxy)، بينما تتنوع البناطيل بين المستقيم والواسع والباجي. يمكنك مراجعة دليل المقاسات أو مراسلتنا على واتساب للمساعدة."
          },
          {
            q: "لماذا بعض الألوان غير مفعلة للاختيار؟",
            a: "يتم تفعيل الألوان التي تتوفر لها صور حقيقية ومطابقة للقطعة فقط. الألوان غير المفعلة تمثل درجات غير متاحة حالياً في هذا الإصدار."
          },
          {
            q: "كيف أعتني بملابس VANTA؟",
            a: "تختلف تعليمات الغسيل حسب نوع الخامة. افتح «معاينة سريعة» لأي قطعة ثم قسم «العناية بالمنتج» للاطلاع على التعليمات المناسبة لها."
          },
          {
            q: "كيف أتواصل مع فريق VANTA مباشرة؟",
            a: "تواصل معنا مباشرة عبر واتساب على الرقم 01123813905 لأي استفسار حول المقاسات أو التفاصيل."
          }
        ]
      },
      contactSection: {
        eyebrow: "تواصل مباشر",
        heading: "هل لديك استفسار حول المقاسات أو الإصدار الأول؟",
        sub: "تواصل مع فريق VANTA مباشرة عبر واتساب (01123813905) أو تابع تصفّح الكتالوج الكامل.",
        waBtn: "تواصل عبر واتساب",
        browseBtn: "تصفّح الكتالوج"
      },
      footer: {
        copy: "<strong>VANTA</strong> — الإصدار الأول: CONCRETE SILENCE. ملابس Streetwear أحادية اللون بخامات ثقيلة.",
        navHeading: "أقسام المتجر",
        agencyHeading: "التواصل والروابط",
        orderLink: "واتساب: 01123813905",
        sizeGuideLink: "دليل المقاسات",
        agencyLink: "من تطوير Obsidian Agency",
        bottomLeft: "VANTA · DROP 01 — CONCRETE SILENCE",
        bottomRight: "من تطوير Obsidian Agency"
      },
      lookbook: [
        { src: "images/hero.jpg", webp: "images/hero.webp", category: "تحريري", caption: "إطلالة 01 · تحريري — دراسة معمارية للإصدار الأول", alt: "إطلالة 01 شاب بملابس Streetwear سوداء واسعة" },
        { src: "images/campaign-wide.jpg", webp: "images/campaign-wide.webp", category: "حملة موسمية", caption: "إطلالة 02 · حملة — الساحة الخرسانية", alt: "إطلالة 02 شابان بملابس Streetwear واسعة" },
        { src: "images/story-editorial.jpg", webp: "images/story-editorial.webp", category: "تحريري", caption: "إطلالة 03 · تحريري — جاكيت أسود واسع", alt: "إطلالة 03 شاب يرتدي جاكيت أسود واسع" },
        { src: "images/hoodie-charcoal.jpg", webp: "images/hoodie-charcoal.webp", category: "تنسيق", caption: "إطلالة 04 · تنسيق — هودي رمادي فحمي ثقيل", alt: "إطلالة 04 شاب يرتدي هودي رمادي فحمي واسع" },
        { src: "images/tee-offwhite.jpg", webp: "images/tee-offwhite.webp", category: "لايف ستايل", caption: "إطلالة 05 · لايف ستايل — تيشيرت أوف وايت ثقيل Monolith", alt: "إطلالة 05 تيشيرت أوف وايت وبنطال أسود" },
        { src: "images/pants-cargo.jpg", webp: "images/pants-cargo.webp", category: "تنسيق", caption: "إطلالة 06 · تنسيق — بنطال كارجو عملي Unit-02", alt: "إطلالة 06 بنطال كارجو عملي زيتوني" },
        { src: "images/outerwear-windbreaker.jpg", webp: "images/outerwear-windbreaker.webp", category: "حملة موسمية", caption: "إطلالة 07 · حملة — جاكيت ويندبريكر تقني Drift", alt: "إطلالة 07 جاكيت ويندبريكر أسود مطفي" },
        { src: "images/acc-bag.jpg", webp: "images/acc-bag.webp", category: "تفاصيل الخامة", caption: "إطلالة 08 · تفاصيل — حقيبة كروس عملية Unit-01", alt: "إطلالة 08 تفاصيل حقيبة كروس سوداء مطفية" }
      ]
    }
  }
};

// =========================================================
// PRELIMINARY UNISEX BODY MEASUREMENT REFERENCE CHARTS (cm)
// =========================================================
const VANTA_PRELIMINARY_BODY_CHARTS = {
  tops: {
    type: "tops",
    columns: {
      en: ["Size", "Chest Circumference (cm)", "Fit Note"],
      ar: ["المقاس", "محيط الصدر (سم)", "ملاحظة التناسب"]
    },
    rows: [
      { size: "XS", range: "80–88 cm", note: { en: "Compact / Slimmer", ar: "مقاس أصغر / أقرب للجسم" } },
      { size: "S", range: "88–96 cm", note: { en: "Intended Relaxed Fit", ar: "قصة واسعة متوازنة" } },
      { size: "M", range: "96–104 cm", note: { en: "Intended Relaxed Fit", ar: "قصة واسعة متوازنة" } },
      { size: "L", range: "104–112 cm", note: { en: "Intended Relaxed Fit", ar: "قصة واسعة متوازنة" } },
      { size: "XL", range: "112–120 cm", note: { en: "Intended Relaxed Fit", ar: "قصة واسعة متوازنة" } },
      { size: "XXL", range: "120–128 cm", note: { en: "Extended Oversized", ar: "مقاس واسع كبير" } }
    ]
  },
  bottoms: {
    type: "bottoms",
    columns: {
      en: ["Size", "Waist Circumference (cm)", "Fit Note"],
      ar: ["المقاس", "محيط الخصر (سم)", "ملاحظة التناسب"]
    },
    rows: [
      { size: "XS", range: "64–72 cm", note: { en: "Compact Waist", ar: "خصر أصغر" } },
      { size: "S", range: "72–80 cm", note: { en: "Standard Relaxed", ar: "قصة مريحة قياسية" } },
      { size: "M", range: "80–88 cm", note: { en: "Standard Relaxed", ar: "قصة مريحة قياسية" } },
      { size: "L", range: "88–96 cm", note: { en: "Standard Relaxed", ar: "قصة مريحة قياسية" } },
      { size: "XL", range: "96–104 cm", note: { en: "Standard Relaxed", ar: "قصة مريحة قياسية" } },
      { size: "XXL", range: "104–112 cm", note: { en: "Extended Relaxed", ar: "مقاس مريح كبير" } }
    ]
  },
  accessories: {
    type: "accessories",
    columns: {
      en: ["Size", "Fit Specification", "Note"],
      ar: ["المقاس", "مواصفات المقاس", "ملاحظة"]
    },
    rows: [
      { size: "OS", range: "One Size (Adjustable / Stretch)", note: { en: "Fits most adult sizes", ar: "يناسب معظم المقاسات" } }
    ]
  }
};

// =========================================================
// INDIVIDUAL PER-PRODUCT SIZE GUIDE & GALLERY CONFIGURATION
// Each of the 18 products has its own measurement schema,
// fit guidance, and owner-editable measurement rows.
// Set measurementsConfirmed: true and fill rows once physical
// garment measurements (in cm) are verified by the owner.
// =========================================================
const VANTA_PRODUCT_SIZE_GUIDES = {
  "vnt-h1": {
    measurementsConfirmed: false,
    columns: { en: ["Size", "Chest (cm)", "Length (cm)", "Shoulder (cm)", "Sleeve (cm)"], ar: ["المقاس", "الصدر (سم)", "الطول (سم)", "الكتف (سم)", "الكم (سم)"] },
    howToMeasure: {
      en: "Lay a favorite oversized hoodie flat. Measure chest width 2cm below armholes, body length from highest shoulder point to hem, shoulder seam to seam, and sleeve from shoulder seam to cuff.",
      ar: "افرد هودي واسع مفضل لديك على سطح مستوٍ. قِس عرض الصدر أسفل الإبط بـ 2 سم، والطول من أعلى الكتف للحافة السفلية، وعرض الكتف بين الخياطتين، وطول الكم من الكتف للإسورة."
    },
    fitGuidance: {
      en: "Relaxed oversized dropped-shoulder cut. Choose your usual size for the intended boxy streetwear drape, or size down one size for a closer silhouette (fit varies by personal preference).",
      ar: "قصة واسعة بأكتاف ساقطة. اختر مقاسك المعتاد للحصول على الانسدال الواسع المقصود، أو مقاساً أصغر درجة لقصة أقرب للجسم (يعتمد التناسب على تفضيلك الشخصي)."
    },
    rows: []
  },
  "vnt-h2": {
    measurementsConfirmed: false,
    columns: { en: ["Size", "Chest (cm)", "Length (cm)", "Shoulder (cm)", "Sleeve (cm)"], ar: ["المقاس", "الصدر (سم)", "الطول (سم)", "الكتف (سم)", "الكم (سم)"] },
    howToMeasure: {
      en: "Zip the hoodie fully closed and lay flat. Measure chest width across the front, body length from shoulder to hem, shoulder width, and sleeve length.",
      ar: "أغلق السوستة بالكامل وافرد الهودي على سطح مستوٍ. قِس عرض الصدر، والطول من أعلى الكتف للحافة، وعرض الكتف، وطول الكم."
    },
    fitGuidance: {
      en: "Boxy full-zip silhouette designed for layering over tees. Take your usual size for easy layering.",
      ar: "قصة واسعة بسوستة كاملة مصممة للارتداء فوق التيشيرتات. اختر مقاسك المعتاد لسهولة التنسيق."
    },
    rows: []
  },
  "vnt-h3": {
    measurementsConfirmed: false,
    columns: { en: ["Size", "Chest (cm)", "Length (cm)", "Shoulder (cm)", "Sleeve (cm)"], ar: ["المقاس", "الصدر (سم)", "الطول (سم)", "الكتف (سم)", "الكم (سم)"] },
    howToMeasure: {
      en: "Lay flat and measure chest width below armholes, body length from shoulder to hem, shoulder width, and sleeve length.",
      ar: "افرد القطعة وقِس عرض الصدر، الطول الكلي من أعلى الكتف، عرض الكتف، وطول الكم."
    },
    fitGuidance: {
      en: "Relaxed boxy architectural fit. True to size for an intentionally structured relaxed drape.",
      ar: "قصة واسعة مريحة وثابتة. مقاسك المعتاد يمنحك الشكل الواسع المتوازن."
    },
    rows: []
  },
  "vnt-t1": {
    measurementsConfirmed: false,
    columns: { en: ["Size", "Chest (cm)", "Length (cm)", "Shoulder (cm)", "Sleeve (cm)"], ar: ["المقاس", "الصدر (سم)", "الطول (سم)", "الكتف (سم)", "الكم (سم)"] },
    howToMeasure: {
      en: "Lay a boxy tee flat. Measure chest width across armpits, body length from collar-shoulder point to hem, shoulder width, and sleeve length.",
      ar: "افرد تيشيرت واسع على سطح مستوٍ. قِس عرض الصدر من تحت الإبط للإبط، والطول من أعلى الكتف للحافة، وعرض الكتف، وطول الكم."
    },
    fitGuidance: {
      en: "Relaxed boxy cut with thick rib collar. Choose your regular size for a clean boxy fit.",
      ar: "قصة واسعة بياقة دائرية سميكة. اختر مقاسك المعتاد للحصول على قصة Boxy مرتبة."
    },
    rows: []
  },
  "vnt-t2": {
    measurementsConfirmed: false,
    columns: { en: ["Size", "Chest (cm)", "Length (cm)", "Shoulder (cm)", "Sleeve (cm)"], ar: ["المقاس", "الصدر (سم)", "الطول (سم)", "الكتف (سم)", "الكم (سم)"] },
    howToMeasure: {
      en: "Lay flat and measure chest width, body length, shoulder width, and sleeve length.",
      ar: "افرد التيشيرت وقِس عرض الصدر، الطول الكلي، عرض الكتف، وطول الكم."
    },
    fitGuidance: {
      en: "Loose streetwear cut. Take your standard size for a relaxed everyday drape.",
      ar: "قصة Streetwear واسعة. اختر مقاسك المعتاد للارتداء اليومي المريح."
    },
    rows: []
  },
  "vnt-t3": {
    measurementsConfirmed: false,
    columns: { en: ["Size", "Chest (cm)", "Length (cm)", "Shoulder (cm)", "Sleeve (cm)"], ar: ["المقاس", "الصدر (سم)", "الطول (سم)", "الكتف (سم)", "الكم (سم)"] },
    howToMeasure: {
      en: "Lay flat and measure chest width, body length, shoulder width, and sleeve length.",
      ar: "افرد التيشيرت وقِس عرض الصدر، الطول الكلي، عرض الكتف، وطول الكم."
    },
    fitGuidance: {
      en: "Relaxed everyday cut. True to size for comfortable daily wear.",
      ar: "قصة يومية واسعة ومريحة. مقاسك المعتاد مناسب للارتداء اليومي."
    },
    rows: []
  },
  "vnt-s1": {
    measurementsConfirmed: false,
    columns: { en: ["Size", "Waist (cm)", "Hip (cm)", "Thigh (cm)", "Inseam (cm)", "Leg Opening (cm)"], ar: ["المقاس", "الخصر (سم)", "الأرداف (سم)", "الفخذ (سم)", "الطول الداخلي (سم)", "فتحة الرجل (سم)"] },
    howToMeasure: {
      en: "Lay sweatpants flat with waistband relaxed. Measure waist straight across, hip at widest point, thigh 2cm below crotch, inseam to hem, and leg opening.",
      ar: "افرد السويت بانتس على سطح مستوٍ. قِس الخصر بدون شد، وعرض الأرداف، وعرض الفخذ، والطول الداخلي، وفتحة الرجل السفلية."
    },
    fitGuidance: {
      en: "Wide baggy open-hem silhouette with adjustable drawcord waist. Choose your usual size for a full baggy break.",
      ar: "قصة باجي واسعة بحافة مفتوحة ورباط خصر قابل للتعديل. اختر مقاسك المعتاد للانسدال الواسع."
    },
    rows: []
  },
  "vnt-s2": {
    measurementsConfirmed: false,
    columns: { en: ["Size", "Waist (cm)", "Hip (cm)", "Thigh (cm)", "Inseam (cm)", "Leg Opening (cm)"], ar: ["المقاس", "الخصر (سم)", "الأرداف (سم)", "الفخذ (سم)", "الطول الداخلي (سم)", "فتحة الرجل (سم)"] },
    howToMeasure: {
      en: "Lay flat and measure relaxed waist, hip, thigh width, inseam length, and leg opening.",
      ar: "افرد البنطال وقِس الخصر، الأرداف، الفخذ، الطول الداخلي، وفتحة الرجل."
    },
    fitGuidance: {
      en: "Clean straight-leg relaxed fit. Take your regular size for a balanced vertical line.",
      ar: "قصة مستقيمة واسعة ومرتبة. مقاسك المعتاد يمنحك خطاً مستقيماً متناسقاً."
    },
    rows: []
  },
  "vnt-s3": {
    measurementsConfirmed: false,
    columns: { en: ["Size", "Waist (cm)", "Hip (cm)", "Thigh (cm)", "Inseam (cm)", "Leg Opening (cm)"], ar: ["المقاس", "الخصر (سم)", "الأرداف (سم)", "الفخذ (سم)", "الطول الداخلي (سم)", "فتحة الرجل (سم)"] },
    howToMeasure: {
      en: "Lay flat and measure relaxed waist, hip, thigh, inseam, and relaxed ankle cuff width.",
      ar: "افرد البنطال وقِس الخصر، الأرداف، الفخذ، الطول الداخلي، وعرض إسورة الكاحل."
    },
    fitGuidance: {
      en: "Relaxed thigh with structured elastic ankle cuff. Choose your regular size for clean sneaker stacking.",
      ar: "فخذ مريح مع أساور كاحل متماسكة. اختر مقاسك المعتاد لتناسق مثالي مع السنيكرز."
    },
    rows: []
  },
  "vnt-p1": {
    measurementsConfirmed: false,
    columns: { en: ["Size", "Waist (cm)", "Hip (cm)", "Thigh (cm)", "Inseam (cm)", "Leg Opening (cm)"], ar: ["المقاس", "الخصر (سم)", "الأرداف (سم)", "الفخذ (سم)", "الطول الداخلي (سم)", "فتحة الرجل (سم)"] },
    howToMeasure: {
      en: "Fasten waist and lay cargo pants flat. Measure waist straight across, hip, thigh width, inseam, and leg opening.",
      ar: "أغلق الخصر وافرد بنطال الكارجو. قِس عرض الخصر، الأرداف، الفخذ، الطول الداخلي، وفتحة الرجل."
    },
    fitGuidance: {
      en: "Loose straight cargo with articulated knees and adjustable hem toggles. True to size for a relaxed utility fit.",
      ar: "قصة كارجو واسعة بحافة سفلية قابلة للتعديل. اختر مقاسك المعتاد لقصة عملية مريحة."
    },
    rows: []
  },
  "vnt-p2": {
    measurementsConfirmed: false,
    columns: { en: ["Size", "Waist (cm)", "Hip (cm)", "Thigh (cm)", "Inseam (cm)", "Leg Opening (cm)"], ar: ["المقاس", "الخصر (سم)", "الأرداف (سم)", "الفخذ (سم)", "الطول الداخلي (سم)", "فتحة الرجل (سم)"] },
    howToMeasure: {
      en: "Lay trousers flat with pleats aligned. Measure waist, hip, thigh, inseam, and wide leg opening.",
      ar: "افرد البنطال مع ضبط الكسرات الأمامية. قِس الخصر، الأرداف، الفخذ، الطول الداخلي، وفتحة الرجل الواسعة."
    },
    fitGuidance: {
      en: "Full wide-leg pleated cut. Choose your regular waist size for fluid architectural drape.",
      ar: "قصة واسعة بكسرات أمامية. اختر مقاس خصرك المعتاد لانسدال أنيق وواسع."
    },
    rows: []
  },
  "vnt-p3": {
    measurementsConfirmed: false,
    columns: { en: ["Size", "Waist (cm)", "Hip (cm)", "Thigh (cm)", "Inseam (cm)", "Leg Opening (cm)"], ar: ["المقاس", "الخصر (سم)", "الأرداف (سم)", "الفخذ (سم)", "الطول الداخلي (سم)", "فتحة الرجل (سم)"] },
    howToMeasure: {
      en: "Lay work pants flat. Measure waist, hip, thigh, inseam, and leg opening.",
      ar: "افرد بنطال العمل على سطح مستوٍ وقِس الخصر، الأرداف، الفخذ، الطول الداخلي، وفتحة الرجل."
    },
    fitGuidance: {
      en: "Relaxed straight workwear silhouette in structured canvas. True to size.",
      ar: "قصة مستقيمة واسعة من الكانفاس المتين. اختر مقاسك المعتاد."
    },
    rows: []
  },
  "vnt-o1": {
    measurementsConfirmed: false,
    columns: { en: ["Size", "Chest (cm)", "Length (cm)", "Shoulder (cm)", "Sleeve (cm)"], ar: ["المقاس", "الصدر (سم)", "الطول (سم)", "الكتف (سم)", "الكم (سم)"] },
    howToMeasure: {
      en: "Zip jacket closed and lay flat. Measure chest width below armholes, body length from shoulder to hem, shoulder width, and sleeve length.",
      ar: "أغلق سحاب الجاكيت وافرده. قِس عرض الصدر، الطول الكلي من الكتف، عرض الكتف، وطول الكم."
    },
    fitGuidance: {
      en: "Structured high-collar loose fit engineered to layer over hoodies. Take your regular size.",
      ar: "قصة واسعة بياقة مرتفعة مناسبة للارتداء فوق الهوديز. اختر مقاسك المعتاد."
    },
    rows: []
  },
  "vnt-o2": {
    measurementsConfirmed: false,
    columns: { en: ["Size", "Chest (cm)", "Length (cm)", "Shoulder (cm)", "Sleeve (cm)"], ar: ["المقاس", "الصدر (سم)", "الطول (سم)", "الكتف (سم)", "الكم (سم)"] },
    howToMeasure: {
      en: "Zip bomber closed and lay flat. Measure chest width, body length, shoulder width, and sleeve length.",
      ar: "أغلق سحاب البومبر وافرده. قِس عرض الصدر، الطول الكلي، عرض الكتف، وطول الكم."
    },
    fitGuidance: {
      en: "Relaxed boxy bomber cut with ribbed hem. Choose your usual size.",
      ar: "قصة بومبر واسعة ومحتشمة بحافة مطاطية. اختر مقاسك المعتاد."
    },
    rows: []
  },
  "vnt-o3": {
    measurementsConfirmed: false,
    columns: { en: ["Size", "Chest (cm)", "Length (cm)", "Shoulder (cm)", "Sleeve (cm)"], ar: ["المقاس", "الصدر (سم)", "الطول (سم)", "الكتف (سم)", "الكم (سم)"] },
    howToMeasure: {
      en: "Zip windbreaker closed and lay flat. Measure chest width, body length, shoulder width, and sleeve length.",
      ar: "أغلق سحاب الجاكيت وافرده. قِس عرض الصدر، الطول الكلي، عرض الكتف، وطول الكم."
    },
    fitGuidance: {
      en: "Relaxed layering windbreaker cut. Take your regular size to wear over tees or hoodies.",
      ar: "قصة واسعة مناسبة للطبقات. اختر مقاسك المعتاد للارتداء فوق التيشيرتات أو الهوديز."
    },
    rows: []
  },
  "vnt-a1": {
    measurementsConfirmed: false,
    columns: { en: ["Size", "Width (cm)", "Height (cm)", "Depth (cm)", "Strap Max (cm)"], ar: ["المقاس", "العرض (سم)", "الارتفاع (سم)", "العمق (سم)", "أقصى طول للحزام (سم)"] },
    howToMeasure: {
      en: "Measured externally across the main body of the bag (width × height × depth) with adjustable webbing strap.",
      ar: "تُقاس الأبعاد الخارجية لجسم الحقيبة (العرض × الارتفاع × العمق) مع حزام قابل للتعديل."
    },
    fitGuidance: {
      en: "One Size (OS) with adjustable crossbody webbing strap for flexible everyday wear.",
      ar: "مقاس موحّد (OS) مع حزام كروس قابل للتعديل ليناسب الاستخدام اليومي."
    },
    rows: []
  },
  "vnt-a2": {
    measurementsConfirmed: false,
    columns: { en: ["Size", "Circumference (cm)", "Brim Length (cm)"], ar: ["المقاس", "المحيط (سم)", "طول الحافة الأمامية (سم)"] },
    howToMeasure: {
      en: "Measure head circumference 1cm above eyebrows. Back metal clasp adjusts to fit most adult sizes.",
      ar: "قِس محيط الرأس فوق الحاجبين بـ 1 سم. القفل المعدني الخلفي قابل للتعديل ليناسب معظم المقاسات."
    },
    fitGuidance: {
      en: "One Size (OS) unstructured 6-panel cap with adjustable rear clasp.",
      ar: "مقاس موحّد (OS) بقفل خلفي معدني قابل للتعديل."
    },
    rows: []
  },
  "vnt-a3": {
    measurementsConfirmed: false,
    columns: { en: ["Size", "Flat Width (cm)", "Cuffed Height (cm)"], ar: ["المقاس", "العرض مفروداً (سم)", "الارتفاع مع الطية (سم)"] },
    howToMeasure: {
      en: "Ribbed knit stretches comfortably to accommodate most adult head sizes.",
      ar: "نسيج التريكو المضلّع يتمدد براحة ليناسب معظم مقاسات الرأس."
    },
    fitGuidance: {
      en: "One Size (OS) cuffed knit beanie.",
      ar: "مقاس موحّد (OS) بقصة كلاسيكية مريحة."
    },
    rows: []
  }
};

// Attach per-product sizeGuide, preliminary bodyChart, and variant gallery images[] cleanly
VANTA_CONFIG.products.forEach((product) => {
  product.sizeGuide = VANTA_PRODUCT_SIZE_GUIDES[product.id] || null;
  const chartKey = ["hoodies", "tees", "outerwear"].includes(product.category)
    ? "tops"
    : ["sweatpants", "pants"].includes(product.category)
    ? "bottoms"
    : "accessories";
  product.bodyChart = VANTA_PRELIMINARY_BODY_CHARTS[chartKey];
  product.variants.forEach((v) => {
    if (!Array.isArray(v.images)) {
      v.images = v.available && v.imageJpg
        ? [{ jpg: v.imageJpg, webp: v.imageWebp || "", alt: v.alt }]
        : [];
    }
    if (!Array.isArray(v.unavailableSizes)) {
      v.unavailableSizes = product.unavailableSizes || [];
    }
  });
});
