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
    availableForWork: string;
    viewProjects: string;
    followMe: string;
  };
  about: {
    title: string;
    subtitle: string;
    bio: string;
    age: string;
    location: string;
    experience: string;
    yearsExperience: string;
    getToKnowMe: string;
    myStory: string;
    currentWork: string;
    hobbies: string;
    whatDrivesMe: string;
    cleanCode: string;
    passionateDev: string;
    coffeeEnthusiast: string;
    techStackTitle: string;
  };
  skills: {
    title: string;
    subtitle: string;
    frontend: string;
    styling: string;
    other: string;
    yearsOfExperience: string;
    buildingModernApps: string;
  };
  experience: {
    title: string;
    subtitle: string;
    present: string;
    company: string;
    position: string;
    duration: string;
    responsibilities: string[];
    journeyContinues: string;
    journeyDescription: string;
  };
  projects: {
    title: string;
    subtitle: string;
    viewProject: string;
    viewCode: string;
    comingSoon: string;
    moreProjectsComing: string;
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
    availableForWork: string;
    acceptingProjects: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    messagePlaceholder: string;
    responseTime: string;
    successMessage: string;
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
      availableForWork: "Ish uchun tayyorman",
      viewProjects: "Loyihalarni ko'rish",
      followMe: "Meni kuzatib boring:",
    },
    about: {
      title: 'Men haqimda',
      subtitle: "Kimman va nima qilaman",
      bio: "Men Frontend Developer bo'lib, chiroyli va foydali veb-ilovalar yaratishni yaxshi ko'raman. Hozirda IT-Projects kompaniyasida ishlayman va Python tilini o'rganmoqdaman. Men EVOS, Darmon Servis kabi yirik loyihalarda ishlagaman. Futbol ⚽, tennis 🎾, kitob o'qish 📚 va musiqaga quloq solish 🎧 sevaman.",
      age: 'Yosh',
      location: 'Joylashuv',
      experience: 'Tajriba',
      yearsExperience: '3+ yil',
      getToKnowMe: "Tanishing",
      myStory: "Mening hikoyam",
      currentWork: "Hozirda IT-Projects kompaniyasida ishlayapman, bu yerda React, Next.js va TypeScript yordamida zamonaviy veb-ilovalar yarataman. Men intuitiv foydalanuvchi interfeyslarini yaratishni va murakkab muammolarni toza, saqlash oson kod bilan yechishni yaxshi ko'raman.",
      hobbies: "Dasturlash bilan band bo'lmaganimda, yangi texnologiyalarni o'rganish, ochiq manbali loyihalarga hissa qo'shish yoki Python tilini o'rganish bilan shug'ullanaman.",
      whatDrivesMe: "Meni nima harakatga keltiradi",
      cleanCode: "Toza kod tarafdori",
      passionateDev: "Ishtiyoqli dasturchi",
      coffeeEnthusiast: "Kofe ishqibozi",
      techStackTitle: "Men ishlatiladigan texnologiyalar",
    },
    skills: {
      title: "Ko'nikmalar",
      subtitle: 'Texnologiyalar va asboblar',
      frontend: 'Frontend',
      styling: 'Styling',
      other: 'Boshqalar',
      yearsOfExperience: 'Yillik tajriba',
      buildingModernApps: 'Zamonaviy veb-ilovalar yaratish',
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
      journeyContinues: 'Yo\'l davom etmoqda',
      journeyDescription: 'Har doim o\'rganaman, o\'saman va ajoyib narsalar yaratamanman 🚀',
    },
    projects: {
      title: 'Loyihalar',
      subtitle: 'Mening eng yaxshi ishlari',
      viewProject: "Loyihani ko'rish",
      viewCode: "Kodni ko'rish",
      comingSoon: 'Tez orada...',
      moreProjectsComing: 'Ko\'proq ajoyib loyihalar tez orada 🚀',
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
      availableForWork: "Ish uchun tayyorman",
      acceptingProjects: "Hozirda yangi loyihalar va hamkorliklar qabul qilaman",
      namePlaceholder: "Ismingiz",
      emailPlaceholder: "sizning@email.com",
      messagePlaceholder: "Loyihangiz haqida gapirib bering...",
      responseTime: "24 soat ichida javob beraman",
      successMessage: "✅ Xabaringiz qabul qilindi! Tez orada javob beraman.",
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
      availableForWork: "Готов к работе",
      viewProjects: "Посмотреть проекты",
      followMe: "Подписывайтесь на меня:",
    },
    about: {
      title: 'Обо мне',
      subtitle: 'Кто я и чем занимаюсь',
      bio: 'Я Frontend разработчик, который любит создавать красивые и полезные веб-приложения. В настоящее время работаю в IT-Projects и изучаю Python. Работал над крупными проектами, такими как EVOS и Darmon Servis. Люблю футбол ⚽, теннис 🎾, чтение 📚 и музыку 🎧.',
      age: 'Возраст',
      location: 'Местоположение',
      experience: 'Опыт',
      yearsExperience: '3+ года',
      getToKnowMe: "Познакомьтесь со мной",
      myStory: "Моя история",
      currentWork: "В настоящее время работаю в компании IT-Projects, где создаю современные веб-приложения с использованием React, Next.js и TypeScript. Мне нравится создавать интуитивно понятные пользовательские интерфейсы и решать сложные задачи чистым, легко поддерживаемым кодом.",
      hobbies: "Когда я не программирую, вы можете найти меня за изучением новых технологий, внесением вклада в проекты с открытым исходным кодом или изучением Python для расширения моих навыков.",
      whatDrivesMe: "Что меня мотивирует",
      cleanCode: "Сторонник чистого кода",
      passionateDev: "Увлеченный разработчик",
      coffeeEnthusiast: "Кофеман",
      techStackTitle: "Технологии, с которыми я работаю",
    },
    skills: {
      title: 'Навыки',
      subtitle: 'Технологии и инструменты',
      frontend: 'Фронтенд',
      styling: 'Стилизация',
      other: 'Другое',
      yearsOfExperience: 'Лет опыта',
      buildingModernApps: 'Создание современных веб-приложений',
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
      journeyContinues: 'Путь продолжается',
      journeyDescription: 'Всегда учусь, всегда расту, всегда создаю удивительные вещи 🚀',
    },
    projects: {
      title: 'Проекты',
      subtitle: 'Мои лучшие работы',
      viewProject: 'Посмотреть проект',
      viewCode: 'Посмотреть код',
      comingSoon: 'Скоро...',
      moreProjectsComing: 'Больше потрясающих проектов скоро 🚀',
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
      availableForWork: "Готов к работе",
      acceptingProjects: "В настоящее время принимаю новые проекты и сотрудничество",
      namePlaceholder: "Ваше имя",
      emailPlaceholder: "ваш@email.com",
      messagePlaceholder: "Расскажите о вашем проекте...",
      responseTime: "Отвечу в течение 24 часов",
      successMessage: "✅ Ваше сообщение получено! Скоро отвечу.",
    },
    auth: {
      login: 'Войти',
      register: 'Регистрация',
      email: 'Email',
      password: 'Пароль',
      confirmPassword: 'Подтвердите пароль',
      name: 'Ваше имя',
      phone: 'Телефон',
      loginButton: 'Войти',
      registerButton: 'Зарегистрироваться',
      haveAccount: 'Есть аккаунт?',
      noAccount: 'Нет аккаунта?',
      loginSuccess: 'Вы успешно вошли!',
      registerSuccess: 'Вы успешно зарегистрировались!',
      loginError: 'Неверный email или пароль',
      registerError: 'Ошибка регистрации',
    },
    order: {
      title: 'Заказать услугу',
      subtitle: 'Подробно опишите ваш проект',
      projectName: 'Название проекта',
      projectType: 'Тип проекта',
      budget: 'Бюджет',
      deadline: 'Срок выполнения',
      description: 'Подробное описание',
      submit: 'Отправить',
      submitting: 'Отправка...',
      success: 'Ваш заказ принят!',
      error: 'Произошла ошибка',
      loginRequired: 'Войдите, чтобы сделать заказ',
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
      login: 'Login',
      register: 'Register',
      logout: 'Logout',
      orderService: 'Order Service',
    },
    hero: {
      greeting: "Hello, I'm",
      name: 'Khasan Djuraev',
      title: 'Frontend Developer',
      description: 'I love creating beautiful and functional web applications. Currently working at IT Projects Company and learning Python. I enjoy working with React, Next.js, TypeScript, and other modern technologies.',
      downloadCV: 'Download CV',
      contactMe: 'Contact Me',
      availableForWork: "Available for work",
      viewProjects: "View Projects",
      followMe: "Follow me:",
    },
    about: {
      title: 'About Me',
      subtitle: 'Who I am and what I do',
      bio: "I'm a Frontend Developer who loves creating beautiful and useful web applications. Currently working at IT-Projects and learning Python. I've worked on major projects like EVOS and Darmon Servis. I enjoy football ⚽, tennis 🎾, reading 📚, and listening to music 🎧.",
      age: 'Age',
      location: 'Location',
      experience: 'Experience',
      yearsExperience: '3+ years',
      getToKnowMe: "Get To Know Me",
      myStory: "My Story",
      currentWork: "Currently working at IT-Projects company, where I build modern web applications using React, Next.js, and TypeScript. I love creating intuitive user interfaces and solving complex problems with clean, maintainable code.",
      hobbies: "When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or learning Python to expand my skill set.",
      whatDrivesMe: "What Drives Me",
      cleanCode: "Clean Code Advocate",
      passionateDev: "Passionate Developer",
      coffeeEnthusiast: "Coffee Enthusiast",
      techStackTitle: "Technologies I Work With",
    },
    skills: {
      title: 'Skills',
      subtitle: 'Technologies and tools',
      frontend: 'Frontend',
      styling: 'Styling',
      other: 'Other',
      yearsOfExperience: 'Years of Experience',
      buildingModernApps: 'Building modern web applications',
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
      journeyContinues: 'The Journey Continues',
      journeyDescription: 'Always learning, always growing, always building amazing things 🚀',
    },
    projects: {
      title: 'Projects',
      subtitle: 'My best works',
      viewProject: 'View Project',
      viewCode: 'View Code',
      comingSoon: 'Coming soon...',
      moreProjectsComing: 'More amazing projects coming soon 🚀',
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
      availableForWork: "Available for Work",
      acceptingProjects: "Currently accepting new projects and collaborations",
      namePlaceholder: "Your name",
      emailPlaceholder: "your@email.com",
      messagePlaceholder: "Tell me about your project...",
      responseTime: "I'll get back to you within 24 hours",
      successMessage: "✅ Your message has been received! I'll get back to you soon.",
    },
    auth: {
      login: 'Login',
      register: 'Register',
      email: 'Email',
      password: 'Password',
      confirmPassword: 'Confirm Password',
      name: 'Your Name',
      phone: 'Phone',
      loginButton: 'Login',
      registerButton: 'Register',
      haveAccount: 'Have an account?',
      noAccount: "Don't have an account?",
      loginSuccess: 'Successfully logged in!',
      registerSuccess: 'Successfully registered!',
      loginError: 'Invalid email or password',
      registerError: 'Registration error',
    },
    order: {
      title: 'Order Service',
      subtitle: 'Describe your project in detail',
      projectName: 'Project Name',
      projectType: 'Project Type',
      budget: 'Budget',
      deadline: 'Deadline',
      description: 'Detailed Description',
      submit: 'Submit',
      submitting: 'Submitting...',
      success: 'Your order has been received!',
      error: 'An error occurred',
      loginRequired: 'Please login to place an order',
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
      login: 'Кириш',
      register: 'Рўйхатдан ўтиш',
      logout: 'Чиқиш',
      orderService: 'Буюртма бериш',
    },
    hero: {
      greeting: 'Салом, мен',
      name: 'Ҳасан Джураев',
      title: 'Frontend Developer',
      description: 'Мен замонавий ва фойдаланувчиларга қулай веб-иловалар яратаман. 3 йиллик тажрибам билан React, Next.js ва TypeScript технологияларида профессионал даражада ишлайман.',
      downloadCV: 'CV юклаш',
      contactMe: 'Боғланиш',
      availableForWork: "Иш учун тайёрман",
      viewProjects: "Лойиҳаларни кўриш",
      followMe: "Мени кузатиб боринг:",
    },
    about: {
      title: 'Мен ҳақимда',
      subtitle: 'Кимман ва нима қиламан',
      bio: "Мен Frontend Developer бўлиб, 3 йилдан бери замонавий веб-технологиялар билан ишлайман. Ҳозирда IT-Projects компаниясида 2 йилдан бери фаолият юритиб келмоқдаман. Мен ҳар бир лойиҳани мукаммаллик ва фойдаланувчи тажрибасига эътибор қаратиб яратаман.",
      age: 'Ёш',
      location: 'Жойлашув',
      experience: 'Тажриба',
      yearsExperience: '3+ йил',
      getToKnowMe: "Танишинг",
      myStory: "Менинг ҳикояым",
      currentWork: "Ҳозирда IT-Projects компаниясида ишлаяпман, бу ерда React, Next.js ва TypeScript ёрдамида замонавий веб-иловалар яратаман. Мен интуитив фойдаланувчи интерфейсларини яратишни ва мураккаб муаммоларни тоза, сақлаш осон код билан ечишни яхши кўраман.",
      hobbies: "Дастурлаш билан банд бўлмаганимда, янги технологияларни ўрганиш, очиқ манбали лойиҳаларга ҳисса қўшиш ёки Python тилини ўрганиш билан шуғулланаман.",
      whatDrivesMe: "Мени нима ҳаракатга келтиради",
      cleanCode: "Тоза код тарафдори",
      passionateDev: "Иштиёқли дастурчи",
      coffeeEnthusiast: "Кофе ишқибози",
      techStackTitle: "Мен ишлатиладиган технологиялар",
    },
    skills: {
      title: 'Кўникмалар',
      subtitle: 'Технологиялар ва асбоблар',
      frontend: 'Frontend',
      styling: 'Стилизация',
      other: 'Бошқалар',
      yearsOfExperience: 'Йиллик тажриба',
      buildingModernApps: 'Замонавий веб-иловалар яратиш',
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
      journeyContinues: 'Йўл давом этмоқда',
      journeyDescription: 'Ҳар доим ўрганаман, ўсаман ва ажойиб нарсалар яратаман 🚀',
    },
    projects: {
      title: 'Лойиҳалар',
      subtitle: 'Менинг энг яхши ишларим',
      viewProject: 'Лойиҳани кўриш',
      viewCode: 'Кодни кўриш',
      comingSoon: 'Тез орада...',
      moreProjectsComing: 'Кўпроқ ажойиб лойиҳалар тез орада 🚀',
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
      availableForWork: "Иш учун тайёрман",
      acceptingProjects: "Ҳозирда янги лойиҳалар ва ҳамкорликлар қабул қиламан",
      namePlaceholder: "Исмингиз",
      emailPlaceholder: "сизнинг@email.com",
      messagePlaceholder: "Лойиҳангиз ҳақида гапириб беринг...",
      responseTime: "24 соат ичида жавоб бераман",
      successMessage: "✅ Хабарингиз қабул қилинди! Тез орада жавоб бераман.",
    },
    auth: {
      login: 'Кириш',
      register: 'Рўйхатдан ўтиш',
      email: 'Email',
      password: 'Парол',
      confirmPassword: 'Паролни тасдиқланг',
      name: 'Исмингиз',
      phone: 'Телефон',
      loginButton: 'Кириш',
      registerButton: 'Рўйхатдан ўтиш',
      haveAccount: 'Аккаунтингиз борми?',
      noAccount: 'Аккаунтингиз йўқми?',
      loginSuccess: 'Муваффақиятли кирдингиз!',
      registerSuccess: 'Рўйхатдан ўтдингиз!',
      loginError: 'Email ёки парол хато',
      registerError: 'Рўйхатдан ўтишда хатолик',
    },
    order: {
      title: 'Буюртма бериш',
      subtitle: 'Лойиҳангизни батафсил тасвирлаб беринг',
      projectName: 'Лойиҳа номи',
      projectType: 'Лойиҳа тури',
      budget: 'Бюджет',
      deadline: 'Тугаш муддати',
      description: 'Батафсил тавсиф',
      submit: 'Жўнатиш',
      submitting: 'Жўнатилмоқда...',
      success: 'Буюртмангиз қабул қилинди!',
      error: 'Хатолик юз берди',
      loginRequired: 'Буюртма бериш учун тизимга киринг',
    },
    footer: {
      rights: 'Барча ҳуқуқлар ҳимояланган',
      madeWith: 'ишлаб чиқилди',
    },
  },
};
