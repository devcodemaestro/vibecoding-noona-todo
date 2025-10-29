# GitHub Pages 배포 가이드

이 가이드는 Firebase 설정을 GitHub Secrets로 안전하게 관리하며 GitHub Pages에 배포하는 방법을 설명합니다.

## 📋 사전 준비

1. GitHub 계정
2. Firebase 프로젝트 생성 완료
3. Firebase Realtime Database 설정 완료

## 🔐 1단계: GitHub Secrets 설정

### Firebase 설정 값 가져오기

Firebase Console에서 다음 정보를 확인하세요:

- API Key
- Auth Domain
- Database URL
- Project ID
- Storage Bucket
- Messaging Sender ID
- App ID

### GitHub Secrets 추가

1. GitHub 저장소로 이동
2. **Settings** > **Secrets and variables** > **Actions** 클릭
3. **New repository secret** 클릭하여 다음 Secrets을 하나씩 추가:

```
FIREBASE_API_KEY =
FIREBASE_AUTH_DOMAIN =
FIREBASE_DATABASE_URL =
FIREBASE_PROJECT_ID =
FIREBASE_STORAGE_BUCKET =
FIREBASE_MESSAGING_SENDER_ID =
FIREBASE_APP_ID =
```

> ⚠️ 실제 값은 본인의 Firebase 프로젝트 설정을 사용하세요!

## 🚀 2단계: GitHub Pages 활성화

1. 저장소 **Settings** > **Pages** 이동
2. **Source**를 **"GitHub Actions"**로 선택
3. 저장

## 📤 3단계: 코드 푸시 및 배포

### 처음 배포하는 경우

1. Git 저장소 초기화 (아직 안 했다면):

```bash
git init
git add .
git commit -m "Initial commit"
```

2. GitHub 저장소 생성 후 연결:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

3. 코드를 푸시하면 GitHub Actions가 자동으로 실행됩니다.

### 이미 저장소가 있는 경우

```bash
git add .
git commit -m "Add GitHub Pages deployment"
git push
```

## ✅ 4단계: 배포 확인

1. GitHub 저장소의 **Actions** 탭에서 워크플로우 실행 상태 확인
2. 배포가 완료되면 **Settings** > **Pages**에서 사이트 URL 확인
3. 배포된 사이트에 접속하여 앱이 정상 작동하는지 확인

## 🔧 로컬 개발 환경 설정

로컬에서 개발할 때는 `config.js` 파일을 직접 생성해야 합니다:

1. `config.js.example` 파일을 복사:

```bash
cp config.js.example config.js
```

2. `config.js` 파일을 열고 실제 Firebase 설정 값으로 수정

3. 로컬 서버 실행:
   - VS Code Live Server
   - 또는 `python -m http.server 8000`
   - 또는 `npx serve`

## 🛡️ 보안 설정

### Firebase 보안 규칙

Firebase Console > Realtime Database > Rules:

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

### API 키 제한 (선택사항)

Firebase Console > Authentication > Settings > Authorized domains에서 허용된 도메인 설정

## ❓ 문제 해결

### 배포가 실패해요

- GitHub Secrets가 모두 올바르게 설정되었는지 확인
- Actions 탭에서 에러 로그 확인
- Firebase 설정 값이 올바른지 확인

### 사이트가 작동하지 않아요

- 브라우저 콘솔에서 에러 확인
- Firebase 보안 규칙 확인
- 네트워크 탭에서 Firebase 연결 확인

### config.js를 찾을 수 없다는 에러가 발생해요

- GitHub Actions가 실행되었는지 확인
- Secrets가 올바르게 설정되었는지 확인
- `deploy.yml` 워크플로우 파일이 `.github/workflows/`에 있는지 확인

## 📝 참고 사항

- GitHub Pages는 무료로 제공됩니다
- 커스텀 도메인을 사용할 수 있습니다
- HTTPS가 자동으로 활성화됩니다
- 코드를 푸시할 때마다 자동으로 재배포됩니다
