export type Language = 'uz' | 'ru' | 'en' | 'uzc';

export interface Translation {
  nav: {
    home: string;
    about: string;
    skills: string;
    experience: string;
    projects: string;
    contact: string;
    login: string;
    register: string;
    logout: string;
    orderService: string;
  };
  hero: {
    greeting: string;
    name: string;
    title: string;
    description: string;
    downloadCV: string;
    contactMe: string;
  };
  about: {
    title: string;
    subtitle: string;
    bio: string;
    age: string;
    location: string;
    experience: string;
    yearsExperience: string;
  };
  skills: {
    title: string;
    subtitle: string;
    frontend: string;
    styling: string;
    other: string;
  };
  experience: {
    title: string;
    subtitle: string;
    present: string;
    company: string;
    position: string;
    duration: string;
    responsibilities: string[];
  };
  projects: {
    title: string;
    subtitle: string;
    viewProject: string;
    viewCode: string;
    comingSoon: string;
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
    getInTouch: string;
  };
  auth: {
    login: string;
    register: string;
    email: string;
    password: string;
    confirmPassword: string;
    name: string;
    phone: string;
    loginButton: string;
    registerButton: string;
    haveAccount: string;
    noAccount: string;
    loginSuccess: string;
    registerSuccess: string;
    loginError: string;
    registerError: string;
  };
  order: {
    title: string;
    subtitle: string;
    projectName: string;
    projectType: string;
    budget: string;
    deadline: string;
    description: string;
    submit: string;
    submitting: string;
    success: string;
    error: string;
    loginRequired: string;
  };
  footer: {
    rights: string;
    madeWith: string;
  };
}

export const translations: Record<Language, Translation> = {
  uz: {
    nav: {
      home: 'Bosh sahifa',
      about: 'Men haqimda',
      skills: "Ko'nikmalar",
      experience: 'Tajriba',
      projects: 'Loyihalar',
      contact: 'Aloqa',
      login: 'Kirish',
      register: "Ro'yxatdan o'tish",
      logout: 'Chiqish',
      orderService: 'Buyurtma berish',
    },
    hero: {
      greeting: 'Salom, men',
      name: 'Xasan Djuraev',
      title: 'Frontend Developer',
      description: "Men chiroyli va foydali veb-ilovalar yaratishni yoqtiraman. Hozirda IT Projects kompaniyasida ishlayman va Python tilini o'rganmoqdaman. React, Next.js, TypeScript va boshqa zamonaviy texnologiyalar bilan ishlashni yaxshi ko'raman.",
      downloadCV: 'CV yuklash',
      contactMe: "Bog'lanish",
    },
    about: {
      title: 'Men haqimda',
      subtitle: "Kimman va nima qilaman",
      bio: "Men Frontend Developer bo'lib, chiroyli va foydali veb-ilovalar yaratishni yaxshi ko'raman. Hozirda IT-Projects kompaniyasida ishlayman va Python tilini o'rganmoqdaman. Men EVOS, Darmon Servis kabi yirik loyihalarda ishlagaman. Futbol ⚽, tennis 🎾, kitob o'qish 📚 va musiqaga quloq solish 🎧 sevaman.",
      age: 'Yosh',
      location: 'Joylashuv',
      experience: 'Tajriba',
      yearsExperience: '3+ yil',
    },
    skills: {
      title: "Ko'nikmalar",
      subtitle: 'Texnologiyalar va asboblar',
      frontend: 'Frontend',
      styling: 'Styling',
      other: 'Boshqalar',
    },
    experience: {
      title: 'Ish tajribasi',
      subtitle: 'Mening professional yo\'lim',
      present: 'Hozir',
      company: 'IT-Projects',
      position: 'Frontend Developer',
      duration: '2023 - Hozir',
      responsibilities: [
        'React va Next.js yordamida zamonaviy veb-ilovalar yaratish',
        'Responsive va foydalanuvchilarga qulay interfeys dizaynini amalga oshirish',
        'TypeScript va Tailwind CSS bilan ishlash',
        'Jamoa bilan birgalikda loyihalarni muvaffaqiyatli amalga oshirish',
      ],
    },
    projects: {
      title: 'Loyihalar',
      subtitle: 'Mening eng yaxshi ishlari',
      viewProject: "Loyihani ko'rish",
      viewCode: "Kodni ko'rish",
      comingSoon: 'Tez orada...',
    },
    contact: {
      title: 'Aloqa',
      subtitle: "Keling, birga ishlaylik",
      name: 'Ismingiz',
      email: 'Email manzilingiz',
      message: 'Xabar',
      send: "Jo'natish",
      sending: "Jo'natilmoqda...",
      success: "Xabar muvaffaqiyatli jo'natildi!",
      error: "Xatolik yuz berdi. Iltimos qaytadan urinib ko'ring.",
      getInTouch: "Men bilan bog'laning",
    },
    auth: {
      login: 'Kirish',
      register: "Ro'yxatdan o'tish",
      email: 'Email',
      password: 'Parol',
      confirmPassword: 'Parolni tasdiqlang',
      name: 'Ismingiz',
      phone: 'Telefon',
      loginButton: 'Kirish',
      registerButton: "Ro'yxatdan o'tish",
      haveAccount: 'Akkauntingiz bormi?',
      noAccount: "Akkauntingiz yo'qmi?",
      loginSuccess: 'Muvaffaqiyatli kirdingiz!',
      registerSuccess: "Ro'yxatdan o'tdingiz!",
      loginError: 'Email yoki parol xato',
      registerError: "Ro'yxatdan o'tishda xatolik",
    },
    order: {
      title: 'Buyurtma berish',
      subtitle: 'Loyihangizni batafsil tasvirlab bering',
      projectName: 'Loyiha nomi',
      projectType: 'Loyiha turi',
      budget: 'Byudjet',
      deadline: 'Tugash muddati',
      description: 'Batafsil tavsif',
      submit: "Jo'natish",
      submitting: "Jo'natilmoqda...",
      success: "Buyurtmangiz qabul qilindi!",
      error: 'Xatolik yuz berdi',
      loginRequired: "Buyurtma berish uchun tizimga kiring",
    },
    footer: {
      rights: 'Barcha huquqlar himoyalangan',
      madeWith: 'ishlab chiqildi',
    },
  },
  ru: {
    nav: {
      home: 'Главная',
      about: 'Обо мне',
      skills: 'Навыки',
      experience: 'Опыт',
      projects: 'Проекты',
      contact: 'Контакты',
      login: 'Войти',
      register: 'Регистрация',
      logout: 'Выйти',
      orderService: 'Заказать услугу',
    },
    hero: {
      greeting: 'Привет, я',
      name: 'Хасан Джураев',
      title: 'Frontend Разработчик',
      description: 'Я люблю создавать красивые и полезные веб-приложения. В настоящее время работаю в IT Projects Company и изучаю Python. Люблю работать с React, Next.js, TypeScript и другими современными технологиями.',
      downloadCV: 'Скачать резюме',
      contactMe: 'Связаться',
    },
    about: {
      title: 'Обо мне',
      subtitle: 'Кто я и чем занимаюсь',
      bio: 'Я Frontend разработчик, который любит создавать красивые и полезные веб-приложения. В настоящее время работаю в IT-Projects и изучаю Python. Работал над крупными проектами, такими как EVOS и Darmon Servis. Люблю футбол ⚽, теннис 🎾, чтение 📚 и музыку 🎧.',
      age: 'Возраст',
      location: 'Местоположение',
      experience: 'Опыт',
      yearsExperience: '3+ года',
    },
    skills: {
      title: 'Навыки',
      subtitle: 'Технологии и инструменты',
      frontend: 'Фронтенд',
      styling: 'Стилизация',
      other: 'Другое',
    },
    experience: {
      title: 'Опыт работы',
      subtitle: 'Мой профессиональный путь',
      present: 'Настоящее время',
      company: 'IT-Projects',
      position: 'Frontend Разработчик',
      duration: '2023 - Настоящее время',
      responsibilities: [
        'Создание современных веб-приложений с использованием React и Next.js',
        'Реализация адаптивного и удобного дизайна интерфейса',
        'Работа с TypeScript и Tailwind CSS',
        'Успешная реализация проектов в команде',
      ],
    },
    projects: {
      title: 'Проекты',
      subtitle: 'Мои лучшие работы',
      viewProject: 'Посмотреть проект',
      viewCode: 'Посмотреть код',
      comingSoon: 'Скоро...',
    },
    contact: {
      title: 'Контакты',
      subtitle: 'Давайте работать вместе',
      name: 'Ваше имя',
      email: 'Ваш email',
      message: 'Сообщение',
      send: 'Отправить',
      sending: 'Отправка...',
      success: 'Сообщение успешно отправлено!',
      error: 'Произошла ошибка. Пожалуйста, попробуйте снова.',
      getInTouch: 'Свяжитесь со мной',
    },
    footer: {
      rights: 'Все права защищены',
      madeWith: 'Создано с',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      experience: 'Experience',
      projects: 'Projects',
      contact: 'Contact',
    },
    hero: {
      greeting: "Hello, I'm",
      name: 'Khasan Djuraev',
      title: 'Frontend Developer',
      description: 'I love creating beautiful and functional web applications. Currently working at IT Projects Company and learning Python. I enjoy working with React, Next.js, TypeScript, and other modern technologies.',
      downloadCV: 'Download CV',
      contactMe: 'Contact Me',
    },
    about: {
      title: 'About Me',
      subtitle: 'Who I am and what I do',
      bio: "I'm a Frontend Developer who loves creating beautiful and useful web applications. Currently working at IT-Projects and learning Python. I've worked on major projects like EVOS and Darmon Servis. I enjoy football ⚽, tennis 🎾, reading 📚, and listening to music 🎧.",
      age: 'Age',
      location: 'Location',
      experience: 'Experience',
      yearsExperience: '3+ years',
    },
    skills: {
      title: 'Skills',
      subtitle: 'Technologies and tools',
      frontend: 'Frontend',
      styling: 'Styling',
      other: 'Other',
    },
    experience: {
      title: 'Work Experience',
      subtitle: 'My professional journey',
      present: 'Present',
      company: 'IT-Projects',
      position: 'Frontend Developer',
      duration: '2023 - Present',
      responsibilities: [
        'Building modern web applications using React and Next.js',
        'Implementing responsive and user-friendly interface design',
        'Working with TypeScript and Tailwind CSS',
        'Successfully delivering projects in a team environment',
      ],
    },
    projects: {
      title: 'Projects',
      subtitle: 'My best works',
      viewProject: 'View Project',
      viewCode: 'View Code',
      comingSoon: 'Coming soon...',
    },
    contact: {
      title: 'Contact',
      subtitle: "Let's work together",
      name: 'Your Name',
      email: 'Your Email',
      message: 'Message',
      send: 'Send',
      sending: 'Sending...',
      success: 'Message sent successfully!',
      error: 'An error occurred. Please try again.',
      getInTouch: 'Get in touch',
    },
    footer: {
      rights: 'All rights reserved',
      madeWith: 'Made with',
    },
  },
  uzc: {
    nav: {
      home: 'Бош саҳифа',
      about: 'Мен ҳақимда',
      skills: 'Кўникмалар',
      experience: 'Тажриба',
      projects: 'Лойиҳалар',
      contact: 'Алоқа',
    },
    hero: {
      greeting: 'Салом, мен',
      name: 'Ҳасан Джураев',
      title: 'Frontend Developer',
      description: 'Мен замонавий ва фойдаланувчиларга қулай веб-иловалар яратаман. 3 йиллик тажрибам билан React, Next.js ва TypeScript технологияларида профессионал даражада ишлайман.',
      downloadCV: 'CV юклаш',
      contactMe: 'Боғланиш',
    },
    about: {
      title: 'Мен ҳақимда',
      subtitle: 'Кимман ва нима қиламан',
      bio: "Мен Frontend Developer бўлиб, 3 йилдан бери замонавий веб-технологиялар билан ишлайман. Ҳозирда IT-Projects компаниясида 2 йилдан бери фаолият юритиб келмоқдаман. Мен ҳар бир лойиҳани мукаммаллик ва фойдаланувчи тажрибасига эътибор қаратиб яратаман.",
      age: 'Ёш',
      location: 'Жойлашув',
      experience: 'Тажриба',
      yearsExperience: '3+ йил',
    },
    skills: {
      title: 'Кўникмалар',
      subtitle: 'Технологиялар ва асбоблар',
      frontend: 'Frontend',
      styling: 'Стилизация',
      other: 'Бошқалар',
    },
    experience: {
      title: 'Иш тажрибаси',
      subtitle: 'Менинг профессионал йўлим',
      present: 'Ҳозир',
      company: 'IT-Projects',
      position: 'Frontend Developer',
      duration: '2023 - Ҳозир',
      responsibilities: [
        'React ва Next.js ёрдамида замонавий веб-иловалар яратиш',
        'Responsive ва фойдаланувчиларга қулай интерфейс дизайнини амалга ошириш',
        'TypeScript ва Tailwind CSS билан ишлаш',
        'Жамоа билан биргаликда лойиҳаларни муваффақиятли амалга ошириш',
      ],
    },
    projects: {
      title: 'Лойиҳалар',
      subtitle: 'Менинг энг яхши ишларим',
      viewProject: 'Лойиҳани кўриш',
      viewCode: 'Кодни кўриш',
      comingSoon: 'Тез орада...',
    },
    contact: {
      title: 'Алоқа',
      subtitle: 'Келинг, бирга ишлайлик',
      name: 'Исмингиз',
      email: 'Email манзилингиз',
      message: 'Хабар',
      send: 'Жўнатиш',
      sending: 'Жўнатилмоқда...',
      success: 'Хабар муваффақиятли жўнатилди!',
      error: 'Хатолик юз берди. Илтимос қайтадан уриниб кўринг.',
      getInTouch: 'Мен билан боғланинг',
    },
    footer: {
      rights: 'Барча ҳуқуқлар ҳимояланган',
      madeWith: 'ишлаб чиқилди',
    },
  },
};
