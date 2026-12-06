// Gemini API 호출 (강의: plus gemini, vibe 02 Structured Output)

// API 키는 .env 파일의 EXPO_PUBLIC_GEMINI_API_KEY 값을 쓴다.
var API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY;
var URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent';
