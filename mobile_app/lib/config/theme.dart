import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

class AppTheme {
  // Brand Colors - Deep Ocean Theme
  static const Color primary = Color(0xFF0052D4); // Deep Blue
  static const Color primaryLight = Color(0xFF4364F7); // Lighter Blue
  static const Color primaryDark = Color(0xFF002C75); // Darkest Blue

  static const Color secondary = Color(0xFF6FB1FC); // Soft Blue
  static const Color accent =
      Color(0xFF00F260); // Bright Green / Teal for success

  // Backgrounds
  static const Color lightBg = Color(0xFFF0F4F8);
  static const Color darkBg = Color(0xFF0F172A); // Slate 900
  static const Color darkSurface = Color(0xFF1E293B); // Slate 800
  static const Color subtext =
      Color(0xFF64748B); // Slate 500 (Darker Grey for readability)

  // Gradients
  static const LinearGradient primaryGradient = LinearGradient(
    colors: [Color(0xFF0052D4), Color(0xFF4364F7), Color(0xFF6FB1FC)],
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
  );

  static const LinearGradient glassGradient = LinearGradient(
    colors: [Colors.white, Colors.white70],
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
  );

  // Status Colors
  static const Color success = Color(0xFF05C46B);
  static const Color error = Color(0xFFFF5E57);
  static const Color warning = Color(0xFFFFC048);

  // Modern Card Decoration
  static BoxDecoration glassDecoration({double radius = 24}) {
    return BoxDecoration(
      borderRadius: BorderRadius.circular(radius),
      gradient: glassGradient,
      border: Border.all(color: Colors.white.withOpacity(0.2)),
      boxShadow: [
        BoxShadow(
          color: const Color(0xFF0052D4).withOpacity(0.15),
          blurRadius: 20,
          offset: const Offset(0, 10),
        ),
      ],
    );
  }

  static ThemeData get lightTheme {
    return ThemeData(
      useMaterial3: true,
      colorScheme: ColorScheme.fromSeed(
        seedColor: primary,
        brightness: Brightness.light,
        surface: lightBg,
      ),
      scaffoldBackgroundColor: lightBg,
      textTheme:
          GoogleFonts.outfitTextTheme(), // Switching to Outfit for modern look
      appBarTheme: const AppBarTheme(
        backgroundColor: Colors.transparent,
        elevation: 0,
        centerTitle: true,
        iconTheme: IconThemeData(color: Colors.black87),
      ),
    );
  }

  static ThemeData get darkTheme {
    return ThemeData(
      useMaterial3: true,
      colorScheme: ColorScheme.fromSeed(
        seedColor: primary,
        brightness: Brightness.dark,
        surface: darkSurface,
      ),
      scaffoldBackgroundColor: darkBg,
      textTheme: GoogleFonts.outfitTextTheme(ThemeData.dark().textTheme),
      appBarTheme: const AppBarTheme(
        backgroundColor: Colors.transparent,
        elevation: 0,
        centerTitle: true,
        iconTheme: IconThemeData(color: Colors.white),
      ),
    );
  }
}
