import 'package:aqua_smart/config/theme.dart';
import 'package:aqua_smart/core/providers/schedule_provider.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

class ScheduleScreen extends ConsumerStatefulWidget {
  const ScheduleScreen({super.key});

  @override
  ConsumerState<ScheduleScreen> createState() => _ScheduleScreenState();
}

class _ScheduleScreenState extends ConsumerState<ScheduleScreen> {
  @override
  Widget build(BuildContext context) {
    final schedule = ref.watch(scheduleProvider);
    final notifier = ref.read(scheduleProvider.notifier);

    return Scaffold(
      backgroundColor: AppTheme.lightBg,
      appBar: AppBar(
        title: const Text('Automation Schedule'),
        iconTheme: const IconThemeData(color: Colors.black),
        leading: IconButton(
          icon: const Icon(Icons.arrow_back_ios_new_rounded),
          onPressed: () => Navigator.pop(context),
        ),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Morning Schedule
            _buildTimeCard(
              context,
              title: 'Morning Run',
              startTime: schedule.morningStart,
              endTime: schedule.morningEnd,
              isEnabled: schedule.isMorningEnabled,
              icon: Icons.wb_sunny_rounded,
              color: Colors.orange,
              onTap: () => _pickTimeRange(context, true),
              onToggle: (val) => notifier.toggleMorning(val),
            ),

            const SizedBox(height: 20),

            // Evening Schedule
            _buildTimeCard(
              context,
              title: 'Evening Run',
              startTime: schedule.eveningStart,
              endTime: schedule.eveningEnd,
              isEnabled: schedule.isEveningEnabled,
              icon: Icons.nights_stay_rounded,
              color: Colors.indigo,
              onTap: () => _pickTimeRange(context, false),
              onToggle: (val) => notifier.toggleEvening(val),
            ),

            const SizedBox(height: 32),

            const Text(
              'Active Days',
              style: TextStyle(
                fontSize: 18,
                fontWeight: FontWeight.bold,
                color: AppTheme.darkSurface,
              ),
            ),
            const SizedBox(height: 16),

            // Day Selector
            Container(
              padding: const EdgeInsets.all(16),
              decoration: AppTheme.glassDecoration(radius: 20).copyWith(
                color: Colors.white,
                gradient: null,
              ),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: List.generate(7, (index) {
                  final isSelected = schedule.selectedDays[index];
                  return GestureDetector(
                    onTap: () => notifier.toggleDay(index),
                    child: AnimatedContainer(
                      duration: const Duration(milliseconds: 200),
                      width: 36,
                      height: 36,
                      alignment: Alignment.center,
                      decoration: BoxDecoration(
                        color:
                            isSelected ? AppTheme.primary : Colors.transparent,
                        borderRadius: BorderRadius.circular(10),
                        border: Border.all(
                          color: isSelected
                              ? AppTheme.primary
                              : AppTheme.subtext.withOpacity(0.3),
                        ),
                      ),
                      child: Text(
                        ['M', 'T', 'W', 'T', 'F', 'S', 'S'][index],
                        style: TextStyle(
                          fontWeight: FontWeight.bold,
                          color: isSelected ? Colors.white : AppTheme.subtext,
                        ),
                      ),
                    ),
                  );
                }),
              ),
            ),

            const SizedBox(height: 32),

            // Auto Stop Toggle
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 12),
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(16),
                border: Border.all(color: AppTheme.subtext.withOpacity(0.3)),
              ),
              child: Row(
                children: [
                  Container(
                    padding: const EdgeInsets.all(10),
                    decoration: BoxDecoration(
                      color: AppTheme.success.withOpacity(0.1),
                      borderRadius: BorderRadius.circular(10),
                    ),
                    child: const Icon(Icons.water_damage_rounded,
                        color: AppTheme.success),
                  ),
                  const SizedBox(width: 16),
                  const Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          'Auto-Stop on Full',
                          style: TextStyle(
                            fontWeight: FontWeight.bold,
                            fontSize: 16,
                          ),
                        ),
                        Text(
                          'Pump stops when tank is 100%',
                          style:
                              TextStyle(fontSize: 12, color: AppTheme.subtext),
                        ),
                      ],
                    ),
                  ),
                  Checkbox(
                    value: schedule.autoStopOnFull,
                    activeColor: AppTheme.primary,
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(4),
                    ),
                    onChanged: (v) => notifier.toggleAutoStop(v!),
                  )
                ],
              ),
            ),

            const SizedBox(height: 40),

            // Save Button
            SizedBox(
              width: double.infinity,
              child: ElevatedButton(
                onPressed: () {
                  ScaffoldMessenger.of(context).showSnackBar(
                    const SnackBar(
                        content: Text('Schedule Saved Successfully!')),
                  );
                  Navigator.pop(context);
                },
                style: ElevatedButton.styleFrom(
                  backgroundColor: AppTheme.primary,
                  foregroundColor: Colors.white,
                  padding: const EdgeInsets.symmetric(vertical: 16),
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(16),
                  ),
                  elevation: 5,
                  shadowColor: AppTheme.primary.withOpacity(0.4),
                ),
                child: const Text(
                  'Save Schedule',
                  style: TextStyle(
                    fontSize: 18,
                    fontWeight: FontWeight.bold,
                  ),
                ),
              ),
            )
          ],
        ),
      ),
    );
  }

  Widget _buildTimeCard(
    BuildContext context, {
    required String title,
    required TimeOfDay startTime,
    required TimeOfDay endTime,
    required bool isEnabled,
    required IconData icon,
    required Color color,
    required VoidCallback onTap,
    required ValueChanged<bool> onToggle,
  }) {
    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(24),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withOpacity(0.04),
            blurRadius: 15,
            offset: const Offset(0, 5),
          ),
        ],
      ),
      child: Column(
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Row(
                children: [
                  Container(
                    padding: const EdgeInsets.all(12),
                    decoration: BoxDecoration(
                      color: color.withOpacity(0.1),
                      shape: BoxShape.circle,
                    ),
                    child: Icon(icon, color: color, size: 28),
                  ),
                  const SizedBox(width: 16),
                  Text(
                    title,
                    style: TextStyle(
                      fontSize: 16,
                      fontWeight: FontWeight.bold,
                      color:
                          isEnabled ? AppTheme.darkSurface : AppTheme.subtext,
                    ),
                  ),
                ],
              ),
              Switch.adaptive(
                value: isEnabled,
                onChanged: onToggle,
                activeColor: color,
              )
            ],
          ),
          if (isEnabled) ...[
            const Padding(
              padding: EdgeInsets.symmetric(vertical: 16),
              child: Divider(height: 1),
            ),
            GestureDetector(
              onTap: onTap,
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text(
                        'START',
                        style: TextStyle(
                          fontSize: 12,
                          color: AppTheme.subtext,
                          fontWeight: FontWeight.bold,
                          letterSpacing: 1,
                        ),
                      ),
                      Text(
                        startTime.format(context),
                        style: const TextStyle(
                          fontSize: 20,
                          fontWeight: FontWeight.bold,
                          color: AppTheme.darkSurface,
                        ),
                      ),
                    ],
                  ),
                  Icon(Icons.arrow_forward_rounded, color: Colors.grey[300]),
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.end,
                    children: [
                      const Text(
                        'END',
                        style: TextStyle(
                          fontSize: 12,
                          color: AppTheme.subtext,
                          fontWeight: FontWeight.bold,
                          letterSpacing: 1,
                        ),
                      ),
                      Text(
                        endTime.format(context),
                        style: const TextStyle(
                          fontSize: 20,
                          fontWeight: FontWeight.bold,
                          color: AppTheme.darkSurface,
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            )
          ]
        ],
      ),
    );
  }

  Future<void> _pickTimeRange(BuildContext context, bool isMorning) async {
    final notifier = ref.read(scheduleProvider.notifier);
    final currentStart = isMorning
        ? ref.read(scheduleProvider).morningStart
        : ref.read(scheduleProvider).eveningStart;

    // Pick Start
    final TimeOfDay? start = await showTimePicker(
      context: context,
      initialTime: currentStart,
      helpText: 'Select Start Time',
    );
    if (start == null) return;

    if (!mounted) return;

    // Pick End
    final TimeOfDay? end = await showTimePicker(
      context: context,
      initialTime: TimeOfDay(hour: start.hour + 1, minute: start.minute),
      helpText: 'Select End Time',
    );
    if (end == null) return;

    if (isMorning) {
      notifier.updateMorningTime(start, end);
    } else {
      notifier.updateEveningTime(start, end);
    }
  }
}
