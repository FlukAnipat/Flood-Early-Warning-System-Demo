import 'package:flutter/material.dart';

class IoTDeviceData {
  final String deviceId;
  final String location;
  final double waterLevel;
  final double temperature;
  final double humidity;
  final double rainfall;
  final String status;
  final String trend;
  final String lastUpdate;
  final List<String> warnings;

  IoTDeviceData({
    required this.deviceId,
    required this.location,
    required this.waterLevel,
    required this.temperature,
    required this.humidity,
    required this.rainfall,
    required this.status,
    required this.trend,
    required this.lastUpdate,
    required this.warnings,
  });
}

final Map<String, IoTDeviceData> iotDeviceData = {
  'ESP-1': IoTDeviceData(
    deviceId: 'ESP-1',
    location: 'สะพานน้ำกก',
    waterLevel: 18.0,
    temperature: 29.0,
    humidity: 78.0,
    rainfall: 42.0,
    status: 'very_low',
    trend: 'stable',
    lastUpdate: '5 นาทีที่แล้ว',
    warnings: ['ระดับน้ำปกติ'],
  ),
  'ESP-2': IoTDeviceData(
    deviceId: 'ESP-2',
    location: 'ห้าแยกพ่อขุนเม็งราย',
    waterLevel: 35.0,
    temperature: 28.0,
    humidity: 82.0,
    rainfall: 15.0,
    status: 'low',
    trend: 'increasing',
    lastUpdate: '3 นาทีที่แล้ว',
    warnings: ['ระดับน้ำเริ่มเพิ่มขึ้น', 'เฝ้าระวังพื้นที่ใกล้เคียง'],
  ),
  'ESP-3': IoTDeviceData(
    deviceId: 'ESP-3',
    location: 'มหาวิทยาลัยราชภัฏเชียงราย',
    waterLevel: 65.0,
    temperature: 27.0,
    humidity: 85.0,
    rainfall: 58.0,
    status: 'moderate',
    trend: 'increasing',
    lastUpdate: '2 นาทีที่แล้ว',
    warnings: [
      'ระดับน้ำเพิ่มขึ้น',
      'เฝ้าระวังใกล้มหาวิทยาลัย',
      'AI เตือนภัยน้ำท่วม',
    ],
  ),
  'ESP-4': IoTDeviceData(
    deviceId: 'ESP-4',
    location: 'มหาวิทยาลัยแม่ฟ้าหลวง',
    waterLevel: 92.0,
    temperature: 30.0,
    humidity: 75.0,
    rainfall: 28.0,
    status: 'very_high',
    trend: 'decreasing',
    lastUpdate: '7 นาทีที่แล้ว',
    warnings: ['ระดับน้ำวิกฤต', 'อพยพย้ายถิ่นฐาน', 'ปิดถนนหลัก'],
  ),
};

Color getStatusColor(String status) {
  switch (status) {
    case 'very_low':
      return const Color(0xFF2196F3);
    case 'low':
      return const Color(0xFF4CAF50);
    case 'moderate':
      return const Color(0xFFFFA000);
    case 'high':
      return Colors.orange;
    case 'very_high':
      return Colors.red;
    default:
      return Colors.grey;
  }
}

String getStatusText(String status) {
  switch (status) {
    case 'very_low':
      return 'ไม่เสี่ยงต่อการเกิดอุทกภัย';
    case 'low':
      return 'เสี่ยงอุทกภัยระดับต่ำ';
    case 'moderate':
      return 'เสี่ยงอุทกภัยระดับปานกลาง';
    case 'high':
      return 'เสี่ยงอุทกภัยระดับสูง';
    case 'very_high':
      return 'เสี่ยงอุทกภัยระดับรุนแรงมาก';
    default:
      return 'ไม่ทราบสถานะ';
  }
}

String getTrendText(String trend) {
  switch (trend) {
    case 'increasing':
      return 'เพิ่มขึ้น';
    case 'decreasing':
      return 'ลดลง';
    case 'stable':
      return 'คงที่';
    default:
      return 'ไม่ทราบ';
  }
}

IconData getTrendIcon(String trend) {
  switch (trend) {
    case 'increasing':
      return Icons.trending_up;
    case 'decreasing':
      return Icons.trending_down;
    case 'stable':
      return Icons.trending_flat;
    default:
      return Icons.help;
  }
}
