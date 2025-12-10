import 'package:aqua_smart/config/theme.dart';
import 'package:flutter/material.dart';

class SetupWizardScreen extends StatefulWidget {
  const SetupWizardScreen({super.key});

  @override
  State<SetupWizardScreen> createState() => _SetupWizardScreenState();
}

class _SetupWizardScreenState extends State<SetupWizardScreen> {
  final PageController _pageController = PageController();
  int _currentPage = 0;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppTheme.lightBg,
      appBar: AppBar(
        title: const Text('New Device Setup'),
        iconTheme: const IconThemeData(color: Colors.black),
        leading: IconButton(
          icon: const Icon(Icons.close_rounded),
          onPressed: () => Navigator.pop(context),
        ),
      ),
      body: Column(
        children: [
          Expanded(
            child: PageView(
              controller: _pageController,
              physics:
                  const NeverScrollableScrollPhysics(), // Prevent swipe for logic enforcement
              onPageChanged: (i) => setState(() => _currentPage = i),
              children: [
                _buildStep(
                  image: Icons.wifi_tethering_rounded,
                  title: 'Connect to Hotspot',
                  subtitle:
                      'Go to your WiFi settings and connect to the network named "AQUA_SMART_PUMP".',
                  btnLabel: 'I am Connected',
                  onNext: () => _nextPage(),
                ),
                _buildStep(
                  image: Icons.wifi_find_rounded,
                  title: 'Select Home WiFi',
                  subtitle:
                      'Choose your home network from the list so the pump can go online.',
                  btnLabel: 'Select Network',
                  onNext: () => _nextPage(),
                  extraContent: _buildWifiList(),
                ),
                _buildStep(
                  image: Icons.link_rounded,
                  title: 'Linking Device',
                  subtitle:
                      'Please wait while we register your device with your account...',
                  btnLabel: 'Linking...',
                  isLoading: true,
                  onNext: () => _nextPage(),
                ),
                _buildStep(
                  image: Icons.check_circle_rounded,
                  title: 'Success!',
                  subtitle: 'Your Smart Pump is now ready to use.',
                  btnLabel: 'Go to Dashboard',
                  onNext: () => Navigator.pop(context),
                  color: AppTheme.success,
                ),
              ],
            ),
          ),

          // Page Indicator
          Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: List.generate(4, (index) {
              return AnimatedContainer(
                duration: const Duration(milliseconds: 300),
                margin: const EdgeInsets.symmetric(horizontal: 4),
                width: _currentPage == index ? 24 : 8,
                height: 8,
                decoration: BoxDecoration(
                  color: _currentPage == index
                      ? AppTheme.primary
                      : Colors.grey[300],
                  borderRadius: BorderRadius.circular(4),
                ),
              );
            }),
          ),
          const SizedBox(height: 32),
        ],
      ),
    );
  }

  void _nextPage() {
    _pageController.nextPage(
      duration: const Duration(milliseconds: 400),
      curve: Curves.easeInOut,
    );
  }

  Widget _buildStep({
    required IconData image,
    required String title,
    required String subtitle,
    required String btnLabel,
    required VoidCallback onNext,
    Widget? extraContent,
    bool isLoading = false,
    Color color = AppTheme.primary,
  }) {
    return Padding(
      padding: const EdgeInsets.all(32),
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Container(
            padding: const EdgeInsets.all(32),
            decoration: BoxDecoration(
              color: color.withOpacity(0.1),
              shape: BoxShape.circle,
            ),
            child: Icon(image, size: 64, color: color),
          ),
          const SizedBox(height: 48),
          Text(
            title,
            style: const TextStyle(
              fontSize: 24,
              fontWeight: FontWeight.bold,
              color: AppTheme.darkSurface,
            ),
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: 16),
          Text(
            subtitle,
            style: TextStyle(
              fontSize: 16,
              color: Colors.grey[600],
              height: 1.5,
            ),
            textAlign: TextAlign.center,
          ),
          if (extraContent != null) ...[
            const SizedBox(height: 32),
            extraContent,
          ],
          const Spacer(),
          SizedBox(
            width: double.infinity,
            child: ElevatedButton(
              onPressed: isLoading ? null : onNext,
              style: ElevatedButton.styleFrom(
                backgroundColor: color,
                foregroundColor: Colors.white,
                padding: const EdgeInsets.symmetric(vertical: 18),
                shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(16)),
              ),
              child: isLoading
                  ? const SizedBox(
                      width: 24,
                      height: 24,
                      child: CircularProgressIndicator(
                          color: Colors.white, strokeWidth: 2),
                    )
                  : Text(btnLabel,
                      style: const TextStyle(
                          fontSize: 16, fontWeight: FontWeight.bold)),
            ),
          )
        ],
      ),
    );
  }

  Widget _buildWifiList() {
    return Container(
      height: 150,
      decoration: BoxDecoration(
        color: Colors.grey[100],
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: Colors.grey[300]!),
      ),
      child: ListView(
        padding: EdgeInsets.zero,
        children: [
          ListTile(
              title: const Text('Home_WiFi_5G'),
              trailing: const Icon(Icons.wifi),
              onTap: () {},
              selected: true),
          ListTile(
              title: const Text('Office_Network'),
              trailing: const Icon(Icons.wifi_lock),
              onTap: () {}),
          ListTile(
              title: const Text('Guest_WiFi'),
              trailing: const Icon(Icons.wifi),
              onTap: () {}),
        ],
      ),
    );
  }
}
