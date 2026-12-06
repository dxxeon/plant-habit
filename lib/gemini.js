// Gemini API 호출 (강의: plus gemini, vibe 02 Structured Output)

// API 키는 .env 파일의 EXPO_PUBLIC_GEMINI_API_KEY 값을 쓴다.
var API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY;
var URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent';

// 습관 등록 때 1번: 촬영 안내(photoGuide)와 인증 기준(checkItems)을 만든다.
var guideSchema = {
  type: 'object',
  properties: {
    photoGuide: { type: 'string' },
    checkItems: { type: 'array', items: { type: 'string' } },
  },
  required: ['photoGuide', 'checkItems'],
};

export function askGuide(habitName) {
  var question =
    '"' + habitName + '" 습관을 사진으로 인증하려고 해.\n' +
    'photoGuide에는 무엇을 찍으면 되는지 한국어 한 문장 촬영 안내를 써줘. (예: 물병이나 컵을 들고 찍어주세요)\n' +
    'checkItems에는 사진에 보이면 인증으로 인정할 물건이나 장면을 짧은 단어로 3개 써줘.';

  return fetch(URL, {
    method: 'POST',
    headers: {
      'x-goog-api-key': API_KEY,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      contents: [{ parts: [{ text: question }] }],
      generationConfig: {
        responseFormat: {
          text: { mimeType: 'APPLICATION_JSON', schema: guideSchema },
        },
      },
    }),
  })
    .then(function (response) { return response.json(); })
    .then(function (json) {
      return JSON.parse(json.candidates[0].content.parts[0].text);
    });
}
