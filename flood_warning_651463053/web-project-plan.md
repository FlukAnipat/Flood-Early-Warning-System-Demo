# 🌐 Flood Warning Web Application - Project Plan

## 📋 Project Overview
สร้างเว็บแอปพลิเคชันเตือนภัยน้ำท่วมที่มี UI และ UX เหมือนกับแอป Flutter ให้มากที่สุด

## 🎯 Core Features (จากแอป Flutter)

### 1. 🏠 Dashboard Page
- **Header**: ชื่อผู้ใช้, แจ้งเตือน, โปรไฟล์
- **Device Selection**: เลือก ESP-1 ถึง ESP-4
- **Sensor Cards Grid**: แสดงข้อมูลเซ็นเซอร์ 4 ตัว
  - อุณหภูมิ, ความชื้น, ปริมาณฝน, แนวโน้ม
- **Device Info Card**: แสดงข้อมูลอุปกรณ์ที่เลือก
- **AI Forecast Card**: การวิเคราะห์ AI
- **News Section**: ข่าวสารล่าสุด

### 2. 🗺️ Map Page
- **Interactive Map**: แผนที่แบบ interactive
- **Map Markers**: 4 จุด ESP บนแผนที่
- **Marker Details**: Popup แสดงรายละเอียด
  - ระดับน้ำ (เมตรและเปอร์เซ็นต์)
  - เวลาถึง (ชั่วโมง)
  - สีน้ำที่ AI วิเคราะห์
- **Real-time Updates**: อัปเดตข้อมูลแบบ real-time

### 3. 📱 Responsive Design
- **Mobile First**: ออกแบบให้รองรับมือถือก่อน
- **Tablet Support**: รองรับแท็บเล็ต
- **Desktop Layout**: ปรับ layout สำหรับ desktop

## 🛠️ Technology Stack

### Frontend
```typescript
// 🚀 React 18 + TypeScript
- React 18.2+
- TypeScript 5.0+
- Vite (build tool)

// 🎨 Styling
- TailwindCSS 3.3+
- Headless UI (components)
- Framer Motion (animations)

// 🗺️ Maps
- Leaflet + React-Leaflet
- หรือ Google Maps React

// 📊 Charts & Visualization
- Chart.js 4.0+
- React-Chartjs-2

// 🔄 State Management
- Zustand (lightweight)
- React Query (server state)

// 🌐 API & Real-time
- Axios (HTTP client)
- Socket.io-client (WebSocket)
```

### Backend API (Mock)
```typescript
// 📡 Mock API Endpoints
GET /api/devices          // ข้อมูลอุปกรณ์ทั้งหมด
GET /api/devices/:id      // ข้อมูลอุปกรณ์เฉพาะ
GET /api/ai-forecast      // การวิเคราะห์ AI
GET /api/news             // ข่าวสาร
GET /api/map-markers      // ข้อมูลแผนที่
WebSocket /ws/realtime     // Real-time updates
```

## 📁 Project Structure

```
flood-warning-web/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/           # Reusable Components
│   │   ├── ui/              # Base UI Components
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Badge.tsx
│   │   │   └── Icon.tsx
│   │   ├── layout/          # Layout Components
│   │   │   ├── Header.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── Footer.tsx
│   │   └── dashboard/       # Dashboard Components
│   │       ├── SensorCard.tsx
│   │       ├── DeviceInfoCard.tsx
│   │       ├── AiForecastCard.tsx
│   │       └── NewsSection.tsx
│   ├── pages/               # Page Components
│   │   ├── Dashboard.tsx
│   │   ├── Map.tsx
│   │   ├── History.tsx
│   │   ├── Settings.tsx
│   │   └── NotFound.tsx
│   ├── hooks/               # Custom Hooks
│   │   ├── useDeviceData.ts
│   │   ├── useAIForecast.ts
│   │   ├── useNews.ts
│   │   └── useRealtime.ts
│   ├── services/            # API Services
│   │   ├── api.ts
│   │   ├── deviceService.ts
│   │   ├── aiService.ts
│   │   └── newsService.ts
│   ├── store/               # State Management
│   │   ├── useAppStore.ts
│   │   └── slices/
│   ├── types/               # TypeScript Types
│   │   ├── device.ts
│   │   ├── forecast.ts
│   │   ├── news.ts
│   │   └── map.ts
│   ├── utils/               # Utilities
│   │   ├── constants.ts
│   │   ├── helpers.ts
│   │   └── formatters.ts
│   ├── styles/              # Global Styles
│   │   ├── globals.css
│   │   └── components.css
│   ├── App.tsx
│   ├── main.tsx
│   └── vite-env.d.ts
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── vite.config.ts
└── README.md
```

## 🎨 UI Components Mapping

### Flutter → React
```typescript
// 📱 Flutter Container → React div + Tailwind
Container(
  padding: EdgeInsets.all(16),
  decoration: BoxDecoration(
    color: Colors.blue.shade50,
    borderRadius: BorderRadius.circular(12),
  ),
)
↓
<div className="p-4 bg-blue-50 rounded-lg">

// 📱 Flutter Row → React flex
Row(
  children: [
    Icon(Icons.water),
    Text('ระดับน้ำ'),
  ],
)
↓
<div className="flex items-center gap-2">
  <Icon name="water" />
  <span>ระดับน้ำ</span>
</div>

// 📱 Flutter Column → React flex flex-col
Column(
  children: [
    Text('หัวข้อ'),
    Text('รายละเอียด'),
  ],
)
↓
<div className="flex flex-col gap-2">
  <h3>หัวข้อ</h3>
  <p>รายละเอียด</p>
</div>
```

## 📊 Data Models (TypeScript)

```typescript
// 🏷️ Device Data Types
interface IoTDeviceData {
  deviceId: string;
  location: string;
  temperature: number;
  humidity: number;
  waterLevel: number;
  waterLevelPercent: number;
  rainfall: number;
  status: 'normal' | 'warning' | 'critical';
  trend: 'increasing' | 'decreasing' | 'stable';
  lastUpdate: string;
}

// 🤖 AI Forecast Types
interface AIForecastData {
  riskLevel: string;
  riskColor: string;
  confidence: number;
  floodForecasts: FloodForecast[];
  recommendations: string[];
}

interface FloodForecast {
  deviceId: string;
  timeToArrival: string;
  waterLevel: number;
  waterQuality: WaterQuality;
}

interface WaterQuality {
  colorCode: string;
  waterColor: string;
  safetyLevel: string;
  turbidity?: number;
}

// 📰 News Types
interface NewsData {
  type: 'emergency' | 'warning' | 'announcement' | 'info';
  title: string;
  content: string;
  time: string;
  source: string;
}

// 🗺️ Map Types
interface MapMarker {
  id: string;
  deviceId: string;
  position: [number, number];
  location: string;
  waterLevel: number;
  waterLevelPercent: number;
  status: string;
  timeToFlood: string;
  waterColor: string;
}
```

## 🎯 Component Specifications

### 1. SensorCard Component
```typescript
interface SensorCardProps {
  title: string;
  value: string;
  icon: string;
  color: string;
  trend?: 'up' | 'down' | 'stable';
}

// UI: การ์ดสี่เหลี่ยมพร้อมไอค่นและข้อมูล
// Layout: Grid 2x2 บน desktop, 1 column บน mobile
```

### 2. AiForecastCard Component
```typescript
interface AiForecastCardProps {
  forecast: AIForecastData;
}

// UI: การ์ดสีฟ้าพร้อมไอค่น AI
// Features: Timeline, คำแนะนำ, ระดับความเสี่ยง
// Layout: Column layout พร้อม spacing
```

### 3. DeviceInfoCard Component
```typescript
interface DeviceInfoCardProps {
  device: IoTDeviceData;
  isSelected: boolean;
  onSelect: (deviceId: string) => void;
}

// UI: การ์ดข้อมูลอุปกรณ์
// Features: ชื่อ, สถานที่, สถานะ, ระดับน้ำ
// Layout: Card พร้อม badge สถานะ
```

### 4. NewsSection Component
```typescript
interface NewsSectionProps {
  news: NewsData[];
}

// UI: รายการข่าวแบบกระชับ
// Features: จุดสีตามประเภท, หัวข้อ, เวลา
// Layout: List พร้อม count badge
```

## 🗺️ Map Component

```typescript
interface MapComponentProps {
  markers: MapMarker[];
  selectedMarker?: string;
  onMarkerClick: (markerId: string) => void;
  onMarkerSelect: (markerId: string) => void;
}

// Features:
// - Interactive map with zoom/pan
// - Custom markers with colors
// - Popup with device details
// - Real-time marker updates
// - Responsive sizing
```

## 🔄 Real-time Features

```typescript
// WebSocket Integration
interface RealtimeUpdate {
  type: 'device_update' | 'ai_forecast' | 'news';
  data: any;
  timestamp: string;
}

// React Query for caching
const useRealtimeDeviceData = () => {
  return useQuery({
    queryKey: ['deviceData'],
    queryFn: fetchDeviceData,
    refetchInterval: 30000, // 30 seconds
  });
};
```

## 📱 Responsive Breakpoints

```css
/* TailwindCSS Breakpoints */
sm: 640px   /* Mobile landscape */
md: 768px   /* Tablet */
lg: 1024px  /* Small desktop */
xl: 1280px  /* Desktop */
2xl: 1536px /* Large desktop */

/* Layout Adaptation */
- Mobile: Single column, full width
- Tablet: 2 columns, moderate spacing
- Desktop: 3-4 columns, large spacing
```

## 🚀 Implementation Steps

### Phase 1: Foundation (Week 1)
1. Setup React + TypeScript + Vite
2. Configure TailwindCSS
3. Create basic layout structure
4. Setup routing (React Router)
5. Create base UI components

### Phase 2: Dashboard (Week 2)
1. Implement SensorCard component
2. Create DeviceInfoCard
3. Build AiForecastCard
4. Add NewsSection
5. Implement device selection

### Phase 3: Map & Real-time (Week 3)
1. Integrate Leaflet maps
2. Add custom markers
3. Implement WebSocket
4. Add real-time updates
5. Create marker popups

### Phase 4: Polish & Deploy (Week 4)
1. Add animations (Framer Motion)
2. Implement error handling
3. Add loading states
4. Optimize performance
5. Deploy to production

## 🎨 Design System

### Colors (TailwindCSS Custom)
```css
:root {
  --primary-blue: #2563eb;
  --primary-green: #16a34a;
  --primary-orange: #ea580c;
  --primary-red: #dc2626;
  --gray-50: #f9fafb;
  --gray-100: #f3f4f6;
  --gray-200: #e5e7eb;
  --gray-300: #d1d5db;
  --gray-400: #9ca3af;
  --gray-500: #6b7280;
  --gray-600: #4b5563;
  --gray-700: #374151;
  --gray-800: #1f2937;
  --gray-900: #111827;
}
```

### Typography
```css
.text-xs { font-size: 0.75rem; }    /* 12px */
.text-sm { font-size: 0.875rem; }   /* 14px */
.text-base { font-size: 1rem; }     /* 16px */
.text-lg { font-size: 1.125rem; }   /* 18px */
.text-xl { font-size: 1.25rem; }    /* 20px */
.text-2xl { font-size: 1.5rem; }    /* 24px */
```

### Spacing
```css
.p-1 { padding: 0.25rem; }   /* 4px */
.p-2 { padding: 0.5rem; }    /* 8px */
.p-3 { padding: 0.75rem; }   /* 12px */
.p-4 { padding: 1rem; }      /* 16px */
.p-6 { padding: 1.5rem; }    /* 24px */
.p-8 { padding: 2rem; }      /* 32px */
```

## 📊 Performance Considerations

### Optimization Strategies
1. **Code Splitting**: Lazy load components
2. **Image Optimization**: WebP format, lazy loading
3. **API Caching**: React Query caching
4. **Bundle Size**: Tree shaking, minification
5. **Real-time**: Debounced updates

### Monitoring
1. **Performance**: Web Vitals
2. **Errors**: Sentry integration
3. **Analytics**: Google Analytics
4. **Uptime**: Uptime monitoring

## 🔧 Development Tools

### VS Code Extensions
- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- TypeScript Importer
- Prettier - Code formatter
- ESLint

### Dev Tools
- React Developer Tools
- Redux DevTools (if using Redux)
- Network tab for API debugging
- Console for WebSocket debugging

## 🚀 Deployment Options

### Frontend
1. **Vercel** (Recommended)
2. **Netlify**
3. **AWS S3 + CloudFront**
4. **GitHub Pages**

### Backend
1. **Vercel Functions**
2. **AWS Lambda**
3. **DigitalOcean**
4. **Heroku**

## 📋 Testing Strategy

### Unit Tests
- Jest + React Testing Library
- Component testing
- Hook testing
- Utility function testing

### Integration Tests
- API integration
- Component integration
- User flow testing

### E2E Tests
- Cypress or Playwright
- Critical user journeys
- Cross-browser testing

---

## 🎯 Success Metrics

### Performance
- Lighthouse score > 90
- First Contentful Paint < 2s
- Time to Interactive < 3s

### User Experience
- Mobile-first responsive design
- Accessibility (WCAG 2.1 AA)
- Cross-browser compatibility

### Features
- 100% feature parity with Flutter app
- Real-time updates working
- Offline functionality (optional)

---

**เค้าโครงนี้จะทำให้เว็บมี UI/UX เหมือนแอป Flutter มากที่สุด! 🌐✨**
