import { Product, Translation, HeroCarouselItem, NewsPost } from './types';

export const PRODUCTS: Product[] = [
  {
    id: "l2",
    price: "$999",
    images: [
      "https://res.cloudinary.com/caoke/image/upload/v1764146203/products/FLUMINER-L2%20%282%29-optimized.webp",
      "https://res.cloudinary.com/caoke/image/upload/v1764146204/products/FLUMINER-L2%20%281%29-optimized.webp",
      "https://res.cloudinary.com/caoke/image/upload/v1764146205/products/FLUMINER-L2%20%283%29-optimized.webp",
      "https://res.cloudinary.com/caoke/image/upload/v1764146206/products/FLUMINER-L2-optimized.webp"
    ],
    algorithm: "Scrypt",
    comingSoon: false,
    featured: true,
    specs: {
      hashrate: "1.2 GH/s ±5%",
      power: "280W ±10%",
      efficiency: "0.23J/MH (25°C)",
      noise: "≤ 40dB",
      dimensions: "160mm × 160mm × 320mm",
      weight: "6.5 KG",
      voltage: "110 ~ 240V",
      temperature: "0-40°C",
      connection: "Ethernet / WiFi"
    }
  },
  {
    id: "l1pro",
    price: "$2,899",
    images: [
       "https://res.cloudinary.com/caoke/image/upload/v1764138457/products/FLUMINER-L1-Pro-03.webp",
      "https://res.cloudinary.com/caoke/image/upload/v1764138458/products/FLUMINER-L1-Pro-04.webp",
      "https://res.cloudinary.com/caoke/image/upload/v1764138459/products/FLUMINER-L1-Pro-05.webp",
      "https://res.cloudinary.com/caoke/image/upload/v1764138460/products/FLUMINER-L1-Pro-01.webp",
      "https://res.cloudinary.com/caoke/image/upload/v1764138461/products/FLUMINER-L1-Pro-02.webp"
    ],
    algorithm: "Scrypt",
    comingSoon: false, 
    featured: true,
    specs: {
      hashrate: "6 GH/s ±5%",
      power: "1400W ±10%",
      efficiency: "0.23J/MH (25°C)",
      noise: "≤ 45dB",
      dimensions: "140mm × 300mm × 450mm",
      weight: "12.8 KG",
      voltage: "110 ~ 240V",
      temperature: "0-40°C",
      connection: "Ethernet / WiFi"
    }
  },
  {
    id: "t3",
    price: "Coming Soon",
    images: [
      "https://res.cloudinary.com/caoke/image/upload/v1764146475/products/FLUMINER-T3.webp"
    ],
    algorithm: "SHA-256",
    comingSoon: true,
    featured: true,
    specs: {
      hashrate: "115 TH/s",
      power: "1700W (Est.)",
      efficiency: "14.7 J/TH",
      noise: "40dB - 55dB",
      dimensions: "140mm × 350mm × 450mm",
      weight: "13.8 KG",
      voltage: "100 - 240V",
      temperature: "0-40°C",
      connection: "Ethernet / WiFi"
    }
  }
];

export const INITIAL_NEWS: NewsPost[] = [
  {
    id: '1',
    title: 'Fluminer Announces Strategic Partnership with Global Chip Manufacturer',
    summary: 'Securing the supply chain for the next generation of 3nm mining ASICs.',
    content: 'We are thrilled to announce a major breakthrough in our supply chain logistics. By partnering with a tier-1 semiconductor foundry, Fluminer ensures that our upcoming T3 and L1 Pro series will feature the latest 3nm process technology. This partnership guarantees not only superior performance and energy efficiency but also stable production volumes for our global customers.',
    date: '2025-05-15',
    author: 'Fluminer Press',
    image: 'https://images.unsplash.com/photo-1555664424-778a69022365?q=80&w=2000&auto=format&fit=crop'
  },
  {
    id: '2',
    title: 'The Evolution of Home Mining: Why Silence Matters',
    summary: 'How the Fluminer L2 is changing the landscape for residential miners.',
    content: 'For years, cryptocurrency mining was relegated to basements and garages due to the unbearable noise of high-RPM fans. The Fluminer L2 changes everything. By integrating mining hardware into a high-fidelity speaker chassis with a custom bionic air duct system, we have achieved a noise floor of just 40dB. Now, your mining rig is a centerpiece of your living room, earning crypto while playing your favorite tunes.',
    date: '2025-06-02',
    author: 'Tech Team',
    image: 'https://res.cloudinary.com/caoke/image/upload/v1764146206/products/FLUMINER-L2-optimized.webp'
  },
  {
    id: '3',
    title: 'Q3 2025 Roadmap Update: L1 Pro Shipping Dates Confirmed',
    summary: 'Everything you need to know about the upcoming Scrypt powerhouse.',
    content: 'We are happy to confirm that the FLUMINER-L1 Pro has passed all final QA stress tests. Mass production has commenced, and the first batch is scheduled to ship globally on October 1st, 2025. Pre-orders are filling up fast. The L1 Pro delivers an unprecedented 6 GH/s at only 1400W, setting a new efficiency standard for Litecoin and Dogecoin mining.',
    date: '2025-06-20',
    author: 'Product Team',
    image: 'https://res.cloudinary.com/caoke/image/upload/v1764138460/products/FLUMINER-L1-Pro-01.webp'
  }
];

export const HERO_CAROUSEL_ITEMS: HeroCarouselItem[] = [
  {
    id: 'l1',
    productId: 'l1pro',
    title: {
      en: "FLUMINER-L1 Pro",
      zh: "FLUMINER-L1 Pro"
    },
    subtitle: {
      en: "The Scrypt King. 6 GH/s at 1400W. Available Now.",
      zh: "Scrypt 算力王者。6 GH/s 仅需 1400W。现已发售。"
    },
    image: {
      en: "https://res.cloudinary.com/caoke/image/upload/v1764147211/products/FLUMINER-L1%20pro.webp",
      zh: "https://res.cloudinary.com/caoke/image/upload/v1764147211/products/FLUMINER-L1%20pro.webp"
    },
    link: "/product/l1pro"
  },
  {
    id: 't3',
    productId: 't3',
    title: {
      en: "FLUMINER-T3",
      zh: "FLUMINER-T3"
    },
    subtitle: {
      en: "Silent Bitcoin Mining. 115 TH/s for Home & Office.",
      zh: "静音比特币矿机。115 TH/s 专为家庭与办公设计。"
    },
    image: {
     en: "https://res.cloudinary.com/caoke/image/upload/v1764146475/products/FLUMINER-T3.webp",
      zh: "https://res.cloudinary.com/caoke/image/upload/v1764146475/products/FLUMINER-T3.webp"
    },
    link: "/#/product/t3"
  }
];

export const TRANSLATIONS: Record<'en' | 'zh', Translation> = {
  en: {
    nav: {
      home: "Home",
      products: "Products",
      news: "News",
      about: "About Us",
      contact: "Contact"
    },
    home: {
      heroTitle: "Mining the Future",
      heroSubtitle: "High-performance cryptocurrency hardware designed for efficiency and stability.",
      explore: "Explore Product",
      featured: "Featured Miners",
      latestNews: "Latest News",
      readMoreNews: "Read More News",
      l2Title: "Silence is Golden",
      l2Desc: "The world's first Miner + HiFi Speaker hybrid. Earn crypto while enjoying high-fidelity sound.",
      l1Title: "The Beast Awakens",
      launching: "Global Launch In",
      days: "Days",
      hours: "Hours",
      mins: "Mins",
      secs: "Secs"
    },
    products: {
      title: "Our Hardware",
      filterAll: "All Algorithms",
      inquire: "Inquire Price",
      comingSoon: "Coming Soon",
      viewDetails: "View Details"
    },
    news: {
      title: "News Center",
      subtitle: "Industry insights, company announcements, and technological breakthroughs.",
      readMore: "Read More",
      publish: "Publish News",
      publishTitle: "Publish New Article",
      form: {
        title: "Article Title",
        summary: "Brief Summary",
        content: "Article Content",
        image: "Cover Image URL",
        author: "Author",
        submit: "Publish Now"
      },
      detail: {
        backToNews: "Back to News",
        readNext: "Read Next Article",
        share: "Share",
        articleNotFound: "Article Not Found"
      },
      validation: {
        titleRequired: "Title is required",
        summaryRequired: "Summary is required",
        contentRequired: "Content is required",
        imageRequired: "Image URL is required",
        authorRequired: "Author is required",
        invalidImageUrl: "Must be a valid URL"
      },
      status: {
        publishing: "Publishing...",
        publishSuccess: "Article published successfully!",
        permissionDenied: "Only operators can publish news"
      }
    },
    detail: {
      specs: "Technical Specifications",
      features: "Key Features",
      price: "Reference Price",
      inquireNow: "Request Quote / Order",
      back: "Back to Products",
      labels: {
        algorithm: "Algorithm",
        hashrate: "Hashrate",
        power: "Power",
        efficiency: "Efficiency",
        noise: "Noise Level",
        dimensions: "Dimensions",
        weight: "Weight",
        voltage: "Voltage",
        temperature: "Temp",
        connection: "Network"
      }
    },
    about: {
      title: "About Fluminer",
      storyTitle: "Our Story",
      storyText: "Founded in 2021 by a group of hardware engineers and crypto enthusiasts, Fluminer set out to solve the biggest problems in mining: heat, noise, and complexity.",
      missionTitle: "Our Mission",
      missionText: "To decentralize the future by making professional mining hardware accessible, efficient, and durable.",
      timeline: "Our Journey"
    },
    auth: {
      login: "Login",
      logout: "Logout",
      loggingIn: "Logging in...",
      operatorLogin: "Operator Login",
      enterCredentials: "Please enter your operator account information",
      username: "Username",
      password: "Password",
      enterUsername: "Enter username",
      enterPassword: "Enter password",
      backToHome: "Back to Home",
      testAccounts: "Test Accounts",
      operatorAccount: "operator / fluminer2025",
      adminAccount: "admin / admin2025"
    },
    contact: {
      title: "Get in Touch",
      subtitle: "For bulk orders, technical support, or partnership inquiries.",
      name: "Your Name",
      email: "Email Address",
      message: "Message / Inquiry Details",
      send: "Send Message",
      sending: "Sending...",
      success: "Message sent successfully!",
      error: "Failed to send. Please try again.",
      telegram: "Chat on Telegram"
    },
    productsData: {
      l2: {
        name: "FLUMINER-L2",
        description: "The world's first 'Miner + Speaker' crossover device that redefines the home mining experience. Turning mining from a noisy burden into a silent, profitable lifestyle.",
        highlight: "Miner × Speaker 2-in-1",
        features: [
          "Efficient Mining: Scrypt algorithm, 1.2Gh/s at 280W. Mins LTC & DOGE.",
          "Ultimate Silence: Bionic air duct design with noise as low as 40dB.",
          "Home Aesthetics: Dark brown leather texture with gold metal frame.",
          "Hi-Fi Sound: Bluetooth 5.0, high-fidelity audio chip.",
          "Easy Operation: One-click mining via mobile app."
        ]
      },
      l1pro: {
        name: "FLUMINER-L1 Pro",
        description: "A high-performance device designed for professional Scrypt mining. With 6 GH/s hashrate and liquid-cooling readiness, it is the choice for serious miners.",
        features: [
          "Powerful Performance: 6 GH/s Scrypt hashrate for LTC, DOGE, BEL.",
          "High Efficiency: 1400W power consumption, superior energy efficiency.",
          "Quiet Design: Integrated silent design at roughly 45dB.",
          "Multi-Mode: Supports single or dual mining combinations.",
          "Smart Management: Real-time monitoring of hashrate and revenue."
        ]
      },
      t3: {
        name: "FLUMINER-T3",
        description: "A silent Bitcoin miner tailored for home and small office environments. The perfect balance of power and silence for SHA-256 mining.",
        features: [
          "Massive Power: 115 TH/s hashrate outperforms similar silent models.",
          "Energy Efficient: 14.7 J/TH efficiency ratio.",
          "Whisper Quiet: 40dB in Eco Mode, 55dB at full load.",
          "Compact Design: Fits easily into bookshelves or office corners.",
          "Smart Alerts: App monitoring with automatic fault alarms."
        ]
      }
    }
  },
  zh: {
    nav: {
      home: "首页",
      products: "产品中心",
      news: "新闻资讯",
      about: "关于我们",
      contact: "联系我们"
    },
    home: {
      heroTitle: "挖掘未来价值",
      heroSubtitle: "专为效率和稳定性设计的高性能加密货币挖掘硬件。",
      explore: "查看产品详情",
      featured: "精选矿机",
      latestNews: "最新资讯",
      readMoreNews: "阅读更多新闻",
      l2Title: "静谧如金",
      l2Desc: "全球首款矿机 + 高保真音响混合体。在享受音乐的同时赚取收益。",
      l1Title: "性能猛兽即将苏醒",
      launching: "全球发售倒计时",
      days: "天",
      hours: "时",
      mins: "分",
      secs: "秒"
    },
    products: {
      title: "硬件系列",
      filterAll: "全部算法",
      inquire: "询价",
      comingSoon: "即将推出",
      viewDetails: "查看详情"
    },
    news: {
      title: "新闻中心",
      subtitle: "行业见解、公司公告和技术突破。",
      readMore: "阅读全文",
      publish: "发布新闻",
      publishTitle: "发布新文章",
      form: {
        title: "文章标题",
        summary: "简短摘要",
        content: "正文内容",
        image: "封面图片 URL",
        author: "作者",
        submit: "立即发布"
      },
      detail: {
        backToNews: "返回新闻列表",
        readNext: "阅读下一篇文章",
        share: "分享",
        articleNotFound: "文章未找到"
      },
      validation: {
        titleRequired: "标题不能为空",
        summaryRequired: "摘要不能为空",
        contentRequired: "内容不能为空",
        imageRequired: "图片链接不能为空",
        authorRequired: "作者不能为空",
        invalidImageUrl: "必须是有效的URL地址"
      },
      status: {
        publishing: "发布中...",
        publishSuccess: "文章发布成功！",
        permissionDenied: "只有运营人员可以发布新闻"
      }
    },
    detail: {
      specs: "技术规格",
      features: "核心特性",
      price: "参考价格",
      inquireNow: "立即询价 / 订购",
      back: "返回产品列表",
      labels: {
        algorithm: "加密算法",
        hashrate: "算力",
        power: "墙上功耗",
        efficiency: "能效比",
        noise: "噪音水平",
        dimensions: "机器尺寸",
        weight: "机器重量",
        voltage: "工作电压",
        temperature: "工作温度",
        connection: "网络连接"
      }
    },
    about: {
      title: "关于 Fluminer",
      storyTitle: "品牌故事",
      storyText: "Fluminer 由一群硬件工程师和加密爱好者于 2021 年创立，致力于解决挖矿中的最大难题：热量、噪音和复杂性。",
      missionTitle: "我们的使命",
      missionText: "通过提供易用、高效且耐用的专业硬件，推动去中心化未来的发展。",
      timeline: "发展历程"
    },
    auth: {
      login: "登录",
      logout: "退出",
      loggingIn: "登录中...",
      operatorLogin: "运营人员登录",
      enterCredentials: "请输入您的运营账户信息",
      username: "用户名",
      password: "密码",
      enterUsername: "请输入用户名",
      enterPassword: "请输入密码",
      backToHome: "返回首页",
      testAccounts: "测试账户",
      operatorAccount: "operator / fluminer2025",
      adminAccount: "admin / admin2025"
    },
    contact: {
      title: "联系我们",
      subtitle: "批量采购、技术支持或商务合作。",
      name: "您的姓名",
      email: "电子邮箱",
      message: "留言 / 询价详情",
      send: "发送消息",
      sending: "发送中...",
      success: "消息发送成功！",
      error: "发送失败，请重试。",
      telegram: "Telegram 咨询"
    },
    productsData: {
      l2: {
        name: "FLUMINER-L2",
        description: "由福鹿科技（Fulu Technology）推出的全球首款“矿机+音响”跨界设备，它重新定义了家庭挖矿体验。凭借“静音运行、美学外观、功能多样”为核心优势，将挖矿从“噪音污染”转变为“静默生财”。",
        highlight: "矿机 × 音响 2-in-1",
        features: [
          "高效挖矿：搭载 Scrypt 算法，算力 1.2Gh/s，功耗仅 280W。",
          "极致静音：仿生风道设计，运行噪音低至 40分贝。",
          "家居美学：深棕色皮革纹理搭配金色金属边框，无缝融入家居。",
          "Hi-Fi音质：蓝牙5.0，高保真音频芯片，挖矿听歌两不误。",
          "操作便捷：预装智能系统，手机APP远程监控，零门槛上手。"
        ]
      },
      l1pro: {
        name: "FLUMINER-L1 Pro",
        description: "专为数字货币挖矿设计的高效能设备。凭借其卓越的算力、低功耗和静音设计，在市场上获得了广泛的关注。无论是新手还是经验丰富的矿工，FLUMINER-L1 pro 都是值得推荐的选择。",
        features: [
          "强劲性能：支持 Scrypt 算法，高达 6 GH/s 算力 (LTC/DOGE/BEL)。",
          "节能高效：整机功耗仅 1400W，有效降低挖矿成本。",
          "静音设计：一体化静音设计，噪音低至 45分贝。",
          "多模式挖矿：支持单挖或多币种组合挖掘。",
          "完善服务：六个月保修，全天候在线技术支持。"
        ]
      },
      t3: {
        name: "FLUMINER-T3",
        description: "专为家庭和小型办公环境量身打造的静音比特币矿机。无论您是追求高回报的家庭矿工，还是寻求简便操作的入门者，FLUMINER T3 都是理想的选择。",
        features: [
          "强劲算力：115 TH/s 强大算力，性能超越同类静音机型。",
          "高效节能：能效比达到 14.7 J/TH。",
          "极致静音：满载 55分贝，节能模式下仅 40分贝。",
          "紧凑设计：体积小巧，节省空间，便于安置。",
          "智能管理：手机APP远程监控，具备故障自动警报功能。"
        ]
      }
    }
  }
};