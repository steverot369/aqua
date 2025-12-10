import 'package:aqua_smart/features/auth/presentation/login_screen.dart';
import 'package:aqua_smart/features/auth/presentation/splash_screen.dart';
import 'package:aqua_smart/features/dashboard/presentation/home_screen.dart';
import 'package:aqua_smart/features/control/presentation/manual_control_screen.dart';
import 'package:aqua_smart/features/automation/presentation/schedule_screen.dart';
import 'package:aqua_smart/features/history/presentation/history_screen.dart';
import 'package:aqua_smart/features/alerts/presentation/alerts_screen.dart';
import 'package:aqua_smart/features/device/presentation/device_settings_screen.dart';
import 'package:aqua_smart/features/settings/presentation/profile_screen.dart';
import 'package:aqua_smart/features/device/presentation/setup_wizard_screen.dart';
import 'package:aqua_smart/features/settings/presentation/account_details_screen.dart';
import 'package:aqua_smart/features/settings/presentation/change_password_screen.dart';
import 'package:aqua_smart/features/settings/presentation/notification_preferences_screen.dart';
import 'package:aqua_smart/features/settings/presentation/help_support_screen.dart';
import 'package:aqua_smart/config/animations.dart';
import 'package:go_router/go_router.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

final routerProvider = Provider<GoRouter>((ref) {
  return GoRouter(
    initialLocation: '/',
    routes: [
      GoRoute(
        path: '/',
        name: 'splash',
        builder: (context, state) => const SplashScreen(),
      ),
      GoRoute(
        path: '/login',
        name: 'login',
        pageBuilder: (context, state) => AnimationUtils.fadeSlideTransition(
          context: context,
          state: state,
          child: const LoginScreen(),
        ),
      ),
      GoRoute(
        path: '/home',
        name: 'home',
        pageBuilder: (context, state) => AnimationUtils.fadeSlideTransition(
          context: context,
          state: state,
          child: const HomeScreen(),
        ),
      ),
      GoRoute(
        path: '/manual',
        name: 'manual',
        pageBuilder: (context, state) => AnimationUtils.fadeSlideTransition(
          context: context,
          state: state,
          child: const ManualControlScreen(),
        ),
      ),
      GoRoute(
        path: '/schedule',
        name: 'schedule',
        pageBuilder: (context, state) => AnimationUtils.fadeSlideTransition(
          context: context,
          state: state,
          child: const ScheduleScreen(),
        ),
      ),
      GoRoute(
        path: '/history',
        name: 'history',
        pageBuilder: (context, state) => AnimationUtils.fadeSlideTransition(
          context: context,
          state: state,
          child: const HistoryScreen(),
        ),
      ),
      GoRoute(
        path: '/alerts',
        name: 'alerts',
        pageBuilder: (context, state) => AnimationUtils.fadeSlideTransition(
          context: context,
          state: state,
          child: const AlertsScreen(),
        ),
      ),
      GoRoute(
        path: '/profile',
        name: 'profile',
        pageBuilder: (context, state) => AnimationUtils.fadeSlideTransition(
          context: context,
          state: state,
          child: const ProfileScreen(),
        ),
      ),
      GoRoute(
        path: '/setup',
        name: 'setup',
        pageBuilder: (context, state) => AnimationUtils.fadeSlideTransition(
          context: context,
          state: state,
          child: const SetupWizardScreen(),
        ),
      ),
      GoRoute(
        path: '/settings',
        name: 'settings',
        pageBuilder: (context, state) => AnimationUtils.fadeSlideTransition(
          context: context,
          state: state,
          child: const DeviceSettingsScreen(),
        ),
      ),
      GoRoute(
        path: '/account',
        name: 'account',
        pageBuilder: (context, state) => AnimationUtils.fadeSlideTransition(
          context: context,
          state: state,
          child: const AccountDetailsScreen(),
        ),
      ),
      GoRoute(
        path: '/password',
        name: 'password',
        pageBuilder: (context, state) => AnimationUtils.fadeSlideTransition(
          context: context,
          state: state,
          child: const ChangePasswordScreen(),
        ),
      ),
      GoRoute(
        path: '/notifications',
        name: 'notifications',
        pageBuilder: (context, state) => AnimationUtils.fadeSlideTransition(
          context: context,
          state: state,
          child: const NotificationPreferencesScreen(),
        ),
      ),
      GoRoute(
        path: '/help',
        name: 'help',
        pageBuilder: (context, state) => AnimationUtils.fadeSlideTransition(
          context: context,
          state: state,
          child: const HelpSupportScreen(),
        ),
      ),
    ],
  );
});
