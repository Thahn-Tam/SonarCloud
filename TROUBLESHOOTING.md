# Troubleshooting - Giải quyết lỗi thường gặp

## Lỗi thường gặp và cách khắc phục

### 1. Lỗi: "Module jest-expo should have jest-preset.js"

**Nguyên nhân:** Version jest-expo không tương thích với Expo SDK 54

**Giải pháp:**
```powershell
npm install jest-expo@^54.0.14 --save-dev --legacy-peer-deps
```

---

### 2. Lỗi: "Cannot find module '@testing-library/react-native'"

**Nguyên nhân:** Package chưa được cài đặt

**Giải pháp:**
```powershell
npm install --save-dev --legacy-peer-deps @testing-library/react-native@^12.9.0
```

---

### 3. Lỗi: "Cannot find module 'expo-router'"

**Nguyên nhân:** expo-router chưa được mock đúng cách

**Giải pháp:** Đảm bảo trong test file có:
```typescript
jest.mock('expo-router', () => ({
  useRouter: jest.fn(() => ({ replace: jest.fn() })),
}));
```

---

### 4. Lỗi: "Property 'container' does not exist"

**Nguyên nhân:** React Native Testing Library không có `container` property

**Giải pháp:** Thay `container` bằng cách khác:
```typescript
// ❌ SAI
const { container } = render(<Component />);
expect(container).toBeTruthy();

// ✅ ĐÚNG
const { getByText } = render(<Component />);
expect(getByText('Some Text')).toBeTruthy();
```

---

### 5. Lỗi: "Cannot find module '../app/onboarding'"

**Nguyên nhân:** Đường dẫn import sai hoặc file không tồn tại

**Giải pháp:** Kiểm tra:
- File có tồn tại không: `app/onboarding.tsx`
- Đường dẫn import đúng không
- ModuleNameMapper trong jest config có đúng không

---

### 6. Lỗi: "SyntaxError: Unexpected token '<'"

**Nguyên nhân:** Jest chưa được cấu hình để xử lý JSX/TSX

**Giải pháp:** Đảm bảo `jest-expo` preset được cấu hình trong `package.json`:
```json
{
  "jest": {
    "preset": "jest-expo"
  }
}
```

---

### 7. Lỗi: "TypeError: Cannot read property 'render' of undefined"

**Nguyên nhân:** React Native Testing Library chưa được import đúng

**Giải pháp:** Kiểm tra import:
```typescript
import { render, fireEvent } from '@testing-library/react-native';
```

---

### 8. Lỗi khi chạy test: "No tests found"

**Nguyên nhân:** Jest không tìm thấy test files

**Giải pháp:**
- Kiểm tra test files có đuôi `.test.tsx` hoặc `.test.ts`
- Kiểm tra test files nằm trong `__tests__` folder hoặc cùng folder với component
- Kiểm tra `testMatch` trong jest config

---

## Kiểm tra cấu hình

### 1. Kiểm tra dependencies đã cài đặt:
```powershell
npm list jest jest-expo @testing-library/react-native
```

### 2. Kiểm tra jest config:
```powershell
# Xem jest config trong package.json
cat package.json | Select-String -Pattern "jest" -Context 0,20
```

### 3. Chạy test với verbose để xem chi tiết:
```powershell
npm test -- --verbose
```

---

## Các bước debug

1. **Xóa cache và cài lại:**
```powershell
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install --legacy-peer-deps
```

2. **Chạy test với debug mode:**
```powershell
npm test -- --no-cache --verbose
```

3. **Kiểm tra jest.setup.js có đúng không:**
```powershell
cat jest.setup.js
```

---

## Liên hệ hỗ trợ

Nếu vẫn gặp lỗi, vui lòng cung cấp:
1. **Toàn bộ error message** từ terminal
2. **File test** đang gặp lỗi
3. **Output của:** `npm test -- --verbose`

