# 🎙️ Chat with Lenny - AI Chatbot

레니 라치츠키(Lenny Rachitsky)의 285개 팟캐스트 에피소드를 학습한 AI 챗봇입니다.

## 🚀 빠른 배포 가이드

### 방법 1: Vercel (가장 추천, 5분 소요)

1. **GitHub에 코드 업로드**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/lenny-chatbot.git
   git push -u origin main
   ```

2. **Vercel 배포**
   - [vercel.com](https://vercel.com) 접속 및 GitHub 계정으로 로그인
   - "New Project" 클릭
   - GitHub 저장소 선택 (lenny-chatbot)
   - "Deploy" 클릭 (설정 불필요, 자동 감지됨)
   - 완료! URL이 생성됩니다 (예: lenny-chatbot.vercel.app)

### 방법 2: Netlify

1. **GitHub에 코드 업로드** (위와 동일)

2. **Netlify 배포**
   - [netlify.com](https://netlify.com) 접속 및 로그인
   - "Add new site" → "Import an existing project"
   - GitHub 저장소 선택
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - "Deploy" 클릭

### 방법 3: 로컬 테스트

```bash
npm install
npm run dev
```

브라우저에서 http://localhost:3000 접속

## 📦 프로젝트 구조

```
lenny-chatbot/
├── index.html          # HTML 엔트리 포인트
├── main.jsx            # React 엔트리 포인트
├── App.jsx             # 메인 챗봇 컴포넌트
├── index.css           # Tailwind CSS
├── package.json        # 패키지 설정
├── vite.config.js      # Vite 설정
├── tailwind.config.js  # Tailwind 설정
└── postcss.config.js   # PostCSS 설정
```

## 🔧 기술 스택

- **React 18** - UI 프레임워크
- **Vite** - 빌드 도구
- **Tailwind CSS** - 스타일링
- **Anthropic Claude API** - AI 응답 생성

## ⚙️ 환경 설정

현재 Anthropic API는 클라이언트 측에서 직접 호출됩니다. 

**프로덕션 환경에서는 반드시 백엔드 서버를 통해 API를 호출하세요!**

보안을 위한 옵션:
1. Vercel Serverless Functions 사용
2. Netlify Functions 사용
3. 별도 백엔드 서버 구축 (Node.js, Python 등)

## 📝 커스터마이징

### 시스템 프롬프트 변경
`App.jsx`의 `lennySystemPrompt` 변수를 수정하세요.

### 스타일 변경
Tailwind CSS 클래스를 수정하거나 `tailwind.config.js`에서 테마를 변경하세요.

### 제안 질문 변경
`suggestions` 배열을 수정하세요.

## 🤝 기여

이슈 리포트와 PR을 환영합니다!

## 📄 라이선스

MIT License

---

Made with ❤️ by Owen
