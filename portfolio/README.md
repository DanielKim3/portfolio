# 김우진의 포트폴리오 웹사이트

미니멀하고 세련된 디자인의 개인 포트폴리오 웹사이트입니다.

## 📁 폴더 구조

```
portfolio/
├── index.html          # 메인 페이지
├── css/
│   └── style.css       # 스타일시트
├── js/
│   └── script.js       # 자바스크립트 (애니메이션, 인터랙션)
├── images/             # 이미지 폴더 (프로필 사진 등)
└── README.md           # 이 파일
```

## 🎨 특징

- **반응형 디자인**: 모바일, 태블릿, 데스크톱 모두 최적화
- **미니멀 스타일**: 파란색 기반의 깔끔한 디자인
- **부드러운 애니메이션**: 스크롤 애니메이션 및 인터랙션
- **빠른 로딩**: 프레임워크 없이 순수 HTML/CSS/JS로 구현
- **SEO 최적화**: 적절한 시맨틱 HTML 구조

## 📋 주요 섹션

1. **소개 (Hero)**: 이름, 직급, 자기소개
2. **경력 (Experience)**: 경력 정보 타임라인
3. **스킬 (Skills)**: 보유 기술 및 역량
4. **프로젝트 (Projects)**: 주요 프로젝트 소개
5. **연락처 (Contact)**: GitHub, Email, LinkedIn 등

## 🚀 빠른 시작

### 1. 로컬에서 보기
파일 탐색기에서 `index.html`을 더블클릭하거나, 브라우저에 드래그하면 됩니다.

더 나은 경험을 위해 로컬 서버를 실행하세요:

```bash
# Python 3 설치 필요
python -m http.server 8000
```

그 다음 브라우저에서 `http://localhost:8000` 접속

### 2. 내용 수정하기

#### 개인정보 변경
`index.html` 파일을 텍스트 에디터로 열고 아래 부분을 수정:
- 이름과 직급
- 자기소개
- 경력 정보
- 프로젝트 정보
- 연락처 정보

#### 색상 변경
`css/style.css` 파일에서 아래 부분을 수정:
```css
:root {
    --primary-color: #2563eb;    /* 파란색 → 다른 색으로 변경 */
    --secondary-color: #1e40af;
    --text-color: #1f2937;
    --light-text: #6b7280;
    --light-bg: #f9fafb;
    --white: #ffffff;
    --border-color: #e5e7eb;
}
```

#### 프로필 사진 추가
1. `images/` 폴더에 사진 파일 추가
2. `index.html`의 hero 섹션에 이미지 추가:
```html
<div class="hero-content">
    <img src="images/profile.jpg" alt="프로필" class="profile-image">
    <!-- 나머지 내용 -->
</div>
```

## 🌐 배포하기

### GitHub Pages (무료)

1. GitHub 계정으로 로그인 (없으면 가입)
2. 새 저장소 생성: `username.github.io` (예: `DanielKim3.github.io`)
3. 저장소 폴더에 portfolio 파일들을 복사
4. 커밋 후 푸시

```bash
git add .
git commit -m "Add portfolio website"
git push origin main
```

5. `https://username.github.io` 에서 확인

### Vercel (무료)

1. [vercel.com](https://vercel.com) 방문
2. GitHub로 로그인
3. 저장소 import
4. 배포 완료!

### Netlify (무료)

1. [netlify.com](https://netlify.com) 방문
2. GitHub로 로그인
3. 저장소 선택 후 배포

## ✏️ 자주 수정하는 부분

### 연락처 업데이트
`index.html`의 contact 섹션에서:
```html
<a href="mailto:your.email@example.com">Email</a>
<a href="https://www.linkedin.com/in/yourprofile/">LinkedIn</a>
```

### 프로젝트 추가/수정
`index.html`의 projects 섹션에 새 프로젝트 카드 추가:
```html
<div class="project-card">
    <h3>프로젝트 제목</h3>
    <p class="project-tech">기술 스택</p>
    <p class="project-description">설명</p>
    <div class="project-highlights">
        <span>✓ 성과 1</span>
        <span>✓ 성과 2</span>
    </div>
</div>
```

## 📱 반응형 확인

브라우저 개발자 도구 (F12) → 반응형 디자인 모드에서 확인:
- 📱 모바일 (375px)
- 📱 태블릿 (768px)
- 💻 데스크톱 (1200px+)

## 🛠️ 기술 스택

- **HTML5**: 시맨틱 마크업
- **CSS3**: 모던 레이아웃, 그래디언트, 애니메이션
- **JavaScript (Vanilla)**: 부드러운 스크롤, 애니메이션

## 📝 라이선스

개인 포트폴리오입니다. 자유롭게 수정 및 사용하세요.

## 💡 팁

- 자주 업데이트하세요 (최신 프로젝트 추가)
- 프로젝트 설명은 구체적으로 작성
- 링크는 정확하게 (이력서, GitHub 등)
- 정기적으로 디자인 트렌드 확인하고 개선

---

**마지막 수정**: 2024년
**작성자**: 김우진