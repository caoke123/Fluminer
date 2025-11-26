
export interface ProductSpecs {
  hashrate: string;
  power: string;
  efficiency: string;
  noise: string;
  dimensions: string;
  weight: string;
  voltage: string;
  temperature: string;
  connection: string;
}

export interface Product {
  id: string;
  price: string;
  images: string[];
  algorithm: 'SHA-256' | 'Scrypt';
  specs: ProductSpecs;
  comingSoon: boolean;
  featured: boolean;
}

export type Language = 'en' | 'zh';

export interface ProductTranslation {
  name: string;
  description: string;
  highlight?: string;
  features: string[];
}

export interface HeroCarouselItem {
  id: string;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  image: Record<Language, string>;
  link: string;
  productId: string;
}

export interface NewsPost {
  id: string;
  title: string;
  summary: string;
  content: string; // HTML or Markdown supported conceptually, just string for now
  date: string;
  author: string;
  image: string;
}

export interface Translation {
  nav: {
    home: string;
    products: string;
    news: string;
    about: string;
    contact: string;
  };
  home: {
    heroTitle: string; 
    heroSubtitle: string; 
    explore: string;
    featured: string;
    latestNews: string;
    readMoreNews: string;
    l2Title: string;
    l2Desc: string;
    l1Title: string;
    launching: string;
    days: string;
    hours: string;
    mins: string;
    secs: string;
  };
  products: {
    title: string;
    filterAll: string;
    inquire: string;
    comingSoon: string;
    viewDetails: string;
  };
  detail: {
    specs: string;
    features: string;
    price: string;
    inquireNow: string;
    back: string;
    labels: {
      algorithm: string;
      hashrate: string;
      power: string;
      efficiency: string;
      noise: string;
      dimensions: string;
      weight: string;
      voltage: string;
      temperature: string;
      connection: string;
    }
  };
  news: {
    title: string;
    subtitle: string;
    readMore: string;
    publish: string;
    publishTitle: string;
    form: {
      title: string;
      summary: string;
      content: string;
      image: string;
      author: string;
      submit: string;
    }
  };
  about: {
    title: string;
    storyTitle: string;
    storyText: string;
    missionTitle: string;
    missionText: string;
    timeline: string;
  };
  auth: {
    login: string;
    logout: string;
    loggingIn: string;
    operatorLogin: string;
    enterCredentials: string;
    username: string;
    password: string;
    enterUsername: string;
    enterPassword: string;
    backToHome: string;
    testAccounts: string;
    operatorAccount: string;
    adminAccount: string;
  };
  contact: {
    title: string;
    subtitle: string;
    name: string;
    email: string;
    message: string;
    send: string;
    sending: string;
    success: string;
    error: string;
    telegram: string;
  };
  productsData: Record<string, ProductTranslation>;
}