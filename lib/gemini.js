// Gemini API 호출 (강의: plus gemini, vibe 02 Structured Output)

// API 키는 .env 파일의 EXPO_PUBLIC_GEMINI_API_KEY 값을 쓴다.
var API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY;
var URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent';

// Gemini가 답 대신 에러를 보냈을 때 쓰는 에러. detail에 이유를 담는다.
function geminiError(json) {
  var error = new Error('gemini');
  if (!API_KEY) {
    error.detail = 'API 키가 없어요. .env 파일을 확인하고 npx expo start -c 로 다시 시작하세요.';
  } else if (json.error) {
    error.detail = json.error.message;
  } else {
    error.detail = 'Gemini 답이 비어 있어요.';
  }
  console.log('Gemini 오류', error.detail);
  return error;
}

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
      if (json.candidates == undefined) {
        // Gemini가 에러를 돌려보낸 경우
        throw geminiError(json);
      }
      return JSON.parse(json.candidates[0].content.parts[0].text);
    });
}

// 인증할 때마다: 사진을 보고 습관 인증이 맞는지 판정한다.
var verifySchema = {
  type: 'object',
  properties: {
    verified: { type: 'boolean' },
    confidence: { type: 'number' },
    reason: { type: 'string' },
  },
  required: ['verified', 'confidence', 'reason'],
};

// 실패하면 Error를 던진다. message: 'limit'(요청 한도 초과), 'gemini'(에러 응답, 이유는 detail)
export function askVerify(base64, plant, condition) {
  var question =
    '"' + plant.name + '" 습관 인증 사진이야.\n' +
    '다음 중 하나 이상이 보이고, "' + condition + '"도 지켜졌으면 verified를 true로 해: ' +
    plant.checkItems.join(', ') + '\n' +
    'confidence에는 0부터 1 사이로 얼마나 확실한지 써줘.\n' +
    '판정 근거를 한국어 한 문장으로 reason에 써줘.';

  return fetch(URL, {
    method: 'POST',
    headers: {
      'x-goog-api-key': API_KEY,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      contents: [{
        parts: [
          { text: question },
          { inline_data: { mime_type: 'image/jpeg', data: base64 } },
        ],
      }],
      generationConfig: {
        responseFormat: {
          text: { mimeType: 'APPLICATION_JSON', schema: verifySchema },
        },
      },
    }),
  })
    .then(function (response) {
      if (response.status == 429) {
        throw new Error('limit');
      }
      return response.json();
    })
    .then(function (json) {
      if (json.candidates == undefined) {
        // Gemini가 에러를 돌려보낸 경우
        throw geminiError(json);
      }
      return JSON.parse(json.candidates[0].content.parts[0].text);
    });
}
