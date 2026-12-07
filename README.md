# 🈳 Kanji App - Real-World Japanese Reading

A React Native / Expo app focused on **practical kanji recognition for real-world reading** (signs, menus, daily-life text).

## Version

This README describes **v2.0** of the app.

## What’s in v2.0

### Browse modes
- **Browse by Fields**
  - By Radical
  - By Stroke Count
  - By Type / JLPT (shows kanji counts per button)
- **Browse by Sets**
  - Fixed sets of 20 kanji (Set 1, Set 2, ...)
- **Common Kanji**
  - Transportation, Shopping, Daily Signs, Restaurant & Menu, Public Facilities, Emergency
- **Daily Terms**
  - Small phrase list (izakaya + ramen) for quick recognition

### Kanji screens
- **Kanji detail screen** with PREV / MORE / NEXT navigation
- **Examples screen** (shows usage examples + menu/daily-term examples)

### Data included
- **258 kanji** in `_data/kanjiData.ts`
- **36 daily terms** in `_data/dailyTerms.ts`

---

## 📱 **Technical Implementation**

### **🔧 Tech Stack**
- **React Native** with **Expo Router**
- **TypeScript** for type safety
- **Expo** for cross-platform deployment

---

## 🧑‍💻 Development (Local)

### Prereqs
- Node.js (LTS recommended)
- Git
- Expo account (optional for local dev, required for cloud builds)

### Install
```bash
npm install
```

### Run
```bash
npm run start
```

Then:
- Press `a` for Android (needs Android Studio emulator or a device)
- Press `i` for iOS (Mac required)
- Press `w` for web

If `npm`/`npx` fails on Windows PowerShell due to script policy, run commands from **cmd.exe** or change your execution policy.

---

## 🏗️ Build / Compile (Expo Cloud)

Expo’s hosted build service is **EAS Build**.

### 1) Install EAS CLI
```bash
npm install -g eas-cli
```

### 2) Login
```bash
eas login
```

### 3) Configure the project (first time only)
```bash
eas build:configure
```

This creates `eas.json` and sets up native build configuration.

### 4) Build

Android (APK/AAB):
```bash
eas build -p android
```

iOS (IPA, requires Apple credentials through EAS):
```bash
eas build -p ios
```

EAS will give you a link to download the build artifact.

---

## 🌐 Web Build

For local web dev:
```bash
npm run web
```

To export a static web build:
```bash
npx expo export --platform web
```

The output is written to a `dist/` folder (static files).

---

## ⬆️ Update GitHub

### 1) Check changes
```bash
git status
```

### 2) Commit
```bash
git add -A
git commit -m "Update UI + daily terms"
```

### 3) Push
```bash
git push
```

If this is the first push for the branch:
```bash
git push -u origin HEAD
```

### **📂 File Structure**
```
kanji/
├── app/
│   ├── screens/
│   │   ├── SelectionMethodScreen.tsx
│   │   ├── SurvivalModeScreen.tsx
│   │   ├── KanjiDisplayScreen.tsx
│   │   └── ...
│   └── _layout.tsx
├── _data/
│   ├── kanjiData.ts (258 kanji entries)
│   ├── dailyTerms.ts (36 terms)
│   └── usageData.ts
└── README.md
```

### **🗄️ Data Structure**
```typescript
interface Kanji {
  id: number;
  symbol: string;
  onyomi: string[];
  kunyomi: string[];
  englishTranslation: string[];
  mainReadingRomaji: string;
  radical: string;
  strokeCount: number;
  type: string;
  jlptLevel?: string;
  categories?: SurvivalCategory[];
  contextNotes?: string[];
  difficultyLevel?: 'beginner' | 'intermediate' | 'advanced';
}
```

## � **License**

Project source is licensed under the [PolyForm Noncommercial License 1.0.0](LICENSE). Earlier versions retain their [historical license](LICENSE-LEGACY.md).

---

## 🎯 **Quick Start**

1. **Install:** `npm install`
2. **Run:** `npm run start`
3. **Browse:** Fields / Sets / Common Kanji / Daily Terms
4. **Tap MORE:** Open Examples for the current kanji
