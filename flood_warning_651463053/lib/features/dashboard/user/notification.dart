import 'package:flutter/material.dart';
import 'dashboard/models/mock_notifications.dart';
import 'dashboard/models/iot_device_data.dart';
import '../../../core/shared_preferences_helper.dart';

class NotificationPage extends StatefulWidget {
  const NotificationPage({super.key});

  @override
  State<NotificationPage> createState() => _NotificationPageState();
}

class _NotificationPageState extends State<NotificationPage> {
  String selectedDevice = 'ESP-1';
  String filterDevice = 'ทั้งหมด';
  String filterType = 'ทั้งหมด';
  List<Map<String, dynamic>> allNotifications = [];
  List<Map<String, dynamic>> filteredNotifications = [];
  List<Map<String, dynamic>> emergencyNotifications = [];
  List<Map<String, dynamic>> criticalWarnings = [];
  List<Map<String, dynamic>> warningNotifications = [];
  List<Map<String, dynamic>> normalNotifications = [];
  List<Map<String, dynamic>> dataNotifications = [];

  @override
  void initState() {
    super.initState();
    _loadSelectedDevice();
    _loadNotifications();
  }

  Future<void> _loadSelectedDevice() async {
    final device = await SharedPreferencesHelper.getSelectedDevice();
    if (mounted) {
      setState(() {
        selectedDevice = device;
      });
    }
  }

  void _loadNotifications() {
    setState(() {
      allNotifications = _getAllNotifications();
      filteredNotifications = [];
      emergencyNotifications = [];
      criticalWarnings = [];
      warningNotifications = [];
      normalNotifications = [];
      dataNotifications = [];
      _filterAndSeparateNotifications();
    });
  }

  void _filterAndSeparateNotifications() {
    // Filter by device first
    List<Map<String, dynamic>> deviceFiltered = filterDevice == 'ทั้งหมด'
        ? List.from(allNotifications)
        : allNotifications
              .where((n) => n['deviceName'] == filterDevice)
              .toList();

    // Clear all type lists
    emergencyNotifications = [];
    criticalWarnings = [];
    warningNotifications = [];
    normalNotifications = [];
    dataNotifications = [];

    // Categorize notifications by type
    for (final notification in deviceFiltered) {
      final detail = notification['detail'] as String;
      final title = notification['title'] as String;

      // Check for emergency keywords first (highest priority)
      if (detail.contains('ฉุกเฉิน') ||
          detail.contains('เหตุฉุกเฉิน') ||
          detail.contains('ด่วน') ||
          detail.contains('ช่วยเหลือ') ||
          title.contains('ฉุกเฉิน') ||
          title.contains('เหตุฉุกเฉิน') ||
          title.contains('ด่วน') ||
          title.contains('ช่วยเหลือ')) {
        emergencyNotifications.add(notification);
      }
      // Check for critical keywords
      else if (detail.contains('วิกฤต') ||
          detail.contains('อพยพ') ||
          detail.contains('ปิดถนน') ||
          detail.contains('น้ำท่วม') ||
          title.contains('วิกฤต')) {
        criticalWarnings.add(notification);
      }
      // Check for warning keywords
      else if (detail.contains('เตือน') ||
          detail.contains('ระวัง') ||
          detail.contains('เพิ่มขึ้น') ||
          detail.contains('สูง') ||
          title.contains('เตือน')) {
        warningNotifications.add(notification);
      }
      // Check for normal keywords
      else if (detail.contains('ปกติ') ||
          detail.contains('ไม่เสี่ยง') ||
          detail.contains('ลดลง') ||
          detail.contains('คงที่') ||
          title.contains('ปกติ')) {
        normalNotifications.add(notification);
      }
      // Everything else (announcements, data, info) goes to normal/PR
      else {
        normalNotifications.add(notification);
      }
    }

    // Apply type filter
    switch (filterType) {
      case 'ฉุกเฉิน':
        filteredNotifications = List.from(emergencyNotifications);
        break;
      case 'วิกฤต':
        filteredNotifications = List.from(criticalWarnings);
        break;
      case 'เตือนภัย':
        filteredNotifications = List.from(warningNotifications);
        break;
      case 'ปกติ':
        filteredNotifications = List.from(normalNotifications);
        break;
      case 'ข้อมูล':
        filteredNotifications = List.from(dataNotifications);
        break;
      default: // 'ทั้งหมด'
        filteredNotifications = List.from(deviceFiltered);
    }
  }

  void _filterByDevice(String device) {
    setState(() {
      filterDevice = device;
      _filterAndSeparateNotifications();
    });
  }

  void _filterByType(String type) {
    setState(() {
      filterType = type;
      _filterAndSeparateNotifications();
    });
  }

  Color _getTypeColor(String type) {
    switch (type) {
      case 'ฉุกเฉิน':
        return Colors.purple;
      case 'วิกฤต':
        return Colors.red;
      case 'เตือนภัย':
        return Colors.orange;
      case 'ปกติ':
        return Colors.green;
      case 'ข้อมูล':
        return Colors.blue;
      default:
        return const Color(0xFF1565C0);
    }
  }

  List<Map<String, dynamic>> _getAllNotifications() {
    List<Map<String, dynamic>> notifications = [];

    iotDeviceData.forEach((deviceId, deviceData) {
      for (final warning in deviceData.warnings) {
        notifications.add({
          'title': '$deviceId - ${deviceData.location}',
          'detail': warning,
          'time': deviceData.lastUpdate,
          'color': getStatusColor(deviceData.status),
          'icon': Icons.warning_rounded,
          'isDevice': true,
          'deviceName': deviceId,
        });
      }
    });

    for (final n in mockNotifications) {
      notifications.add({
        'title': n.title,
        'detail': n.detail,
        'time': n.time,
        'color': n.color,
        'icon': n.icon,
        'isDevice': false,
        'deviceName': '',
      });
    }

    notifications.sort((a, b) => _compareTime(a['time'], b['time']));

    return notifications;
  }

  int _compareTime(String time1, String time2) {
    int minutes1 = _convertToMinutes(time1);
    int minutes2 = _convertToMinutes(time2);
    return minutes1.compareTo(minutes2);
  }

  int _convertToMinutes(String time) {
    if (time.contains('นาทีที่แล้ว')) {
      final num = int.parse(time.split(' ')[0]);
      return num;
    } else if (time.contains('ชั่วโมงที่แล้ว')) {
      final num = int.parse(time.split(' ')[0]);
      return num * 60;
    } else if (time.contains('วันที่แล้ว')) {
      final num = int.parse(time.split(' ')[0]);
      return num * 24 * 60;
    }
    return 999;
  }

  Widget _buildTypeFilterButton(
    String type,
    IconData icon,
    int count, [
    Color? color,
  ]) {
    final isSelected = filterType == type;
    final buttonColor = color ?? const Color(0xFF1565C0);

    return Container(
      margin: const EdgeInsets.only(right: 6),
      child: Material(
        color: Colors.transparent,
        child: InkWell(
          onTap: () => _filterByType(type),
          borderRadius: BorderRadius.circular(8),
          child: AnimatedContainer(
            duration: const Duration(milliseconds: 200),
            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 6),
            decoration: BoxDecoration(
              color: isSelected
                  ? buttonColor.withOpacity(0.9)
                  : Colors.white.withOpacity(0.2),
              borderRadius: BorderRadius.circular(8),
              border: Border.all(
                color: isSelected ? buttonColor : buttonColor.withOpacity(0.3),
                width: isSelected ? 1.5 : 1,
              ),
              boxShadow: isSelected
                  ? [
                      BoxShadow(
                        color: buttonColor.withOpacity(0.3),
                        blurRadius: 4,
                        offset: const Offset(0, 1),
                      ),
                    ]
                  : null,
            ),
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                AnimatedContainer(
                  duration: const Duration(milliseconds: 200),
                  padding: const EdgeInsets.all(4),
                  decoration: BoxDecoration(
                    color: isSelected
                        ? Colors.white.withOpacity(0.2)
                        : buttonColor.withOpacity(0.7),
                    borderRadius: BorderRadius.circular(6),
                  ),
                  child: Icon(
                    icon,
                    color: isSelected ? Colors.white : Colors.white,
                    size: 12,
                  ),
                ),
                const SizedBox(width: 6),
                Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      type,
                      style: TextStyle(
                        color: Colors.white,
                        fontWeight: isSelected
                            ? FontWeight.w700
                            : FontWeight.w500,
                        fontSize: 10,
                        letterSpacing: 0.1,
                      ),
                    ),
                    Container(
                      padding: const EdgeInsets.symmetric(
                        horizontal: 4,
                        vertical: 1,
                      ),
                      decoration: BoxDecoration(
                        color: isSelected
                            ? Colors.white.withOpacity(0.3)
                            : Colors.white.withOpacity(0.15),
                        borderRadius: BorderRadius.circular(8),
                      ),
                      child: Text(
                        '$count',
                        style: TextStyle(
                          color: Colors.white,
                          fontSize: 8,
                          fontWeight: FontWeight.w600,
                        ),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildNotificationCard(
    Map<String, dynamic> notification,
    int index, {
    bool isCritical = false,
  }) {
    final color = isCritical ? Colors.red : (notification['color'] as Color);

    return Container(
      margin: const EdgeInsets.only(bottom: 8),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(12),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withOpacity(0.04),
            blurRadius: 6,
            offset: const Offset(0, 2),
          ),
        ],
      ),
      child: ClipRRect(
        borderRadius: BorderRadius.circular(12),
        child: Row(
          children: [
            // Color accent bar
            Container(width: isCritical ? 6 : 4, height: 60, color: color),
            // Content
            Expanded(
              child: Padding(
                padding: const EdgeInsets.all(10),
                child: Row(
                  children: [
                    Container(
                      padding: const EdgeInsets.all(8),
                      decoration: BoxDecoration(
                        color: isCritical
                            ? Colors.red.withOpacity(0.15)
                            : color.withOpacity(0.12),
                        borderRadius: BorderRadius.circular(8),
                        border: isCritical
                            ? Border.all(color: Colors.red.withOpacity(0.3))
                            : null,
                      ),
                      child: Icon(
                        notification['icon'] as IconData,
                        color: color,
                        size: 16,
                      ),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            notification['title'] as String,
                            style: const TextStyle(
                              fontWeight: FontWeight.bold,
                              fontSize: 12,
                              color: Colors.black87,
                            ),
                          ),
                          const SizedBox(height: 2),
                          Text(
                            notification['detail'] as String,
                            style: TextStyle(
                              fontSize: 11,
                              color: Colors.grey.shade600,
                            ),
                            maxLines: 2,
                            overflow: TextOverflow.ellipsis,
                          ),
                        ],
                      ),
                    ),
                    Column(
                      crossAxisAlignment: CrossAxisAlignment.end,
                      children: [
                        Text(
                          notification['time'] as String,
                          style: TextStyle(
                            fontSize: 9,
                            color: Colors.grey.shade500,
                          ),
                        ),
                        const SizedBox(height: 4),
                        Container(
                          width: 6,
                          height: 6,
                          decoration: BoxDecoration(
                            color: color,
                            shape: BoxShape.circle,
                          ),
                        ),
                      ],
                    ),
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  void _clearAllNotifications() {
    showDialog(
      context: context,
      builder: (BuildContext context) {
        return AlertDialog(
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(20),
          ),
          title: const Row(
            children: [
              Icon(Icons.clear_all, color: Color(0xFF1565C0)),
              SizedBox(width: 10),
              Text('ล้างการแจ้งเตือน'),
            ],
          ),
          content: const Text('คุณต้องการล้างการแจ้งเตือนทั้งหมดหรือไม่?'),
          actions: [
            TextButton(
              onPressed: () => Navigator.of(context).pop(),
              child: Text(
                'ยกเลิก',
                style: TextStyle(color: Colors.grey.shade600),
              ),
            ),
            ElevatedButton(
              onPressed: () {
                Navigator.of(context).pop();
                setState(() {
                  allNotifications.clear();
                  filteredNotifications.clear();
                  emergencyNotifications.clear();
                  criticalWarnings.clear();
                  warningNotifications.clear();
                  normalNotifications.clear();
                  dataNotifications.clear();
                });
                ScaffoldMessenger.of(context).showSnackBar(
                  SnackBar(
                    content: const Row(
                      children: [
                        Icon(Icons.check_circle, color: Colors.white, size: 20),
                        SizedBox(width: 10),
                        Text('ล้างการแจ้งเตือนเรียบร้อยแล้ว'),
                      ],
                    ),
                    backgroundColor: const Color(0xFF4CAF50),
                    behavior: SnackBarBehavior.floating,
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(10),
                    ),
                    margin: const EdgeInsets.all(16),
                  ),
                );
              },
              style: ElevatedButton.styleFrom(
                backgroundColor: Colors.red,
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(10),
                ),
              ),
              child: const Text('ล้าง', style: TextStyle(color: Colors.white)),
            ),
          ],
        );
      },
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: CustomScrollView(
        slivers: [
          // Header
          SliverToBoxAdapter(
            child: Container(
              padding: const EdgeInsets.fromLTRB(12, 8, 12, 16),
              decoration: BoxDecoration(
                gradient: LinearGradient(
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                  colors: [
                    const Color(0xFF1976D2),
                    const Color(0xFF1565C0),
                    const Color(0xFF0D47A1),
                  ],
                  stops: [0.0, 0.6, 1.0],
                ),
                borderRadius: const BorderRadius.only(
                  bottomLeft: Radius.circular(20),
                  bottomRight: Radius.circular(20),
                ),
                boxShadow: [
                  BoxShadow(
                    color: const Color(0xFF1565C0).withOpacity(0.3),
                    blurRadius: 20,
                    offset: const Offset(0, 10),
                  ),
                ],
              ),
              child: SafeArea(
                bottom: false,
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        Container(
                          padding: const EdgeInsets.all(8),
                          decoration: BoxDecoration(
                            color: Colors.white.withOpacity(0.25),
                            borderRadius: BorderRadius.circular(10),
                            boxShadow: [
                              BoxShadow(
                                color: Colors.black.withOpacity(0.1),
                                blurRadius: 4,
                                offset: const Offset(0, 2),
                              ),
                            ],
                          ),
                          child: const Icon(
                            Icons.notifications_rounded,
                            color: Colors.white,
                            size: 18,
                          ),
                        ),
                        const SizedBox(width: 10),
                        const Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                'การแจ้งเตือน',
                                style: TextStyle(
                                  fontSize: 18,
                                  fontWeight: FontWeight.w700,
                                  color: Colors.white,
                                  letterSpacing: 0.3,
                                ),
                              ),
                              Text(
                                'ติดตามระดับน้ำ Real-time',
                                style: TextStyle(
                                  fontSize: 11,
                                  color: Color.fromRGBO(255, 255, 255, 0.85),
                                  fontWeight: FontWeight.w400,
                                  letterSpacing: 0.1,
                                ),
                              ),
                            ],
                          ),
                        ),
                        GestureDetector(
                          onTap: _clearAllNotifications,
                          child: Container(
                            padding: const EdgeInsets.all(8),
                            decoration: BoxDecoration(
                              color: Colors.white.withOpacity(0.25),
                              borderRadius: BorderRadius.circular(10),
                              boxShadow: [
                                BoxShadow(
                                  color: Colors.black.withOpacity(0.1),
                                  blurRadius: 4,
                                  offset: const Offset(0, 2),
                                ),
                              ],
                            ),
                            child: const Icon(
                              Icons.clear_all,
                              color: Colors.white,
                              size: 18,
                            ),
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 10),

                    // Type Filter Row
                    Container(
                      margin: const EdgeInsets.symmetric(horizontal: 2),
                      padding: const EdgeInsets.all(10),
                      decoration: BoxDecoration(
                        color: Colors.white.withOpacity(0.15),
                        borderRadius: BorderRadius.circular(12),
                        border: Border.all(
                          color: Colors.white.withOpacity(0.2),
                          width: 1,
                        ),
                      ),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Row(
                            children: [
                              Icon(
                                Icons.category_rounded,
                                color: Colors.white.withOpacity(0.9),
                                size: 14,
                              ),
                              const SizedBox(width: 6),
                              Text(
                                'ประเภท',
                                style: TextStyle(
                                  color: Colors.white.withOpacity(0.95),
                                  fontSize: 12,
                                  fontWeight: FontWeight.w600,
                                  letterSpacing: 0.2,
                                ),
                              ),
                            ],
                          ),
                          const SizedBox(height: 8),
                          SingleChildScrollView(
                            scrollDirection: Axis.horizontal,
                            child: Row(
                              children: [
                                _buildTypeFilterButton(
                                  'ทั้งหมด',
                                  Icons.list,
                                  emergencyNotifications.length +
                                      criticalWarnings.length +
                                      warningNotifications.length +
                                      normalNotifications.length +
                                      dataNotifications.length,
                                ),
                                _buildTypeFilterButton(
                                  'ฉุกเฉิน',
                                  Icons.emergency_rounded,
                                  emergencyNotifications.length,
                                  Colors.purple,
                                ),
                                _buildTypeFilterButton(
                                  'วิกฤต',
                                  Icons.dangerous_rounded,
                                  criticalWarnings.length,
                                  Colors.red,
                                ),
                                _buildTypeFilterButton(
                                  'เตือนภัย',
                                  Icons.warning_amber_rounded,
                                  warningNotifications.length,
                                  Colors.orange,
                                ),
                                _buildTypeFilterButton(
                                  'ปกติ',
                                  Icons.check_circle_rounded,
                                  normalNotifications.length,
                                  Colors.green,
                                ),
                                _buildTypeFilterButton(
                                  'ข้อมูล',
                                  Icons.info_rounded,
                                  dataNotifications.length,
                                  Colors.blue,
                                ),
                              ],
                            ),
                          ),
                        ],
                      ),
                    ),
                    const SizedBox(height: 10),

                    // Device Status Row
                    SingleChildScrollView(
                      scrollDirection: Axis.horizontal,
                      child: Row(
                        children: [
                          Container(
                            margin: const EdgeInsets.only(right: 6),
                            padding: const EdgeInsets.symmetric(
                              horizontal: 8,
                              vertical: 6,
                            ),
                            decoration: BoxDecoration(
                              color: filterDevice == 'ทั้งหมด'
                                  ? Colors.white.withOpacity(0.3)
                                  : Colors.white.withOpacity(0.15),
                              borderRadius: BorderRadius.circular(12),
                              border: Border.all(
                                color: filterDevice == 'ทั้งหมด'
                                    ? Colors.white.withOpacity(0.8)
                                    : Colors.white.withOpacity(0.3),
                                width: 1,
                              ),
                            ),
                            child: GestureDetector(
                              onTap: () => _filterByDevice('ทั้งหมด'),
                              child: Row(
                                mainAxisSize: MainAxisSize.min,
                                children: [
                                  Container(
                                    padding: const EdgeInsets.all(3),
                                    decoration: BoxDecoration(
                                      color: filterDevice == 'ทั้งหมด'
                                          ? Colors.white
                                          : Colors.white.withOpacity(0.5),
                                      borderRadius: BorderRadius.circular(5),
                                    ),
                                    child: Icon(
                                      Icons.list,
                                      color: filterDevice == 'ทั้งหมด'
                                          ? const Color(0xFF1565C0)
                                          : Colors.white,
                                      size: 10,
                                    ),
                                  ),
                                  const SizedBox(width: 6),
                                  Column(
                                    crossAxisAlignment:
                                        CrossAxisAlignment.start,
                                    children: [
                                      Text(
                                        'ทั้งหมด',
                                        style: TextStyle(
                                          color: Colors.white,
                                          fontWeight: filterDevice == 'ทั้งหมด'
                                              ? FontWeight.bold
                                              : FontWeight.normal,
                                          fontSize: 10,
                                        ),
                                      ),
                                      Text(
                                        '${allNotifications.length} แจ้งเตือน',
                                        style: TextStyle(
                                          color: Colors.white.withOpacity(0.8),
                                          fontSize: 8,
                                        ),
                                      ),
                                    ],
                                  ),
                                ],
                              ),
                            ),
                          ),
                          ...iotDeviceData.entries.map((entry) {
                            final deviceId = entry.key;
                            final device = entry.value;
                            final hasWarnings = device.warnings.isNotEmpty;
                            final isSelected = filterDevice == deviceId;

                            return Container(
                              margin: const EdgeInsets.only(right: 6),
                              padding: const EdgeInsets.symmetric(
                                horizontal: 8,
                                vertical: 6,
                              ),
                              decoration: BoxDecoration(
                                color: isSelected
                                    ? Colors.white.withOpacity(0.3)
                                    : Colors.white.withOpacity(0.15),
                                borderRadius: BorderRadius.circular(8),
                                border: Border.all(
                                  color: isSelected
                                      ? Colors.white.withOpacity(0.8)
                                      : (hasWarnings
                                            ? Colors.orange.withOpacity(0.5)
                                            : const Color(
                                                0xFF4CAF50,
                                              ).withOpacity(0.5)),
                                  width: 1.5,
                                ),
                              ),
                              child: GestureDetector(
                                onTap: () => _filterByDevice(deviceId),
                                child: Row(
                                  mainAxisSize: MainAxisSize.min,
                                  children: [
                                    Container(
                                      padding: const EdgeInsets.all(3),
                                      decoration: BoxDecoration(
                                        color: isSelected
                                            ? Colors.white
                                            : (hasWarnings
                                                  ? Colors.orange
                                                  : const Color(0xFF4CAF50)),
                                        borderRadius: BorderRadius.circular(5),
                                      ),
                                      child: Icon(
                                        hasWarnings
                                            ? Icons.warning_rounded
                                            : Icons.check_circle,
                                        color: isSelected
                                            ? const Color(0xFF1565C0)
                                            : Colors.white,
                                        size: 10,
                                      ),
                                    ),
                                    const SizedBox(width: 6),
                                    Column(
                                      crossAxisAlignment:
                                          CrossAxisAlignment.start,
                                      children: [
                                        Text(
                                          deviceId,
                                          style: TextStyle(
                                            color: Colors.white,
                                            fontWeight: isSelected
                                                ? FontWeight.bold
                                                : FontWeight.normal,
                                            fontSize: 9,
                                          ),
                                        ),
                                        Text(
                                          '${device.warnings.length} แจ้งเตือน',
                                          style: TextStyle(
                                            color: Colors.white.withOpacity(
                                              0.8,
                                            ),
                                            fontSize: 7,
                                          ),
                                        ),
                                      ],
                                    ),
                                  ],
                                ),
                              ),
                            );
                          }).toList(),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ),

          // Notification List
          SliverPadding(
            padding: const EdgeInsets.all(8),
            sliver: SliverToBoxAdapter(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      const Text(
                        'การแจ้งเตือน',
                        style: TextStyle(
                          fontSize: 16,
                          fontWeight: FontWeight.bold,
                          color: Color(0xFF1565C0),
                        ),
                      ),
                      const Spacer(),
                      if (filterDevice != 'ทั้งหมด')
                        Container(
                          padding: const EdgeInsets.symmetric(
                            horizontal: 8,
                            vertical: 4,
                          ),
                          decoration: BoxDecoration(
                            color: Colors.orange.withOpacity(0.1),
                            borderRadius: BorderRadius.circular(8),
                          ),
                          child: Text(
                            filterDevice,
                            style: const TextStyle(
                              fontSize: 10,
                              color: Colors.orange,
                              fontWeight: FontWeight.w600,
                            ),
                          ),
                        ),
                      if (filterType != 'ทั้งหมด')
                        Container(
                          padding: const EdgeInsets.symmetric(
                            horizontal: 8,
                            vertical: 4,
                          ),
                          decoration: BoxDecoration(
                            color: _getTypeColor(filterType).withOpacity(0.1),
                            borderRadius: BorderRadius.circular(8),
                          ),
                          child: Text(
                            filterType,
                            style: TextStyle(
                              fontSize: 10,
                              color: _getTypeColor(filterType),
                              fontWeight: FontWeight.w600,
                            ),
                          ),
                        ),
                      const SizedBox(width: 8),
                      Container(
                        padding: const EdgeInsets.symmetric(
                          horizontal: 10,
                          vertical: 5,
                        ),
                        decoration: BoxDecoration(
                          color: const Color(0xFF1565C0).withOpacity(0.1),
                          borderRadius: BorderRadius.circular(10),
                        ),
                        child: Text(
                          '${filteredNotifications.length} รายการ',
                          style: const TextStyle(
                            fontSize: 12,
                            color: Color(0xFF1565C0),
                            fontWeight: FontWeight.w600,
                          ),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 16),

                  // Critical Warnings Section (only show when filterType is 'ทั้งหมด' or 'วิกฤต')
                  if (filterType == 'ทั้งหมด' &&
                      criticalWarnings.isNotEmpty) ...[
                    Container(
                      padding: const EdgeInsets.all(12),
                      decoration: BoxDecoration(
                        color: Colors.red.withOpacity(0.1),
                        borderRadius: BorderRadius.circular(12),
                        border: Border.all(color: Colors.red.withOpacity(0.3)),
                      ),
                      child: Row(
                        children: [
                          Icon(
                            Icons.warning_rounded,
                            color: Colors.red,
                            size: 20,
                          ),
                          const SizedBox(width: 8),
                          Text(
                            'วิกฤตเตือนภัย (${criticalWarnings.length})',
                            style: TextStyle(
                              fontSize: 14,
                              fontWeight: FontWeight.bold,
                              color: Colors.red[700],
                            ),
                          ),
                        ],
                      ),
                    ),
                    const SizedBox(height: 12),
                    ...criticalWarnings.asMap().entries.map((entry) {
                      final index = entry.key;
                      final notification = entry.value;
                      return _buildNotificationCard(
                        notification,
                        index,
                        isCritical: true,
                      );
                    }),
                    const SizedBox(height: 20),

                    // Regular Notifications Header (only show when filterType is 'ทั้งหมด')
                    if (filterType == 'ทั้งหมด' &&
                        filteredNotifications.isNotEmpty)
                      Row(
                        children: [
                          const Text(
                            'การแจ้งเตือนทั่วไป',
                            style: TextStyle(
                              fontSize: 16,
                              fontWeight: FontWeight.bold,
                              color: Color(0xFF1565C0),
                            ),
                          ),
                          const Spacer(),
                          Container(
                            padding: const EdgeInsets.symmetric(
                              horizontal: 8,
                              vertical: 4,
                            ),
                            decoration: BoxDecoration(
                              color: const Color(0xFF1565C0).withOpacity(0.1),
                              borderRadius: BorderRadius.circular(8),
                            ),
                            child: Text(
                              '${filteredNotifications.length} รายการ',
                              style: const TextStyle(
                                fontSize: 11,
                                color: Color(0xFF1565C0),
                                fontWeight: FontWeight.w600,
                              ),
                            ),
                          ),
                        ],
                      ),
                    const SizedBox(height: 12),
                  ],

                  // Regular Notifications (show based on filter)
                  if (filteredNotifications.isEmpty && filterType != 'ทั้งหมด')
                    Container(
                      padding: const EdgeInsets.all(32),
                      child: Column(
                        children: [
                          Icon(
                            Icons.notifications_off_outlined,
                            size: 64,
                            color: Colors.grey[400],
                          ),
                          const SizedBox(height: 16),
                          Text(
                            filterType == 'ทั้งหมด'
                                ? 'ไม่มีการแจ้งเตือนในขณะนี้'
                                : 'ไม่มีการแจ้งเตือนประเภท $filterType',
                            style: TextStyle(
                              fontSize: 16,
                              color: Colors.grey[600],
                              fontWeight: FontWeight.w500,
                            ),
                          ),
                        ],
                      ),
                    ),

                  ...filteredNotifications.asMap().entries.map((entry) {
                    final index = entry.key;
                    final notification = entry.value;
                    return _buildNotificationCard(
                      notification,
                      index,
                      isCritical: false,
                    );
                  }),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}
