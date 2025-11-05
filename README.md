# 🚀 Khasan Djuraev - Portfolio Website# 🚀 Khasan Djuraev - PortfolioThis is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).



Modern, professional portfolio website built with Next.js 16, TypeScript, Tailwind CSS v4, and Framer Motion.



## ✨ FeaturesModern and professional portfolio website built with Next.js 14, TypeScript, and Tailwind CSS.## Getting Started



- 🌐 **Multi-language Support** - O'zbekcha, Русский, English, Ўзбекча

- 📱 **Fully Responsive** - Mobile-first design

- 🎨 **Modern UI/UX** - Smooth animations with Framer Motion## ✨ FeaturesFirst, run the development server:

- 📧 **Contact Form** - Email notifications via Nodemailer

- 📊 **Analytics** - Google Analytics & Yandex Metrika integrated

- ⚡ **Fast Performance** - Next.js 16 with Turbopack

- 🎯 **SEO Optimized** - Meta tags and OpenGraph support- 🌓 **Dark/Light Mode** - Smooth theme switching with persistent storage```bash



## 🛠️ Tech Stack- 🌍 **Multi-language Support** - 4 languages (Uzbek Latin, Russian, English, Uzbek Cyrillic)npm run dev



- **Framework:** Next.js 16.0.1- 🎨 **Modern Design** - Glassmorphism, Bento Grid layout, and beautiful animations# or

- **Language:** TypeScript 5

- **Styling:** Tailwind CSS v4- 📱 **Fully Responsive** - Optimized for all devicesyarn dev

- **Animations:** Framer Motion 12.23.24

- **Icons:** Lucide React- ⚡ **Performance** - Built with Next.js 14 App Router for optimal speed# or

- **Email:** Nodemailer

- **Package Manager:** Yarn- 🎭 **Animations** - Smooth Framer Motion animations throughoutpnpm dev



## 📦 Installation- 🎯 **SEO Optimized** - Meta tags and semantic HTML# or



```bashbun dev

# Clone the repository

git clone https://github.com/xasandj1/khasandjuraev-portfolio.git## 🛠️ Tech Stack```



# Navigate to the project

cd khasandjuraev-portfolio

- **Framework:** Next.js 14 (App Router)Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

# Install dependencies

yarn install- **Language:** TypeScript



# Copy environment variables- **Styling:** Tailwind CSSYou can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

cp .env.example .env.local

```- **Animations:** Framer Motion



## 🔐 Environment Setup- **Theme:** next-themesThis project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.



### 1. Gmail App Password- **Icons:** Lucide React



Email xabarlari uchun Gmail App Password kerak:- **Font:** Inter (Google Fonts)## Learn More



1. Google Account -> **Security** -> **2-Step Verification** yoqing

2. **App passwords** bo'limiga o'ting

3. **Mail** tanlang va **Generate** bosing## 📦 InstallationTo learn more about Next.js, take a look at the following resources:

4. 16 ta belgili parolni `.env.local` ga qo'ying:



```env

EMAIL_USER=xasandj2002@gmail.com1. Clone the repository:- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.

EMAIL_PASS=your-16-digit-app-password

``````bash- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.



### 2. Google Analyticsgit clone https://github.com/xasandj1/khasandjuraev-portfolio.git



1. [Google Analytics](https://analytics.google.com/) ga kiringcd khasandjuraev-portfolioYou can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

2. **Create Property** -> **Web** tanlang

3. **Measurement ID** ni oling (G-XXXXXXXXXX)```

4. `.env.local` ga qo'shing:

## Deploy on Vercel

```env

NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX2. Install dependencies:

```

```bashThe easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

### 3. Yandex Metrika

npm install

1. [Yandex Metrika](https://metrika.yandex.com/) ga kiring

2. **Create counter** bosing```Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

3. Site URL ni kiriting

4. **Counter ID** ni oling (8 xonali raqam)

5. `.env.local` ga qo'shing:3. Run the development server:

```bash

```envnpm run dev

NEXT_PUBLIC_YM_ID=12345678```

```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🚀 Development

## 🏗️ Project Structure

```bash

# Start development server```

yarn devpartfolio/

├── app/

# Open browser│   ├── layout.tsx       # Root layout with providers

http://localhost:3000│   ├── page.tsx         # Main page

```│   └── globals.css      # Global styles

├── components/

## 🏗️ Build & Deploy│   ├── Navbar.tsx       # Navigation with language & theme switcher

│   ├── Hero.tsx         # Hero section

### Local Build│   ├── About.tsx        # About section

│   ├── Skills.tsx       # Skills showcase (Bento Grid)

```bash│   ├── Experience.tsx   # Work experience timeline

# Create production build│   ├── Projects.tsx     # Projects gallery

yarn build│   ├── Contact.tsx      # Contact form

│   ├── Footer.tsx       # Footer

# Test production build│   └── ThemeProvider.tsx # Theme provider wrapper

yarn start├── lib/

```│   ├── context.tsx      # Language context

│   └── translations.ts  # Translation strings

### Deploy to Vercel└── public/

    └── images/          # Project images

1. **GitHub'ga push qiling:**```



```bash## 🎨 Customization

git add .

git commit -m "Production ready"### Add Your Photos

git push origin main

```1. **Profile Photo:**

   - Save your photo as `public/images/profile.jpg`

2. **Vercel'ga deploy qiling:**   - Recommended size: 800x800px or larger

   - Format: JPG or PNG

   - [Vercel](https://vercel.com/) ga kiring

   - **Import Project** bosing2. **Project Screenshots:**

   - GitHub repository tanlang   - Save project images in `public/images/`

   - **Environment Variables** qo'shing:   - Naming: `evos.jpg`, `darmon.jpg`, `it-projects.jpg`

     ```   - Recommended size: 1200x800px

     EMAIL_USER=xasandj2002@gmail.com   - Format: JPG or PNG

     EMAIL_PASS=your-app-password

     NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX### Update Personal Information

     NEXT_PUBLIC_YM_ID=12345678

     ```1. **Contact Info** (Already Updated ✅):

   - **Deploy** bosing   - Email: xasandj@icloud.com

   - Telegram: @Djuraev

3. **Custom Domain (optional):**   - GitHub: xasandj1

   - Vercel Dashboard -> **Settings** -> **Domains**   - LinkedIn: khasan-djuraev-21a86b243

   - Domain qo'shing va DNS sozlang

2. **Projects** (Already Updated ✅):

## 📁 Project Structure   - EVOS Booking System

   - Darmon Servis Medical Center

```   - IT Projects Portfolio

khasandjuraev-portfolio/

├── app/3. **Skills** (`components/Skills.tsx`):

│   ├── api/contact/       # Email API route   - Current: HTML/CSS, JavaScript, React, Next.js, TypeScript, Tailwind CSS, Bootstrap, SASS, Styled Components, Python

│   ├── layout.tsx         # Root layout with analytics   - You can adjust skill levels (percentage)

│   └── page.tsx           # Main page

├── components/4. **Bio** (Already Updated ✅):

│   ├── About.tsx          # About section   - Working at IT-Projects

│   ├── Contact.tsx        # Contact form   - Learning Python

│   ├── Experience.tsx     # Work experience   - Interests: Football, Tennis, Reading, Music

│   ├── Footer.tsx         # Footer

│   ├── GoogleAnalytics.tsx## 🚀 Deployment

│   ├── Hero.tsx           # Hero section

│   ├── Navbar.tsx         # Navigation### Deploy to Vercel (Recommended)

│   ├── Projects.tsx       # Projects showcase

│   ├── Skills.tsx         # Skills section1. Push your code to GitHub

│   ├── ThemeProvider.tsx2. Import your repository on [Vercel](https://vercel.com)

│   └── YandexMetrika.tsx3. Deploy with one click!

├── lib/

│   ├── context.tsx        # Language context### Build for Production

│   └── translations.ts    # All translations

├── public/                # Static files```bash

├── .env.local            # Environment variables (git ignored)npm run build

├── .env.example          # Example env filenpm start

└── package.json```

```

## 📝 Available Scripts

## 🌐 Features Guide

- `npm run dev` - Start development server

### Contact Form- `npm run build` - Build for production

- `npm start` - Start production server

- Form to'ldirilganda `xasandj2002@gmail.com` ga email yuboriladi- `npm run lint` - Run ESLint

- User emailiga reply berish mumkin (replyTo field)

- Loading, success, va error states## 🎯 Features to Add (Optional)

- Form validation (email format, required fields)

- [ ] Blog section

### Multi-language- [ ] Testimonials

- [ ] Certifications

4 ta til qo'llab-quvvatlanadi:- [ ] Download CV functionality

- **uz** - O'zbekcha (lotin)- [ ] Contact form backend integration

- **ru** - Русский- [ ] Analytics (Google Analytics / Vercel Analytics)

- **en** - English- [ ] More projects with real data

- **uzc** - Ўзбекча (kirill)

## 📄 License

Navbar'dagi Globe tugmasidan til o'zgartirish mumkin.

This project is open source and available under the [MIT License](LICENSE).

### Analytics

## 👤 Author

- **Google Analytics** - traffic, user behavior tracking

- **Yandex Metrika** - clickmap, webvisor, session replay**Khasan Djuraev**

- GitHub: [@xasandj1](https://github.com/xasandj1)

## 🐛 Troubleshooting- Portfolio: [khasandjuraev-portfolio](https://github.com/xasandj1/khasandjuraev-portfolio)



### Email yuborilmayapti## 🙏 Acknowledgments



- Gmail App Password to'g'ri kiritilganligini tekshiring- Design inspiration from modern portfolio trends

- 2-Step Verification yoqilganligini tekshiring- Built with love in Tashkent, Uzbekistan 🇺🇿

- `.env.local` fayli to'g'ri joylashganligini tekshiring

---

### Analytics ishlamayapti

Made with ❤️ by Khasan Djuraev

- Browser console'da xatolik borligini tekshiring
- Environment variables production'da qo'shilganligini tekshiring
- Adblocker o'chirilganligini tekshiring

### Hydration errors

- Browser cache'ni tozalang: `rm -rf .next`
- Server restart qiling: `yarn dev`

## 📝 License

MIT License - ©️ 2025 Khasan Djuraev

## 📞 Contact

- **Email:** xasandj2002@gmail.com
- **Telegram:** [@Djuraev](https://t.me/Djuraev)
- **GitHub:** [xasandj1](https://github.com/xasandj1)

---

Made with ❤️ by Khasan Djuraev
