// 앱 전체에서 쓰는 색과 글꼴
// 여기 값만 바꾸면 모든 화면에 적용된다.

export var colors = {
  background: '#E9F5DF',   // 화면 바탕 (밝은 초록)
  card: '#FFFFFF',         // 카드, 입력칸 바탕
  cardSoft: '#F5FAF0',     // 연한 카드 바탕
  point: '#4E3423',        // 포인트 색 (짙은 갈색): 버튼, 선택된 탭
  pointSoft: '#EFE5DA',    // 포인트 색의 연한 버전: 칩, 배지
  text: '#3A2A1F',         // 기본 글자
  subText: '#85776B',      // 보조 글자
  line: '#D5E6C8',         // 테두리, 구분선
  green: '#7DB45A',        // 게이지 (성장)
  water: '#6BB3E0',        // 게이지 (수분)
  warning: '#D9822B',      // 목마름 표시
  disabled: '#C8C8C8',     // 비활성 버튼
  white: '#FFFFFF',
  dim: 'rgba(0, 0, 0, 0.45)', // 모달 뒤 어두운 배경
};

// 글꼴 이름. 비워 두면(undefined) 휴대폰 기본 글꼴을 쓴다.
export var fonts = {
  regular: undefined,
  bold: undefined,
};
