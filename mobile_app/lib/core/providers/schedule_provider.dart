import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

class ScheduleState {
  final TimeOfDay morningStart;
  final TimeOfDay morningEnd;
  final bool isMorningEnabled;

  final TimeOfDay eveningStart;
  final TimeOfDay eveningEnd;
  final bool isEveningEnabled;

  final List<bool> selectedDays; // Mon-Sun
  final bool autoStopOnFull;

  const ScheduleState({
    this.morningStart = const TimeOfDay(hour: 6, minute: 0),
    this.morningEnd = const TimeOfDay(hour: 7, minute: 0),
    this.isMorningEnabled = true,
    this.eveningStart = const TimeOfDay(hour: 18, minute: 0),
    this.eveningEnd = const TimeOfDay(hour: 19, minute: 0),
    this.isEveningEnabled = false,
    this.selectedDays = const [true, true, true, true, true, true, true],
    this.autoStopOnFull = true,
  });

  ScheduleState copyWith({
    TimeOfDay? morningStart,
    TimeOfDay? morningEnd,
    bool? isMorningEnabled,
    TimeOfDay? eveningStart,
    TimeOfDay? eveningEnd,
    bool? isEveningEnabled,
    List<bool>? selectedDays,
    bool? autoStopOnFull,
  }) {
    return ScheduleState(
      morningStart: morningStart ?? this.morningStart,
      morningEnd: morningEnd ?? this.morningEnd,
      isMorningEnabled: isMorningEnabled ?? this.isMorningEnabled,
      eveningStart: eveningStart ?? this.eveningStart,
      eveningEnd: eveningEnd ?? this.eveningEnd,
      isEveningEnabled: isEveningEnabled ?? this.isEveningEnabled,
      selectedDays: selectedDays ?? this.selectedDays,
      autoStopOnFull: autoStopOnFull ?? this.autoStopOnFull,
    );
  }
}

class ScheduleNotifier extends StateNotifier<ScheduleState> {
  ScheduleNotifier() : super(const ScheduleState());

  void updateMorningTime(TimeOfDay start, TimeOfDay end) {
    state = state.copyWith(morningStart: start, morningEnd: end);
  }

  void toggleMorning(bool val) {
    state = state.copyWith(isMorningEnabled: val);
  }

  void updateEveningTime(TimeOfDay start, TimeOfDay end) {
    state = state.copyWith(eveningStart: start, eveningEnd: end);
  }

  void toggleEvening(bool val) {
    state = state.copyWith(isEveningEnabled: val);
  }

  void toggleDay(int index) {
    // index 0 = Mon, 6 = Sun
    final newDays = List<bool>.from(state.selectedDays);
    newDays[index] = !newDays[index];
    state = state.copyWith(selectedDays: newDays);
  }

  void toggleAutoStop(bool val) {
    state = state.copyWith(autoStopOnFull: val);
  }
}

final scheduleProvider =
    StateNotifierProvider<ScheduleNotifier, ScheduleState>((ref) {
  return ScheduleNotifier();
});
