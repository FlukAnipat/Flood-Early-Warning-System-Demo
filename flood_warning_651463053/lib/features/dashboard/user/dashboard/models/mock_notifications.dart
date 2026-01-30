// lib/dashboard/user/models/mock_notifications.dart
import 'package:flutter/material.dart';

class NotificationModel {
  final IconData icon;
  final Color color;
  final String title;
  final String detail;
  final String time;

  NotificationModel({
    required this.icon,
    required this.color,
    required this.title,
    required this.detail,
    required this.time,
  });
}

final List<NotificationModel> mockNotifications = [
  NotificationModel(
    icon: Icons.warning,
    color: Colors.orange,
    title: 'AI เตือนภัยน้ำท่วมล่วงหน้า',
    detail: 'ระบบ AI คาดการณ์น้ำท่วมในพื้นที่สะพานน้ำกก',
    time: '5 นาทีที่แล้ว',
  ),
  NotificationModel(
    icon: Icons.cloud,
    color: Colors.blue,
    title: 'ฝนตกหนักบริเวณพ่อขุนเม็งราย',
    detail: 'ฝนตกต่อเนื่องในพื้นที่เสี่ยงในเมือง',
    time: '30 นาทีที่แล้ว',
  ),
  NotificationModel(
    icon: Icons.trending_up,
    color: Colors.red,
    title: 'ระดับน้ำสูง - มหาวิทยาลัยราชภัฏ',
    detail: 'ESP-3 แจ้งเตือนระดับน้ำเพิ่มขึ้น',
    time: '1 ชั่วโมงที่แล้ว',
  ),
  NotificationModel(
    icon: Icons.camera_alt,
    color: Colors.purple,
    title: 'กล้องตรวจสอบพื้นที่มหาวิทยาลัยแม่ฟ้าหลวง',
    detail: 'ตรวจพบระดับน้ำสูงกว่าปกติ',
    time: '2 ชั่วโมงที่แล้ว',
  ),
];
