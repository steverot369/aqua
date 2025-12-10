import 'dart:math' as math;
import 'package:flutter/material.dart';
import 'package:aqua_smart/config/theme.dart';

class WaveTankWidget extends StatefulWidget {
  final double percentage; // 0.0 to 1.0
  final double height;
  final double width;

  const WaveTankWidget({
    super.key,
    required this.percentage,
    this.height = 300,
    this.width = 200,
  });

  @override
  State<WaveTankWidget> createState() => _WaveTankWidgetState();
}

class _WaveTankWidgetState extends State<WaveTankWidget>
    with SingleTickerProviderStateMixin {
  late AnimationController _controller;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      vsync: this,
      duration: const Duration(seconds: 3),
    )..repeat();
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      width: widget.width,
      height: widget.height,
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(widget.width / 2), // Capsule shape
        boxShadow: [
          BoxShadow(
            color: Colors.black.withOpacity(0.1),
            blurRadius: 20,
            offset: const Offset(0, 10),
          ),
          BoxShadow(
            color: Colors.white.withOpacity(0.8),
            blurRadius: 0,
            spreadRadius: -5,
            offset: const Offset(-5, -5),
          ),
        ],
      ),
      child: ClipRRect(
        borderRadius: BorderRadius.circular(widget.width / 2),
        child: Stack(
          alignment: Alignment.bottomCenter,
          children: [
            // Background Water (Lighter)
            AnimatedBuilder(
              animation: _controller,
              builder: (context, child) {
                return CustomPaint(
                  painter: _WavePainter(
                    animationValue: _controller.value,
                    percentage: widget.percentage,
                    color: AppTheme.secondary.withOpacity(0.4),
                    waveFrequency: 1.5,
                    wavePhase: 0,
                  ),
                  size: Size(widget.width, widget.height),
                );
              },
            ),
            // Foreground Water (Darker)
            AnimatedBuilder(
              animation: _controller,
              builder: (context, child) {
                return CustomPaint(
                  painter: _WavePainter(
                    animationValue: _controller.value,
                    percentage: widget.percentage,
                    color: AppTheme.primary.withOpacity(0.8),
                    waveFrequency: 1.0,
                    wavePhase: math.pi, // Offset phase
                  ),
                  size: Size(widget.width, widget.height),
                );
              },
            ),
            // Percentage Text
            Positioned(
              top: 40,
              child: Column(
                children: [
                  Text(
                    '${(widget.percentage * 100).toInt()}%',
                    style: const TextStyle(
                      fontSize: 42,
                      fontWeight: FontWeight.bold,
                      color: AppTheme.primaryDark,
                    ),
                  ),
                  const Text(
                    'Full',
                    style: TextStyle(
                      fontSize: 16,
                      color: Colors.grey,
                      fontWeight: FontWeight.w500,
                    ),
                  )
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _WavePainter extends CustomPainter {
  final double animationValue;
  final double percentage;
  final Color color;
  final double waveFrequency;
  final double wavePhase;

  _WavePainter({
    required this.animationValue,
    required this.percentage,
    required this.color,
    this.waveFrequency = 1.0,
    this.wavePhase = 0.0,
  });

  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()
      ..color = color
      ..style = PaintingStyle.fill;

    final path = Path();
    const waveHeight = 15.0;
    final waterLevel = size.height * (1 - percentage);

    path.moveTo(0, size.height);
    path.lineTo(0, waterLevel);

    for (double i = 0; i <= size.width; i++) {
      final waveX = i / size.width * (2 * math.pi) * waveFrequency +
          (animationValue * 2 * math.pi) +
          wavePhase;
      final waveY = math.sin(waveX) * waveHeight;
      path.lineTo(i, waterLevel + waveY);
    }

    path.lineTo(size.width, size.height);
    path.close();

    canvas.drawPath(path, paint);
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => true;
}
