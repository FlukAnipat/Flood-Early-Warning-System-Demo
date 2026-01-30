import 'package:flutter/material.dart';
import 'package:flutter_map/flutter_map.dart';
import 'package:latlong2/latlong.dart';
import 'dashboard/models/mock_ai_forecast.dart';

import 'dart:ui' as ui;

class MapPage extends StatefulWidget {
  const MapPage({super.key});

  @override
  State<MapPage> createState() => _MapPageState();
}

class _MapPageState extends State<MapPage> {
  final MapController _mapController = MapController();

  // จังหวัดเชียงราย - จุดศูนย์กลาง
  final LatLng _chiangRaiCenter = const LatLng(19.9500, 99.8500);

  // จุดตรวจวัดน้ำในจังหวัดเชียงราย (พิกัดจริง)
  final List<MapMarker> _waterLevelMarkers = [
    MapMarker(
      id: 'ESP-1',
      position: const LatLng(19.9192, 99.8058),
      name: 'ESP-1 - สะพานน้ำกก',
      waterLevel: 18,
      status: 'very_low',
      location: 'สะพานน้ำกก',
      nextLevel: 35,
    ),
    MapMarker(
      id: 'ESP-2',
      position: const LatLng(19.9100, 99.8267),
      name: 'ESP-2 - ห้าแยกพ่อขุนเม็งราย',
      waterLevel: 35,
      status: 'low',
      location: 'ห้าแยกพ่อขุนเม็งราย',
      nextLevel: 45,
    ),
    MapMarker(
      id: 'ESP-3',
      position: const LatLng(19.9846, 99.8485),
      name: 'ESP-3 - มหาวิทยาลัยราชภัฏเชียงราย',
      waterLevel: 65,
      status: 'moderate',
      location: 'มหาวิทยาลัยราชภัฏเชียงราย',
      nextLevel: 55,
    ),
    MapMarker(
      id: 'ESP-4',
      position: const LatLng(20.0581, 99.8957),
      name: 'ESP-4 - มหาวิทยาลัยแม่ฟ้าหลวง',
      waterLevel: 92,
      status: 'very_high',
      location: 'มหาวิทยาลัยแม่ฟ้าหลวง',
      nextLevel: 25,
    ),
  ];

  @override
  Widget build(BuildContext context) {
    // กำหนดเส้นทางการไหลของน้ำ (สมมติจาก ESP-4 -> ESP-3 -> ESP-2 -> ESP-1)
    final floodPath = [
      const LatLng(20.0581, 99.8957), // ESP-4
      const LatLng(19.9846, 99.8485), // ESP-3
      const LatLng(19.9100, 99.8267), // ESP-2
      const LatLng(19.9192, 99.8058), // ESP-1
    ];

    return Scaffold(
      body: Stack(
        children: [
          // แผนที่
          FlutterMap(
            mapController: _mapController,
            options: MapOptions(
              center: _chiangRaiCenter,
              zoom: 10.5,
              minZoom: 8.5,
              maxZoom: 16.0,
              interactiveFlags: InteractiveFlag.all,
            ),
            children: [
              TileLayer(
                urlTemplate: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
                userAgentPackageName: 'com.example.flood_warning',
                maxZoom: 19,
              ),
              // แสดงเส้นทางการไหลของน้ำ
              PolylineLayer(
                polylines: [
                  Polyline(
                    points: floodPath,
                    strokeWidth: 4.0,
                    color: Colors.blue.withOpacity(0.6),
                    gradientColors: [
                      Colors.red.withOpacity(0.8), // ESP-4 (High Risk)
                      Colors.orange.withOpacity(0.8), // ESP-3
                      Colors.yellow.withOpacity(0.8), // ESP-2
                      Colors.green.withOpacity(0.8), // ESP-1
                    ],
                  ),
                ],
              ),
              MarkerLayer(
                markers: _waterLevelMarkers
                    .map((marker) => _buildMarker(marker))
                    .toList(),
              ),
            ],
          ),

          // Header overlay
          Positioned(
            top: 0,
            left: 0,
            right: 0,
            child: Container(
              decoration: BoxDecoration(
                gradient: LinearGradient(
                  begin: Alignment.topCenter,
                  end: Alignment.bottomCenter,
                  colors: [
                    Colors.white,
                    Colors.white.withOpacity(0.95),
                    Colors.white.withOpacity(0),
                  ],
                  stops: const [0.0, 0.7, 1.0],
                ),
              ),
              child: SafeArea(
                bottom: false,
                child: Padding(
                  padding: const EdgeInsets.all(14),
                  child: Row(
                    children: [
                      Container(
                        padding: const EdgeInsets.all(12),
                        decoration: BoxDecoration(
                          color: const Color(0xFF1565C0),
                          borderRadius: BorderRadius.circular(14),
                          boxShadow: [
                            BoxShadow(
                              color: const Color(0xFF1565C0).withOpacity(0.25),
                              blurRadius: 10,
                              offset: const Offset(0, 5),
                            ),
                          ],
                        ),
                        child: const Icon(
                          Icons.map_rounded,
                          color: Colors.white,
                          size: 24,
                        ),
                      ),
                      const SizedBox(width: 14),
                      const Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              'แผนที่พื้นที่เสี่ยง',
                              style: TextStyle(
                                fontSize: 20,
                                fontWeight: FontWeight.bold,
                                color: Color(0xFF1565C0),
                              ),
                            ),
                            Text(
                              'จังหวัดเชียงราย',
                              style: TextStyle(
                                fontSize: 13,
                                color: Colors.grey,
                              ),
                            ),
                          ],
                        ),
                      ),
                      _buildActionButton(Icons.my_location, () {
                        _mapController.move(_chiangRaiCenter, 10.5);
                      }),
                      const SizedBox(width: 8),
                      _buildActionButton(Icons.refresh, _refreshMap),
                    ],
                  ),
                ),
              ),
            ),
          ),

          // Legend card
          Positioned(
            bottom: 16,
            left: 16,
            right: 16,
            child: Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(20),
                boxShadow: [
                  BoxShadow(
                    color: Colors.black.withOpacity(0.08),
                    blurRadius: 20,
                    offset: const Offset(0, 5),
                  ),
                ],
              ),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Row(
                    children: [
                      const Icon(
                        Icons.info_outline,
                        size: 22,
                        color: Color(0xFF1565C0),
                      ),
                      const SizedBox(width: 12),
                      const Text(
                        'ระดับความเสี่ยงอุทกภัย',
                        style: TextStyle(
                          fontWeight: FontWeight.bold,
                          fontSize: 18,
                          color: Color(0xFF1565C0),
                        ),
                      ),
                      const Spacer(),
                      Text(
                        '${_waterLevelMarkers.length} จุด',
                        style: TextStyle(
                          fontSize: 13,
                          color: Colors.grey.shade600,
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 16),
                  Wrap(
                    spacing: 6,
                    runSpacing: 6,
                    alignment: WrapAlignment.spaceEvenly,
                    children: [
                      _buildLegendItem(
                        'ไม่เสี่ยง',
                        const Color(0xFF2196F3),
                        _veryLowCount,
                      ),
                      _buildLegendItem(
                        'เสี่ยงต่ำ',
                        const Color(0xFF4CAF50),
                        _lowCount,
                      ),
                      _buildLegendItem(
                        'ปานกลาง',
                        const Color(0xFFFFA000),
                        _moderateCount,
                      ),
                      _buildLegendItem('สูง', Colors.orange, _highCount),
                      _buildLegendItem('รุนแรงมาก', Colors.red, _veryHighCount),
                    ],
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }

  int get _veryLowCount =>
      _waterLevelMarkers.where((m) => m.status == 'very_low').length;
  int get _lowCount =>
      _waterLevelMarkers.where((m) => m.status == 'low').length;
  int get _moderateCount =>
      _waterLevelMarkers.where((m) => m.status == 'moderate').length;
  int get _highCount =>
      _waterLevelMarkers.where((m) => m.status == 'high').length;
  int get _veryHighCount =>
      _waterLevelMarkers.where((m) => m.status == 'very_high').length;

  Widget _buildActionButton(IconData icon, VoidCallback onTap) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.all(8),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(10),
          boxShadow: [
            BoxShadow(
              color: Colors.black.withOpacity(0.06),
              blurRadius: 6,
              offset: const Offset(0, 2),
            ),
          ],
        ),
        child: Icon(icon, color: const Color(0xFF1565C0), size: 20),
      ),
    );
  }

  Marker _buildMarker(MapMarker marker) {
    Color markerColor;
    IconData markerIcon;

    switch (marker.status) {
      case 'very_low':
        markerColor = const Color(0xFF2196F3);
        markerIcon = Icons.water_drop;
        break;
      case 'low':
        markerColor = const Color(0xFF4CAF50);
        markerIcon = Icons.water_drop;
        break;
      case 'moderate':
        markerColor = const Color(0xFFFFA000);
        markerIcon = Icons.warning_rounded;
        break;
      case 'high':
        markerColor = Colors.orange;
        markerIcon = Icons.warning_rounded;
        break;
      case 'very_high':
        markerColor = Colors.red;
        markerIcon = Icons.dangerous_rounded;
        break;
      case 'normal':
        markerColor = const Color(0xFF4CAF50);
        markerIcon = Icons.water_drop;
        break;
      case 'warning':
        markerColor = const Color(0xFFFFA000);
        markerIcon = Icons.warning_rounded;
        break;
      case 'critical':
        markerColor = Colors.red;
        markerIcon = Icons.dangerous_rounded;
        break;
      default:
        markerColor = Colors.grey;
        markerIcon = Icons.location_on;
    }

    // AIForecast Logic for Markers
    final forecast = mockAIForecast.floodForecasts
        ?.where((f) => f.deviceId == marker.id)
        .firstOrNull;

    return Marker(
      point: marker.position,
      width: 100, // Increased width for the badge
      height: 110, // Increased height
      builder: (context) => GestureDetector(
        onTap: () => _showMarkerDetails(marker),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            // Forecast Time Badge
            if (forecast != null && forecast.timeToArrival != 'ปัจจุบัน')
              Container(
                margin: const EdgeInsets.only(bottom: 2),
                padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(8),
                  border: Border.all(color: Colors.red, width: 1),
                  boxShadow: [
                    BoxShadow(
                      color: Colors.black.withOpacity(0.1),
                      blurRadius: 4,
                      offset: const Offset(0, 1),
                    ),
                  ],
                ),
                child: Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    const Icon(Icons.access_time, size: 10, color: Colors.red),
                    const SizedBox(width: 2),
                    Text(
                      forecast
                          .timeToArrival, // "3 ชั่วโมง", "8 ชั่วโมง", "15 ชั่วโมง"
                      style: const TextStyle(
                        fontSize: 9,
                        fontWeight: FontWeight.bold,
                        color: Colors.red,
                      ),
                    ),
                  ],
                ),
              ),

            // Main Marker Box
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 4),
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(8),
                border: Border.all(color: markerColor, width: 1.5),
                boxShadow: [
                  BoxShadow(
                    color: markerColor.withOpacity(0.2),
                    blurRadius: 5,
                    offset: const Offset(0, 2),
                  ),
                ],
              ),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      Icon(markerIcon, color: markerColor, size: 12),
                      const SizedBox(width: 2),
                      Text(
                        marker.id,
                        style: TextStyle(
                          color: markerColor,
                          fontSize: 9,
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 2),
                  Text(
                    '${marker.waterLevel}%',
                    style: TextStyle(
                      fontSize: 11,
                      fontWeight: FontWeight.bold,
                      color: markerColor,
                    ),
                  ),
                  const SizedBox(height: 2),
                  Text(
                    '${(marker.waterLevel * 0.1 + 1.0).toStringAsFixed(1)}m',
                    style: TextStyle(
                      fontSize: 11,
                      fontWeight: FontWeight.bold,
                      color: _getStatusColor(marker.status),
                    ),
                  ),
                ],
              ),
            ),
            CustomPaint(
              size: const Size(7, 5),
              painter: _TrianglePainter(color: markerColor),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildLegendItem(String label, Color color, int count) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 5),
      decoration: BoxDecoration(
        color: color.withOpacity(0.1),
        borderRadius: BorderRadius.circular(7),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Container(
            width: 7,
            height: 7,
            decoration: BoxDecoration(color: color, shape: BoxShape.circle),
          ),
          const SizedBox(width: 5),
          Text(
            '$label ($count)',
            style: TextStyle(
              fontSize: 10,
              fontWeight: FontWeight.w600,
              color: color,
            ),
          ),
        ],
      ),
    );
  }

  void _showMarkerDetails(MapMarker marker) {
    showModalBottomSheet(
      context: context,
      backgroundColor: Colors.transparent,
      builder: (context) => Container(
        padding: const EdgeInsets.all(24),
        decoration: const BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
        ),
        child: SingleChildScrollView(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Center(
                child: Container(
                  width: 40,
                  height: 4,
                  decoration: BoxDecoration(
                    color: Colors.grey.shade300,
                    borderRadius: BorderRadius.circular(2),
                  ),
                ),
              ),
              const SizedBox(height: 20),
              Row(
                children: [
                  Container(
                    padding: const EdgeInsets.all(14),
                    decoration: BoxDecoration(
                      color: _getStatusColor(marker.status),
                      borderRadius: BorderRadius.circular(14),
                    ),
                    child: Icon(
                      marker.status == 'normal'
                          ? Icons.water_drop
                          : Icons.warning_rounded,
                      color: Colors.white,
                      size: 28,
                    ),
                  ),
                  const SizedBox(width: 16),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          marker.name,
                          style: const TextStyle(
                            fontSize: 18,
                            fontWeight: FontWeight.bold,
                          ),
                        ),
                        const SizedBox(height: 4),
                        Text(
                          marker.location,
                          style: TextStyle(
                            fontSize: 14,
                            color: Colors.grey.shade600,
                          ),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 24),
              _buildDetailRow(
                Icons.water_drop,
                'ระดับน้ำปัจจุบัน',
                '${(marker.waterLevel * 0.1 + 1.0).toStringAsFixed(1)} เมตร (${marker.waterLevel}%)',
              ),
              _buildDetailRow(
                Icons.arrow_forward,
                'ระดับน้ำที่จุดถัดไป',
                '${(marker.nextLevel * 0.1 + 1.0).toStringAsFixed(1)} เมตร (${marker.nextLevel}%)',
              ),
              _buildDetailRow(
                Icons.info,
                'สถานะ',
                _getStatusText(marker.status),
              ),
              _buildDetailRow(
                Icons.location_on,
                'พิกัด',
                '${marker.position.latitude.toStringAsFixed(4)}, ${marker.position.longitude.toStringAsFixed(4)}',
              ),
              const SizedBox(height: 20),

              // AI Forecast Information
              _buildAIForecastSection(marker),

              const SizedBox(height: 20),
              Row(
                children: [
                  Expanded(
                    child: ElevatedButton.icon(
                      onPressed: () {
                        Navigator.pop(context);
                        _mapController.move(marker.position, 15.0);
                      },
                      style: ElevatedButton.styleFrom(
                        backgroundColor: const Color(0xFF1565C0),
                        padding: const EdgeInsets.symmetric(vertical: 14),
                        shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(12),
                        ),
                      ),
                      icon: const Icon(Icons.zoom_in, color: Colors.white),
                      label: const Text(
                        'ซูมไปที่จุด',
                        style: TextStyle(color: Colors.white),
                      ),
                    ),
                  ),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildDetailRow(IconData icon, String label, String value) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 12),
      child: Row(
        children: [
          Icon(icon, size: 20, color: Colors.grey.shade600),
          const SizedBox(width: 12),
          Text(
            label,
            style: TextStyle(fontSize: 14, color: Colors.grey.shade600),
          ),
          const Spacer(),
          Text(
            value,
            style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w600),
          ),
        ],
      ),
    );
  }

  Color _getStatusColor(String status) {
    switch (status) {
      case 'very_low':
        return const Color(0xFF2196F3);
      case 'low':
        return const Color(0xFF4CAF50);
      case 'moderate':
        return Colors.yellow;
      case 'high':
        return Colors.orange;
      case 'very_high':
        return Colors.red;
      case 'normal':
        return const Color(0xFF4CAF50);
      case 'warning':
        return Colors.yellow;
      case 'critical':
        return Colors.red;
      default:
        return Colors.grey;
    }
  }

  String _getStatusText(String status) {
    switch (status) {
      case 'normal':
        return 'ปกติ';
      case 'warning':
        return 'เฝ้าระวัง';
      case 'critical':
        return 'วิกฤต';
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
        return 'ไม่ทราบ';
    }
  }

  void _refreshMap() {
    setState(() {});
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: const Row(
          children: [
            Icon(Icons.check_circle, color: Colors.white, size: 20),
            SizedBox(width: 10),
            Text('รีเฟรชข้อมูลแผนที่เรียบร้อย'),
          ],
        ),
        backgroundColor: const Color(0xFF4CAF50),
        behavior: SnackBarBehavior.floating,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
        margin: const EdgeInsets.all(16),
        duration: const Duration(seconds: 2),
      ),
    );
  }
}

class _TrianglePainter extends CustomPainter {
  final Color color;

  _TrianglePainter({required this.color});

  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()
      ..color = color
      ..style = PaintingStyle.fill;

    final path = ui.Path()
      ..moveTo(size.width / 2, size.height)
      ..lineTo(0, 0)
      ..lineTo(size.width, 0)
      ..close();

    canvas.drawPath(path, paint);
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}

Widget _buildAIForecastSection(MapMarker marker) {
  // Find the forecast for this marker
  final forecast = mockAIForecast.floodForecasts
      ?.where((f) => f.deviceId == marker.id)
      .firstOrNull;

  if (forecast == null) {
    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: Colors.grey.shade50,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: Colors.grey.shade200),
      ),
      child: Row(
        children: [
          Icon(Icons.info_outline, color: Colors.grey.shade600, size: 20),
          const SizedBox(width: 8),
          Text(
            'ไม่มีข้อมูลการพยากรณ์สำหรับจุดนี้',
            style: TextStyle(color: Colors.grey.shade600, fontSize: 13),
          ),
        ],
      ),
    );
  }

  Color getStatusColor(String status) {
    switch (status) {
      case 'รุนแรงมาก':
        return Colors.red;
      case 'สูง':
        return Colors.orange;
      case 'ปานกลาง':
        return const Color(0xFFFFA000);
      case 'เสี่ยงต่ำ':
        return const Color(0xFF4CAF50);
      default:
        return Colors.grey;
    }
  }

  Widget buildStatusChip({
    required String label,
    required Color color,
    required IconData icon,
  }) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
      decoration: BoxDecoration(
        color: color.withOpacity(0.1),
        borderRadius: BorderRadius.circular(8),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(icon, size: 12, color: color),
          const SizedBox(width: 4),
          Flexible(
            child: Text(
              label,
              style: TextStyle(
                fontSize: 10,
                fontWeight: FontWeight.w600,
                color: color,
              ),
              overflow: TextOverflow.ellipsis,
            ),
          ),
        ],
      ),
    );
  }

  return Container(
    padding: const EdgeInsets.all(14),
    decoration: BoxDecoration(
      gradient: LinearGradient(
        colors: [
          forecast.riskColor.withOpacity(0.05),
          forecast.riskColor.withOpacity(0.1),
        ],
        begin: Alignment.topLeft,
        end: Alignment.bottomRight,
      ),
      borderRadius: BorderRadius.circular(12),
      border: Border.all(color: forecast.riskColor.withOpacity(0.3)),
    ),
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          children: [
            Icon(Icons.psychology, color: forecast.riskColor, size: 20),
            const SizedBox(width: 8),
            Text(
              'AI พยากรณ์การแพร่กระจายน้ำท่วม',
              style: TextStyle(
                fontWeight: FontWeight.bold,
                color: forecast.riskColor,
                fontSize: 14,
              ),
            ),
            const Spacer(),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
              decoration: BoxDecoration(
                color: forecast.riskColor.withOpacity(0.1),
                borderRadius: BorderRadius.circular(8),
              ),
              child: Text(
                '${(forecast.confidence * 100).toInt()}%',
                style: TextStyle(
                  fontSize: 10,
                  fontWeight: FontWeight.w600,
                  color: forecast.riskColor,
                ),
              ),
            ),
          ],
        ),
        const SizedBox(height: 12),

        // Current vs Forecast Status
        Row(
          children: [
            Expanded(
              child: buildStatusChip(
                label: forecast.currentStatus,
                color: getStatusColor(forecast.currentStatus),
                icon: Icons.water_drop,
              ),
            ),
            const SizedBox(width: 8),
            Icon(Icons.arrow_forward, size: 16, color: Colors.grey.shade600),
            const SizedBox(width: 8),
            Expanded(
              child: buildStatusChip(
                label: forecast.forecastStatus,
                color: getStatusColor(forecast.forecastStatus),
                icon: Icons.trending_up,
              ),
            ),
          ],
        ),

        const SizedBox(height: 12),

        // Time to arrival
        Container(
          padding: const EdgeInsets.all(10),
          decoration: BoxDecoration(
            color: forecast.riskColor.withOpacity(0.08),
            borderRadius: BorderRadius.circular(10),
          ),
          child: Row(
            children: [
              Icon(
                forecast.timeToArrival == 'ปัจจุบัน'
                    ? Icons.warning_rounded
                    : Icons.access_time_filled,
                size: 18,
                color: forecast.riskColor,
              ),
              const SizedBox(width: 8),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      forecast.timeToArrival == 'ปัจจุบัน'
                          ? '⚠️ กำลังท่วมอยู่!'
                          : 'คาดว่าน้ำท่วมจะมาถึงใน',
                      style: TextStyle(
                        fontSize: 11,
                        color: Colors.grey.shade600,
                      ),
                    ),
                    Text(
                      forecast.timeToArrival == 'ปัจจุบัน'
                          ? forecast.trendDescription
                          : '${forecast.timeToArrival} (${forecast.arrivalTime})',
                      style: TextStyle(
                        fontSize: 15,
                        fontWeight: FontWeight.bold,
                        color: forecast.riskColor,
                      ),
                    ),
                  ],
                ),
              ),
              if (forecast.waterLevelIncrease > 0)
                Container(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 8,
                    vertical: 4,
                  ),
                  decoration: BoxDecoration(
                    color: Colors.red.shade50,
                    borderRadius: BorderRadius.circular(8),
                  ),
                  child: Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      Icon(
                        Icons.trending_up,
                        size: 14,
                        color: Colors.red.shade600,
                      ),
                      const SizedBox(width: 4),
                      Text(
                        '+${forecast.waterLevelIncrease.toInt()}%',
                        style: TextStyle(
                          fontSize: 11,
                          fontWeight: FontWeight.bold,
                          color: Colors.red.shade600,
                        ),
                      ),
                    ],
                  ),
                ),
            ],
          ),
        ),

        if (forecast.trendDescription.isNotEmpty &&
            forecast.timeToArrival != 'ปัจจุบัน') ...[
          const SizedBox(height: 8),
          Text(
            forecast.trendDescription,
            style: TextStyle(
              fontSize: 11,
              fontStyle: FontStyle.italic,
              color: Colors.grey.shade600,
            ),
          ),
        ],

        // 🎨 สีน้ำที่ AI วิเคราะห์
        const SizedBox(height: 12),
        Container(
          padding: const EdgeInsets.all(8),
          decoration: BoxDecoration(
            color: Colors.grey.shade50,
            borderRadius: BorderRadius.circular(8),
            border: Border.all(color: Colors.grey.shade300),
          ),
          child: Row(
            children: [
              // แสดงสีจริง
              Container(
                width: 20,
                height: 20,
                decoration: BoxDecoration(
                  color: forecast.waterQuality.colorCode,
                  borderRadius: BorderRadius.circular(10),
                  border: Border.all(color: Colors.white, width: 1),
                ),
              ),
              const SizedBox(width: 8),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      forecast.waterQuality.waterColor,
                      style: const TextStyle(
                        fontSize: 12,
                        fontWeight: FontWeight.bold,
                        color: Colors.black,
                      ),
                    ),
                    Text(
                      forecast.waterQuality.safetyLevel,
                      style: TextStyle(
                        fontSize: 10,
                        color: Colors.grey.shade600,
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),

        if (forecast.affectedAreas.isNotEmpty) ...[
          const SizedBox(height: 8),
          Row(
            children: [
              Icon(Icons.location_on, size: 14, color: Colors.grey.shade500),
              const SizedBox(width: 4),
              Expanded(
                child: Text(
                  'พื้นที่ที่ได้รับผลกระทบ: ${forecast.affectedAreas.join(", ")}',
                  style: TextStyle(fontSize: 11, color: Colors.grey.shade600),
                ),
              ),
            ],
          ),
        ],
      ],
    ),
  );
}

class MapMarker {
  final String id;
  final LatLng position;
  final String name;
  final int waterLevel;
  final String status;
  final String location;
  final int nextLevel;

  MapMarker({
    required this.id,
    required this.position,
    required this.name,
    required this.waterLevel,
    required this.status,
    required this.location,
    required this.nextLevel,
  });
}
