import 'package:flutter/material.dart';
import '../models/mock_ai_forecast.dart';

class AiForecastCard extends StatelessWidget {
  const AiForecastCard({super.key});

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: Colors.blue.shade50,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: mockAIForecast.riskColor.withOpacity(0.2)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Header
          Row(
            children: [
              Icon(Icons.psychology, size: 24, color: mockAIForecast.riskColor),
              const SizedBox(width: 12),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      'AI วิเคราะห์น้ำท่วม',
                      style: const TextStyle(
                        fontSize: 16,
                        fontWeight: FontWeight.bold,
                        color: Colors.black87,
                      ),
                    ),
                    const SizedBox(height: 4),
                    Row(
                      children: [
                        Container(
                          padding: const EdgeInsets.symmetric(
                            horizontal: 8,
                            vertical: 2,
                          ),
                          decoration: BoxDecoration(
                            color: mockAIForecast.riskColor,
                            borderRadius: BorderRadius.circular(8),
                          ),
                          child: Text(
                            mockAIForecast.riskLevel,
                            style: const TextStyle(
                              color: Colors.white,
                              fontSize: 10,
                              fontWeight: FontWeight.bold,
                            ),
                          ),
                        ),
                        const SizedBox(width: 8),
                        Text(
                          'ความแม่นยำ ${(mockAIForecast.confidence * 100).toInt()}%',
                          style: TextStyle(
                            fontSize: 10,
                            color: Colors.grey.shade600,
                          ),
                        ),
                      ],
                    ),
                  ],
                ),
              ),
            ],
          ),
          const SizedBox(height: 12),

          // Flood Spread Timeline
          _buildFloodSpreadTimeline(),
          const SizedBox(height: 12),

          // Recommendations
          Text(
            'คำแนะนำ:',
            style: TextStyle(
              fontSize: 12,
              fontWeight: FontWeight.bold,
              color: Colors.grey.shade800,
            ),
          ),
          const SizedBox(height: 4),
          ...mockAIForecast.recommendations
              .take(2)
              .map(
                (recommendation) => Padding(
                  padding: const EdgeInsets.only(bottom: 2),
                  child: Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        '• ',
                        style: TextStyle(
                          color: mockAIForecast.riskColor,
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                      Expanded(
                        child: Text(
                          recommendation,
                          style: TextStyle(
                            fontSize: 11,
                            color: Colors.grey.shade700,
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              ),
        ],
      ),
    );
  }

  /// Builds the flood spread timeline showing when flooding will reach each ESP point
  Widget _buildFloodSpreadTimeline() {
    final forecasts = mockAIForecast.floodForecasts;
    if (forecasts == null || forecasts.isEmpty) {
      return Container(
        padding: const EdgeInsets.all(8),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(8),
          border: Border.all(color: Colors.grey.shade200),
        ),
        child: Row(
          children: [
            Icon(Icons.info_outline, color: Colors.grey.shade600, size: 16),
            const SizedBox(width: 8),
            Text(
              'ไม่มีข้อมูลการพยากรณ์',
              style: TextStyle(color: Colors.grey.shade600, fontSize: 11),
            ),
          ],
        ),
      );
    }

    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: Colors.blue.shade50,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: Colors.blue.shade200),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Icon(Icons.timeline, size: 16, color: Colors.blue.shade700),
              const SizedBox(width: 6),
              Text(
                'การแพร่กระจายน้ำท่วม',
                style: TextStyle(
                  fontSize: 12,
                  fontWeight: FontWeight.bold,
                  color: Colors.blue.shade800,
                ),
              ),
            ],
          ),
          const SizedBox(height: 8),
          // Timeline for each ESP sensor - แสดงทั้ง 4 จุด
          for (int i = 0; i < forecasts.length; i++)
            _buildTimelineItem(
              forecast: forecasts[i],
              isLastItem: i == (forecasts.length - 1),
              index: i,
            ),
        ],
      ),
    );
  }

  Widget _buildTimelineItem({
    required FloodForecast forecast,
    required bool isLastItem,
    required int index,
  }) {
    return Container(
      margin: EdgeInsets.only(bottom: isLastItem ? 0 : 8),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(8),
        border: Border.all(color: Colors.grey.shade300),
      ),
      child: Padding(
        padding: const EdgeInsets.all(12),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Timeline indicator (left side)
            Column(
              children: [
                Container(
                  width: 24,
                  height: 24,
                  decoration: BoxDecoration(
                    color: Colors.grey.shade200,
                    shape: BoxShape.circle,
                    border: Border.all(color: Colors.grey.shade400, width: 2),
                  ),
                  child: Center(
                    child: Text(
                      forecast.deviceId.replaceAll('ESP-', ''),
                      style: const TextStyle(
                        fontSize: 10,
                        fontWeight: FontWeight.bold,
                        color: Colors.black,
                      ),
                    ),
                  ),
                ),
                if (!isLastItem)
                  Container(
                    width: 2,
                    height: 30,
                    decoration: BoxDecoration(
                      color: Colors.grey.shade400,
                      borderRadius: BorderRadius.circular(1),
                    ),
                  ),
              ],
            ),
            const SizedBox(width: 12),
            // Content (right side)
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  // 📍 สถานที่และเวลาที่จะถึง
                  Row(
                    children: [
                      Text(
                        forecast.deviceId,
                        style: const TextStyle(
                          fontSize: 12,
                          fontWeight: FontWeight.bold,
                          color: Colors.black,
                        ),
                      ),
                      const Spacer(),
                      // ⏰ เวลาที่จะถึง
                      Container(
                        padding: const EdgeInsets.symmetric(
                          horizontal: 6,
                          vertical: 2,
                        ),
                        decoration: BoxDecoration(
                          color: Colors.red.shade50,
                          borderRadius: BorderRadius.circular(4),
                          border: Border.all(color: Colors.red.shade200),
                        ),
                        child: Text(
                          forecast.timeToArrival,
                          style: const TextStyle(
                            fontSize: 9,
                            fontWeight: FontWeight.bold,
                            color: Colors.red,
                          ),
                        ),
                      ),
                    ],
                  ),

                  const SizedBox(height: 6),

                  // 📏 ระดับน้ำตรงกับข้อมูลใน project
                  Row(
                    children: [
                      const Icon(Icons.water, size: 14, color: Colors.blue),
                      const SizedBox(width: 4),
                      const Text(
                        'ระดับน้ำ: ',
                        style: TextStyle(fontSize: 10, color: Colors.black),
                      ),
                      // แสดงระดับน้ำจากข้อมูลจริงใน project
                      Text(
                        _getWaterLevelText(forecast.deviceId),
                        style: TextStyle(
                          fontSize: 10,
                          fontWeight: FontWeight.bold,
                          color: _getWaterLevelColor(forecast.deviceId),
                        ),
                      ),
                    ],
                  ),

                  const SizedBox(height: 6),

                  // 🎨 สีของน้ำที่ AI วิเคราะห์
                  Container(
                    padding: const EdgeInsets.all(6),
                    decoration: BoxDecoration(
                      color: Colors.grey.shade50,
                      borderRadius: BorderRadius.circular(6),
                      border: Border.all(color: Colors.grey.shade300),
                    ),
                    child: Row(
                      children: [
                        // แสดงสีจริง
                        Container(
                          width: 16,
                          height: 16,
                          decoration: BoxDecoration(
                            color: forecast.waterQuality.colorCode,
                            borderRadius: BorderRadius.circular(8),
                            border: Border.all(color: Colors.white, width: 1),
                          ),
                        ),
                        const SizedBox(width: 6),
                        Expanded(
                          child: Text(
                            forecast.waterQuality.waterColor,
                            style: const TextStyle(
                              fontSize: 9,
                              fontWeight: FontWeight.bold,
                              color: Colors.black,
                            ),
                          ),
                        ),
                        Container(
                          padding: const EdgeInsets.symmetric(
                            horizontal: 4,
                            vertical: 1,
                          ),
                          decoration: BoxDecoration(
                            color: Colors.grey.shade200,
                            borderRadius: BorderRadius.circular(3),
                            border: Border.all(color: Colors.grey.shade400),
                          ),
                          child: Text(
                            forecast.waterQuality.safetyLevel,
                            style: const TextStyle(
                              color: Colors.black,
                              fontSize: 7,
                              fontWeight: FontWeight.bold,
                            ),
                          ),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  // 📏 ฟังก์ชันดึงข้อมูลระดับน้ำจาก project
  String _getWaterLevelText(String deviceId) {
    switch (deviceId) {
      case 'ESP-1':
        return '2.8m (18%)'; // สะพานน้ำกก (18%)
      case 'ESP-2':
        return '4.5m (35%)'; // ห้าแยกพ่อขุนเม็งราย (35%)
      case 'ESP-3':
        return '7.5m (65%)'; // มหาวิทยาลัยราชภัฏเชียงราย (65%)
      case 'ESP-4':
        return '10.2m (92%)'; // มหาวิทยาลัยแม่ฟ้าหลวง (92%)
      default:
        return '0.0m (0%)';
    }
  }

  // 🎨 ฟังก์ชันกำหนดสีระดับน้ำ
  Color _getWaterLevelColor(String deviceId) {
    switch (deviceId) {
      case 'ESP-1':
        return Colors.green; // ระดับปกติ
      case 'ESP-2':
        return Colors.orange; // ระดับเฝ้าระวัง
      case 'ESP-3':
        return Colors.deepOrange; // ระดับสูง
      case 'ESP-4':
        return Colors.red; // ระดับวิกฤต
      default:
        return Colors.grey;
    }
  }
}
