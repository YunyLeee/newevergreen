### New Evergreen 관광회사의 반응형 홈페이지 제작과정

---

<div align="right">
2026.11.26 ~  
</div>

1. 프로젝트 준비
   - VS Code 개발 환경 확인
   - 프로젝트 폴더 생성
   - Git 저장소 연결 



2. 홈페이지 큰 틀 잡기

- 상단 배너 (header / 네비게이션) : [회사소개], [소식공고], [이용안내] 큰 메뉴와 커서를 올렸을 때 우측에 보이는 서브페이지 미리보기 영역
- 첫 화면(hero): 서정적인 풍경 사진 위에 올라가는 따뜻한 문구와 둥근 카드 영역
- 핵심 소개 구역(main 섹션들): 커서를 올리면 설명이 바뀌는 사업분야 6가지, 옆으로 흐르는 수상내역, 입력 표가 있는 버스대절 문의하기, 오시는 길
- 하단(footer): 회사 기본 정보와 인스타그램 연결 아이콘



> 3. HTML 뼈대 먼저 잡기- "내용과 자리만 표시하기"

```HTML
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>뉴에버그린관광</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>

  <!-- 1. 상단 배너 구역 -->
  <header>
    <nav>회사소개 / 소식공고 / 이용안내</nav>
  </header>

  <!-- 2. 본문 구역 -->
  <main>
    <section id="hero">첫 화면 풍경과 문구</section>
    <section id="business">사업분야 소개</section>
    <section id="awards">수상내역</section>
    <section id="inquiry">버스대절 문의하기</section>
    <section id="location">오시는 길</section>
  </main>

  <!-- 3. 하단 구역 -->
  <footer>
    인스타그램 아이콘 및 회사 정보
  </footer>

</body>
</html>
```



![image-20261127080141813](.assets/image-20261127080141813.png)

> 4. 상단메뉴와 첫화면 뼈대 채우기

- 상단 메뉴(큰 틀) -> 첫화면 히어로 카드(분위기 둥근느낌)

![image-20261128162523024](./assets/image-20261128162523024.png)



>  4-1. 밋밋한 화면에서 styles.css를 적용하여 스타일 적용하기

![image-20261128164442853](./assets/image-20261128164442853.png)

> 5. 자바스크립트 추가 > 방문자의 행동에 반응하여 화면 내용을 실시간으로 바꾸기

![image-20261128165531853](./assets/image-20261128165531853.png)

> 6. 첫화면 사업분야 만들기

![image-20261128165856068](./assets/image-20261128165856068.png)



> 7. 수상내역 추가

![image-20261128170208327](./assets/image-20261128170208327.png)