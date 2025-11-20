import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'en' | 'zh' | 'de' | 'fr' | 'es' | 'pt' | 'ar' | 'ru' | 'ja' | 'zh-TW';

interface Translations {
  [key: string]: {
    [key: string]: string;
  };
}

const translations: Translations = {
  en: {
    // App
    app_title: "BU",
    app_subtitle: "JUAN",
    // Login
    login_welcome: "Enter the Void",
    login_subtitle: "Connect with souls, not algorithms.",
    username_placeholder: "Username / Email",
    password_placeholder: "Password",
    btn_login: "Enter System",
    login_admin_hint: "Try 'admin' or 'neo'",
    
    // Tabs
    flow: "Flow",
    connect: "Connect",
    self: "Self",
    topology: "Topology",
    
    // Analyze
    analyze_header: "Soul Event Analysis",
    analyze_desc: "Describe a conflict, a moment of joy, or a work situation. AI will extract your tags, define your 'Self', and suggest tools to reduce friction.",
    analyze_placeholder: "e.g. My manager asked me to work weekend again for 'exposure'. I said yes but felt angry...",
    btn_analyze: "Analyze Event",
    btn_analyzing: "Extracting Tags...",
    result_summary: "Analysis Summary",
    result_tags: "Generated Tags",
    result_tools: "Recommended Tools",
    
    // Stats
    community_trust: "Community Trust",
    curling_index: "Curling Index",
    high: "High",
    low: "Low",
    
    // Feed/Match
    match_percent: "Soul Match",
    join_squad: "Join Squad",
    joined: "Joined",
    anti_consumerism: "Anti-Consumerism Tracker",
    usage_suggestion: "Usage cost remains high. Suggest keeping for 2 more years to reach 'BuJuan' status.",
    feed_card_title: "Weekend Hike @ Blue Mountain",
    feed_card_desc: "Looking for people with [Nature Lover] and [Slow Living] tags to join a silent hike this Sunday. No work talk allowed.",
    match_reason: "Matching based on your \"Exploitation Awareness\" tag.",
    refine_self: "Refine Self",

    // Admin
    admin_panel: "Admin Panel",
    user_management: "User Management",
    status: "Status",
    actions: "Actions",
    role: "Role",
    ban: "Ban",
    unban: "Unban",
    logout: "Logout"
  },
  zh: {
    app_title: "不",
    app_subtitle: "卷",
    login_welcome: "进入虚空",
    login_subtitle: "连接灵魂，而非算法。",
    username_placeholder: "用户名 / 邮箱",
    password_placeholder: "密码",
    btn_login: "进入系统",
    login_admin_hint: "尝试 'admin' 或 'neo'",

    flow: "心流",
    connect: "连接",
    self: "自我",
    topology: "拓扑",
    analyze_header: "灵魂事件分析",
    analyze_desc: "描述一个冲突、快乐时刻或工作情况。AI将提取你的标签，定义你的“自我”，并建议减少摩擦的工具（不卷）。",
    analyze_placeholder: "例如：经理又让我周末免费加班是为了“锻炼”我。我答应了，但很生气...",
    btn_analyze: "分析事件",
    btn_analyzing: "提取标签中...",
    result_summary: "分析摘要",
    result_tags: "生成标签",
    result_tools: "推荐工具",
    community_trust: "社区信任",
    curling_index: "内卷指数",
    high: "高",
    low: "低",
    match_percent: "灵魂契合",
    join_squad: "加入小队",
    joined: "已加入",
    anti_consumerism: "反消费主义追踪",
    usage_suggestion: "使用成本仍然很高。建议再保留2年以达到“不卷”状态。",
    feed_card_title: "周末徒步 @ 蓝山",
    feed_card_desc: "寻找带有[自然爱好者]和[慢生活]标签的人参加本周日的静默徒步。禁止谈论工作。",
    match_reason: "基于你的“反剥削意识”标签进行匹配。",
    refine_self: "重塑自我",

    admin_panel: "管理面板",
    user_management: "用户管理",
    status: "状态",
    actions: "操作",
    role: "角色",
    ban: "封禁",
    unban: "解封",
    logout: "登出"
  },
  // Fallback for other languages (simplified for brevity, normally would fill all)
  de: {
    app_title: "BU", app_subtitle: "JUAN",
    login_welcome: "Betrete die Leere", btn_login: "Eintreten",
    flow: "Fluss", connect: "Verbinden", self: "Selbst", topology: "Topologie",
    admin_panel: "Verwaltung", logout: "Abmelden",
    match_percent: "Seelenverwandtschaft",
    analyze_header: "Ereignisanalyse", btn_analyze: "Analysieren"
  },
  fr: {
    app_title: "BU", app_subtitle: "JUAN",
    login_welcome: "Entrez dans le Vide", btn_login: "Entrer",
    flow: "Flux", connect: "Connecter", self: "Soi", topology: "Topologie",
    admin_panel: "Administration", logout: "Déconnexion",
    match_percent: "Compatibilité",
    analyze_header: "Analyse d'Événement", btn_analyze: "Analyser"
  },
  es: {
    app_title: "BU", app_subtitle: "JUAN",
    login_welcome: "Entrar al Vacío", btn_login: "Entrar",
    flow: "Flujo", connect: "Conectar", self: "Yo", topology: "Topología",
    admin_panel: "Administración", logout: "Cerrar sesión",
    match_percent: "Coincidencia",
    analyze_header: "Análisis de Eventos", btn_analyze: "Analizar"
  },
  pt: {
    app_title: "BU", app_subtitle: "JUAN",
    login_welcome: "Entrar no Vazio", btn_login: "Entrar",
    flow: "Fluxo", connect: "Conectar", self: "Eu", topology: "Topologia",
    admin_panel: "Administração", logout: "Sair",
    match_percent: "Compatibilidade",
    analyze_header: "Análise de Evento", btn_analyze: "Analisar"
  },
  ar: {
    app_title: "بو", app_subtitle: "جوان",
    login_welcome: "ادخل الفراغ", btn_login: "دخول",
    flow: "تدفق", connect: "تواصل", self: "ذات", topology: "طوبولوجيا",
    admin_panel: "الإدارة", logout: "تسجيل خروج",
    match_percent: "تطابق الروح",
    analyze_header: "تحليل الحدث", btn_analyze: "تحليل"
  },
  ru: {
    app_title: "БУ", app_subtitle: "ХУАН",
    login_welcome: "Войти в Пустоту", btn_login: "Войти",
    flow: "Поток", connect: "Связь", self: "Я", topology: "Топология",
    admin_panel: "Админ панель", logout: "Выйти",
    match_percent: "Совпадение",
    analyze_header: "Анализ Событий", btn_analyze: "Анализировать"
  },
  ja: {
    app_title: "不", app_subtitle: "卷",
    login_welcome: "虚無に入る", btn_login: "システムに入る",
    flow: "フロー", connect: "コネクト", self: "自己", topology: "トポロジー",
    admin_panel: "管理パネル", logout: "ログアウト",
    match_percent: "ソウルマッチ",
    analyze_header: "イベント分析", btn_analyze: "分析する"
  },
  'zh-TW': {
    app_title: "不", app_subtitle: "卷",
    login_welcome: "進入虛空", btn_login: "進入系統",
    flow: "心流", connect: "連結", self: "自我", topology: "拓樸",
    admin_panel: "管理面板", logout: "登出",
    match_percent: "靈魂契合",
    analyze_header: "事件分析", btn_analyze: "分析"
  }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('zh');

  const t = (key: string) => {
    const langData = translations[language] || translations['en'];
    return langData[key] || translations['en'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};