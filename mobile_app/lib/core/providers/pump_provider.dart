import 'dart:async';

import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../services/api_service.dart';

// --- State Class ---
class PumpState {
  final bool isPumpOn;
  final bool isAutoMode;
  final double tankLevel; // 0.0 to 1.0
  final bool isDryRun;
  final bool isOverload;
  final bool isPhaseError;
  final List<bool> phases; // [R, Y, B] true = OK

  // New Sensor Data
  final double flowRate;
  final double currentAmps;
  final double voltage;

  const PumpState({
    this.isPumpOn = false,
    this.isAutoMode = true,
    this.tankLevel = 0.5,
    this.isDryRun = false,
    this.isOverload = false,
    this.isPhaseError = false,
    this.phases = const [true, true, true],
    this.flowRate = 0.0,
    this.currentAmps = 0.0,
    this.voltage = 230.0,
  });

  PumpState copyWith({
    bool? isPumpOn,
    bool? isAutoMode,
    double? tankLevel,
    bool? isDryRun,
    bool? isOverload,
    bool? isPhaseError,
    List<bool>? phases,
    double? flowRate,
    double? currentAmps,
    double? voltage,
  }) {
    return PumpState(
      isPumpOn: isPumpOn ?? this.isPumpOn,
      isAutoMode: isAutoMode ?? this.isAutoMode,
      tankLevel: tankLevel ?? this.tankLevel,
      isDryRun: isDryRun ?? this.isDryRun,
      isOverload: isOverload ?? this.isOverload,
      isPhaseError: isPhaseError ?? this.isPhaseError,
      phases: phases ?? this.phases,
      flowRate: flowRate ?? this.flowRate,
      currentAmps: currentAmps ?? this.currentAmps,
      voltage: voltage ?? this.voltage,
    );
  }
}

// --- Notifier ---
class PumpNotifier extends StateNotifier<PumpState> {
  final _api = ApiService();
  Timer? _pollingTimer;
  String? _deviceId; // We will lock onto the first device found

  PumpNotifier() : super(const PumpState()) {
    _startPolling();
  }

  void _startPolling() {
    _pollingTimer = Timer.periodic(const Duration(seconds: 2), (timer) async {
      try {
        await _fetchStatus();
      } catch (e) {
        // Silently fail on polling errors or set an error state
        print('Polling Error: \$e');
      }
    });
  }

  Future<void> _fetchStatus() async {
    try {
      final devices = await _api.getDevices();
      if (devices.isEmpty) return;

      // For MVP, just grab the first device
      // In real app, user selects device
      final device = devices.first;
      _deviceId = device['device_id']; // Store for control commands

      // Map Backend Data -> Frontend State
      final String statusStr = device['pump_status'] ?? 'off';
      final String tankStr = device['tank_level'] ?? 'mid';
      final int flow = device['flow_rate'] ?? 0;
      final bool isPumpOn = statusStr == 'on';

      double level = 0.5;
      if (tankStr == 'empty') level = 0.1;
      if (tankStr == 'low') level = 0.3;
      if (tankStr == 'mid') level = 0.5;
      if (tankStr == 'high') level = 0.8;
      if (tankStr == 'full') level = 1.0;

      // Update State
      state = state.copyWith(
        isPumpOn: isPumpOn,
        tankLevel: level,
        flowRate: flow.toDouble(),
        // Mocking electricals for now as DB doesn't have them yet
        currentAmps: isPumpOn ? 4.5 : 0.0,
        voltage: 230.0,
      );
    } catch (e) {
      print('Fetch Error: \$e');
    }
  }

  Future<void> togglePump() async {
    print('Attempting to toggle pump. DeviceID: $_deviceId');
    if (_deviceId == null) {
      print('❌ Device ID is NULL! Cannot control.');
      return;
    }

    final action = state.isPumpOn ? 'pump_off' : 'pump_on';

    // Optimistic Update
    state = state.copyWith(isPumpOn: !state.isPumpOn);

    try {
      await _api.controlDevice(_deviceId!, action);
    } catch (e) {
      // Revert if failed
      state = state.copyWith(isPumpOn: !state.isPumpOn);
      print('Control Error: \$e');
    }
  }

  void toggleAutoMode() {
    // Local logic for now, ideally this moves to backend schedule
    state = state.copyWith(isAutoMode: !state.isAutoMode);
  }

  void setLevel(double val) {
    // Debug only
    state = state.copyWith(tankLevel: val);
  }

  @override
  void dispose() {
    _pollingTimer?.cancel();
    super.dispose();
  }
}

// --- Providers ---
final pumpProvider = StateNotifierProvider<PumpNotifier, PumpState>((ref) {
  return PumpNotifier();
});
