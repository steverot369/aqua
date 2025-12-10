import 'package:aqua_smart/config/theme.dart';
import 'package:aqua_smart/core/providers/settings_provider.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

class DeviceSettingsScreen extends ConsumerStatefulWidget {
  const DeviceSettingsScreen({super.key});

  @override
  ConsumerState<DeviceSettingsScreen> createState() =>
      _DeviceSettingsScreenState();
}

class _DeviceSettingsScreenState extends ConsumerState<DeviceSettingsScreen> {
  @override
  Widget build(BuildContext context) {
    final settings = ref.watch(settingsProvider);
    final notifier = ref.read(settingsProvider.notifier);

    return Scaffold(
      backgroundColor: AppTheme.lightBg,
      appBar: AppBar(
        title: const Text('Device Settings'),
        iconTheme: const IconThemeData(color: Colors.black),
        leading: IconButton(
          icon: const Icon(Icons.arrow_back_ios_new_rounded),
          onPressed: () => Navigator.pop(context),
        ),
        actions: [
          IconButton(
            icon: Icon(
              settings.notificationsEnabled
                  ? Icons.notifications_active
                  : Icons.notifications_off,
              color: settings.notificationsEnabled
                  ? AppTheme.primary
                  : AppTheme.subtext,
            ),
            onPressed: () =>
                notifier.toggleNotifications(!settings.notificationsEnabled),
          )
        ],
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Device Info Card
            Container(
              padding: const EdgeInsets.all(24),
              decoration: AppTheme.glassDecoration(radius: 20).copyWith(
                color: AppTheme.primary.withOpacity(0.05),
              ),
              width: double.infinity,
              child: Column(
                children: [
                  const Icon(Icons.router_rounded,
                      size: 48, color: AppTheme.primary),
                  const SizedBox(height: 16),
                  Text(
                    settings.wifiSSID,
                    style: const TextStyle(
                      fontSize: 20,
                      fontWeight: FontWeight.bold,
                      color: AppTheme.primaryDark,
                    ),
                  ),
                  const Text(
                    'ID: 7GHASG7232',
                    style: TextStyle(
                      color: AppTheme.subtext,
                      fontWeight: FontWeight.w500,
                    ),
                  ),
                  const SizedBox(height: 16),
                  OutlinedButton.icon(
                    onPressed: () {
                      // Mocking WiFi change
                      notifier.updateWifiSSID('AQUA_OFFICE_NET');
                      ScaffoldMessenger.of(context).showSnackBar(
                        const SnackBar(content: Text('WiFi Network Updated')),
                      );
                    },
                    icon: const Icon(Icons.wifi_rounded),
                    label: const Text('Configure WiFi'),
                    style: OutlinedButton.styleFrom(
                      foregroundColor: AppTheme.primary,
                      side: const BorderSide(color: AppTheme.primary),
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(12),
                      ),
                    ),
                  )
                ],
              ),
            ),

            const SizedBox(height: 32),

            const Text(
              'Safety Limits',
              style: TextStyle(
                fontSize: 18,
                fontWeight: FontWeight.bold,
                color: AppTheme.darkSurface,
              ),
            ),
            const SizedBox(height: 20),

            // Overload Slider
            _buildSliderCard(
              title: 'Overload Protection',
              value: settings.overloadAmps,
              min: 1.0,
              max: 10.0,
              unit: 'Amps',
              icon: Icons.flash_on_rounded,
              color: Colors.red,
              onChanged: (v) => notifier.updateOverloadAmps(v),
            ),

            const SizedBox(height: 16),

            // Dry Run Slider
            _buildSliderCard(
              title: 'Dry Run Delay',
              value: settings.dryRunDelay,
              min: 5,
              max: 60,
              unit: 'sec',
              icon: Icons.timer_rounded,
              color: Colors.orange,
              onChanged: (v) => notifier.updateDryRunDelay(v),
            ),

            const SizedBox(height: 48),

            // Reset Button
            SizedBox(
              width: double.infinity,
              child: TextButton(
                onPressed: () {
                  ScaffoldMessenger.of(context).showSnackBar(
                    const SnackBar(
                        content: Text('Reset command sent to device')),
                  );
                },
                style: TextButton.styleFrom(
                  foregroundColor: Colors.red,
                  padding: const EdgeInsets.symmetric(vertical: 20),
                  backgroundColor: Colors.red.withOpacity(0.1),
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(16),
                  ),
                ),
                child: const Text(
                  'Reset Device to Factory',
                  style: TextStyle(fontWeight: FontWeight.bold),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildSliderCard({
    required String title,
    required double value,
    required double min,
    required double max,
    required String unit,
    required IconData icon,
    required Color color,
    required ValueChanged<double> onChanged,
  }) {
    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(20),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withOpacity(0.03),
            blurRadius: 10,
            offset: const Offset(0, 4),
          ),
        ],
      ),
      child: Column(
        children: [
          Row(
            children: [
              Container(
                padding: const EdgeInsets.all(8),
                decoration: BoxDecoration(
                  color: color.withOpacity(0.1),
                  shape: BoxShape.circle,
                ),
                child: Icon(icon, color: color, size: 24),
              ),
              const SizedBox(width: 16),
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    title,
                    style: const TextStyle(
                      fontWeight: FontWeight.bold,
                      fontSize: 16,
                    ),
                  ),
                  Text(
                    '${value.toStringAsFixed(1)} $unit',
                    style: TextStyle(
                      fontWeight: FontWeight.bold,
                      color: color,
                    ),
                  ),
                ],
              ),
            ],
          ),
          const SizedBox(height: 16),
          Slider(
            value: value,
            min: min,
            max: max,
            activeColor: color,
            label: value.toStringAsFixed(1),
            onChanged: onChanged,
          ),
        ],
      ),
    );
  }
}
