import 'package:aqua_smart/config/routes.dart';
import 'package:aqua_smart/config/theme.dart';
import 'package:aqua_smart/core/providers/history_provider.dart';
import 'package:aqua_smart/core/providers/pump_provider.dart';
import 'package:aqua_smart/core/providers/alerts_provider.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

void main() {
  runApp(const ProviderScope(child: AquaSmartApp()));
}

class AquaSmartApp extends ConsumerWidget {
  const AquaSmartApp({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final router = ref.watch(routerProvider);

    return _SystemEventObserver(
      child: MaterialApp.router(
        title: 'AquaSmart',
        debugShowCheckedModeBanner: false,
        theme: AppTheme.lightTheme,
        darkTheme: AppTheme.darkTheme,
        themeMode: ThemeMode.system,
        routerConfig: router,
      ),
    );
  }
}

class _SystemEventObserver extends ConsumerStatefulWidget {
  final Widget child;
  const _SystemEventObserver({required this.child});

  @override
  ConsumerState<_SystemEventObserver> createState() =>
      _SystemEventObserverState();
}

class _SystemEventObserverState extends ConsumerState<_SystemEventObserver> {
  @override
  Widget build(BuildContext context) {
    // Listen to Pump State Changes for Logging
    ref.listen<PumpState>(pumpProvider, (previous, next) {
      final history = ref.read(historyProvider.notifier);
      final alerts = ref.read(alertsProvider.notifier);

      // 1. Pump Toggle (History Log)
      if (previous?.isPumpOn != next.isPumpOn) {
        if (next.isPumpOn) {
          history.addLog(
            title: 'Pump Started',
            message:
                next.isAutoMode ? 'Triggered by Auto-Logic' : 'Manual Override',
            type: LogType.success,
          );
        } else {
          history.addLog(
            title: 'Pump Stopped',
            message: 'System Idle',
            type: LogType.info,
          );
        }
      }

      // 2. Phase Error (Critical Alert)
      if (previous?.isPhaseError != next.isPhaseError && next.isPhaseError) {
        // Create Critical Alert
        alerts.addAlert(
          title: 'Phase Failure Detected',
          message:
              'Motor halted due to missing phase. Check input supply immediately.',
          severity: AlertSeverity.critical,
        );

        // Also Log to History
        history.addLog(
          title: 'Phase Failure Detected',
          message: 'Motor halted for safety.',
          type: LogType.error,
        );
      }

      // 3. Dry Run (Warning Alert)
      if (previous?.isDryRun != next.isDryRun && next.isDryRun) {
        alerts.addAlert(
          title: 'Dry Run Warning',
          message: 'Pump running dry. Auto-stop triggered.',
          severity: AlertSeverity.high,
        );
      }
    });

    return widget.child;
  }
}
