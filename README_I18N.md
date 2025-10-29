# Hướng dẫn Sử dụng Hệ thống i18n

## Tổng quan

Dự án này sử dụng hệ thống đa ngôn ngữ (i18n) linh hoạt với khả năng tự động extract text và dễ dàng thêm ngôn ngữ mới.

## Cấu trúc Thư mục

```
├── constants/
│   └── languages.ts          # Cấu hình ngôn ngữ được hỗ trợ
├── locales/
│   ├── en.json               # Bản dịch tiếng Anh
│   ├── vi.json               # Bản dịch tiếng Việt
│   └── ja.json               # Bản dịch tiếng Nhật
├── composables/
│   └── useI18nHelpers.ts     # Composable hỗ trợ i18n
├── scripts/
│   └── extract-i18n.js       # Script tự động extract text
└── nuxt.config.ts            # Cấu hình Nuxt i18n
```

## Ngôn ngữ Được Hỗ trợ

Hiện tại hỗ trợ:
- 🇺🇸 **English** (en)
- 🇻🇳 **Tiếng Việt** (vi) - Ngôn ngữ mặc định
- 🇯🇵 **日本語** (ja)

## Sử dụng trong Code

### 1. Trong Template Vue

```vue
<template>
  <div>
    <h1>{{ $t('home.title') }}</h1>
    <p>{{ $t('home.description') }}</p>
    <button>{{ $t('buttons.save') }}</button>
  </div>
</template>
```

### 2. Trong Script Setup

```vue
<script setup>
import { useI18nHelpers } from '~/composables/useI18nHelpers'

const { t, switchLanguage, currentLanguage, formatDate } = useI18nHelpers()

// Dịch với fallback
const title = t('page.title', 'Default Title')

// Chuyển ngôn ngữ
await switchLanguage('en')

// Format theo locale hiện tại
const date = formatDate(new Date())
</script>
```

### 3. Sử dụng Composable

```typescript
// Trong composable hoặc plugin
const { t, isLanguageSupported, getLanguageByCode } = useI18nHelpers()

if (isLanguageSupported('fr')) {
  console.log('French is supported')
}

const language = getLanguageByCode('vi')
console.log(language?.nativeName) // "Tiếng Việt"
```

## Scripts Tự động

### 1. Extract Hardcoded Text

```bash
# Tìm và gợi ý text cần dịch
npm run i18n:extract-custom
```

Script này sẽ:
- Quét tất cả file Vue/JS/TS
- Tìm text hardcode (chuỗi trong dấu ngoặc kép)
- Gợi ý key i18n và cách replace
- Tạo JSON cho tất cả ngôn ngữ

### 2. Vue-i18n-extract (Nếu cần)

```bash
# Báo cáo missing/unused keys
npm run i18n:report

# Tự động thêm missing keys
npm run i18n:add
```

## Thêm Ngôn ngữ Mới

### Bước 1: Cập nhật Constants

Mở `constants/languages.ts` và thêm ngôn ngữ mới:

```typescript
export const SUPPORTED_LANGUAGES: Language[] = [
  // ... các ngôn ngữ hiện tại
  {
    code: 'fr',
    name: 'French',
    nativeName: 'Français',
    flag: '🇫🇷',
    rtl: false,
    dateFormat: 'dd/MM/yyyy',
    numberFormat: 'fr-FR'
  },
  {
    code: 'ko',
    name: 'Korean',
    nativeName: '한국어',
    flag: '🇰🇷',
    rtl: false,
    dateFormat: 'yyyy.MM.dd',
    numberFormat: 'ko-KR'
  }
]
```

### Bước 2: Tạo File Locale

Tạo file `locales/fr.json` và `locales/ko.json`:

```json
{
  "navigation": {
    "home": "Accueil",
    "about": "À propos"
  },
  "buttons": {
    "save": "Sauvegarder",
    "cancel": "Annuler"
  }
}
```

### Bước 3: Cập nhật Nuxt Config (Tự động)

File `nuxt.config.ts` sẽ tự động load ngôn ngữ mới từ constants.

### Bước 4: Test

```bash
# Chạy để kiểm tra
npm run dev

# Extract script sẽ tự động hỗ trợ ngôn ngữ mới
npm run i18n:extract-custom
```

## Cấu trúc Key Translation

### Quy tắc Đặt tên

```typescript
// ❌ Không nên
$t('loginButton')
$t('userNameLabel')

// ✅ Nên
$t('buttons.login')
$t('forms.userName')
$t('pages.home.title')
$t('components.header.logo')
```

### Phân nhóm theo Tính năng

```json
{
  "auth": {
    "login": {
      "title": "Đăng nhập",
      "email": "Email",
      "password": "Mật khẩu",
      "submit": "Đăng nhập",
      "forgotPassword": "Quên mật khẩu?"
    },
    "register": {
      "title": "Đăng ký",
      "confirmPassword": "Xác nhận mật khẩu"
    }
  },
  "dashboard": {
    "title": "Bảng điều khiển",
    "stats": {
      "users": "Người dùng",
      "orders": "Đơn hàng"
    }
  }
}
```

## Pluralization

```vue
<template>
  <!-- Đơn giản -->
  <p>{{ $t('items', { count: 5 }, 5) }}</p>
  
  <!-- Phức tạp -->
  <p>{{ $t('notifications', { count: unreadCount }, unreadCount) }}</p>
</template>
```

Trong locale files:

```json
{
  "items": "không có item | 1 item | {count} items",
  "notifications": "không có thông báo | 1 thông báo mới | {count} thông báo mới"
}
```

## Interpolation

```vue
<template>
  <p>{{ $t('welcome', { name: user.name, company: 'ihub' }) }}</p>
</template>
```

```json
{
  "welcome": "Chào mừng {name} đến với {company}!"
}
```

## Format theo Locale

```vue
<script setup>
const { formatDate, formatNumber, formatCurrency } = useI18nHelpers()

// Tự động theo ngôn ngữ hiện tại
const date = formatDate(new Date())           // vi: "25/12/2024", en: "12/25/2024"
const number = formatNumber(1234567.89)       // vi: "1.234.567,89", en: "1,234,567.89"
const price = formatCurrency(99.99, 'USD')    // vi: "99,99 US$", en: "$99.99"
</script>
```

## Chuyển Ngôn ngữ

### Trong Component

```vue
<script setup>
const { switchLanguage, currentLanguage, availableLanguages } = useI18nHelpers()

// Chuyển ngôn ngữ (có persist vào localStorage)
await switchLanguage('en')

// Hiển thị ngôn ngữ hiện tại
console.log(currentLanguage.value.nativeName) // "English"

// Lấy danh sách ngôn ngữ cho dropdown
const options = availableLanguages.value
</script>

<template>
  <select @change="switchLanguage($event.target.value)">
    <option 
      v-for="lang in availableLanguages" 
      :key="lang.code"
      :value="lang.code"
    >
      {{ lang.label }}
    </option>
  </select>
</template>
```

## Tips & Best Practices

### 1. Workflow Đề xuất

1. **Viết code với hardcoded text** trước
2. **Chạy extract script** để tìm text cần dịch
3. **Thêm keys vào locale files** theo gợi ý
4. **Replace hardcoded text** bằng `$t('key')`
5. **Test trên tất cả ngôn ngữ**

### 2. Xử lý Missing Keys

```vue
<script setup>
const { translate, hasTranslation } = useI18nHelpers()

// Với fallback
const title = translate('page.title', 'Default Title')

// Kiểm tra tồn tại
if (hasTranslation('feature.newFeature')) {
  // Hiển thị tính năng mới
}
</script>
```

### 3. SEO và Meta Tags

```vue
<script setup>
const { t } = useI18n()

// Trong page component
useSeoMeta({
  title: t('meta.home.title'),
  description: t('meta.home.description'),
  ogTitle: t('meta.home.title'),
  ogDescription: t('meta.home.description')
})
</script>
```

### 4. Dynamic Imports (Lazy Loading)

Nuxt đã được cấu hình `lazy: true`, locale files sẽ được load khi cần.

## Troubleshooting

### Lỗi thường gặp

1. **Text không hiển thị**: Kiểm tra key có tồn tại trong locale file
2. **Script extract không hoạt động**: Kiểm tra path trong `scripts/extract-i18n.js`
3. **Ngôn ngữ mới không xuất hiện**: Đảm bảo đã thêm vào `constants/languages.ts`
4. **Format sai**: Kiểm tra `numberFormat` trong language config

### Debug

```vue
<script setup>
const { getMissingKeys } = useI18nHelpers()

// Trong development
if (import.meta.dev) {
  const missing = getMissingKeys(['some.key', 'another.key'])
  console.log('Missing keys:', missing)
}
</script>
```

## Kết luận

Hệ thống i18n này được thiết kế để:
- ✅ Dễ dàng thêm ngôn ngữ mới
- ✅ Tự động extract text cần dịch
- ✅ Type-safe với TypeScript
- ✅ Performance tốt với lazy loading
- ✅ Hỗ trợ format theo locale
- ✅ Tích hợp tốt với Nuxt 3

Chỉ cần thêm ngôn ngữ vào `constants/languages.ts` và tạo file locale tương ứng là đã có thể sử dụng ngay! 