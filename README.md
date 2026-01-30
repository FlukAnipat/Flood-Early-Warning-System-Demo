# Flood Early Warning System Demo

ระบบเตือนภัยน้ำท่วมล่วงหน้าแบบบูรณาการ (Full-Stack Application)

## 📋 ภาพรวมโปรเจค

โปรเจคนี้เป็นระบบเตือนภัยน้ำท่วมล่วงหน้าที่พัฒนาขึ้นเพื่อการสาธิตการทำงานของระบบครบวงจร ประกอบด้วย 3 ส่วนหลัก:

1. **Mobile Application** (Flutter) - แอปพลิเคชันสำหรับผู้ใช้งานทั่วไป
2. **Web Application** (React) - เว็บแอปพลิเคชันสำหรับแสดงข้อมูลแบบ Real-time
3. **Backend & Admin Dashboard** (Node.js + React) - ระบบจัดการข้อมูลและแดชบอร์ดสำหรับผู้ดูแลระบบ

## 🏗️ โครงสร้างโปรเจค

```
Flood-Early-Warning-System-Demo/
├── flood_warning_651463053/           # Flutter Mobile App
│   ├── lib/                           # Source code
│   ├── android/                       # Android build files
│   ├── ios/                           # iOS build files
│   ├── web/                           # Web build files
│   └── pubspec.yaml                   # Flutter dependencies
│
├── flood_warning_651463053_web/       # React Web App
│   ├── src/                           # Source code
│   ├── public/                        # Static assets
│   ├── package.json                   # Node.js dependencies
│   └── vite.config.js                 # Vite configuration
│
└── flood_warning_651463053_backend/   # Backend API & Admin Dashboard
    ├── server/                        # Express.js Backend
    │   ├── src/                       # Backend source code
    │   └── package.json               # Backend dependencies
    └── admin/                         # React Admin Dashboard
        ├── src/                       # Admin dashboard source code
        └── package.json               # Admin dependencies
```

## 🚀 การติดตั้งและรันระบบ

### 1. Mobile Application (Flutter)

```bash
cd flood_warning_651463053
flutter pub get
flutter run
```

**ความต้องการของระบบ:**
- Flutter SDK ^3.10.4
- Dart SDK
- Android Studio / Xcode

**Dependencies หลัก:**
- `flutter_map: ^5.0.0` - แผนที่แบบ interactive
- `latlong2: ^0.9.0` - การจัดการพิกัด
- `shared_preferences: ^2.2.2` - การจัดเก็บข้อมูลแบบ local

### 2. Web Application (React)

```bash
cd flood_warning_651463053_web
npm install
npm run dev
```

**รันที่:** http://localhost:5174

**ความต้องการของระบบ:**
- Node.js
- npm หรือ yarn

**Dependencies หลัก:**
- `react: ^19.2.0` - Frontend framework
- `react-leaflet: ^5.0.0` - แผนที่ interactive
- `tailwindcss: ^4.1.18` - CSS framework
- `vite: ^7.2.4` - Build tool

### 3. Backend & Admin Dashboard

#### Backend Server
```bash
cd flood_warning_651463053_backend/server
npm install
npm run dev
```
**รันที่:** http://localhost:5000

#### Admin Dashboard
```bash
cd flood_warning_651463053_backend/admin
npm install
npm run dev
```
**รันที่:** http://localhost:5173

## 📚 API Endpoints หลัก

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

## 🔐 บัญชีทดสอบ

| บทบาท | Username | Password |
|--------|----------|----------|
| ผู้ดูแลระบบ | admin | admin123 |
| ผู้ปฏิบัติการ | operator1 | operator123 |
| ผู้ดูข้อมูล | viewer1 | viewer123 |

## 🛠️ Tech Stack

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

## 🌟 ฟีเจอร์หลัก

### Mobile App
- 🗺️ แผนที่แสดงตำแหน่งอุปกรณ์วัดระดับน้ำ
- 📊 การแสดงข้อมูลระดับน้ำแบบ real-time
- 🔔 การแจ้งเตือนภัยน้ำท่วม
- 📰 ข่าวสารและข้อมูลที่เกี่ยวข้อง
- 📍 การติดตามตำแหน่งปัจจุบัน

### Web App
- 🌍 แผนที่แบบ interactive ขนาดใหญ่
- 📈 กราฟแสดงข้อมูลแนวโน้ม
- ⚡ ข้อมูลแบบ real-time
- 📱 Responsive design สำหรับทุกขนาดหน้าจอ

### Admin Dashboard
- 👥 การจัดการผู้ใช้และสิทธิ์
- 🔧 การจัดการอุปกรณ์
- 📊 แดชบอร์ดสรุปข้อมูล
- 📝 การจัดการข่าวสารและการแจ้งเตือน
- 🤖 การพยากรณ์ด้วย AI

## 📱 การใช้งาน

1. **เริ่มต้น:** รัน Backend server ก่อนเสมอ
2. **Mobile:** ติดตั้งแอปผ่าน Flutter หรือใช้งานผ่านเว็บ
3. **Web:** เข้าใช้งานผ่าน browser ที่ http://localhost:5174
4. **Admin:** เข้าจัดการระบบที่ http://localhost:5173

## 🔄 การทำงานของระบบ

1. **อุปกรณ์วัดระดับน้ำ** ส่งข้อมูลไปยัง Backend
2. **Backend** ประมวลผลและเก็บข้อมูล
3. **AI Engine** วิเคราะห์และพยากรณ์
4. **Mobile/Web Apps** ดึงข้อมูลแสดงผลแบบ real-time
5. **Alert System** ส่งการแจ้งเตือนเมื่อพบความเสี่ยง

## 📝 หมายเหตุ

- โปรเจคนี้เป็นเวอร์ชันสาธิต (Demo) ใช้ข้อมูลจำลอง (Mock Data)
- ในการใช้งานจริงจำเป็นต้องเชื่อมต่อกับฐานข้อมูลจริง
- ระบบพยากรณ์ AI ต้องการการฝึกอบรมด้วยข้อมูลจริง

## 👥 ผู้พัฒนา

- นักศึกษาสาขาวิทยาการคอมพิวเตอร์ มหาวิทยาลัยราชภัฏเชียงราย
- โปรเจคนี้เป็นส่วนหนึ่งของการเรียนการสอน

## 📄 ใบอนุญาต

MIT © CRRU

---

**พัฒนาด้วย ❤️ สำหรับการป้องกันและเตือนภัยน้ำท่วม**
