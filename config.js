/*
  Главный файл настроек.
  Для создания своей визитки обычно достаточно изменить данные в этом файле.
*/
const CONFIG = {
  site: {
    title: "Cyber Portfolio",
    description: "Personal website and portfolio",
    favicon: "assets/favicon.png"
  },

  profile: {
    name: "Alexander Ivanov",
    role: "Fullstack Developer",
    avatar: "assets/avatar.jpg",
    location: "Amsterdam, Netherlands",
    status: true,
    email: "hello@example.com"
  },

  language: {
    default: "ru",
    available: ["ru", "en", "de", "ja", "pl", "uk"]
  },

  translations: {
    ru: {
      home: "Главная", about: "Обо мне", skills: "Навыки",
      projects: "Проекты", contacts: "Контакты",
      greeting: "Привет, я", role: "Fullstack разработчик",
      description: "Создаю современные цифровые решения и веб-приложения.",
      status: "Открыт к сотрудничеству", button: "Связаться",
      aboutText: "Разрабатываю современные сайты, приложения и интерфейсы.",
      skillsTitle: "Мои навыки", projectsTitle: "Избранные проекты",
      contactsTitle: "Связаться со мной", viewProject: "Открыть проект",
      footer: "Все права защищены."
    },
    en: {
      home: "Home", about: "About", skills: "Skills",
      projects: "Projects", contacts: "Contacts",
      greeting: "Hello, I'm", role: "Fullstack Developer",
      description: "I create modern digital solutions and web applications.",
      status: "Available for cooperation", button: "Contact me",
      aboutText: "I develop modern websites, applications and interfaces.",
      skillsTitle: "My skills", projectsTitle: "Featured projects",
      contactsTitle: "Get in touch", viewProject: "View project",
      footer: "All rights reserved."
    },
    de: {
      home: "Startseite", about: "Über mich", skills: "Fähigkeiten",
      projects: "Projekte", contacts: "Kontakt",
      greeting: "Hallo, ich bin", role: "Fullstack-Entwickler",
      description: "Ich entwickle moderne digitale Lösungen und Webanwendungen.",
      status: "Offen für Zusammenarbeit", button: "Kontakt aufnehmen",
      aboutText: "Ich entwickle moderne Websites, Anwendungen und Benutzeroberflächen.",
      skillsTitle: "Meine Fähigkeiten", projectsTitle: "Ausgewählte Projekte",
      contactsTitle: "Kontaktieren Sie mich", viewProject: "Projekt ansehen",
      footer: "Alle Rechte vorbehalten."
    },
    ja: {
      home: "ホーム", about: "自己紹介", skills: "スキル",
      projects: "プロジェクト", contacts: "お問い合わせ",
      greeting: "こんにちは、", role: "フルスタック開発者",
      description: "最新のデジタルソリューションとウェブアプリケーションを開発しています。",
      status: "お仕事のご依頼を受付中", button: "お問い合わせ",
      aboutText: "最新のウェブサイト、アプリケーション、インターフェースを開発しています。",
      skillsTitle: "スキル", projectsTitle: "主なプロジェクト",
      contactsTitle: "お問い合わせ", viewProject: "プロジェクトを見る",
      footer: "無断転載を禁じます。"
    },
    pl: {
      home: "Strona główna", about: "O mnie", skills: "Umiejętności",
      projects: "Projekty", contacts: "Kontakt",
      greeting: "Cześć, jestem", role: "Programista Fullstack",
      description: "Tworzę nowoczesne rozwiązania cyfrowe i aplikacje internetowe.",
      status: "Otwarty na współpracę", button: "Skontaktuj się",
      aboutText: "Tworzę nowoczesne strony internetowe, aplikacje i interfejsy.",
      skillsTitle: "Moje umiejętności", projectsTitle: "Wybrane projekty",
      contactsTitle: "Skontaktuj się ze mną", viewProject: "Zobacz projekt",
      footer: "Wszelkie prawa zastrzeżone."
    },
    uk: {
      home: "Головна", about: "Про мене", skills: "Навички",
      projects: "Проєкти", contacts: "Контакти",
      greeting: "Привіт, я", role: "Fullstack розробник",
      description: "Створюю сучасні цифрові рішення та вебзастосунки.",
      status: "Відкритий до співпраці", button: "Зв'язатися",
      aboutText: "Розробляю сучасні сайти, застосунки та інтерфейси.",
      skillsTitle: "Мої навички", projectsTitle: "Обрані проєкти",
      contactsTitle: "Зв'язатися зі мною", viewProject: "Переглянути проєкт",
      footer: "Усі права захищені."
    }
  },

  appearance: {
    defaultMode: "dark",       // dark | light
    defaultScheme: "purple",  // purple | cyan | green | red | orange

    schemes: {
      purple: { primary: "#A855F7", secondary: "#6366F1", glow: "168, 85, 247" },
      cyan:   { primary: "#06B6D4", secondary: "#3B82F6", glow: "6, 182, 212" },
      green:  { primary: "#10B981", secondary: "#06B6D4", glow: "16, 185, 129" },
      red:    { primary: "#F43F5E", secondary: "#A855F7", glow: "244, 63, 94" },
      orange: { primary: "#F97316", secondary: "#EAB308", glow: "249, 115, 22" }
    },

    modes: {
      dark: {
        background: "#080810",
        surface: "#11111D",
        text: "#F8FAFC",
        muted: "#9292A8",
        border: "rgba(255,255,255,0.09)"
      },
      light: {
        background: "#F4F4FA",
        surface: "#FFFFFF",
        text: "#171725",
        muted: "#66667A",
        border: "rgba(0,0,0,0.09)"
      }
    }
  },

  animations: {
    enabled: true,
    reveal: true,
    hover: true,
    backgroundGlow: true,
    duration: 700
  },

  sections: {
    hero: true,
    about: true,
    skills: true,
    projects: true,
    contacts: true,
    footer: true
  },

  skills: [
    "HTML / CSS", "JavaScript", "TypeScript",
    "React", "Node.js", "Python"
  ],

  projects: [
    {
      title: "Cyber Dashboard",
      description: "Modern dashboard interface",
      image: "assets/project1.jpg",
      url: "https://example.com"
    },
    {
      title: "Web Application",
      description: "Interactive web application",
      image: "assets/project2.jpg",
      url: "https://example.com"
    }
  ],

  contacts: {
    email: "hello@example.com",
    telegram: "https://t.me/username",
    github: "https://github.com/username",
    discord: "username"
  },

  options: {
    smoothScroll: true,
    scrollTop: true,
    mobileMenu: true,
    savePreferences: true
  }
};
