import 'package:aqua_smart/config/theme.dart';
import 'package:aqua_smart/core/providers/pump_provider.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

class ManualControlScreen extends ConsumerWidget {
  const ManualControlScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final pumpState = ref.watch(pumpProvider);
    final pumpNotifier = ref.read(pumpProvider.notifier);

    return Scaffold(
      backgroundColor: AppTheme.lightBg,
      appBar: AppBar(
        title: const Text('Manual Controls'),
        centerTitle: true,
        backgroundColor: Colors.transparent,
        elevation: 0,
        iconTheme: const IconThemeData(color: Colors.black),
        leading: IconButton(
          icon: const Icon(Icons.arrow_back_ios_new_rounded),
          onPressed: () => Navigator.pop(context),
        ),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24),
        child: Column(
          children: [
            // Master Controls
            Container(
              padding: const EdgeInsets.all(24),
              decoration: AppTheme.glassDecoration(radius: 24).copyWith(
                color: Colors.white,
                gradient: null,
              ),
              child: Column(
                children: [
                  _buildControlRow(
                    context,
                    label: pumpState.isAutoMode && !pumpState.isPumpOn
                        ? 'Pump (Auto-Off)'
                        : 'Main Pump Motor',
                    icon: Icons.water_drop_rounded,
                    value: pumpState.isPumpOn,
                    onChanged: (v) => pumpNotifier.togglePump(),
                    activeColor: AppTheme.primary,
                    isDisabled: pumpState
                        .isAutoMode, // Disable manual toggle if in auto mode? optional. Let's keep it enabled but it might fight auto logic.
                  ),
                  const Divider(height: 32),
                  _buildControlRow(
                    context,
                    label: 'Suction Valve',
                    icon: Icons.build_circle_outlined,
                    value: true, // Mock for now, or add to provider
                    onChanged: (v) {},
                    activeColor: AppTheme.secondary,
                  ),
                  const Divider(height: 32),
                  _buildControlRow(
                    context,
                    label: 'Auto Logic',
                    icon: Icons.smart_toy_rounded,
                    value: pumpState.isAutoMode,
                    onChanged: (v) => pumpNotifier.toggleAutoMode(),
                    activeColor: Colors.purple,
                  ),
                ],
              ),
            ),

            const SizedBox(height: 32),

            // Live Sensors Grid
            const Align(
              alignment: Alignment.centerLeft,
              child: Text(
                'Live Sensors',
                style: TextStyle(
                  fontSize: 18,
                  fontWeight: FontWeight.bold,
                  color: AppTheme.darkSurface,
                ),
              ),
            ),
            const SizedBox(height: 16),

            GridView.count(
              shrinkWrap: true,
              physics: const NeverScrollableScrollPhysics(),
              crossAxisCount: 2,
              mainAxisSpacing: 16,
              crossAxisSpacing: 16,
              childAspectRatio: 1.4,
              children: [
                _SensorCard(
                  title: 'Motor Current',
                  value: '${pumpState.currentAmps.toStringAsFixed(1)} A',
                  unit: pumpState.isPumpOn ? 'Running' : 'Idle',
                  icon: Icons.electric_meter_rounded,
                  color: Colors.orange,
                ),
                _SensorCard(
                  title: 'Flow Rate',
                  value: '${pumpState.flowRate.toInt()} LPM',
                  unit: pumpState.flowRate > 0 ? 'Flowing' : 'No Flow',
                  icon: Icons.waves_rounded,
                  color: Colors.blue,
                ),
                const _SensorCard(
                  title: 'Suction',
                  value: 'Stable',
                  unit: 'Pressure OK',
                  icon: Icons.compress_rounded,
                  color: Colors.teal,
                ),
                _SensorCard(
                  title: 'Voltage',
                  value: '${pumpState.voltage.toInt()} V',
                  unit: 'Phase OK',
                  icon: Icons.bolt_rounded,
                  color: Colors.amber,
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildControlRow(
    BuildContext context, {
    required String label,
    required IconData icon,
    required bool value,
    required ValueChanged<bool> onChanged,
    required Color activeColor,
    bool isDisabled = false,
  }) {
    return Row(
      children: [
        Container(
          padding: const EdgeInsets.all(12),
          decoration: BoxDecoration(
            color: isDisabled ? Colors.grey[200] : activeColor.withOpacity(0.1),
            borderRadius: BorderRadius.circular(12),
          ),
          child: Icon(icon,
              color: isDisabled ? Colors.grey : activeColor, size: 28),
        ),
        const SizedBox(width: 16),
        Expanded(
          child: Text(
            label,
            style: TextStyle(
              fontSize: 16,
              fontWeight: FontWeight.w600,
              color: isDisabled ? Colors.grey : AppTheme.darkSurface,
            ),
          ),
        ),
        Switch.adaptive(
          value: value,
          onChanged: onChanged,
          activeColor: activeColor,
        ),
      ],
    );
  }
}

class _SensorCard extends StatelessWidget {
  final String title;
  final String value;
  final String unit;
  final IconData icon;
  final Color color;

  const _SensorCard({
    required this.title,
    required this.value,
    required this.unit,
    required this.icon,
    required this.color,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: Colors.grey.withOpacity(0.05)),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withOpacity(0.03),
            blurRadius: 10,
            offset: const Offset(0, 4),
          ),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Icon(icon, color: color, size: 24),
              // Tiny status dot
              Container(
                width: 8,
                height: 8,
                decoration: BoxDecoration(
                  color: color,
                  shape: BoxShape.circle,
                ),
              )
            ],
          ),
          Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                value,
                style: const TextStyle(
                  fontSize: 20,
                  fontWeight: FontWeight.bold,
                  color: AppTheme.darkSurface,
                ),
              ),
              Text(
                '$title • $unit',
                style: const TextStyle(
                  fontSize: 11,
                  color: AppTheme.subtext,
                  fontWeight: FontWeight.w500,
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }
}
