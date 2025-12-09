# Hướng dẫn chạy lệnh trong PowerShell

## ⚠️ Lưu ý quan trọng về PowerShell

Trong PowerShell, **KHÔNG dùng backslash `\` để xuống dòng**. Thay vào đó:

### ❌ SAI (sẽ gây lỗi):
```powershell
npm install --save-dev --legacy-peer-deps \
  jest \
  @testing-library/react-native
```

### ✅ ĐÚNG - Cách 1: Dùng backtick `` ` ``
```powershell
npm install --save-dev --legacy-peer-deps `
  jest `
  @testing-library/react-native `
  @testing-library/jest-native `
  jest-expo@^54.0.14 `
  @types/jest `
  react-test-renderer@19.1.0
```

### ✅ ĐÚNG - Cách 2: Chạy trên một dòng (Khuyến nghị)
```powershell
npm install --save-dev --legacy-peer-deps jest @testing-library/react-native @testing-library/jest-native jest-expo@^54.0.14 @types/jest react-test-renderer@19.1.0
```

---

## Các bước cài đặt và chạy test

### Bước 1: Vào thư mục project
```powershell
cd Deadline_Management_App
```

### Bước 2: Cài đặt dependencies (chạy trên một dòng)
```powershell
npm install --save-dev --legacy-peer-deps jest @testing-library/react-native @testing-library/jest-native jest-expo@^54.0.14 @types/jest react-test-renderer@19.1.0
```

**Hoặc nếu muốn dùng backtick:**
```powershell
npm install --save-dev --legacy-peer-deps `
  jest `
  @testing-library/react-native `
  @testing-library/jest-native `
  jest-expo@^54.0.14 `
  @types/jest `
  react-test-renderer@19.1.0
```

### Bước 3: Kiểm tra cài đặt
```powershell
npm list jest-expo
```

### Bước 4: Chạy tests
```powershell
npm test
```

### Bước 5: Chạy test với coverage
```powershell
npm run test:coverage
```

---

## Troubleshooting

### Lỗi: "Module jest-expo should have jest-preset.js"

**Giải pháp:** Đảm bảo đã cài đúng version jest-expo tương thích với Expo SDK 54:
```powershell
npm install jest-expo@^54.0.14 --save-dev --legacy-peer-deps
```

### Lỗi: "ENOENT: no such file or directory, open 'C:\package.json'"

**Nguyên nhân:** Đang dùng backslash `\` để xuống dòng trong PowerShell

**Giải pháp:** Dùng backtick `` ` `` hoặc chạy trên một dòng

### Lỗi: "Cannot find module"

**Giải pháp:** Xóa node_modules và cài lại:
```powershell
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install --legacy-peer-deps
```

---

## Kiểm tra kết quả

Sau khi chạy `npm test`, bạn sẽ thấy output như:

```
PASS  __tests__/Onboarding.test.tsx
PASS  __tests__/HomeTab.test.tsx

Test Suites: 2 passed, 2 total
Tests:       25 passed, 25 total
```

Nếu thấy lỗi, copy toàn bộ error message và gửi lại để được hỗ trợ.

