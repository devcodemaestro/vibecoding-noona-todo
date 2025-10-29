# 할일 관리 앱 (Todo App)

Firebase Realtime Database를 사용한 할일 관리 웹 애플리케이션입니다.

## 🚀 기능

- ✅ 할 일 추가
- ✏️ 할 일 수정
- 🗑️ 할 일 삭제
- ☑️ 완료 상태 토글
- 🔍 필터링 (전체/진행중/완료)
- 📊 통계 표시
- 💾 Firebase Realtime Database 연동
- 🔄 실시간 동기화

## 📋 필요 사항

- Firebase 프로젝트
- Firebase Realtime Database 설정 완료
- Node.js (개발용, 선택사항)

## 🔧 설치 및 설정

### 1. 로컬 개발 환경

1. 저장소 클론:

```bash
git clone <your-repo-url>
cd vibecoding-noona-todo
```

2. Firebase 설정 파일 생성:

```bash
cp config.js.example config.js
```

3. `config.js` 파일을 열고 Firebase 설정 값을 입력하세요:

```javascript
export const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  databaseURL: "YOUR_DATABASE_URL",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
};
```

4. 로컬 서버 실행:
   - VS Code의 Live Server 확장 사용
   - 또는 Python: `python -m http.server 8000`
   - 또는 Node.js: `npx serve`

### 2. Firebase 보안 규칙 설정

Firebase Console > Realtime Database > Rules에서 다음 규칙을 설정하세요:

```json
{
  "rules": {
    "todos": {
      ".read": true,
      ".write": true
    }
  }
}
```

> **보안 강화 권장 사항**: 프로덕션 환경에서는 인증을 추가하고 규칙을 더 엄격하게 설정하세요.

### 3. Firebase API 키 제한 설정 (선택사항)

Firebase Console > Authentication > Settings > Authorized domains에서 허용된 도메인만 설정하여 보안을 강화할 수 있습니다.

## 🌐 GitHub Pages 배포

### 방법 1: 자동 배포 (GitHub Actions 사용)

1. GitHub 저장소 생성 및 코드 푸시

2. GitHub Secrets 설정:

   - 저장소 Settings > Secrets and variables > Actions
   - 다음 Secrets 추가:
     - `FIREBASE_API_KEY`
     - `FIREBASE_AUTH_DOMAIN`
     - `FIREBASE_DATABASE_URL`
     - `FIREBASE_PROJECT_ID`
     - `FIREBASE_STORAGE_BUCKET`
     - `FIREBASE_MESSAGING_SENDER_ID`
     - `FIREBASE_APP_ID`

3. GitHub Pages 활성화:

   - Settings > Pages
   - Source를 "GitHub Actions"로 선택

4. 코드를 푸시하면 자동으로 배포됩니다.

### 방법 2: 수동 배포

1. `config.js`에 실제 Firebase 설정 값 입력
2. 모든 파일을 GitHub에 푸시
3. Settings > Pages에서 배포 브랜치 선택

> **참고**: `config.js`는 `.gitignore`에 포함되어 있지만, 배포를 위해 커밋해야 합니다. GitHub Secrets 방식을 사용하는 것이 더 안전합니다.

## ⚠️ 보안 고려사항

### Firebase API 키 노출에 대한 설명

Firebase Web API 키는 **의도적으로 클라이언트에 노출**되도록 설계되었습니다. 이것은 Firebase의 정상적인 동작입니다.

**왜 안전한가?**

- Firebase는 보안 규칙을 통해 데이터베이스 접근을 제어합니다
- API 키만으로는 데이터베이스에 접근할 수 없습니다
- 보안 규칙이 실제 데이터 보호를 담당합니다

**추가 보안 조치:**

1. Firebase Console > Authentication > Settings에서 API 키 제한 설정
2. Firebase 보안 규칙 강화 (인증 추가 등)
3. HTTPS 사용 (GitHub Pages는 기본 제공)

## 📁 프로젝트 구조

```
vibecoding-noona-todo/
├── index.html          # 메인 HTML 파일
├── style.css          # 스타일시트
├── script.js          # JavaScript 로직
├── config.js          # Firebase 설정 (로컬 개발용)
├── config.js.example   # 설정 파일 예제
├── .gitignore         # Git 무시 파일 목록
├── .github/           # GitHub Actions 워크플로우
│   └── workflows/
│       └── deploy.yml
└── README.md          # 이 파일
```

## 🔍 문제 해결

### 데이터가 저장되지 않아요

- Firebase Console에서 Realtime Database가 생성되었는지 확인
- 보안 규칙이 올바르게 설정되었는지 확인
- 브라우저 콘솔에서 에러 메시지 확인

### 400 에러가 발생해요

- Firebase 보안 규칙 확인
- API 키와 프로젝트 설정이 일치하는지 확인

## 📝 라이선스

이 프로젝트는 자유롭게 사용할 수 있습니다.
