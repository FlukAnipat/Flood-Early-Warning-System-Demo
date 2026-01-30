import 'package:flutter/material.dart';

class FloodForecast {
  final String deviceId;
  final String deviceName;
  final String currentStatus;
  final String forecastStatus;
  final String arrivalTime; // String representation
  final String timeToArrival; // String representation e.g. "2 ชม."
  final DateTime? expectedArrivalTime; // Exact time
  final Color riskColor;
  final double waterLevelIncrease;
  final String trendDescription;
  final List<String> affectedAreas;
  final double confidence;

  // 🎨 AI วิเคราะห์สีและคุณภาพน้ำ
  final WaterQualityAnalysis waterQuality;

  FloodForecast({
    required this.deviceId,
    required this.deviceName,
    required this.currentStatus,
    required this.forecastStatus,
    required this.arrivalTime,
    required this.timeToArrival,
    this.expectedArrivalTime,
    required this.riskColor,
    required this.waterLevelIncrease,
    required this.trendDescription,
    required this.affectedAreas,
    required this.confidence,
    required this.waterQuality,
  });
}

// 🧪 โมเดลการวิเคราะห์คุณภาพน้ำโดย AI
class WaterQualityAnalysis {
  final String waterColor; // สีของน้ำที่ AI วิเคราะห์
  final Color colorCode; // โค้ดสีที่แสดง
  final String turbidity; // ความขุ่นของน้ำ
  final String contamination; // ระดับมลพิษ
  final List<String> pollutants; // สารมลพิษที่ตรวจพบ
  final String safetyLevel; // ระดับความปลอดภัย
  final String description; // คำอธิบายโดยละเอียด
  final double phLevel; // ค่า pH
  final String temperature; // อุณหภูมิ
  final double dissolvedOxygen; // ออกซิเจนละลาย

  // 📷 AI วิเคราะห์จากภาพ CCTV
  final CCTVImageAnalysis cctvAnalysis;

  WaterQualityAnalysis({
    required this.waterColor,
    required this.colorCode,
    required this.turbidity,
    required this.contamination,
    required this.pollutants,
    required this.safetyLevel,
    required this.description,
    required this.phLevel,
    required this.temperature,
    required this.dissolvedOxygen,
    required this.cctvAnalysis,
  });
}

// 📷 โมเดลการวิเคราะห์ภาพจาก CCTV โดย AI
class CCTVImageAnalysis {
  final String imageUrl; // URL ภาพ CCTV ล่าสุด
  final String analysisTime; // เวลาที่วิเคราะห์
  final double confidence; // ความมั่นใจในการวิเคราะห์สี
  final List<ColorDetected> detectedColors; // สีที่ตรวจพบในภาพ
  final String visualDescription; // คำอธิบายภาพ
  final List<String> detectedObjects; // วัตถุที่ตรวจพบในน้ำ
  final double waterClarity; // ความใสของน้ำ (0-100%)
  final String flowSpeed; // ความเร็วการไหลของน้ำ
  final bool isFlooding; // ตรวจสอบว่ากำลังท่วมหรือไม่

  CCTVImageAnalysis({
    required this.imageUrl,
    required this.analysisTime,
    required this.confidence,
    required this.detectedColors,
    required this.visualDescription,
    required this.detectedObjects,
    required this.waterClarity,
    required this.flowSpeed,
    required this.isFlooding,
  });
}

// 🎨 โมเดลสีที่ AI ตรวจพบในภาพ
class ColorDetected {
  final String colorName; // ชื่อสี
  final Color colorCode; // โค้ดสี
  final double percentage; // เปอร์เซ็นต์ของสีในภาพ
  final String description; // คำอธิบายสี

  ColorDetected({
    required this.colorName,
    required this.colorCode,
    required this.percentage,
    required this.description,
  });
}

class AIForecastModel {
  final String title;
  final String description;
  final String riskLevel;
  final Color riskColor;
  final String timeFrame;
  final List<String> recommendations;
  final double confidence;
  final List<FloodForecast>? floodForecasts;

  AIForecastModel({
    required this.title,
    required this.description,
    required this.riskLevel,
    required this.riskColor,
    required this.timeFrame,
    required this.recommendations,
    required this.confidence,
    this.floodForecasts,
  });
}

// Function to generate dynamic forecasts
AIForecastModel generateMockForecast() {
  final now = DateTime.now();

  // Propagation delays (hours) - แสดงการไหลของน้ำจากจุดที่ท่วมไปยังจุดถัดไป
  // ESP-4 (Source) -> ESP-3 (3h) -> ESP-2 (8h) -> ESP-1 (15h)
  // ถ้า ESP-4 ท่วม -> ESP-3 จะท่วมใน 3 ชั่วโมง
  // ถ้า ESP-3 ท่วม -> ESP-2 จะท่วมใน 5 ชั่วโมง (8h จาก ESP-4)
  // ถ้า ESP-2 ท่วม -> ESP-1 จะท่วมใน 7 ชั่วโมง (15h จาก ESP-4)
  final arrivalEsp3 = now.add(const Duration(hours: 3));
  final arrivalEsp2 = now.add(const Duration(hours: 8));
  final arrivalEsp1 = now.add(const Duration(hours: 15));

  return AIForecastModel(
    title: 'พยากรณ์การแพร่กระจายน้ำท่วม',
    description:
        'ระบบ AI วิเคราะห์ข้อมูลจากเซ็นเซอร์ทั้ง 4 จุด พบว่าจุด ESP-4 มีน้ำท่วมรุนแรงแล้ว คาดว่าน้ำท่วมจะแพร่กระจายไปยังจุดอื่นตามลำดับ',
    riskLevel: 'ความเสี่ยงสูง',
    riskColor: Colors.red,
    timeFrame: '24 ชั่วโมงข้างหน้า',
    confidence: 0.92,
    recommendations: [
      'เฝ้าระวังระดับน้ำอย่างใกล้ชิด',
      'เตรียมของสำคัญไว้ในที่สูง',
      'ติดตามข่าวสารจากทางการ',
      'เตรียมพร้อมอพยพหากจำเป็น',
      'ชาร์จแบตเตอรี่อุปกรณ์สื่อสาร',
    ],
    floodForecasts: <FloodForecast>[
      FloodForecast(
        deviceId: 'ESP-4',
        deviceName: 'มหาวิทยาลัยแม่ฟ้าหลวง',
        currentStatus: 'รุนแรงมาก',
        forecastStatus: 'รุนแรงมาก',
        arrivalTime: 'กำลังท่วม',
        timeToArrival: 'ปัจจุบัน',
        expectedArrivalTime: now,
        riskColor: Colors.red,
        waterLevelIncrease: 0.0,
        trendDescription: 'น้ำท่วมรุนแรงมาก ระดับน้ำ 92%',
        affectedAreas: ['มหาวิทยาลัยแม่ฟ้าหลวง', 'บริเวณโดยรอบ'],
        confidence: 0.98,
        waterQuality: WaterQualityAnalysis(
          waterColor: 'น้ำตมลึง-น้ำตาล',
          colorCode: const Color(0xFF8B4513),
          turbidity: 'สูงมาก (>500 NTU)',
          contamination: 'รุนแรง',
          pollutants: ['ตะกอน', 'สิ่งปฏิกูล', 'น้ำเสีย', 'เชื้อโรค'],
          safetyLevel: 'อันตรายต่อชีวิต',
          description:
              'AI วิเคราะห์พบน้ำมีสีน้ำตาลเข้ม มีตะกอนจำนวนมาก มีสิ่งปฏิกูลปนเปื้อนสูง ไม่เหมาะสำหรับการใช้งานทุกประเภท',
          phLevel: 6.8,
          temperature: '28°C',
          dissolvedOxygen: 2.1,
          cctvAnalysis: CCTVImageAnalysis(
            imageUrl: 'https://example.com/cctv/esp4_latest.jpg',
            analysisTime: _formatTime(DateTime.now()),
            confidence: 0.95,
            detectedColors: [
              ColorDetected(
                colorName: 'น้ำตาลเข้ม',
                colorCode: const Color(0xFF8B4513),
                percentage: 75.0,
                description: 'สีน้ำตาลเข้มจากตะกอนและสิ่งปฏิกูล',
              ),
              ColorDetected(
                colorName: 'น้ำตมลึง',
                colorCode: const Color(0xFF654321),
                percentage: 20.0,
                description: 'สีน้ำตมลึงจากดินและซากพืช',
              ),
              ColorDetected(
                colorName: 'น้ำเสีย',
                colorCode: const Color(0xFF4A4A4A),
                percentage: 5.0,
                description: 'สีเข้มจากน้ำเสียและมลพิษ',
              ),
            ],
            visualDescription:
                'AI วิเคราะห์จากภาพ CCTV: น้ำมีสีน้ำตาลเข้ม มีวัสดุลอยน้ำจำนวนมาก ไหลแรงและมีฟองน้ำสูง',
            detectedObjects: [
              'ตะกอนขนาดใหญ่',
              'ใบไม้',
              'ขยะ',
              'ฟองน้ำขนาดใหญ่',
            ],
            waterClarity: 15.0, // ความใสต่ำมาก
            flowSpeed: 'เร็วมาก (>2 m/s)',
            isFlooding: true,
          ),
        ),
      ),
      FloodForecast(
        deviceId: 'ESP-3',
        deviceName: 'มหาวิทยาลัยราชภัฏเชียงราย',
        currentStatus: 'ปานกลาง',
        forecastStatus: 'สูง',
        arrivalTime: '${_formatTime(arrivalEsp3)}',
        timeToArrival: '3 ชั่วโมง',
        expectedArrivalTime: arrivalEsp3,
        riskColor: Colors.orange,
        waterLevelIncrease: 15.0,
        trendDescription: 'น้ำจาก ESP-4 จะไหลมาถึงใน 3 ชั่วโมง',
        affectedAreas: ['มหาวิทยาลัยราชภัฏเชียงราย', 'ถนนรอบมหาวิทยาลัย'],
        confidence: 0.89,
        waterQuality: WaterQualityAnalysis(
          waterColor: 'น้ำเหือด-เขียวอมเหลือง',
          colorCode: const Color(0xFF9ACD32),
          turbidity: 'สูง (200-500 NTU)',
          contamination: 'ปานกลาง',
          pollutants: ['ตะกอน', 'ใบไม้', 'สารอินทรีย์'],
          safetyLevel: 'ไม่ควรใช้ทางการ',
          description:
              'AI พยากรณ์ว่าน้ำจะมีสีเขียวอมเหลือง มีตะกอนปนอยู่ปานกลาง มีอินทรีย์วัตถุจากพืชผล',
          phLevel: 7.2,
          temperature: '27°C',
          dissolvedOxygen: 4.5,
          cctvAnalysis: CCTVImageAnalysis(
            imageUrl: 'https://example.com/cctv/esp3_latest.jpg',
            analysisTime: _formatTime(DateTime.now()),
            confidence: 0.88,
            detectedColors: [
              ColorDetected(
                colorName: 'เขียวอมเหลือง',
                colorCode: const Color(0xFF9ACD32),
                percentage: 60.0,
                description: 'สีเขียวอมเหลืองจากสาหร่ายและใบไม้',
              ),
              ColorDetected(
                colorName: 'น้ำขุ่น',
                colorCode: const Color(0xFF808000),
                percentage: 30.0,
                description: 'สีน้ำตาลอ่อนจากตะกอน',
              ),
              ColorDetected(
                colorName: 'น้ำใส',
                colorCode: const Color(0xFFE0F2F1),
                percentage: 10.0,
                description: 'สีใสจากน้ำปกติ',
              ),
            ],
            visualDescription:
                'AI วิเคราะห์จากภาพ CCTV: น้ำมีสีเขียวอมเหลือง มีใบไม้ลอยน้ำ ไหลปานกลาง',
            detectedObjects: ['ใบไม้', 'ตะกอนเล็ก', 'สาหร่าย', 'กิ่งไม้'],
            waterClarity: 45.0, // ความใสปานกลาง
            flowSpeed: 'ปานกลาง (1-2 m/s)',
            isFlooding: false,
          ),
        ),
      ),
      FloodForecast(
        deviceId: 'ESP-2',
        deviceName: 'ห้าแยกพ่อขุนเม็งราย',
        currentStatus: 'เสี่ยงต่ำ',
        forecastStatus: 'ปานกลาง',
        arrivalTime: '${_formatTime(arrivalEsp2)}',
        timeToArrival: '8 ชั่วโมง',
        expectedArrivalTime: arrivalEsp2,
        riskColor: const Color(0xFFFFA000),
        waterLevelIncrease: 25.0,
        trendDescription: 'น้ำจาก ESP-3 จะไหลมาถึงใน 5 ชั่วโมง (8h จาก ESP-4)',
        affectedAreas: ['ห้าแยกพ่อขุนเม็งราย', 'ถนนเชียงราย-แม่สาย'],
        confidence: 0.85,
        waterQuality: WaterQualityAnalysis(
          waterColor: 'น้ำขุ่น-เหลืองอมน้ำตาล',
          colorCode: const Color(0xFFDAA520),
          turbidity: 'ปานกลาง (50-200 NTU)',
          contamination: 'ต่ำ',
          pollutants: ['ดิน', 'ทราย', 'ซากพืชเล็กน้อย'],
          safetyLevel: 'ต้องกรองก่อนใช้',
          description:
              'AI คาดว่าน้ำจะมีสีเหลืองอมน้ำตาล มีความขุ่นปานกลาง ต้องทำการกรองก่อนใช้งานทั่วไป',
          phLevel: 7.5,
          temperature: '26°C',
          dissolvedOxygen: 6.2,
          cctvAnalysis: CCTVImageAnalysis(
            imageUrl: 'https://example.com/cctv/esp2_latest.jpg',
            analysisTime: _formatTime(DateTime.now()),
            confidence: 0.82,
            detectedColors: [
              ColorDetected(
                colorName: 'เหลืองอมน้ำตาล',
                colorCode: const Color(0xFFDAA520),
                percentage: 55.0,
                description: 'สีเหลืองอมน้ำตาลจากดินและทราย',
              ),
              ColorDetected(
                colorName: 'น้ำขุ่น',
                colorCode: const Color(0xFFCD853F),
                percentage: 35.0,
                description: 'สีน้ำตาลจากตะกอน',
              ),
              ColorDetected(
                colorName: 'น้ำใสเล็กน้อย',
                colorCode: const Color(0xFFF5F5DC),
                percentage: 10.0,
                description: 'สีใสจากน้ำปกติ',
              ),
            ],
            visualDescription:
                'AI วิเคราะห์จากภาพ CCTV: น้ำมีสีเหลืองอมน้ำตาล มีตะกอนปนอยู่ ไหลช้ากว่าปกติ',
            detectedObjects: ['ทราย', 'ดิน', 'ซากพืชเล็ก', 'ใบไม้'],
            waterClarity: 65.0, // ความใสปานกลาง-ดี
            flowSpeed: 'ช้ากว่าปกติ (<1 m/s)',
            isFlooding: false,
          ),
        ),
      ),
      FloodForecast(
        deviceId: 'ESP-1',
        deviceName: 'สะพานน้ำกก',
        currentStatus: 'ไม่เสี่ยง',
        forecastStatus: 'เสี่ยงต่ำ',
        arrivalTime: '${_formatTime(arrivalEsp1)}',
        timeToArrival: '15 ชั่วโมง',
        expectedArrivalTime: arrivalEsp1,
        riskColor: const Color(0xFF4CAF50),
        waterLevelIncrease: 20.0,
        trendDescription: 'น้ำจาก ESP-2 จะไหลมาถึงใน 7 ชั่วโมง (15h จาก ESP-4)',
        affectedAreas: ['สะพานน้ำกก', 'บริเวณริมแม่น้ำกก'],
        confidence: 0.78,
        waterQuality: WaterQualityAnalysis(
          waterColor: 'น้ำขุ่นเล็กน้อย-เหลือง',
          colorCode: const Color(0xFFFFD700),
          turbidity: 'ต่ำ (<50 NTU)',
          contamination: 'ต่ำมาก',
          pollutants: ['ดินเล็กน้อย', 'ฝุ่น'],
          safetyLevel: 'กรองได้ปกติ',
          description:
              'AI พยากรณ์ว่าน้ำจะมีสีเหลือง มีความขุ่นต่ำ สามารถกรองและใช้งานได้ปกติ',
          phLevel: 7.8,
          temperature: '25°C',
          dissolvedOxygen: 7.8,
          cctvAnalysis: CCTVImageAnalysis(
            imageUrl: 'https://example.com/cctv/esp1_latest.jpg',
            analysisTime: _formatTime(DateTime.now()),
            confidence: 0.75,
            detectedColors: [
              ColorDetected(
                colorName: 'เหลืองทอง',
                colorCode: const Color(0xFFFFD700),
                percentage: 40.0,
                description: 'สีเหลืองทองจากดินเล็กน้อย',
              ),
              ColorDetected(
                colorName: 'น้ำใส',
                colorCode: const Color(0xFFE8F5E9),
                percentage: 50.0,
                description: 'สีใสจากน้ำปกติ',
              ),
              ColorDetected(
                colorName: 'น้ำขุ่นเล็กน้อย',
                colorCode: const Color(0xFFF0E68C),
                percentage: 10.0,
                description: 'สีเหลืองอ่อนจากตะกอนเล็กน้อย',
              ),
            ],
            visualDescription:
                'AI วิเคราะห์จากภาพ CCTV: น้ำมีสีเหลืองทอง ค่อยขุ่น ไหลปกติ',
            detectedObjects: ['ดินเล็กน้อย', 'ฝุ่น', 'ใบไม้เล็ก'],
            waterClarity: 85.0, // ความใสดี
            flowSpeed: 'ปกติ (0.5-1 m/s)',
            isFlooding: false,
          ),
        ),
      ),
    ],
  );
}

String _formatTime(DateTime time) {
  return '${time.hour.toString().padLeft(2, '0')}:${time.minute.toString().padLeft(2, '0')} น.';
}

// Global accessor that generates fresh data
final AIForecastModel mockAIForecast = generateMockForecast();
