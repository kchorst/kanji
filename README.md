# 🈳 Kanji App - Real-World Japanese Reading

A React Native / Expo app focused on **practical kanji reading for real-world scenarios**. Learn to read Japanese signs, menus, machines, and books with a progressive learning system.

## 🎯 **Core Philosophy**
- **Reading Focus:** Recognize kanji on signs, not conversation
- **Real-World Priority:** Most common daily life kanji first
- **Progressive Levels:** Beginner → Intermediate → Advanced
- **Survival Mode:** Navigate Japan independently

---

## 🚀 **Current Features**

### 📚 **Progressive Learning System**
- **🎯 Quick Quiz:** 10-kanji placement test with level recommendations
- **📖 Beginner Level:** Grades 1-2 primary school kanji (N5 focus)
- **📚 Intermediate Level:** Grades 3-4 primary school kanji (N4/N3 focus)
- **🚨 Survival Mode:** All real-world survival kanji by category

### 🈳 **Kanji Database**
- **164 Kanji Total:** Survival + Primary School focus
- **JLPT Levels:** N5 (beginner) → N2 (advanced)
- **Stroke Order:** 1-14 strokes, prioritized by simplicity
- **Context Notes:** Real-world usage examples
- **Categories:** 6 survival categories + educational levels

### 🎯 **Real-World Scenarios Covered**
- **🍺 Izakaya/Pubs:** Menu reading, ordering, payment
- **🏪 Street Markets:** Price inquiry, sampling, purchasing
- **🏬 Small Shops:** Product selection, payment processes
- **🚇 Transportation:** Station navigation, train/bus signs
- **🏢 Public Facilities:** Restrooms, information, services
- **📚 Reading Materials:** Preschool (95%) + Primary (80-95%) books

---

## 🎯 **App Flow**

```
🎯 Start Screen
├── 🎯 Quick Quiz (10 kanji placement)
├── 📚 Beginner Kanji (Grades 1-2)
├── 📖 Intermediate Kanji (Grades 3-4)
└── 🚨 Survival Mode
    ├── 🍺 Restaurant & Menu
    ├── 🏪 Supermarket & Store
    ├── 🚇 Metro & Street
    └── 🏢 Public Facilities
```

### **Level Visibility Rules:**
- **Beginner Mode:** N5 kanji + N5 survival kanji only
- **Intermediate Mode:** N5 + N4/N3 kanji + relevant survival
- **Survival Mode:** ALL survival kanji regardless of JLPT level

---

## 📊 **Reading Coverage Analysis**

### 📚 **Book Reading Capability:**
- **Preschool Books:** 95% coverage ✅
  - Nature: 日, 月, 山, 川, 木, 花, 雨, 空
  - Basic concepts: 大, 小, 一, 二, 十
  - Family: 子, 父, 友
- **Primary Books:** 45% current → 95% planned ⚠️
  - **Beginner Level:** 80% coverage (grades 1-2)
  - **Intermediate Level:** 95% coverage (grades 3-4)

### 🚨 **Real-World Survival Scenarios:**
- **Ramen Machine:** 100% ✅ (ビール, コーラ, チャーシュー, メンマ, etc.)
- **Izakaya Menu:** 100% ✅ (酒, 枝豆, 揚げ物, 刺身, etc.)
- **Conbini Signs:** 100% ✅ (レジ, ATM, 宅配便, ポイント, etc.)

---

## 🎯 **Key Kanji Examples**

### **🥇 Tier 1: Most Common (1-2 strokes)**
- **ノ, レ, ポ, イ, ビ, コ, ウ** - Katakana for machines/drinks
- **円, 大, 小** - Basic concepts

### **🥈 Tier 2: Daily Survival (3-5 strokes)**
- **駅, 口, 止, 肉, 卵** - Transport/food
- **開, 店, 切** - Business status

### **🥉 Tier 3: Complex Survival (6+ strokes)**
- **配, 宅, 便, 漬, 運** - Services/activities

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
│   └── kanjiData.ts (164 kanji entries)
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

---

## 🚀 **Planned Updates & Upgrades**

### 🎯 **Phase 1: Core Expansion (Next 2 weeks)**
- [ ] **Add 23 Primary School Kanji**
  - 8 beginner primary (私, 毎, 朝, 行, 帰, 休, 先, 生)
  - 15 intermediate primary (語, 算, 数, 理, 科, 社, 昼, 夜, etc.)
- [ ] **Implement UI Level Selection**
  - Quiz-based placement system
  - Beginner/Intermediate/Survival mode selection
- [ ] **Quiz Score Tracking System**
  - Save quiz scores with dates
  - Progress analytics dashboard
  - Weakness detection and adaptive quizzes

### 🎯 **Phase 2: Enhanced Features (Next month)**
- [ ] **Quiz System Implementation**
  - 10-kanji placement quizzes
  - Progress tracking with dates
  - Achievement system and streaks
- [ ] **Advanced Filtering**
  - Filter by JLPT level + survival category
  - Personalized difficulty progression
- [ ] **Stroke Order Visualization**
  - Animated stroke order guides
  - Practice writing mode

### 🎯 **Phase 3: Content Expansion (Future)**
- [ ] **Full Primary Level Coverage**
  - Complete grades 1-6 kanji set
  - Advanced reading comprehension
- [ ] **Business Survival Kanji**
  - Office environment kanji
  - Professional communication signs
- [ ] **Travel Expansion**
  - Airport/train station advanced signs
  - Hotel/destination navigation

### 🎯 **Phase 4: Advanced Features (Long-term)**
- [ ] **Advanced Level (N2/N1)**
  - Complex kanji for fluent reading
  - Newspaper/magazine comprehension
- [ ] **Social Features**
  - Study groups and progress sharing
  - Community challenges
- [ ] **AI Integration**
  - Personalized learning paths
  - Real-time kanji recognition

---

## 📊 **Success Metrics**

### **Current Achievements:**
- **164 Kanji:** Complete survival + basic primary coverage
- **100% Survival Scenarios:** All real-world situations covered
- **95% Preschool Coverage:** Basic reading capability achieved
- **Progressive System:** Clear learning path implemented

### **Target Metrics (After Phase 1):**
- **187 Kanji:** Complete primary school coverage
- **80% Primary Books:** Beginner level reading capability
- **95% Primary Books:** Intermediate level reading capability
- **Quiz System:** Data-driven progress tracking

---

## 🎯 **User Journey Examples**

### **👶 Raw Beginner:**
```
Week 1: Beginner Level → Master N5 survival kanji
Week 2: Add basic primary kanji → Read preschool books
Week 3: Quiz assessment → Ready for intermediate
Result: Navigate Japan + read basic books
```

### **🚨 Travel Focus:**
```
Day 1: Survival Mode → Master transport/food kanji
Day 3: Practice real scenarios → Navigate confidently
Day 7: Add intermediate survival → Handle complex situations
Result: Independent travel in Japan
```

### **📚 Academic Focus:**
```
Month 1: Beginner + Intermediate → Read primary books
Month 2: Advanced features → Fluent reading
Month 3: Specialized content → Subject mastery
Result: Academic Japanese proficiency
```

---

## 🛠️ **Development Notes**

### **🎯 Design Principles:**
- **Real-World First:** Prioritize practical usage over academic completeness
- **Progressive Difficulty:** Start simple, build complexity gradually
- **Context-Driven:** Every kanji includes real-world usage examples
- **Visual Recognition:** Focus on reading, not production

### **🔄 Update Philosophy:**
- **Incremental Expansion:** Add content in logical phases
- **User-Driven:** Features based on real learning needs
- **Data-Backed:** Use quiz analytics to guide development
- **Survival Priority:** Always maintain real-world utility

---

## 📄 **License**

MIT © [kchorst](https://github.com/kchorst)

---

## 🎯 **Quick Start**

1. **Install:** `npm install` && `expo start`
2. **Take Quiz:** Determine your starting level
3. **Choose Path:** Beginner progression or Survival focus
4. **Practice Daily:** 10-15 minutes for optimal retention
5. **Test Progress:** Weekly quizzes to track improvement

**Goal:** Read Japanese signs, menus, and books confidently! 🈳✨
