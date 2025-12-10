import 'package:flutter_riverpod/flutter_riverpod.dart';

class SettingsState {
  final double dryRunDelay; // Seconds
  final double overloadAmps; // Amps
  final String wifiSSID;
  final bool notificationsEnabled;

  const SettingsState({
    this.dryRunDelay = 30.0,
    this.overloadAmps = 7.5,
    this.wifiSSID = 'Home_Network_5G',
    this.notificationsEnabled = true,
  });

  SettingsState copyWith({
    double? dryRunDelay,
    double? overloadAmps,
    String? wifiSSID,
    bool? notificationsEnabled,
  }) {
    return SettingsState(
      dryRunDelay: dryRunDelay ?? this.dryRunDelay,
      overloadAmps: overloadAmps ?? this.overloadAmps,
      wifiSSID: wifiSSID ?? this.wifiSSID,
      notificationsEnabled: notificationsEnabled ?? this.notificationsEnabled,
    );
  }
}

class SettingsNotifier extends StateNotifier<SettingsState> {
  SettingsNotifier() : super(const SettingsState());

  void updateDryRunDelay(double val) {
    state = state.copyWith(dryRunDelay: val);
  }

  void updateOverloadAmps(double val) {
    state = state.copyWith(overloadAmps: val);
  }

  void updateWifiSSID(String ssid) {
    state = state.copyWith(wifiSSID: ssid);
  }

  void toggleNotifications(bool val) {
    state = state.copyWith(notificationsEnabled: val);
  }
}

final settingsProvider =
    StateNotifierProvider<SettingsNotifier, SettingsState>((ref) {
  return SettingsNotifier();
});
