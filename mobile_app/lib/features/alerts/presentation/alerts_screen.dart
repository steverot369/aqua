import 'package:aqua_smart/config/theme.dart';
import 'package:aqua_smart/core/providers/alerts_provider.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:intl/intl.dart';

class AlertsScreen extends ConsumerWidget {
  const AlertsScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final alerts = ref.watch(alertsProvider);
    final notifier = ref.read(alertsProvider.notifier);

    // Split into Active and Past (for this demo, simulated by isActive field)
    final activeAlerts = alerts.where((a) => a.isActive).toList();
    final pastAlerts = alerts.where((a) => !a.isActive).toList();

    return Scaffold(
      backgroundColor: AppTheme.lightBg,
      appBar: AppBar(
        title: const Text('System Alerts'),
        centerTitle: true,
        iconTheme: const IconThemeData(color: Colors.black),
        leading: IconButton(
          icon: const Icon(Icons.arrow_back_ios_new_rounded),
          onPressed: () => Navigator.pop(context),
        ),
        actions: [
          if (activeAlerts.isNotEmpty)
            IconButton(
              icon: const Icon(Icons.done_all_rounded, color: AppTheme.primary),
              onPressed: () => notifier.clearAll(),
              tooltip: 'Clear All',
            ),
        ],
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            if (activeAlerts.isEmpty && pastAlerts.isEmpty)
              Padding(
                padding: const EdgeInsets.only(top: 100),
                child: Center(
                  child: Column(
                    children: [
                      Icon(Icons.check_circle_outline_rounded,
                          size: 80, color: Colors.green.withOpacity(0.3)),
                      const SizedBox(height: 16),
                      Text(
                        'All Systems Normal',
                        style: TextStyle(
                            fontSize: 18,
                            fontWeight: FontWeight.bold,
                            color: Colors.grey[600]),
                      ),
                      Text(
                        'No active alerts',
                        style: TextStyle(color: Colors.grey[500]),
                      ),
                    ],
                  ),
                ),
              ),

            // Active Alerts Section
            if (activeAlerts.isNotEmpty) ...[
              const Text(
                'Active Alerts',
                style: TextStyle(
                  fontSize: 18,
                  fontWeight: FontWeight.bold,
                  color: AppTheme.darkSurface,
                ),
              ),
              const SizedBox(height: 16),
              ...activeAlerts.map((alert) => _AlertCard(
                    alert: alert,
                    onDismiss: () => notifier.dismissAlert(alert.id),
                  )),
              const SizedBox(height: 32),
            ],

            // Past Alerts Section
            if (pastAlerts.isNotEmpty) ...[
              Text(
                'Past Notifications',
                style: TextStyle(
                  fontSize: 16,
                  fontWeight: FontWeight.bold,
                  color: Colors.grey[600],
                ),
              ),
              const SizedBox(height: 16),
              ...pastAlerts.map((alert) => _AlertCard(
                    alert: alert,
                    onDismiss: () => notifier.dismissAlert(alert.id),
                  )),
            ],
          ],
        ),
      ),
    );
  }
}

class _AlertCard extends StatelessWidget {
  final AlertItem alert;
  final VoidCallback onDismiss;

  const _AlertCard({
    required this.alert,
    required this.onDismiss,
  });

  @override
  Widget build(BuildContext context) {
    final color = getAlertColor(alert.severity);
    final icon = getAlertIcon(alert.severity);
    final timeStr = DateFormat('h:mm a').format(alert.timestamp);

    return Dismissible(
      key: Key(alert.id),
      onDismissed: (_) => onDismiss(),
      direction: DismissDirection.endToStart,
      background: Container(
        alignment: Alignment.centerRight,
        padding: const EdgeInsets.only(right: 20),
        decoration: BoxDecoration(
          color: Colors.red[100],
          borderRadius: BorderRadius.circular(20),
        ),
        child: Icon(Icons.delete_outline_rounded, color: Colors.red[400]),
      ),
      child: Container(
        margin: const EdgeInsets.only(bottom: 16),
        padding: const EdgeInsets.all(20),
        decoration: BoxDecoration(
          color: alert.isActive
              ? (alert.severity == AlertSeverity.critical
                  ? AppTheme.error.withOpacity(0.05)
                  : Colors.white)
              : Colors.white.withOpacity(0.6), // Dimmed for past
          borderRadius: BorderRadius.circular(20),
          border: Border.all(
            color: alert.isActive && alert.severity == AlertSeverity.critical
                ? AppTheme.error.withOpacity(0.3)
                : Colors.transparent,
          ),
          boxShadow: [
            BoxShadow(
              color: Colors.black.withOpacity(0.04),
              blurRadius: 15,
              offset: const Offset(0, 5),
            ),
          ],
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Icon(
                  icon,
                  color: alert.isActive ? color : Colors.grey,
                  size: 24,
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Text(
                    alert.title,
                    style: TextStyle(
                      fontWeight: FontWeight.bold,
                      fontSize: 16,
                      color: alert.isActive
                          ? AppTheme.darkSurface
                          : AppTheme.subtext,
                    ),
                  ),
                ),
                Text(
                  timeStr,
                  style: TextStyle(
                    fontSize: 12,
                    color: Colors.grey[400],
                    fontWeight: FontWeight.w500,
                  ),
                ),
              ],
            ),
            const SizedBox(height: 12),
            Text(
              alert.message,
              style: TextStyle(
                color: alert.isActive ? Colors.grey[700] : Colors.grey[400],
                height: 1.4,
              ),
            ),
          ],
        ),
      ),
    );
  }
}
