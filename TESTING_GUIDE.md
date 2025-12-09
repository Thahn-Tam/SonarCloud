# Hướng dẫn Testing cho Deadline Management App

Tài liệu này hướng dẫn từng bước để setup và chạy tests theo TUTORIAL.md

---

## Bước 1: Kiểm tra cài đặt dependencies ✅

Các dependencies đã được cài đặt:
- jest
- jest-expo
- @testing-library/react-native
- @testing-library/jest-native
- react-test-renderer@19.1.0
- @types/jest

**Kiểm tra:**
```powershell
cd Deadline_Management_App
npm list jest
npm list @testing-library/react-native
```

---

## Bước 2: Chạy tests lần đầu

```powershell
npm test
```

**Kết quả mong đợi:**
```
PASS  __tests__/Onboarding.test.tsx
PASS  __tests__/HomeTab.test.tsx

Test Suites: 2 passed, 2 total
Tests:       X passed, X total
```

---

## Bước 3: Chạy test với coverage

```powershell
npm run test:coverage
```

**Kết quả mong đợi:**
```
------------------------------------------|---------|----------|---------|---------|-------------------
File                                      | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s
------------------------------------------|---------|----------|---------|---------|-------------------
All files                                 |   XX.XX |     XX.X |   XX.XX |   XX.XX |
 app/onboarding.tsx                       |    XX.X |     XX.X |    XX.X |    XX.X |
 app/(tabs)/index.tsx                     |    XX.X |     XX.X |    XX.X |    XX.X |
------------------------------------------|---------|----------|---------|---------|-------------------
```

**Yêu cầu:** Coverage ≥ 70%

---

## Bước 4: Khởi tạo Git repository (nếu chưa có)

```powershell
# Kiểm tra xem đã có git chưa
git status

# Nếu chưa có, khởi tạo:
git init

# Kiểm tra .gitignore đã có coverage/
cat .gitignore | Select-String "coverage"

# Nếu chưa có, thêm vào:
Add-Content .gitignore "`ncoverage/`n*.lcov"

# Add và commit
git add .
git commit -m "feat: add unit tests with Jest and React Native Testing Library"
```

---

## Bước 5: Tạo GitHub repository

1. Vào [github.com/new](https://github.com/new)
2. Repository name: `deadline-management-app` (hoặc tên bạn muốn)
3. Description: "Deadline Management App - React Native Testing Demo"
4. Public
5. **KHÔNG** check "Initialize this repository with..."
6. Click **Create repository**

---

## Bước 6: Push code lên GitHub

```powershell
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/deadline-management-app.git
git push -u origin main
```

**Lưu ý:** Thay `YOUR_USERNAME` bằng username GitHub của bạn.

---

## Bước 7: Verify GitHub Actions workflow

Sau khi push, vào GitHub repository:
1. Click tab **Actions**
2. Xem workflow "Run Tests" đang chạy
3. Đợi ~2-3 phút cho workflow complete
4. Click vào workflow run → xem logs
5. Check **Artifacts** section → download `coverage-report`

**Screenshot để nộp:**
- Screenshot workflow success (màu xanh ✓)
- Screenshot coverage trong logs

---

## Bước 8: Setup SonarCloud

### 8.1. Tạo SonarCloud account
1. Vào [sonarcloud.io](https://sonarcloud.io)
2. Click **Log in**
3. Chọn **Log in with GitHub**
4. Authorize SonarCloud

### 8.2. Tạo project trên SonarCloud
1. Click **+** (góc trên phải) → **Analyze new project**
2. Chọn organization (thường là username của bạn)
3. Chọn repository: `deadline-management-app`
4. Click **Set Up**
5. Choose **With GitHub Actions**
6. **QUAN TRỌNG**: Copy 2 thông tin:
   - **SONAR_TOKEN**: Click **Generate Token** → Copy
   - **Organization Key**: Hiển thị trên trang
   - **Project Key**: Tự động generate

### 8.3. Thêm SONAR_TOKEN vào GitHub Secrets
1. Vào GitHub repository
2. **Settings** → **Secrets and variables** → **Actions**
3. Click **New repository secret**
4. Name: `SONAR_TOKEN`
5. Secret: Paste token từ SonarCloud
6. Click **Add secret**

### 8.4. Update sonar-project.properties
Mở file `sonar-project.properties` và thay thế:
```properties
sonar.projectKey=YOUR_PROJECT_KEY
sonar.organization=YOUR_ORGANIZATION_KEY
```

### 8.5. Push và verify
```powershell
git add sonar-project.properties
git commit -m "ci: update SonarCloud configuration"
git push
```

**Verify:**
1. Vào GitHub Actions → xem 2 workflows chạy
2. Đợi ~3-5 phút
3. Vào [sonarcloud.io](https://sonarcloud.io) → chọn project
4. Xem dashboard với metrics:
   - **Coverage**: ~XX%
   - **Reliability**: A
   - **Security**: A
   - **Maintainability**: A

---

## Bước 9: Thêm badges vào README

Update `README.md`, thêm vào đầu file:

```markdown
[![Run Tests](https://github.com/YOUR_USERNAME/deadline-management-app/actions/workflows/test.yml/badge.svg)](https://github.com/YOUR_USERNAME/deadline-management-app/actions/workflows/test.yml)
[![SonarCloud](https://github.com/YOUR_USERNAME/deadline-management-app/actions/workflows/sonarcloud.yml/badge.svg)](https://github.com/YOUR_USERNAME/deadline-management-app/actions/workflows/sonarcloud.yml)
[![Quality Gate Status](https://sonarcloud.io/api/project_badges/measure?project=YOUR_PROJECT_KEY&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=YOUR_PROJECT_KEY)
[![Coverage](https://sonarcloud.io/api/project_badges/measure?project=YOUR_PROJECT_KEY&metric=coverage)](https://sonarcloud.io/summary/new_code?id=YOUR_PROJECT_KEY)
```

```powershell
git add README.md
git commit -m "docs: add badges to README"
git push
```

---

## Checklist hoàn thành

- [ ] Dependencies đã cài đặt
- [ ] Tests chạy thành công (`npm test`)
- [ ] Coverage ≥ 70% (`npm run test:coverage`)
- [ ] Git repository đã khởi tạo
- [ ] Code đã push lên GitHub
- [ ] GitHub Actions workflow chạy thành công
- [ ] SonarCloud project được tạo
- [ ] SONAR_TOKEN đã add vào GitHub Secrets
- [ ] SonarCloud analysis chạy thành công
- [ ] Badges hiển thị trên README

---

## Nộp bài

Mỗi nhóm nộp:

1. **Link GitHub repository**: `https://github.com/YOUR_USERNAME/deadline-management-app`
2. **Link SonarCloud project**: `https://sonarcloud.io/project/overview?id=YOUR_PROJECT_KEY`
3. **Screenshots** (7 ảnh):
   - Onboarding tests passing
   - HomeTab tests passing
   - Coverage report (terminal)
   - GitHub Actions workflow success
   - SonarCloud dashboard
   - SonarCloud coverage detail
   - README với badges

---

## Troubleshooting

### Lỗi: 'jest' is not recognized
```powershell
npm install --save-dev --legacy-peer-deps jest jest-expo @testing-library/react-native @testing-library/jest-native react-test-renderer@19.1.0 @types/jest
```

### Lỗi: Tests fail với "Cannot find module"
Kiểm tra `jest.setup.js` có đầy đủ polyfills

### Lỗi: GitHub Actions fail
Đảm bảo workflow dùng `npm ci --legacy-peer-deps`

### Lỗi: SonarCloud không nhận được coverage
Kiểm tra:
- `sonar-project.properties` có đúng paths
- `coverage/lcov.info` được generate
- SONAR_TOKEN đã add vào GitHub Secrets

---

**Chúc các bạn thành công! 🚀**

