import 'package:dio/dio.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import '../config/constants.dart';

class ApiService {
  // Singleton Pattern
  static final ApiService _instance = ApiService._internal();
  factory ApiService() => _instance;

  late Dio _dio;
  final _storage = const FlutterSecureStorage();

  ApiService._internal() {
    _dio = Dio(BaseOptions(
      baseUrl: AppConstants.baseUrl,
      connectTimeout: const Duration(milliseconds: AppConstants.connectTimeout),
      receiveTimeout: const Duration(milliseconds: AppConstants.receiveTimeout),
      headers: {'Content-Type': 'application/json'},
    ));

    // Interceptor to add Bearer Token
    _dio.interceptors.add(InterceptorsWrapper(
      onRequest: (options, handler) async {
        final token = await _storage.read(key: AppConstants.tokenKey);
        if (token != null) {
          options.headers['Authorization'] = 'Bearer $token';
        }
        return handler.next(options);
      },
      onError: (DioException e, handler) {
        // Handle global errors (e.g. 401 Logout) here
        return handler.next(e);
      },
    ));
  }

  // --- Auth ---
  Future<Map<String, dynamic>> login(String email, String password) async {
    try {
      final response = await _dio.post('/auth/login', data: {
        'email': email,
        'password': password,
      });
      return response.data;
    } catch (e) {
      throw _handleError(e);
    }
  }

  Future<Map<String, dynamic>> register(
      String name, String email, String password) async {
    try {
      final response = await _dio.post('/auth/register', data: {
        'name': name,
        'email': email,
        'password': password,
      });
      return response.data;
    } catch (e) {
      throw _handleError(e);
    }
  }

  // --- Devices ---
  Future<List<dynamic>> getDevices() async {
    try {
      final response = await _dio.get('/device');
      return response.data;
    } catch (e) {
      throw _handleError(e);
    }
  }

  Future<Map<String, dynamic>> addDevice(
      String id, String name, String location) async {
    try {
      final response = await _dio.post('/device/add', data: {
        'device_id': id,
        'name': name,
        'location': location,
      });
      return response.data;
    } catch (e) {
      throw _handleError(e);
    }
  }

  Future<void> controlDevice(String id, String action) async {
    try {
      await _dio.post('/device/$id/control', data: {
        'action': action,
      });
    } catch (e) {
      throw _handleError(e);
    }
  }

  Future<List<dynamic>> getDeviceLogs(String id) async {
    try {
      final response = await _dio.get('/device/$id/logs');
      return response.data;
    } catch (e) {
      throw _handleError(e);
    }
  }

  // --- Helper ---
  String _handleError(dynamic e) {
    if (e is DioException) {
      if (e.response != null) {
        return e.response?.data['error'] ?? 'Server error';
      }
      return e.message ?? 'Connection error';
    }
    return 'Unexpected error';
  }
}
