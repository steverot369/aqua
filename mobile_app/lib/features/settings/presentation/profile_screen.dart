import 'package:aqua_smart/config/theme.dart';
import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

class ProfileScreen extends StatelessWidget {
  const ProfileScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppTheme.lightBg,
      appBar: AppBar(
        title: const Text('My Profile'),
        iconTheme: const IconThemeData(color: Colors.black),
        actions: [
          IconButton(
            icon: const Icon(Icons.edit_rounded),
            onPressed: () {},
          ),
        ],
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24),
        child: Column(
          children: [
            const SizedBox(height: 20),
            // Avatar
            Container(
              width: 120,
              height: 120,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                gradient: AppTheme.primaryGradient,
                boxShadow: [
                  BoxShadow(
                    color: AppTheme.primary.withOpacity(0.3),
                    blurRadius: 20,
                    offset: const Offset(0, 10),
                  ),
                ],
                border: Border.all(color: Colors.white, width: 4),
              ),
              child: const Icon(Icons.person_rounded,
                  size: 60, color: Colors.white),
            ),
            const SizedBox(height: 24),

            // Name
            const Text(
              'Steve Rodrigues',
              style: TextStyle(
                fontSize: 24,
                fontWeight: FontWeight.bold,
                color: AppTheme.darkSurface,
              ),
            ),
            const Text(
              'steve@example.com',
              style: TextStyle(
                fontSize: 14,
                color: AppTheme.subtext,
                fontWeight: FontWeight.w500,
              ),
            ),

            const SizedBox(height: 48),

            // Options
            _ProfileOption(
              icon: Icons.badge_rounded,
              title: 'Account Details',
              onTap: () => context.push('/account'),
            ),
            _ProfileOption(
              icon: Icons.lock_outline_rounded,
              title: 'Change Password',
              onTap: () => context.push('/password'),
            ),
            _ProfileOption(
              icon: Icons.notifications_none_rounded,
              title: 'Notification Preferences',
              onTap: () => context.push('/notifications'),
            ),
            _ProfileOption(
              icon: Icons.help_outline_rounded,
              title: 'Help & Support',
              onTap: () => context.push('/help'),
            ),

            const SizedBox(height: 48),

            // Logout
            TextButton.icon(
              onPressed: () {
                // In a real app, clear auth state here
                context.go('/login');
              },
              icon: const Icon(Icons.logout_rounded),
              label: const Text('Log Out'),
              style: TextButton.styleFrom(
                foregroundColor: AppTheme.error,
                padding:
                    const EdgeInsets.symmetric(horizontal: 32, vertical: 16),
                backgroundColor: AppTheme.error.withOpacity(0.1),
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(16),
                ),
              ),
            ),

            const SizedBox(height: 24),
            const Text(
              'App Version 1.0.0 (Beta)',
              style: TextStyle(color: AppTheme.subtext, fontSize: 12),
            ),
          ],
        ),
      ),
    );
  }
}

class _ProfileOption extends StatelessWidget {
  final IconData icon;
  final String title;
  final VoidCallback onTap;

  const _ProfileOption({
    required this.icon,
    required this.title,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.only(bottom: 16),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(20),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withOpacity(0.02),
            blurRadius: 10,
            offset: const Offset(0, 4),
          ),
        ],
      ),
      child: ListTile(
        onTap: onTap,
        leading: Container(
          padding: const EdgeInsets.all(8),
          decoration: BoxDecoration(
            color: AppTheme.primary.withOpacity(0.1),
            shape: BoxShape.circle,
          ),
          child: Icon(icon, color: AppTheme.primary, size: 20),
        ),
        title: Text(
          title,
          style: const TextStyle(
            fontWeight: FontWeight.bold,
            color: AppTheme.darkSurface,
          ),
        ),
        trailing: Icon(Icons.arrow_forward_ios_rounded,
            size: 16, color: Colors.grey[400]),
        contentPadding: const EdgeInsets.symmetric(horizontal: 20, vertical: 8),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
      ),
    );
  }
}
