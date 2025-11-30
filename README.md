# 도서 대여·반납 자동화 시스템

공공/작은도서관을 위한 도서 대여·반납 자동화 시스템 MVP.

## 기술 스택

- Vite + React + TypeScript
- TailwindCSS 3.4+
- Firebase (Auth, Firestore, Storage, Functions, Cloud Messaging)
- Vercel 배포

## 기능

### 이용자 기능
- 바코드/QR 스캔으로 도서 검색
- 대여 및 반납 처리
- 반납 예정일 안내

### 사서 기능
- 도서 등록/수정/삭제
- CSV 대량 업로드
- 대여/반납 이력 조회
- 연체자 관리

## 설치 및 실행

1. 의존성 설치:
   ```bash
   npm install
   ```

2. Firebase 설정:
   - Firebase 프로젝트 생성
   - .env 파일에 Firebase 설정 값 입력

3. 개발 서버 실행:
   ```bash
   npm run dev
   ```

## 배포

Vercel에 배포:
1. Vercel 계정 생성
2. 프로젝트 연결
3. 환경변수 설정
4. 배포

## Firebase Functions

functions 폴더에 연체 처리 함수 포함.

배포 시:
```bash
firebase deploy --only functions
```
