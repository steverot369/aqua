import 'package:aqua_smart/config/theme.dart';
import '../../services/api_service.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

enum LogType { info, warning, error, success }

class LogEntry {
  final String id;
  final String title;
  final String message;
  final DateTime timestamp;
  final LogType type;

  LogEntry({
    required this.id,
    required this.title,
    required this.message,
    required this.timestamp,
    required this.type,
  });
}

class HistoryNotifier extends StateNotifier<List<LogEntry>> {
  final _api = ApiService();

  HistoryNotifier() : super([]) {
    // Auto-fetch on init
    refreshLogs();
  }

  Future<void> refreshLogs() async {
    try {
      final devices = await _api.getDevices();
      if (devices.isEmpty) return;
      final deviceId = devices.first['device_id'];

      final logs = await _api.getDeviceLogs(deviceId);
      print('📜 Logs Received: $logs');

      state = logs.map((log) {
        // Map Backend Log -> Frontend Model
        // Backend: { tank_level, flow_rate, pump_status, timestamp }
        return LogEntry(
          id: log['id'].toString(),
          title: 'Status Update',
          message: 'Pump: ${log['pump_status']}, Tank: ${log['tank_level']}',
          timestamp: DateTime.parse(log['timestamp']).toLocal(),
          type: _determineType(log),
        );
      }).toList();
    } catch (e) {
      print('History Fetch Error: $e');
    }
  }

  LogType _determineType(Map<String, dynamic> log) {
    if (log['pump_status'] == 'on') return LogType.success;
    if (log['tank_level'] == 'empty') return LogType.warning;
    return LogType.info;
  }

  void addLog(
      {required String title, required String message, required LogType type}) {
    // Local add (optional, for immediate feedback if needed)
  }
}

final historyProvider =
    StateNotifierProvider<HistoryNotifier, List<LogEntry>>((ref) {
  return HistoryNotifier();
});

// Helper to map LogType to Color
Color getLogColor(LogType type) {
  switch (type) {
    case LogType.info:
      return Colors.blue;
    case LogType.warning:
      return Colors.orange;
    case LogType.error:
      return AppTheme.error;
    case LogType.success:
      return AppTheme.success;
  }
}

// Helper to map LogType to Icon
IconData getLogIcon(LogType type) {
  switch (type) {
    case LogType.info:
      return Icons.info_outline_rounded;
    case LogType.warning:
      return Icons.warning_amber_rounded;
    case LogType.error:
      return Icons.error_outline_rounded;
    case LogType.success:
      return Icons.check_circle_outline_rounded;
  }
}
