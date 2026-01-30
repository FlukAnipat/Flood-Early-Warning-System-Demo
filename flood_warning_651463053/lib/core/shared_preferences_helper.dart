import 'package:shared_preferences/shared_preferences.dart';

class SharedPreferencesHelper {
  static const String _selectedDeviceKey = 'selected_device';
  static const String _notificationEnabledKey = 'notification_enabled';
  static const String _soundEnabledKey = 'sound_enabled';
  static const String _vibrationEnabledKey = 'vibration_enabled';
  static const String _userNameKey = 'user_name';
  static const String _userEmailKey = 'user_email';
  static const String _isLoggedInKey = 'is_logged_in';
  static const String _userImagePathKey = 'user_image_path';

  // บันทึกอุปกรณ์ที่เลือก
  static Future<void> saveSelectedDevice(String device) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString(_selectedDeviceKey, device);
  }

  // ดึงอุปกรณ์ที่เลือก
  static Future<String> getSelectedDevice() async {
    final prefs = await SharedPreferences.getInstance();
    return prefs.getString(_selectedDeviceKey) ?? 'ESP-1';
  }

  // บันทึยข้อมูลผู้ใช้
  static Future<void> saveUserInfo(
    String name,
    String email, {
    String? imagePath,
  }) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString(_userNameKey, name);
    await prefs.setString(_userEmailKey, email);
    await prefs.setBool(_isLoggedInKey, true);

    if (imagePath != null) {
      await prefs.setString(_userImagePathKey, imagePath);
    }
  }

  // บันทึกรูปโปรไฟล์
  static Future<void> saveUserProfileImage(String imagePath) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString(_userImagePathKey, imagePath);
  }

  // ดึงข้อมูลผู้ใช้
  static Future<Map<String, String>> getUserInfo() async {
    final prefs = await SharedPreferences.getInstance();
    final imagePath = prefs.getString(_userImagePathKey);

    return {
      'name': prefs.getString(_userNameKey) ?? 'ผู้ใช้',
      'email': prefs.getString(_userEmailKey) ?? 'user@example.com',
      'imagePath': imagePath ?? 'assets/img/user.png',
    };
  }

  // ดึงเฉพาะรูปโปรไฟล์
  static Future<String> getUserProfileImage() async {
    final prefs = await SharedPreferences.getInstance();
    return prefs.getString(_userImagePathKey) ?? 'assets/img/user.png';
  }

  // ตรวจสอบสถานะการ login
  static Future<bool> isLoggedIn() async {
    final prefs = await SharedPreferences.getInstance();
    return prefs.getBool(_isLoggedInKey) ?? false;
  }

  // บันทึกการตั้งค่าการแจ้งเตือน
  static Future<void> saveNotificationSettings({
    required bool enabled,
    required bool sound,
    required bool vibration,
  }) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool(_notificationEnabledKey, enabled);
    await prefs.setBool(_soundEnabledKey, sound);
    await prefs.setBool(_vibrationEnabledKey, vibration);
  }

  // ดึงการตั้งค่าการแจ้งเตือน
  static Future<Map<String, bool>> getNotificationSettings() async {
    final prefs = await SharedPreferences.getInstance();
    return {
      'enabled': prefs.getBool(_notificationEnabledKey) ?? true,
      'sound': prefs.getBool(_soundEnabledKey) ?? true,
      'vibration': prefs.getBool(_vibrationEnabledKey) ?? true,
    };
  }

  // ล้างข้อมูลทั้งหมด (สำหรับ logout)
  static Future<void> clearAll() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.clear();
  }
}
