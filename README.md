# SW Physio - Patient Registration Landing Page

เว็บไซต์ลงทะเบียนผู้ป่วยสำหรับคลินิกกายภาพบำบัด SW Physio

## 🚀 วิธีรันโปรเจค

### 1. ติดตั้ง Dependencies

```bash
npm install
```

### 2. รันเว็บไซต์ (Development Mode)

```bash
npm run dev
```

เปิดเบราว์เซอร์ไปที่ [http://localhost:3000](http://localhost:3000)

### 3. Build สำหรับ Production

```bash
npm run build
npm start
```

## 📦 Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Lucide React** (Icons)
- **React Hook Form** + **Zod** (Form validation)

## 🌐 Deploy ไป Vercel

### วิธีที่ 1: ผ่าน GitHub (แนะนำ)

1. สร้าง GitHub repository
2. Push โค้ดไป GitHub
3. ไปที่ [vercel.com](https://vercel.com)
4. Import repository
5. Deploy อัตโนมัติ!

### วิธีที่ 2: ผ่าน Vercel CLI

```bash
npm install -g vercel
vercel login
vercel
```

## 📁 โครงสร้างโปรเจค

```
sw-physio/
├── app/
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # หน้าหลัก (Registration Form)
│   └── globals.css     # Global styles
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
└── next.config.js
```

## ✨ Features

- ✅ Responsive Design (รองรับ Mobile)
- ✅ Form Validation ด้วย Zod
- ✅ Success Toast Notification
- ✅ Professional Medical Design
- ✅ Accessible Form Inputs
- ✅ Clean & Modern UI

## 📝 Form Fields

- Patient Name (Text)
- Phone Number (Tel, Required)
- Email (Email)
- Symptoms (Textarea)
- Requirements (Textarea)
- Treatment Location (Select: At Clinic / Home Visit)

## 🎨 Design

- Colors: White, Soft Blue, Grey
- Style: Clean, Professional, Medical Trust-worthy
- Icons: Lucide React

## 📄 License

Private Project
