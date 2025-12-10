import 'package:aqua_smart/config/animations.dart';
import 'package:aqua_smart/config/theme.dart';
import 'package:aqua_smart/features/dashboard/presentation/widgets/wave_tank_widget.dart';
import 'package:aqua_smart/core/providers/pump_provider.dart';
import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

class HomeScreen extends ConsumerWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final pumpState = ref.watch(pumpProvider);
    final pumpNotifier = ref.read(pumpProvider.notifier);

    return Scaffold(
      extendBody: true,
      backgroundColor: AppTheme.lightBg,
      body: Stack(
        children: [
          // Background Decor (Gradient Mesh effect simulation)
          Positioned(
            top: -100,
            right: -100,
            child: Container(
              width: 300,
              height: 300,
              decoration: BoxDecoration(
                color: AppTheme.secondary.withOpacity(0.15),
                shape: BoxShape.circle,
                boxShadow: [
                  BoxShadow(
                    color: AppTheme.secondary.withOpacity(0.15),
                    blurRadius: 80,
                    spreadRadius: 20,
                  )
                ],
              ),
            ),
          ),
          Positioned(
            top: 100,
            left: -50,
            child: Container(
              width: 200,
              height: 200,
              decoration: BoxDecoration(
                color: AppTheme.primaryLight.withOpacity(0.1),
                shape: BoxShape.circle,
                boxShadow: [
                  BoxShadow(
                    color: AppTheme.primaryLight.withOpacity(0.1),
                    blurRadius: 60,
                    spreadRadius: 10,
                  )
                ],
              ),
            ),
          ),

          SafeArea(
            child: SingleChildScrollView(
              padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.center,
                children: [
                  // Header
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      const Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            'Good Morning,',
                            style: TextStyle(
                              color: AppTheme.subtext,
                              fontSize: 14,
                              fontWeight: FontWeight.w500,
                            ),
                          ),
                          Text(
                            'Home Borewell',
                            style: TextStyle(
                              color: AppTheme.primaryDark,
                              fontSize: 24,
                              fontWeight: FontWeight.bold,
                            ),
                          ),
                        ],
                      ),
                      Container(
                        decoration: BoxDecoration(
                          color: Colors.white,
                          shape: BoxShape.circle,
                          boxShadow: [
                            BoxShadow(
                              color: Colors.black.withOpacity(0.05),
                              blurRadius: 10,
                            )
                          ],
                        ),
                        child: IconButton(
                          icon: const Icon(Icons.notifications_outlined),
                          onPressed: () => context.push('/alerts'),
                          color: AppTheme.primary,
                        ),
                      )
                    ],
                  ),
                  const SizedBox(height: 32),

                  // Main Tank Animation
                  Hero(
                    tag: 'tank',
                    child: FadeInSlide(
                      delay: const Duration(milliseconds: 200),
                      child: WaveTankWidget(
                        percentage: pumpState.tankLevel, // Real Data
                        height: 320,
                        width: 180,
                      ),
                    ),
                  ),

                  const SizedBox(height: 40),

                  // Action Buttons (Start/Stop)
                  FadeInSlide(
                    delay: const Duration(milliseconds: 400),
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        _ModernActionButton(
                          icon: Icons.power_settings_new_rounded,
                          label: 'START',
                          color: AppTheme.success,
                          isActive: pumpState.isPumpOn, // Active state
                          onTap: () {
                            if (!pumpState.isPumpOn) pumpNotifier.togglePump();
                          },
                        ),
                        const SizedBox(width: 24),
                        _ModernActionButton(
                          icon: Icons.stop_rounded,
                          label: 'STOP',
                          color: AppTheme.error,
                          isActive: !pumpState.isPumpOn, // Active state
                          onTap: () {
                            if (pumpState.isPumpOn) pumpNotifier.togglePump();
                          },
                        ),
                      ],
                    ),
                  ),

                  const SizedBox(height: 32),

                  // Phase Status Card
                  FadeInSlide(
                    delay: const Duration(milliseconds: 600),
                    child: Container(
                      width: double.infinity,
                      padding: const EdgeInsets.symmetric(
                          vertical: 16, horizontal: 20),
                      decoration: AppTheme.glassDecoration(radius: 16),
                      child: Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          const Text(
                            'Phase Status',
                            style: TextStyle(
                                fontWeight: FontWeight.bold, fontSize: 16),
                          ),
                          Row(
                            children: [
                              _PhaseIndicator(
                                  label: 'R', isOk: pumpState.phases[0]),
                              const SizedBox(width: 8),
                              _PhaseIndicator(
                                  label: 'Y', isOk: pumpState.phases[1]),
                              const SizedBox(width: 8),
                              _PhaseIndicator(
                                  label: 'B', isOk: pumpState.phases[2]),
                            ],
                          )
                        ],
                      ),
                    ),
                  ),

                  const SizedBox(height: 32),

                  // Quick Actions Grid Title
                  const Align(
                    alignment: Alignment.centerLeft,
                    child: Text(
                      'Quick Actions',
                      style: TextStyle(
                        fontSize: 18,
                        fontWeight: FontWeight.bold,
                        color: AppTheme.darkSurface,
                      ),
                    ),
                  ),
                  const SizedBox(height: 16),

                  // Quick Actions Grid
                  FadeInSlide(
                    delay: const Duration(milliseconds: 800),
                    child: GridView.count(
                      shrinkWrap: true,
                      physics: const NeverScrollableScrollPhysics(),
                      crossAxisCount: 2,
                      mainAxisSpacing: 16,
                      crossAxisSpacing: 16,
                      childAspectRatio: 1.6,
                      children: [
                        _QuickActionCard(
                          icon: Icons.hdr_auto_rounded,
                          label: 'Auto Mode',
                          subLabel: pumpState.isAutoMode ? 'ON' : 'OFF',
                          color: pumpState.isAutoMode
                              ? Colors.purple
                              : Colors.grey,
                          onTap: () => context.push('/manual'),
                        ),
                        _QuickActionCard(
                          icon: Icons.calendar_month_rounded,
                          label: 'Schedule',
                          subLabel: '5AM - 5PM',
                          color: Colors.orange,
                          onTap: () => context.push('/schedule'),
                        ),
                        _QuickActionCard(
                          icon: Icons.history_rounded,
                          label: 'Logs',
                          subLabel: 'View History',
                          color: Colors.blueGrey,
                          onTap: () => context.push('/history'),
                        ),
                        _QuickActionCard(
                          icon: Icons.settings_input_component_rounded,
                          label: 'Device',
                          subLabel: 'Settings',
                          color: Colors.teal,
                          onTap: () => context.push('/settings'),
                        ),
                      ],
                    ),
                  ),

                  const SizedBox(height: 20),
                ],
              ),
            ),
          ),
        ],
      ),
      bottomNavigationBar: NavigationBar(
        backgroundColor: Colors.white,
        elevation: 0,
        height: 65,
        selectedIndex: 0,
        indicatorColor: AppTheme.primary.withOpacity(0.1),
        onDestinationSelected: (index) {
          switch (index) {
            case 0:
              // Home - Already here
              break;
            case 1:
              context.push('/setup'); // Placeholder for Devices
              break;
            case 2:
              context.push('/history');
              break;
            case 3:
              context.push('/profile');
              break;
          }
        },
        destinations: const [
          NavigationDestination(
            icon: Icon(Icons.dashboard_outlined),
            selectedIcon:
                Icon(Icons.dashboard_rounded, color: AppTheme.primary),
            label: 'Home',
          ),
          NavigationDestination(
            icon: Icon(Icons.format_list_bulleted_rounded),
            label: 'Devices',
          ),
          NavigationDestination(
            icon: Icon(Icons.history_rounded),
            label: 'History',
          ),
          NavigationDestination(
            icon: Icon(Icons.person_outline_rounded),
            selectedIcon: Icon(Icons.person_rounded, color: AppTheme.primary),
            label: 'Profile',
          ),
        ],
      ),
    );
  }
}

class _ModernActionButton extends StatelessWidget {
  final IconData icon;
  final String label;
  final Color color;
  final bool isActive;
  final VoidCallback onTap;

  const _ModernActionButton({
    required this.icon,
    required this.label,
    required this.color,
    required this.isActive,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 200),
        width: 140,
        padding: const EdgeInsets.symmetric(vertical: 20),
        decoration: BoxDecoration(
          color: isActive ? color : Colors.white,
          borderRadius: BorderRadius.circular(24),
          boxShadow: [
            BoxShadow(
              color: isActive
                  ? color.withOpacity(0.4)
                  : Colors.black.withOpacity(0.05),
              blurRadius: isActive ? 20 : 10,
              offset: const Offset(0, 8),
            ),
          ],
          border:
              isActive ? null : Border.all(color: Colors.grey.withOpacity(0.1)),
        ),
        child: Column(
          children: [
            Icon(
              icon,
              size: 32,
              color: isActive ? Colors.white : color,
            ),
            const SizedBox(height: 8),
            Text(
              label,
              style: TextStyle(
                color: isActive ? Colors.white : Colors.black87,
                fontWeight: FontWeight.bold,
                fontSize: 16,
                letterSpacing: 1,
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _PhaseIndicator extends StatelessWidget {
  final String label;
  final bool isOk;

  const _PhaseIndicator({required this.label, required this.isOk});

  @override
  Widget build(BuildContext context) {
    return Container(
      width: 32,
      height: 32,
      alignment: Alignment.center,
      decoration: BoxDecoration(
        color:
            isOk ? Colors.green.withOpacity(0.1) : Colors.red.withOpacity(0.1),
        shape: BoxShape.circle,
        border: Border.all(color: isOk ? Colors.green : Colors.red, width: 1.5),
      ),
      child: Text(
        label,
        style: TextStyle(
          fontWeight: FontWeight.bold,
          color: isOk ? Colors.green : Colors.red,
        ),
      ),
    );
  }
}

class _QuickActionCard extends StatelessWidget {
  final IconData icon;
  final String label;
  final String subLabel;
  final Color color;
  final VoidCallback onTap;

  const _QuickActionCard({
    required this.icon,
    required this.label,
    required this.subLabel,
    required this.color,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return Material(
      color: Colors.transparent,
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(20),
        child: Container(
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.circular(20),
            boxShadow: [
              BoxShadow(
                color: Colors.black.withOpacity(0.04),
                blurRadius: 10,
                offset: const Offset(0, 4),
              ),
            ],
            border: Border.all(color: Colors.grey.withOpacity(0.05)),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Container(
                padding: const EdgeInsets.all(8),
                decoration: BoxDecoration(
                  color: color.withOpacity(0.1),
                  shape: BoxShape.circle,
                ),
                child: Icon(icon, color: color, size: 20),
              ),
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    label,
                    style: const TextStyle(
                      fontWeight: FontWeight.bold,
                      fontSize: 15,
                    ),
                  ),
                  const SizedBox(height: 2),
                  Text(
                    subLabel,
                    style: const TextStyle(
                      fontSize: 12,
                      color: AppTheme.subtext,
                    ),
                  ),
                ],
              )
            ],
          ),
        ),
      ),
    );
  }
}
