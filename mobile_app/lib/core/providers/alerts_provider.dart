import 'package:aqua_smart/config/theme.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

enum AlertSeverity { low, medium, high, critical }

class AlertItem {
  final String id;
  final String title;
  final String message;
  final DateTime timestamp;
  final AlertSeverity severity;
  final bool isActive; // true = active fault, false = past notification

  AlertItem({
    required this.id,
    required this.title,
    required this.message,
    required this.timestamp,
    required this.severity,
    this.isActive = true,
  });
}

class AlertsNotifier extends StateNotifier<List<AlertItem>> {
  AlertsNotifier() : super([]) {
    // Initial dummy data for "Past Alerts"
    state = [
      AlertItem(
        id: 'init-1',
        title: 'WiFi Disconnected',
        message: 'System operated offline for 2 hours.',
        timestamp: DateTime.now().subtract(const Duration(days: 1)),
        severity: AlertSeverity.low,
        isActive: false,
      ),
    ];
  }

  void addAlert(
      {required String title,
      required String message,
      required AlertSeverity severity}) {
    // Prevent duplicate active alerts with same title
    if (state.any((a) => a.title == title && a.isActive)) return;

    final newAlert = AlertItem(
      id: DateTime.now().millisecondsSinceEpoch.toString(),
      title: title,
      message: message,
      timestamp: DateTime.now(),
      severity: severity,
      isActive: true,
    );
    state = [newAlert, ...state];
  }

  void dismissAlert(String id) {
    state = state.map((alert) {
      if (alert.id == id) {
        // Instead of deleting, we might mark as inactive (history)
        // For this app, let's remove it from "Active" view essentially
        return AlertItem(
          id: alert.id,
          title: alert.title,
          message: alert.message,
          timestamp: alert.timestamp,
          severity: alert.severity,
          isActive: false,
        );
      }
      return alert;
    }).toList();
  }

  void clearAll() {
    state = [];
  }
}

final alertsProvider =
    StateNotifierProvider<AlertsNotifier, List<AlertItem>>((ref) {
  return AlertsNotifier();
});

// Helpers
Color getAlertColor(AlertSeverity severity) {
  switch (severity) {
    case AlertSeverity.low:
      return Colors.blue;
    case AlertSeverity.medium:
      return Colors.orange;
    case AlertSeverity.high:
      return Colors.redAccent;
    case AlertSeverity.critical:
      return AppTheme.error;
  }
}

IconData getAlertIcon(AlertSeverity severity) {
  switch (severity) {
    case AlertSeverity.low:
      return Icons.info_outline_rounded;
    case AlertSeverity.medium:
      return Icons.warning_amber_rounded;
    case AlertSeverity.high:
      return Icons.report_problem_rounded;
    case AlertSeverity.critical:
      return Icons.dangerous_rounded;
  }
}
