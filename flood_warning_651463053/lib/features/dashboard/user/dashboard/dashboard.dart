import 'package:flutter/material.dart';
import 'models/iot_device_data.dart';
import 'widgets/sensor_card.dart';
import 'widgets/ai_forecast_card.dart';
import 'models/mock_news.dart';
import '../../../../core/shared_preferences_helper.dart';

class DashboardPage extends StatefulWidget {
  const DashboardPage({super.key});

  @override
  State<DashboardPage> createState() => _DashboardPageState();
}

class _DashboardPageState extends State<DashboardPage>
    with SingleTickerProviderStateMixin {
  String selectedDevice = 'ESP-1';
  late AnimationController _animationController;
  late Animation<double> _animation;

  @override
  void initState() {
    super.initState();
    _loadSelectedDevice();
    _animationController = AnimationController(
      duration: const Duration(milliseconds: 1500),
      vsync: this,
    );
    _animation = Tween<double>(begin: 0.0, end: 1.0).animate(
      CurvedAnimation(parent: _animationController, curve: Curves.easeOutCubic),
    );
    _animationController.forward();
  }

  @override
  void dispose() {
    _animationController.dispose();
    super.dispose();
  }

  Future<void> _loadSelectedDevice() async {
    final device = await SharedPreferencesHelper.getSelectedDevice();
    if (mounted) {
      setState(() {
        selectedDevice = device.isEmpty ? 'ESP-4' : device;
      });
    }
  }

  Future<void> _refreshData() async {
    _animationController.reset();
    await _loadSelectedDevice();
    _animationController.forward();
  }

  @override
  Widget build(BuildContext context) {
    final deviceData = iotDeviceData[selectedDevice] ?? iotDeviceData['ESP-4']!;

    return RefreshIndicator(
      onRefresh: _refreshData,
      color: const Color(0xFF1565C0),
      child: SingleChildScrollView(
        physics: const AlwaysScrollableScrollPhysics(),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Header Section with gradient
            _buildHeader(),

            Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                children: [
                  // Water Level Card
                  _buildWaterLevelCard(deviceData),

                  const SizedBox(height: 20),

                  // ESP Device Info
                  _buildDeviceInfoCard(deviceData),

                  const SizedBox(height: 20),

                  // Sensor Cards Grid
                  _buildSensorGrid(deviceData),

                  const SizedBox(height: 20),

                  // AI Forecast Section
                  _buildAISection(),

                  const SizedBox(height: 20),

                  // News Section
                  _buildNewsSection(),

                  const SizedBox(height: 24),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildHeader() {
    return Container(
      padding: const EdgeInsets.fromLTRB(20, 16, 20, 24),
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: [Color(0xFF1565C0), Color(0xFF0D47A1)],
        ),
        borderRadius: BorderRadius.only(
          bottomLeft: Radius.circular(32),
          bottomRight: Radius.circular(32),
        ),
      ),
      child: SafeArea(
        bottom: false,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Container(
                  width: 56,
                  height: 56,
                  decoration: BoxDecoration(
                    color: Colors.white,
                    borderRadius: BorderRadius.circular(16),
                    boxShadow: [
                      BoxShadow(
                        color: Colors.black.withOpacity(0.2),
                        blurRadius: 12,
                        offset: const Offset(0, 4),
                      ),
                    ],
                  ),
                  child: ClipRRect(
                    borderRadius: BorderRadius.circular(16),
                    child: Image.asset(
                      'img/logo.png',
                      width: 56,
                      height: 56,
                      fit: BoxFit.cover,
                      errorBuilder: (context, error, stackTrace) {
                        return Container(
                          width: 56,
                          height: 56,
                          color: Colors.white,
                          child: const Icon(
                            Icons.water_drop,
                            color: Color(0xFF1565C0),
                            size: 32,
                          ),
                        );
                      },
                    ),
                  ),
                ),
                const SizedBox(width: 16),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text(
                        'CRRU Flood Early Warning System',
                        style: TextStyle(
                          fontSize: 22,
                          fontWeight: FontWeight.bold,
                          color: Colors.white,
                          letterSpacing: 0.5,
                        ),
                      ),
                      const SizedBox(height: 4),
                      Text(
                        'ระบบเฝ้าระวังน้ำท่วมล่วงหน้า',
                        style: TextStyle(
                          fontSize: 14,
                          color: Colors.white.withOpacity(0.85),
                          fontWeight: FontWeight.w500,
                        ),
                      ),
                    ],
                  ),
                ),
                Container(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 12,
                    vertical: 8,
                  ),
                  decoration: BoxDecoration(
                    color: Colors.white.withOpacity(0.2),
                    borderRadius: BorderRadius.circular(20),
                    border: Border.all(color: Colors.white.withOpacity(0.3)),
                  ),
                  child: Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      Container(
                        width: 8,
                        height: 8,
                        decoration: const BoxDecoration(
                          color: Color(0xFF4CAF50),
                          shape: BoxShape.circle,
                        ),
                      ),
                      const SizedBox(width: 6),
                      const Text(
                        'Live',
                        style: TextStyle(
                          fontSize: 12,
                          color: Colors.white,
                          fontWeight: FontWeight.w600,
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildWaterLevelCard(IoTDeviceData deviceData) {
    final progress = deviceData.waterLevel / 100;
    final color = _getWaterLevelColor(deviceData.waterLevel);

    return AnimatedBuilder(
      animation: _animation,
      builder: (context, child) {
        return Container(
          padding: const EdgeInsets.all(24),
          decoration: BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.circular(24),
            boxShadow: [
              BoxShadow(
                color: color.withOpacity(0.15),
                blurRadius: 20,
                offset: const Offset(0, 8),
              ),
            ],
          ),
          child: Column(
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text(
                    'ระดับน้ำปัจจุบัน',
                    style: TextStyle(
                      fontSize: 16,
                      fontWeight: FontWeight.w600,
                      color: Colors.grey.shade700,
                    ),
                  ),
                  Container(
                    padding: const EdgeInsets.symmetric(
                      horizontal: 12,
                      vertical: 6,
                    ),
                    decoration: BoxDecoration(
                      color: color.withOpacity(0.1),
                      borderRadius: BorderRadius.circular(20),
                    ),
                    child: Text(
                      _getWaterLevelStatus(deviceData.waterLevel),
                      style: TextStyle(
                        fontSize: 12,
                        fontWeight: FontWeight.bold,
                        color: color,
                      ),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 24),
              // Circular Progress Indicator
              SizedBox(
                width: 160,
                height: 160,
                child: Stack(
                  alignment: Alignment.center,
                  children: [
                    SizedBox(
                      width: 160,
                      height: 160,
                      child: CircularProgressIndicator(
                        value: progress * _animation.value,
                        strokeWidth: 12,
                        backgroundColor: Colors.grey.shade200,
                        valueColor: AlwaysStoppedAnimation<Color>(color),
                        strokeCap: StrokeCap.round,
                      ),
                    ),
                    Column(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Text(
                          '${(deviceData.waterLevel * _animation.value).toInt()}%',
                          style: TextStyle(
                            fontSize: 42,
                            fontWeight: FontWeight.bold,
                            color: color,
                          ),
                        ),
                        Text(
                          '${(deviceData.waterLevel * _animation.value * 0.1 + 1.0).toStringAsFixed(1)} เมตร',
                          style: TextStyle(
                            fontSize: 14,
                            fontWeight: FontWeight.w500,
                            color: Colors.grey.shade600,
                          ),
                        ),
                        Icon(
                          _getWaterLevelIcon(deviceData.waterLevel),
                          color: color,
                          size: 24,
                        ),
                      ],
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 24),
              // Water Level Bar
              Container(
                height: 12,
                decoration: BoxDecoration(
                  color: Colors.grey.shade200,
                  borderRadius: BorderRadius.circular(6),
                ),
                child: ClipRRect(
                  borderRadius: BorderRadius.circular(6),
                  child: FractionallySizedBox(
                    alignment: Alignment.centerLeft,
                    widthFactor: progress * _animation.value,
                    child: Container(
                      decoration: BoxDecoration(
                        gradient: LinearGradient(
                          colors: [color.withOpacity(0.7), color],
                        ),
                        borderRadius: BorderRadius.circular(6),
                      ),
                    ),
                  ),
                ),
              ),
              const SizedBox(height: 12),
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  _buildLevelIndicator(
                    'ไม่เสี่ยง',
                    const Color(0xFF2196F3),
                    '0-19%',
                  ),
                  _buildLevelIndicator(
                    'เสี่ยงต่ำ',
                    const Color(0xFF4CAF50),
                    '20-39%',
                  ),
                  _buildLevelIndicator(
                    'ปานกลาง',
                    const Color(0xFFFFA000),
                    '40-69%',
                  ),
                  _buildLevelIndicator('สูง', Colors.orange, '70-84%'),
                  _buildLevelIndicator('รุนแรงมาก', Colors.red, '85-100%'),
                ],
              ),
            ],
          ),
        );
      },
    );
  }

  Widget _buildLevelIndicator(String label, Color color, String range) {
    return Column(
      mainAxisSize: MainAxisSize.min,
      children: [
        Container(
          width: 8,
          height: 8,
          decoration: BoxDecoration(color: color, shape: BoxShape.circle),
        ),
        const SizedBox(height: 3),
        Text(
          label,
          style: TextStyle(
            fontSize: 9,
            color: Colors.grey.shade700,
            fontWeight: FontWeight.w500,
          ),
          textAlign: TextAlign.center,
        ),
        Text(range, style: TextStyle(fontSize: 8, color: Colors.grey.shade500)),
      ],
    );
  }

  Widget _buildDeviceInfoCard(IoTDeviceData deviceData) {
    final isHighRisk =
        deviceData.status == 'very_high' || deviceData.status == 'high';
    final statusColor = getStatusColor(deviceData.status);

    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: statusColor.withOpacity(0.3), width: 2),
        boxShadow: [
          BoxShadow(
            color: Colors.grey.shade100,
            blurRadius: 16,
            offset: const Offset(0, 6),
          ),
        ],
      ),
      child: Column(
        children: [
          Row(
            children: [
              Container(
                padding: const EdgeInsets.all(12),
                decoration: BoxDecoration(
                  color: statusColor,
                  borderRadius: BorderRadius.circular(14),
                ),
                child: Icon(
                  isHighRisk ? Icons.warning_rounded : Icons.sensors,
                  color: Colors.white,
                  size: 24,
                ),
              ),
              const SizedBox(width: 16),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      deviceData.deviceId,
                      style: const TextStyle(
                        fontSize: 18,
                        fontWeight: FontWeight.bold,
                        color: Colors.black87,
                      ),
                    ),
                    const SizedBox(height: 2),
                    Text(
                      deviceData.location,
                      style: TextStyle(
                        fontSize: 14,
                        color: Colors.grey.shade600,
                      ),
                    ),
                  ],
                ),
              ),
              Container(
                padding: const EdgeInsets.symmetric(
                  horizontal: 14,
                  vertical: 8,
                ),
                decoration: BoxDecoration(
                  color: statusColor,
                  borderRadius: BorderRadius.circular(20),
                ),
                child: Text(
                  getStatusText(deviceData.status),
                  style: const TextStyle(
                    color: Colors.white,
                    fontSize: 12,
                    fontWeight: FontWeight.bold,
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 16),
          Container(
            padding: const EdgeInsets.all(14),
            decoration: BoxDecoration(
              color: Colors.grey.shade50,
              borderRadius: BorderRadius.circular(14),
            ),
            child: Row(
              children: [
                Icon(Icons.location_on, size: 18, color: Colors.grey.shade600),
                const SizedBox(width: 8),
                Expanded(
                  child: Text(
                    deviceData.location,
                    style: TextStyle(fontSize: 13, color: Colors.grey.shade700),
                  ),
                ),
                Container(width: 1, height: 24, color: Colors.grey.shade300),
                const SizedBox(width: 12),
                Icon(Icons.access_time, size: 18, color: Colors.grey.shade600),
                const SizedBox(width: 8),
                Text(
                  deviceData.lastUpdate,
                  style: TextStyle(fontSize: 13, color: Colors.grey.shade700),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildSensorGrid(IoTDeviceData deviceData) {
    return Column(
      children: [
        Row(
          children: [
            Expanded(
              child: SensorCard(
                title: 'อุณหภูมิ',
                value: '${deviceData.temperature.toInt()}°C',
                icon: Icons.thermostat_rounded,
                color: const Color(0xFFFF6B35),
              ),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: SensorCard(
                title: 'ความชื้น',
                value: '${deviceData.humidity.toInt()}%',
                icon: Icons.water_drop_rounded,
                color: const Color(0xFF1976D2),
              ),
            ),
          ],
        ),
        const SizedBox(height: 12),
        Row(
          children: [
            Expanded(
              child: SensorCard(
                title: 'ปริมาณฝน',
                value: '${deviceData.rainfall.toInt()} mm',
                icon: Icons.cloud_rounded,
                color: const Color(0xFF7B1FA2),
              ),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: SensorCard(
                title: 'แนวโน้ม',
                value: getTrendText(deviceData.trend),
                icon: getTrendIcon(deviceData.trend),
                color: deviceData.trend == 'increasing'
                    ? const Color(0xFFFF6B35)
                    : const Color(0xFF4CAF50),
              ),
            ),
          ],
        ),
      ],
    );
  }

  Widget _buildAISection() {
    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: [
            const Color(0xFF1565C0).withOpacity(0.05),
            const Color(0xFF7B1FA2).withOpacity(0.05),
          ],
        ),
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: const Color(0xFF1565C0).withOpacity(0.2)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Container(
                padding: const EdgeInsets.all(10),
                decoration: BoxDecoration(
                  gradient: const LinearGradient(
                    colors: [Color(0xFF1565C0), Color(0xFF7B1FA2)],
                  ),
                  borderRadius: BorderRadius.circular(12),
                ),
                child: const Icon(
                  Icons.psychology,
                  color: Colors.white,
                  size: 22,
                ),
              ),
              const SizedBox(width: 12),
              const Text(
                'การวิเคราะห์ AI',
                style: TextStyle(
                  fontSize: 18,
                  fontWeight: FontWeight.bold,
                  color: Color(0xFF1565C0),
                ),
              ),
              const Spacer(),
              Container(
                padding: const EdgeInsets.symmetric(
                  horizontal: 10,
                  vertical: 5,
                ),
                decoration: BoxDecoration(
                  color: const Color(0xFF4CAF50).withOpacity(0.1),
                  borderRadius: BorderRadius.circular(12),
                ),
                child: Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Container(
                      width: 6,
                      height: 6,
                      decoration: const BoxDecoration(
                        color: Color(0xFF4CAF50),
                        shape: BoxShape.circle,
                      ),
                    ),
                    const SizedBox(width: 6),
                    const Text(
                      'อัปเดตล่าสุด',
                      style: TextStyle(
                        fontSize: 11,
                        color: Color(0xFF4CAF50),
                        fontWeight: FontWeight.w600,
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
          const SizedBox(height: 16),
          const AiForecastCard(),
        ],
      ),
    );
  }

  Widget _buildNewsSection() {
    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: Colors.grey.shade200),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Icon(Icons.article_rounded, size: 16, color: Colors.red.shade600),
              const SizedBox(width: 8),
              Expanded(
                child: Text(
                  'ข่าวสารล่าสุด',
                  style: TextStyle(
                    fontSize: 14,
                    fontWeight: FontWeight.bold,
                    color: Colors.grey.shade800,
                  ),
                ),
              ),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                decoration: BoxDecoration(
                  color: Colors.red.shade100,
                  borderRadius: BorderRadius.circular(6),
                ),
                child: Text(
                  'มี ${mockNews.length} ข่าว',
                  style: TextStyle(
                    fontSize: 9,
                    color: Colors.red.shade600,
                    fontWeight: FontWeight.bold,
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 8),
          ...mockNews
              .take(2)
              .map(
                (news) => Padding(
                  padding: const EdgeInsets.only(bottom: 8),
                  child: Row(
                    children: [
                      Container(
                        width: 6,
                        height: 6,
                        decoration: BoxDecoration(
                          color: _getNewsTypeColor(news.type),
                          shape: BoxShape.circle,
                        ),
                      ),
                      const SizedBox(width: 8),
                      Expanded(
                        child: Text(
                          news.title,
                          style: const TextStyle(
                            fontSize: 11,
                            color: Colors.black87,
                          ),
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                        ),
                      ),
                      Text(
                        news.time,
                        style: TextStyle(
                          fontSize: 9,
                          color: Colors.grey.shade500,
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

  Color _getNewsTypeColor(NewsType type) {
    switch (type) {
      case NewsType.emergency:
        return Colors.red;
      case NewsType.warning:
        return Colors.orange;
      case NewsType.announcement:
        return Colors.purple;
    }
  }

  Color _getWaterLevelColor(double level) {
    if (level >= 85) return Colors.red;
    if (level >= 70) return Colors.orange;
    if (level >= 40) return const Color(0xFFFFA000);
    if (level >= 20) return const Color(0xFF4CAF50);
    return const Color(0xFF2196F3);
  }

  String _getWaterLevelStatus(double level) {
    if (level >= 85) return 'เสี่ยงอุทกภัยระดับรุนแรงมาก';
    if (level >= 70) return 'เสี่ยงอุทกภัยระดับสูง';
    if (level >= 40) return 'เสี่ยงอุทกภัยระดับปานกลาง';
    if (level >= 20) return 'เสี่ยงอุทกภัยระดับต่ำ';
    return 'ไม่เสี่ยงต่อการเกิดอุทกภัย';
  }

  IconData _getWaterLevelIcon(double level) {
    if (level >= 85) return Icons.dangerous_rounded;
    if (level >= 70) return Icons.warning_rounded;
    if (level >= 40) return Icons.warning_rounded;
    if (level >= 20) return Icons.water_drop;
    return Icons.water_drop;
  }

  String getStatusText(String status) {
    switch (status) {
      case 'very_low':
        return 'ไม่เสี่ยง';
      case 'low':
        return 'เสี่ยงต่ำ';
      case 'moderate':
        return 'ปานกลาง';
      case 'high':
        return 'สูง';
      case 'very_high':
        return 'รุนแรงมาก';
      case 'normal':
        return 'ปกติ';
      case 'warning':
        return 'เฝ้าระวัง';
      case 'critical':
        return 'วิกฤต';
      default:
        return 'ไม่ทราบ';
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
        return Icons.trending_up_rounded;
      case 'decreasing':
        return Icons.trending_down_rounded;
      case 'stable':
        return Icons.trending_flat_rounded;
      default:
        return Icons.help_outline;
    }
  }
}
