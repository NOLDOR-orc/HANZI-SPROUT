document.documentElement.classList.add("js");

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const word = (hanzi, pinyin, en) => ({ hanzi, pinyin, en });

const flashcardPreviewData = [
  {
    lead: "从日月山水开始，把身边的自然变成第一批汉字。",
    leadEn: "Start with sun, moon, mountains and water — nature becomes the first characters.",
    note: "象形字可以先讲小故事：日像太阳，山像山峰，水像流水。",
    noteEn: "Tell a short story for pictographs: 日 looks like the sun, 山 like a peak, 水 like flowing water.",
    cards: [
      word("日", "rì", "sun"), word("月", "yuè", "moon"), word("山", "shān", "mountain"), word("水", "shuǐ", "water"),
      word("火", "huǒ", "fire"), word("木", "mù", "tree"), word("人", "rén", "person"), word("大", "dà", "big"),
      word("天", "tiān", "sky"), word("地", "dì", "earth"), word("石", "shí", "stone"), word("田", "tián", "field"),
      word("云", "yún", "cloud"), word("雨", "yǔ", "rain"), word("风", "fēng", "wind"), word("花", "huā", "flower"),
    ],
  },
  {
    lead: "一二三四五六七八九十，配合身体部位，边数边指。",
    leadEn: "Count from one to ten and point to body parts as you go.",
    note: "先数到十，再指着口、眼、耳、手、脚各说一遍。",
    noteEn: "Count to ten first, then name mouth, eyes, ears, hand and foot.",
    cards: [
      word("一", "yī", "one"), word("二", "èr", "two"), word("三", "sān", "three"), word("四", "sì", "four"),
      word("五", "wǔ", "five"), word("六", "liù", "six"), word("七", "qī", "seven"), word("八", "bā", "eight"),
      word("九", "jiǔ", "nine"), word("十", "shí", "ten"), word("口", "kǒu", "mouth"), word("眼", "yǎn", "eye"),
      word("耳", "ěr", "ear"), word("手", "shǒu", "hand"), word("脚", "jiǎo", "foot"), word("心", "xīn", "heart"),
    ],
  },
  {
    lead: "从爸妈爷奶到兄弟姐妹，先学会叫出家里的人。",
    leadEn: "From parents to grandparents and siblings — start by naming the people at home.",
    note: "配合家庭照片抽认，孩子更愿意开口。",
    noteEn: "Use family photos when drilling the cards; children speak up more readily.",
    cards: [
      word("爸", "bà", "dad"), word("妈", "mā", "mom"), word("爷", "yé", "grandpa"), word("奶", "nǎi", "grandma"),
      word("哥", "gē", "older brother"), word("姐", "jiě", "older sister"), word("弟", "dì", "younger brother"), word("妹", "mèi", "younger sister"),
      word("我", "wǒ", "I"), word("你", "nǐ", "you"), word("他", "tā", "he"), word("她", "tā", "she"),
      word("们", "men", "plural"), word("家", "jiā", "home"), word("好", "hǎo", "good"), word("友", "yǒu", "friend"),
    ],
  },
  {
    lead: "猫狗鸟鱼都是孩子熟悉的朋友，用动物做认字入口。",
    leadEn: "Cats, dogs, birds and fish are familiar friends — animals make a great starting point.",
    note: "可以让孩子挑出最喜欢的一张，再说一个词。",
    noteEn: "Let your child pick a favorite card and say one word about it.",
    cards: [
      word("猫", "māo", "cat"), word("狗", "gǒu", "dog"), word("鸟", "niǎo", "bird"), word("鱼", "yú", "fish"),
      word("虫", "chóng", "bug"), word("马", "mǎ", "horse"), word("牛", "niú", "cow"), word("羊", "yáng", "sheep"),
      word("猪", "zhū", "pig"), word("鸡", "jī", "chicken"), word("鸭", "yā", "duck"), word("兔", "tù", "rabbit"),
      word("虎", "hǔ", "tiger"), word("龙", "lóng", "dragon"), word("象", "xiàng", "elephant"), word("龟", "guī", "turtle"),
    ],
  },
  {
    lead: "颜色、形状和反义词一起学，适合边看边说。",
    leadEn: "Colors, shapes and opposites learned together — easy to point and say aloud.",
    note: "在家找同色物品配对，认字变成小游戏。",
    noteEn: "Match cards to same-colored objects at home to turn practice into a game.",
    cards: [
      word("红", "hóng", "red"), word("黄", "huáng", "yellow"), word("蓝", "lán", "blue"), word("绿", "lǜ", "green"),
      word("白", "bái", "white"), word("黑", "hēi", "black"), word("紫", "zǐ", "purple"), word("粉", "fěn", "pink"),
      word("色", "sè", "color"), word("圆", "yuán", "round"), word("方", "fāng", "square"), word("长", "cháng", "long"),
      word("短", "duǎn", "short"), word("多", "duō", "many"), word("少", "shǎo", "few"), word("亮", "liàng", "bright"),
    ],
  },
  {
    lead: "从米饭、面条到水果和茶，都是吃饭时能指认的字。",
    leadEn: "Rice, noodles, fruit and tea — characters you can point to at mealtime.",
    note: "吃饭时抽一张卡，找出家里对应的食物。",
    noteEn: "Draw a card at dinner and find the matching food on the table.",
    cards: [
      word("米", "mǐ", "rice"), word("面", "miàn", "noodles"), word("饭", "fàn", "meal"), word("菜", "cài", "dish"),
      word("肉", "ròu", "meat"), word("蛋", "dàn", "egg"), word("果", "guǒ", "fruit"), word("瓜", "guā", "melon"),
      word("茶", "chá", "tea"), word("汤", "tāng", "soup"), word("糖", "táng", "candy"), word("甜", "tián", "sweet"),
      word("酸", "suān", "sour"), word("辣", "là", "spicy"), word("香", "xiāng", "fragrant"), word("吃", "chī", "eat"),
    ],
  },
  {
    lead: "把风雪雷电和春夏秋冬放进每天的小观察。",
    leadEn: "Bring wind, snow, thunder and the four seasons into daily observations.",
    note: "看天气时抽一张卡，说说今天是冷是热。",
    noteEn: "Check the weather, draw a card, and say whether today is cold or hot.",
    cards: [
      word("风", "fēng", "wind"), word("雪", "xuě", "snow"), word("雷", "léi", "thunder"), word("电", "diàn", "lightning"),
      word("冰", "bīng", "ice"), word("冷", "lěng", "cold"), word("热", "rè", "hot"), word("暖", "nuǎn", "warm"),
      word("春", "chūn", "spring"), word("夏", "xià", "summer"), word("秋", "qiū", "autumn"), word("冬", "dōng", "winter"),
      word("晴", "qíng", "sunny"), word("云", "yún", "cloudy"), word("干", "gān", "dry"), word("湿", "shī", "wet"),
    ],
  },
  {
    lead: "走跑跳坐站，配合动作记忆，坐着也能玩起来。",
    leadEn: "Walk, run, jump, sit and stand — learn through movement, even indoors.",
    note: "家长说英文，孩子做动作再指汉字。",
    noteEn: "Say the English word; your child acts it out and points to the character.",
    cards: [
      word("走", "zǒu", "walk"), word("跑", "pǎo", "run"), word("跳", "tiào", "jump"), word("坐", "zuò", "sit"),
      word("站", "zhàn", "stand"), word("看", "kàn", "look"), word("听", "tīng", "listen"), word("说", "shuō", "speak"),
      word("话", "huà", "words"), word("读", "dú", "read aloud"), word("写", "xiě", "write"), word("画", "huà", "draw"),
      word("唱", "chàng", "sing"), word("笑", "xiào", "smile"), word("哭", "kū", "cry"), word("玩", "wán", "play"),
    ],
  },
  {
    lead: "书笔尺纸包桌椅门，先把教室里的字认熟。",
    leadEn: "Books, pens, rulers and desks — get comfortable with classroom words first.",
    note: "上学前用卡片模拟一天的流程，减少陌生感。",
    noteEn: "Rehearse a school day with the cards before the first day to ease nerves.",
    cards: [
      word("书", "shū", "book"), word("笔", "bǐ", "pen"), word("尺", "chǐ", "ruler"), word("纸", "zhǐ", "paper"),
      word("包", "bāo", "bag"), word("桌", "zhuō", "table"), word("椅", "yǐ", "chair"), word("门", "mén", "door"),
      word("窗", "chuāng", "window"), word("课", "kè", "lesson"), word("老", "lǎo", "teacher"), word("师", "shī", "teacher"),
      word("学", "xué", "study"), word("生", "shēng", "student"), word("教", "jiāo", "teach"), word("习", "xí", "learn"),
    ],
  },
  {
    lead: "不是有在这那，先把句子里最常见的小字练熟。",
    leadEn: "Not, is, have, here, that — master the tiny words that appear in every sentence.",
    note: "从短句里找字，比如「我要这个」「没有」。",
    noteEn: "Find these characters in short phrases like “I want this” or “no”.",
    cards: [
      word("不", "bù", "not"), word("是", "shì", "to be"), word("有", "yǒu", "have"), word("在", "zài", "at"),
      word("这", "zhè", "this"), word("那", "nà", "that"), word("的", "de", "of"), word("完", "wán", "done"),
      word("和", "hé", "and"), word("很", "hěn", "very"), word("也", "yě", "also"), word("都", "dōu", "all"),
      word("请", "qǐng", "please"), word("谢", "xiè", "thank"), word("对", "duì", "correct"), word("没", "méi", "not have"),
    ],
  },
];

const packInfo = [
  { volume: "Vol.01", en: "People & Nature", zh: "人与自然", enDesc: "16 core characters: sun, moon, mountain, water, fire, tree, people… start with nature and things around you.", zhDesc: "16 个基础汉字：日月山水火木人大……从自然与身边事物开始认字。" },
  { volume: "Vol.02", en: "Numbers & My Body", zh: "数字与身体", enDesc: "16 core characters: one through ten, mouth, eyes, ears, hand and heart. Count and point at the same time.", zhDesc: "16 个基础汉字：一二三四五六七八九十口眼耳手心。数字和身体部位一起学。" },
  { volume: "Vol.03", en: "My Family", zh: "我的家庭", enDesc: "16 core characters: dad, mom, grandparents, siblings, I, you, home and friend. Start speaking with family names.", zhDesc: "16 个基础汉字：爸妈爷奶兄弟姐妹你我他她们家友好。从家人称呼开始开口。" },
  { volume: "Vol.04", en: "Animal Friends", zh: "动物朋友", enDesc: "16 core characters: cat, dog, bird, fish, horse, cow, tiger, dragon and more. Animals keep kids coming back.", zhDesc: "16 个基础汉字：猫狗鸟鱼虫马牛羊猪鸡鸭兔虎龙象龟。动物主题，孩子更愿意反复抽认。" },
  { volume: "Vol.05", en: "Colors & Shapes", zh: "颜色与形状", enDesc: "16 core characters: red, yellow, blue, green, round, square, long, short and more. See it, say it, remember it.", zhDesc: "16 个基础汉字：红黄蓝绿白黑紫粉色圆方长短多少亮。颜色、形状和反义词一起记。" },
  { volume: "Vol.06", en: "Yummy Food", zh: "好吃的食物", enDesc: "16 core characters: rice, noodles, meat, egg, fruit, tea, soup, sweet and more. Point to them at the table.", zhDesc: "16 个基础汉字：米饭菜肉蛋果瓜茶汤糖甜酸辣香吃。吃饭时就能指认的常用字。" },
  { volume: "Vol.07", en: "Weather & Seasons", zh: "天气与季节", enDesc: "16 core characters: wind, snow, thunder, ice, hot, cold, spring, summer, autumn, winter and more.", zhDesc: "16 个基础汉字：风雪雷电冰冷热暖春夏秋冬晴云干湿。把天气和四季变成每天的小练习。" },
  { volume: "Vol.08", en: "Everyday Actions", zh: "日常动作", enDesc: "16 core characters: walk, run, jump, sit, look, listen, read, write and more. Learn by moving and playing.", zhDesc: "16 个基础汉字：走跑跳坐站看听说读写字画唱笑哭玩。配合动作记忆，学得快也玩得起。" },
  { volume: "Vol.09", en: "School & Study", zh: "上学与学习", enDesc: "16 core characters: book, pen, ruler, desk, chair, door, teacher, student and more. Know the classroom before day one.", zhDesc: "16 个基础汉字：书笔尺纸包桌椅门窗课老师学生教习。上学前先熟悉教室里的字。" },
  { volume: "Vol.10", en: "Little Everyday Words", zh: "生活常用词", enDesc: "16 high-frequency characters: not, is, have, here, this, that, and, very and more. Practice the small words in every sentence.", zhDesc: "16 个高频汉字：不是有在这那的完和很也都请谢对没。把句子里常见的小字一次练熟。" },
];

const translations = {
  en: {
    pageTitle: "Hanzi Sprout | Printable Chinese Flashcards",
    metaDescription: "Bilingual printable Chinese flashcards for overseas families and weekend schools: 16 characters per pack with pinyin, English, stroke order and tracing. Delivered by email as a PDF.",
    ogTitle: "Hanzi Sprout | Chinese learning packs for overseas families",
    ogDescription: "10 flashcard packs — ready-to-print Chinese starter practice.",
    skip: "Skip to main content",
    announce: "10 flashcard packs · Available now",
    brandAria: "Hanzi Sprout home",
    navAria: "Main navigation",
    navFlashcards: "Flashcards",
    navHow: "How to use",
    navPricing: "Pricing",
    headerCta: "Email us",
    heroEyebrow: "Bilingual printable flashcards · Hanzi",
    heroTitleA: "Chinese for little learners,",
    heroTitleB: "simple, clear, fun.",
    heroEn: "10 printable Chinese flashcard packs for overseas families.",
    heroDesc: "10 themed packs, 16 core characters each. Pinyin, English, stroke order, tracing and games are all laid out — just print and go.",
    heroBrowse: "Browse 10 packs",
    heroMeta1: "10 packs live",
    heroMeta2: "16 characters each",
    heroMeta3: "A4 · print at 100%",
    paperStackAria: "Flashcard sample preview",
    altGuide: "Pack instruction page",
    altCards: "Flashcard sample page",
    altCover: "People & Nature pack cover",
    heroNote: "Available now · 10 flashcard packs",
    flashHeading: "Flashcards, one theme at a time.",
    flashIntro: "10 printable packs, 16 core characters each, with pinyin, English, stroke order, tracing, games and a word list.",
    preview: "Preview",
    getByEmail: "Get by email ↗",
    howKicker: "How to use",
    howHeading: "Four easy steps after your PDF arrives.",
    step1Title: "Print",
    step1Desc: "Print on A4 at 100% — don't choose “Fit to page”.",
    step2Title: "Read",
    step2Desc: "Read the pinyin, then the English, then the character; point at the picture and say it again.",
    step3Title: "Trace",
    step3Desc: "Trace with a finger, then write with a pencil. One or two characters a day is plenty.",
    step4Title: "Play",
    step4Desc: "Shuffle the cards and ask “Which one is water?”, then finish with the matching game.",
    tipTitle: "Teaching tip",
    tipDesc: "Many of these are pictographs: 日 looks like the sun, 山 like a peak, 水 like flowing water. A tiny story helps children remember.",
    audienceKicker: "Who it's for",
    audienceHeading: "Ages 3–10 — and curious adult learners, too.",
    audienceDesc: "Print and follow the steps: look at the picture, read the pinyin, trace, recognize. Clear and simple, so parents don't need to prep a lesson and kids can follow along on their own.",
    chip1: "Ages 3–10",
    chip2: "Adult beginners",
    chip3: "Overseas Chinese families",
    chip4: "Weekend Chinese schools",
    pricingKicker: "Pricing",
    pricingHeading: "Simple pricing",
    planTitle: "Flashcards",
    planFeature1: "16 core characters per pack",
    planFeature2: "Pinyin + English + stroke order + tracing",
    planFeature3: "PDF delivered by email",
    priceNote: "10 packs available at $5 each. For resale, institutional use or white-label licensing, please email us.",
    contactKicker: "Get it by email",
    contactHeading: "Email us, pay, and we'll send the PDF.",
    contactDesc: "Tell us which pack you want and the email address for delivery. Once payment is confirmed, the PDF goes straight to that inbox.",
    contactStep1: "Name the flashcard pack and your receiving email",
    contactStep2: "We reply with payment details and your order",
    contactStep3: "We send the PDF after payment",
    copyEmail: "Copy email",
    copied: "Copied ✓",
    copyManual: "Copy manually",
    fineprint: "Digital delivery only · No shipping",
    footerMade: "Made for overseas Chinese families.",
    backToTop: "Back to top ↑",
    closePreview: "Close preview",
    previewCardsTitle: "Flashcard preview",
    previewLead: "Four steps, ten minutes a day. Print them out and follow your child's pace.",
    previewStep1Title: "Print",
    previewStep1: "Print on A4 at 100% — no “Fit to page”. 160–200g card stock recommended.",
    previewStep2Title: "Read",
    previewStep2: "Read the pinyin, then the English, then the character; trace the strokes with your finger.",
    previewStep3Title: "Trace",
    previewStep3: "Check the stroke-order page, trace with a finger, then write with a pencil. One or two characters a day.",
    previewStep4Title: "Play",
    previewStep4: "Cut out the 16 cards, shuffle, play matching and quiz. Answers are on page 14.",
    previewInsideTitle: "What's inside",
    previewInside: "16 flashcards · stroke-order pages · 16 tracing pages · games & quiz · word list & answers · certificate",
    previewFoot: "15 pages · A4 · Ages 4–8 · Pinyin + English",
    previewGet: "Email me this pack ↗",
  },
  zh: {
    pageTitle: "字芽 Hanzi Sprout｜可打印中文识字卡",
    metaDescription: "为海外华人家庭和周末中文学校设计的中英对照可打印识字卡：每套 16 个基础汉字，含拼音、英文、笔顺、描红与游戏，邮件发送 PDF。",
    ogTitle: "字芽 Hanzi Sprout｜海外华人中文学习包",
    ogDescription: "10 套识字卡，打印就能用的中文启蒙练习。",
    skip: "跳到主要内容",
    announce: "10 套识字卡 · 已上架",
    brandAria: "字芽 Hanzi Sprout 首页",
    navAria: "主导航",
    navFlashcards: "识字卡",
    navHow: "怎么用",
    navPricing: "价格",
    headerCta: "邮件联系",
    heroEyebrow: "Bilingual printable flashcards · 识字卡",
    heroTitleA: "中文启蒙，",
    heroTitleB: "简单易学好理解",
    heroEn: "10 printable Chinese flashcard packs for overseas families.",
    heroDesc: "10 套主题识字卡，每套 16 个基础汉字；拼音、英文、笔顺、描红和游戏都排好了，打印就能用。",
    heroBrowse: "浏览 10 套识字卡",
    heroMeta1: "10 packs live",
    heroMeta2: "16 characters each",
    heroMeta3: "A4 · print at 100%",
    paperStackAria: "识字卡样品预览",
    altGuide: "练习包使用说明页",
    altCards: "识字卡样品页",
    altCover: "人与自然学习包封面",
    heroNote: "Live now · 10 套识字卡",
    flashHeading: "识字卡，按主题慢慢学。",
    flashIntro: "10 套可打印识字卡，每套 16 个基础汉字，含拼音、英文、笔顺、描红、游戏和词表。",
    preview: "预览",
    getByEmail: "邮件获取 ↗",
    howKicker: "How to use",
    howHeading: "拿到 PDF 后，四步走。",
    step1Title: "打印",
    step1Desc: "A4 纸按 100% 打印，不要选「适应页面」。",
    step2Title: "认读",
    step2Desc: "先读拼音，再读英文，最后读汉字；指着小图再说一遍。",
    step3Title: "描红",
    step3Desc: "手指描一遍，铅笔写一遍。一天 1–2 个字就够。",
    step4Title: "玩起来",
    step4Desc: "打乱卡片问「Which one is water?」，再用连线游戏收尾。",
    tipTitle: "Teaching tip",
    tipDesc: "这批字多是象形字：日像太阳，山像山峰，水像流水。先讲一小个故事，孩子记得更快。",
    audienceKicker: "Who it's for",
    audienceHeading: "3–10 岁儿童，也适合对中文感兴趣的成年人。",
    audienceDesc: "打印出来就能按步骤练：看图、读拼音、描红、认字。内容简单清楚，家长不用备课，孩子自己也能跟着做。",
    chip1: "3–10 岁儿童",
    chip2: "零基础成人",
    chip3: "海外华人家庭",
    chip4: "周末中文学校",
    pricingKicker: "Pricing",
    pricingHeading: "收费标准",
    planTitle: "识字卡",
    planFeature1: "每套 16 个基础汉字",
    planFeature2: "拼音 + 英文 + 笔顺 + 描红",
    planFeature3: "PDF 通过邮箱发送",
    priceNote: "10 套识字卡已上架，每套 $5。转售、机构通用或 white-label 授权请邮件说明。",
    contactKicker: "Get it by email",
    contactHeading: "发邮件联系，付款后发送 PDF。",
    contactDesc: "邮件写明想要的识字卡和接收邮箱；收到付款后，PDF 会直接发到该邮箱。",
    contactStep1: "邮件写明识字卡名称和接收邮箱",
    contactStep2: "回复付款方式与订单信息",
    contactStep3: "付款后发送 PDF 文件",
    copyEmail: "复制邮箱",
    copied: "已复制 ✓",
    copyManual: "请手动复制",
    fineprint: "Digital delivery only · 无实体邮寄",
    footerMade: "Made for overseas Chinese families.",
    backToTop: "Back to top ↑",
    closePreview: "关闭预览",
    previewCardsTitle: "字卡预览",
    previewLead: "4 步，每天 10 分钟。打印出来，跟着孩子的节奏慢慢来。",
    previewStep1Title: "打印",
    previewStep1: "A4 按 100% 打印，不要选「适应页面」；建议 160–200g 卡纸。",
    previewStep2Title: "认读",
    previewStep2: "先读拼音，再读英文，最后读汉字；指着笔画再说一遍。",
    previewStep3Title: "描红",
    previewStep3: "先看笔顺页，再用手指描，最后用铅笔写；一天 1–2 个字就够。",
    previewStep4Title: "玩起来",
    previewStep4: "剪下 16 张卡打乱，完成配对和测验；答案在第 14 页。",
    previewInsideTitle: "这套里有什么",
    previewInside: "16 张识字卡 · 笔顺页 · 16 页描红 · 游戏与测验 · 词表与答案 · 结业证书",
    previewFoot: "15 页 · A4 · Ages 4–8 · 拼音 + 英文",
    previewGet: "邮件获取这套 ↗",
  },
};

packInfo.forEach((pack, index) => {
  const number = index + 1;
  translations.en[`pack${number}Cover`] = pack.en;
  translations.en[`pack${number}Label`] = `${pack.volume} · ${pack.en}`;
  translations.en[`pack${number}Title`] = pack.en;
  translations.en[`pack${number}Desc`] = pack.enDesc;
  translations.zh[`pack${number}Cover`] = pack.zh;
  translations.zh[`pack${number}Label`] = `${pack.volume} · ${pack.zh}`;
  translations.zh[`pack${number}Title`] = pack.zh;
  translations.zh[`pack${number}Desc`] = pack.zhDesc;
});

const t = (key, lang) => translations[lang]?.[key] ?? translations.en[key] ?? key;

const copyButton = document.querySelector(".copy-btn");
const langButtons = Array.from(document.querySelectorAll(".lang-btn"));
const previewDialog = document.querySelector("#preview-dialog");
let currentLang = "en";
let copyBusy = false;
let copyTimer;
let activePreviewIndex = 0;
let activePreviewGlyph = "字";

function setCopyLabel() {
  if (!copyButton) return;
  copyButton.textContent = t(copyBusy ? "copied" : "copyEmail", currentLang);
}

function applyLanguage(lang) {
  currentLang = lang === "zh" ? "zh" : "en";
  document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n, currentLang);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAria, currentLang));
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    element.setAttribute("alt", t(element.dataset.i18nAlt, currentLang));
  });

  const pageTitle = document.querySelector("[data-page-title]");
  const description = document.querySelector("[data-meta-description]");
  const ogTitle = document.querySelector("[data-og-title]");
  const ogDescription = document.querySelector("[data-og-description]");
  if (pageTitle) pageTitle.textContent = t("pageTitle", currentLang);
  if (description) description.setAttribute("content", t("metaDescription", currentLang));
  if (ogTitle) ogTitle.setAttribute("content", t("ogTitle", currentLang));
  if (ogDescription) ogDescription.setAttribute("content", t("ogDescription", currentLang));

  langButtons.forEach((button) => {
    const active = button.dataset.lang === currentLang;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  setCopyLabel();

  if (previewDialog && previewDialog.open) renderPreview(activePreviewIndex);
}

langButtons.forEach((button) => {
  button.addEventListener("click", () => applyLanguage(button.dataset.lang));
});

applyLanguage("en");

if (copyButton) {
  const email = copyButton.dataset.email || "noldorking@126.com";

  copyButton.addEventListener("click", async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = email;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "absolute";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      copyBusy = true;
      setCopyLabel();
    } catch (error) {
      copyBusy = false;
      copyButton.textContent = t("copyManual", currentLang);
      window.location.href = "mailto:" + email;
    }

    window.clearTimeout(copyTimer);
    copyTimer = window.setTimeout(() => {
      copyBusy = false;
      setCopyLabel();
    }, 1800);
  });
}

function renderPreview(index) {
  if (!previewDialog) return;

  activePreviewIndex = index;
  const pack = packInfo[index] || packInfo[0];
  const data = flashcardPreviewData[index] || flashcardPreviewData[0];
  const isZh = currentLang === "zh";
  const previewLabel = previewDialog.querySelector("[data-preview-label]");
  const previewTitle = previewDialog.querySelector("[data-preview-title]");
  const previewGlyph = previewDialog.querySelector("[data-preview-glyph]");
  const previewLead = previewDialog.querySelector(".preview-lead");
  const previewNote = previewDialog.querySelector("[data-preview-note]");
  const previewCount = previewDialog.querySelector("[data-preview-count]");
  const previewCards = previewDialog.querySelector("[data-preview-cards]");

  if (previewLabel) previewLabel.textContent = `${pack.volume} · ${isZh ? pack.zh : pack.en}`;
  if (previewTitle) previewTitle.textContent = isZh ? pack.zh : pack.en;
  if (previewGlyph) previewGlyph.textContent = activePreviewGlyph || data.cards[0]?.hanzi || "字";
  if (previewLead) previewLead.textContent = isZh ? data.lead : data.leadEn;
  if (previewNote) previewNote.textContent = isZh ? data.note : data.noteEn;
  if (previewCount) previewCount.textContent = `${data.cards.length} / 16`;

  if (previewCards) {
    const cards = data.cards.map((item) => {
      const card = document.createElement("div");
      card.className = "preview-word-card";

      const hanzi = document.createElement("span");
      hanzi.className = "hanzi";
      hanzi.textContent = item.hanzi;

      const pinyin = document.createElement("span");
      pinyin.className = "pinyin";
      pinyin.textContent = item.pinyin;

      const en = document.createElement("span");
      en.className = "en";
      en.textContent = item.en;

      card.append(hanzi, pinyin, en);
      return card;
    });
    previewCards.replaceChildren(...cards);
  }
}

if (previewDialog && typeof previewDialog.showModal === "function") {
  const previewGet = previewDialog.querySelector("[data-preview-get]");
  const previewButtons = Array.from(document.querySelectorAll(".preview-btn"));

  document.addEventListener("click", (event) => {
    const button = event.target.closest(".preview-btn");
    if (!button) return;

    const card = button.closest(".pack-card");
    if (!card) return;

    const mailLink = card.querySelector(".pack-actions a");
    const index = previewButtons.indexOf(button);

    activePreviewGlyph = card.querySelector(".cover-glyph")?.textContent.trim() || "字";
    if (previewGet && mailLink) previewGet.href = mailLink.href;
    renderPreview(index >= 0 ? index : 0);
    previewDialog.showModal();
  });

  previewDialog.querySelector(".preview-close")?.addEventListener("click", () => {
    previewDialog.close();
  });

  previewDialog.addEventListener("click", (event) => {
    if (event.target === previewDialog) previewDialog.close();
  });
}

document.querySelectorAll('a[href="#contact"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector("#contact");
    if (!target) return;

    event.preventDefault();
    if (previewDialog?.open) previewDialog.close();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", "#contact");
  });
});
