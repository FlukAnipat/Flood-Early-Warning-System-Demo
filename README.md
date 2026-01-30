# Flood Early Warning System Demo
ระบบเตือนภัยน้ำท่วมล่วงหน้าแบบบูรณาการ (Full-Stack Application)

## ภาพรวมโปรเจค
โปรเจคนี้เป็นระบบเตือนภัยน้ำท่วมล่วงหน้าที่พัฒนาขึ้นเพื่อการสาธิตการทำงานของระบบครบวงจร ประกอบด้วย 3 ส่วนหลัก:

1. **Mobile Application** (Flutter) - แอปพลิเคชันสำหรับผู้ใช้งานทั่วไป
2. **Web Application** (React) - เว็บแอปพลิเคชันสำหรับแสดงข้อมูลแบบ Real-time
3. **Backend & Admin Dashboard** (Node.js + React) - ระบบจัดการข้อมูลและแดชบอร์ดสำหรับผู้ดูแลระบบ

## 🚀 การติดตั้งและรันระบบ

### ความต้องการพื้นฐาน (Prerequisites)

**ก่อนเริ่มติดตั้งโปรเจค ต้องมี:**
- **Node.js** (เวอร์ชัน 16 ขึ้นไป) - สำหรับ Web และ Backend
- **npm** หรือ **yarn** - Package manager สำหรับ Node.js
- **Flutter SDK** (เวอร์ชัน ^3.10.4) - สำหรับ Mobile app
- **Git** - สำหรับ clone repository

---

### 1. Mobile Application (Flutter)

#### การติดตั้ง Dependencies
```bash
cd flood_warning_651463053
flutter pub get
```

#### การรันแอปพลิเคชัน
```bash
# รันบนอุปกรณ์/emulator
flutter run

# รันบนเว็บ (ถ้าต้องการ)
flutter run -d chrome
```

**Dependencies ที่ติดตั้งอัตโนมัติ:**
- `flutter_map: ^5.0.0` - ไลบรารีแผนที่แบบ interactive
- `latlong2: ^0.9.0` - การจัดการพิกัดและตำแหน่งทางภูมิศาสตร์
- `shared_preferences: ^2.2.2` - การจัดเก็บข้อมูลแบบ local storage
- `cupertino_icons: ^1.0.8` - Icons สำหรับ iOS style

---

### 2. Web Application (React)

#### การติดตั้ง Dependencies
```bash
cd flood_warning_651463053_web
npm install
```

#### การรันแอปพลิเคชัน
```bash
npm run dev
```
**เข้าใช้งานที่:** http://localhost:5174

**CSS Libraries และ Dependencies หลักที่ติดตั้ง:**
- **Framework:** `react: ^19.2.0` และ `react-dom: ^19.2.0`
- **CSS Framework:** `tailwindcss: ^4.1.18` - Modern CSS framework
- **CSS Tools:** 
  - `@tailwindcss/postcss: ^4.1.18` - PostCSS plugin
  - `@tailwindcss/vite: ^4.1.18` - Vite integration
  - `postcss.config.mjs` - PostCSS configuration
- **Maps:** `react-leaflet: ^5.0.0` และ `leaflet: ^1.9.4` - Interactive maps
- **Routing:** `react-router-dom: ^7.13.0` - Client-side routing
- **Build Tool:** `vite: ^7.2.4` - Modern build tool

---

### 3. Backend & Admin Dashboard

#### Backend Server
```bash
cd flood_warning_651463053_backend/server
npm install
npm run dev
```
**รันที่:** http://localhost:5000

**Dependencies หลัก:**
- `express` - Web framework
- `cors` - Cross-origin resource sharing
- `jsonwebtoken` - JWT authentication
- `helmet` - Security middleware

#### Admin Dashboard
```bash
cd flood_warning_651463053_backend/admin
npm install
npm run dev
```
**เข้าใช้งานที่:** http://localhost:5173

**CSS Libraries และ Dependencies หลักที่ติดตั้ง:**
- **Framework:** `react: ^18.x` - React framework
- **CSS Framework:** `tailwindcss` - เดียวกับ Web app
- **UI Components:**
  - `framer-motion` - Animation library
  - `recharts` - Chart and graph library
  - `lucide-react` - Icon library
- **Routing:** `react-router-dom: ^6.x` - Navigation
- **Build Tool:** `vite` - Fast development server

---

## การตั้งค่า CSS Framework

### Tailwind CSS Configuration
ทั้ง Web App และ Admin Dashboard ใช้ Tailwind CSS ซึ่งตั้งค่าไว้ใน:
- `tailwind.config.js` - การตั้งค่าหลักของ Tailwind
- `postcss.config.mjs` - การตั้งค่า PostCSS
- `src/index.css` - การ import Tailwind directives

### การตรวจสอบการติดตั้ง
```bash
# ตรวจสอบว่า Tailwind ทำงาน
cd flood_warning_651463053_web
npm run build  # ควรไม่มี error เกี่ยวกับ CSS
```

## API Endpoints หลัก

### Authentication
- `POST /api/auth/login` - เข้าสู่ระบบ
- `POST /api/auth/logout` - ออกจากระบบ
- `GET /api/auth/me` - ข้อมูลผู้ใช้ปัจจุบัน

### Devices
- `GET /api/devices` - ดูข้อมูลอุปกรณ์ทั้งหมด
- `GET /api/devices/:id/readings` - ข้อมูลการวัดของอุปกรณ์
- `POST /api/devices` - เพิ่มอุปกรณ์ใหม่

### Alerts
- `GET /api/alerts` - ข้อมูลการแจ้งเตือนทั้งหมด
- `POST /api/alerts` - สร้างการแจ้งเตือนใหม่
- `PUT /api/alerts/:id/read` - ทำเครื่องหมายว่าอ่านแล้ว

### News & Information
- `GET /api/news` - ข่าวสารและข้อมูล
- `POST /api/news` - เพิ่มข่าวใหม่

### Forecast
- `GET /api/forecast` - ข้อมูลพยากรณ์ AI
- `GET /api/forecast/history` - ประวัติการพยากรณ์

## บัญชีทดสอบ
| บทบาท | Username | Password |
|--------|----------|----------|
| ผู้ดูแลระบบ | admin | admin123 |
| ผู้ปฏิบัติการ | operator1 | operator123 |
| ผู้ดูข้อมูล | viewer1 | viewer123 |

## Tech Stack

### Mobile Application
- **Framework:** Flutter
- **Language:** Dart
- **Maps:** flutter_map
- **State Management:** StatefulWidget
- **Local Storage:** shared_preferences

### Web Application
- **Framework:** React 19
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Maps:** React Leaflet
- **Routing:** React Router DOM

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Authentication:** JWT
- **Data:** Mock JSON (สำหรับการสาธิต)

### Admin Dashboard
- **Framework:** React 18
- **UI Library:** Tailwind CSS
- **Charts:** Recharts
- **Animations:** Framer Motion
- **Icons:** Lucide Icons

## ฟีเจอร์หลัก

### Mobile App
- แผนที่แสดงตำแหน่งอุปกรณ์วัดระดับน้ำ
- การแสดงข้อมูลระดับน้ำแบบ real-time
- การแจ้งเตือนภัยน้ำท่วม
- ข่าวสารและข้อมูลที่เกี่ยวข้อง
- การติดตามตำแหน่งปัจจุบัน

### Web App
- แผนที่แบบ interactive ขนาดใหญ่
- กราฟแสดงข้อมูลแนวโน้ม
- ข้อมูลแบบ real-time
- Responsive design สำหรับทุกขนาดหน้าจอ

### Admin Dashboard
- การจัดการผู้ใช้และสิทธิ์
- การจัดการอุปกรณ์
- แดชบอร์ดสรุปข้อมูล
- การจัดการข่าวสารและการแจ้งเตือน
- การพยากรณ์ด้วย AI

## การใช้งาน
1. **เริ่มต้น:** รัน Backend server ก่อนเสมอ
2. **Mobile:** ติดตั้งแอปผ่าน Flutter หรือใช้งานผ่านเว็บ
3. **Web:** เข้าใช้งานผ่าน browser ที่ http://localhost:5174
4. **Admin:** เข้าจัดการระบบที่ http://localhost:5173

## การทำงานของระบบ
1. **อุปกรณ์วัดระดับน้ำ** ส่งข้อมูลไปยัง Backend
2. **Backend** ประมวลผลและเก็บข้อมูล
3. **AI Engine** วิเคราะห์และพยากรณ์
4. **Mobile/Web Apps** ดึงข้อมูลแสดงผลแบบ real-time
5. **Alert System** ส่งการแจ้งเตือนเมื่อพบความเสี่ยง

## หมายเหตุ
- โปรเจคนี้เป็นเวอร์ชันสาธิต (Demo) ใช้ข้อมูลจำลอง (Mock Data)
- ในการใช้งานจริงจำเป็นต้องเชื่อมต่อกับฐานข้อมูลจริง
- ระบบพยากรณ์ AI ต้องการการฝึกอบรมด้วยข้อมูลจริง

## ผู้พัฒนา
- นายอนิพัทย์ใจวรณ์ ใจวรณ์
- นักศึกษาสาขาวิทยาการคอมพิวเตอร์ มหาวิทยาลัยราชภัฏเชียงราย
- โปรเจคนี้เป็นส่วนหนึ่งของการเรียนการสอน

## 📄 ใบอนุญาต

MIT © CRRU

---

**พัฒนาด้วย ❤️ สำหรับการป้องกันและเตือนภัยน้ำท่วม**

