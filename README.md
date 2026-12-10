# OPTATUM · Holiday 2026 메인 페이지

Figma "OPTATUM — Home · Christmas (1920)"과 "Shop Mega Menu · Christmas (1920)"를 코드로 옮긴 파일이에요.

## 구성
- `index.html` : 마크업 (공지 바, 헤더 + SHOP 메가메뉴, 메인 배너 슬라이더, 캡션, 스타킹 사쉐, 어드벤트 캘린더, 선물 가이드, 푸터)
- `css/style.css` : 스타일. 맨 위 `:root`에 색, 서체, 여백 토큰이 모여 있어요.
- `js/main.js` : 메인 배너 자동 슬라이드, 메가메뉴, 모바일 메뉴, 선물 가이드 가격 필터
- `assets/images/` : Figma에서 내려받아 웹용으로 줄인 사진
- `assets/svg/logo.svg` : Figma 로고 벡터

## 서체 (Figma와 동일)
- Cinzel, Noto Sans KR, Cormorant Garamond : Google Fonts
- 우아한 세리프 : 페어타입 공식 임베드 CSS `https://peartype.kr/embed/grace.css` (font-family 'GraceSerif')

## 메인 배너
- `<section class="hero" data-interval="4000">` 의 숫자를 바꾸면 넘김 간격이 바뀌어요 (ms).
- 사진을 바꾸거나 늘리려면 `.hero__slide` 블록을 복사해서 `img`만 바꾸면 돼요. 점 내비는 자동으로 생겨요.
- 마우스를 올리면 멈추고, 일시정지 버튼과 좌우 화살표, 모바일 스와이프를 지원해요.

## 카페24에 옮길 때
- 헤더는 `position: sticky`라서 기존처럼 사진 위를 덮지 않아요.
- 상품 링크(`href="#"`)는 실제 상품 URL로 바꿔 주세요.
