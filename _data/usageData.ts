// app/_data/usageData.ts
// This file defines the structure for Kanji usage examples and provides a list of common usage examples.

export interface KanjiUsage {
  id: number;
  kanjiId: number;
  mainReadingRomaji: string; // Primary Romaji pronunciation from kanjiData
  usageExamples: {
    japanese: string;
    furigana?: string; // Optional: furigana for the example phrase
    romaji: string;
    english: string;
  }[];
}

export const kanjiUsageList: KanjiUsage[] = [
  {
    id: 1,
    kanjiId: 1, // 日 - Nichi, Hi
    mainReadingRomaji: "nichi / hi",
    usageExamples: [
      {
        japanese: "日本",
        romaji: "Nihon",
        english: "Japan",
      },
      {
        japanese: "毎日",
        romaji: "Mainichi",
        english: "Every day",
      },
    ],
  },
  {
    id: 2,
    kanjiId: 2, // 一 - Ichi, Hito
    mainReadingRomaji: "ichi / hito",
    usageExamples: [
      {
        japanese: "一つ",
        romaji: "Hitotsu",
        english: "One (thing)",
      },
      {
        japanese: "一番",
        romaji: "Ichiban",
        english: "Number one / The best",
      },
    ],
  },
  {
    id: 3,
    kanjiId: 3, // 国 - Koku, Kuni
    mainReadingRomaji: "koku / kuni",
    usageExamples: [
      {
        japanese: "外国",
        romaji: "Gaikoku",
        english: "Foreign country",
      },
      {
        japanese: "韓国",
        romaji: "Kankoku",
        english: "South Korea",
      },
    ],
  },
  {
    id: 4,
    kanjiId: 4, // 人 - Jin, Nin, Hito
    mainReadingRomaji: "jin / hito",
    usageExamples: [
      {
        japanese: "日本人",
        romaji: "Nihonjin",
        english: "Japanese person",
      },
      {
        japanese: "一人",
        romaji: "Hitori",
        english: "One person",
      },
    ],
  },
  {
    id: 5,
    kanjiId: 5, // 年 - Nen, Toshi
    mainReadingRomaji: "nen / toshi",
    usageExamples: [
      {
        japanese: "去年",
        romaji: "Kyonen",
        english: "Last year",
      },
      {
        japanese: "今年",
        romaji: "Kotoshi",
        english: "This year",
      },
    ],
  },
  {
    id: 6,
    kanjiId: 6, // 大 - Dai, Tai, Oo
    mainReadingRomaji: "dai / oo(kii)",
    usageExamples: [
      {
        japanese: "大きい",
        romaji: "Ōkii",
        english: "Big",
      },
      {
        japanese: "大学生",
        romaji: "Daigakusei",
        english: "University student",
      },
    ],
  },
  {
    id: 7,
    kanjiId: 7, // 十 - Juu, Jitsu, Ju
    mainReadingRomaji: "juu / too",
    usageExamples: [
      {
        japanese: "十分",
        romaji: "Juppun / Jūbun",
        english: "Ten minutes / Enough",
      },
      {
        japanese: "十字架",
        romaji: "Jūjika",
        english: "Cross",
      },
    ],
  },
  {
    id: 8,
    kanjiId: 8, // 二 - Ni, Ji, Futa
    mainReadingRomaji: "ni / futa",
    usageExamples: [
      {
        japanese: "二つ",
        romaji: "Futatsu",
        english: "Two (things)",
      },
      {
        japanese: "二月",
        romaji: "Nigatsu",
        english: "February",
      },
    ],
  },
  {
    id: 9,
    kanjiId: 9, // 本 - Hon, Moto
    mainReadingRomaji: "hon",
    usageExamples: [
      {
        japanese: "日本語",
        romaji: "Nihongo",
        english: "Japanese language",
      },
      {
        japanese: "絵本",
        romaji: "Ehôn",
        english: "Picture book",
      },
    ],
  },
  {
    id: 10,
    kanjiId: 10, // 中 - Chuu, Naka
    mainReadingRomaji: "chuu / naka",
    usageExamples: [
      {
        japanese: "中国",
        romaji: "Chūgoku",
        english: "China",
      },
      {
        japanese: "真ん中",
        romaji: "Mannaka",
        english: "Exact middle",
      },
    ],
  },
  {
    id: 11,
    kanjiId: 11, // 長 - Chou, Naga
    mainReadingRomaji: "chou / naga(i)",
    usageExamples: [
      {
        japanese: "長い",
        romaji: "Nagai",
        english: "Long",
      },
      {
        japanese: "社長",
        romaji: "Shachō",
        english: "Company president",
      },
    ],
  },
  {
    id: 12,
    kanjiId: 12, // 出 - Shutsu, Sui, De, Da
    mainReadingRomaji: "shutsu / de(ru)",
    usageExamples: [
      {
        japanese: "出る",
        romaji: "Deru",
        english: "To go out",
      },
      {
        japanese: "出口",
        romaji: "Deguchi",
        english: "Exit",
      },
    ],
  },
  {
    id: 13,
    kanjiId: 13, // 三 - San, Zou, Mi
    mainReadingRomaji: "san / mi",
    usageExamples: [
      {
        japanese: "三つ",
        romaji: "Mittsu",
        english: "Three (things)",
      },
      {
        japanese: "三月",
        romaji: "Sangatsu",
        english: "March",
      },
    ],
  },
  {
    id: 14,
    kanjiId: 14, // 時 - Ji, Toki, Doki
    mainReadingRomaji: "ji / toki",
    usageExamples: [
      {
        japanese: "時間",
        romaji: "Jikan",
        english: "Time",
      },
      {
        japanese: "時計",
        romaji: "Tokei",
        english: "Clock / Watch",
      },
    ],
  },
  {
    id: 15,
    kanjiId: 15, // 行 - Kou, Gyou, An, I, Yu, Okona
    mainReadingRomaji: "kou / i(ku)",
    usageExamples: [
      {
        japanese: "行く",
        romaji: "Iku",
        english: "To go",
      },
      {
        japanese: "旅行",
        romaji: "Ryokō",
        english: "Travel",
      },
    ],
  },
  {
    id: 16,
    kanjiId: 16, // 見 - Ken, Mi, Mie, Mise
    mainReadingRomaji: "ken / mi(ru)",
    usageExamples: [
      {
        japanese: "見る",
        romaji: "Miru",
        english: "To see / To watch",
      },
      {
        japanese: "見つける",
        romaji: "Mitsukeru",
        english: "To find",
      },
    ],
  },
  {
    id: 17,
    kanjiId: 17, // 月 - Getsu, Gatsu, Tsuki
    mainReadingRomaji: "getsu / tsuki",
    usageExamples: [
      {
        japanese: "月曜日",
        romaji: "Getsuyōbi",
        english: "Monday",
      },
      {
        japanese: "今月",
        romaji: "Kongetsu",
        english: "This month",
      },
    ],
  },
  {
    id: 18,
    kanjiId: 18, // 分 - Bun, Fun, Bu, Wa, Waka
    mainReadingRomaji: "bun / wa(karu)",
    usageExamples: [
      {
        japanese: "分かる",
        romaji: "Wakaru",
        english: "To understand",
      },
      {
        japanese: "三分",
        romaji: "Sanpun",
        english: "Three minutes",
      },
    ],
  },
  {
    id: 19,
    kanjiId: 19, // 後 - Go, Kou, Ato, Ushiro, Nochi
    mainReadingRomaji: "go / ato",
    usageExamples: [
      {
        japanese: "後で",
        romaji: "Atode",
        english: "Later",
      },
      {
        japanese: "後ろ",
        romaji: "Ushiro",
        english: "Behind",
      },
    ],
  },
  {
    id: 20,
    kanjiId: 20, // 前 - Zen, Mae
    mainReadingRomaji: "zen / mae",
    usageExamples: [
      {
        japanese: "前",
        romaji: "Mae",
        english: "Front / Before",
      },
      {
        japanese: "午前",
        romaji: "Gozen",
        english: "AM / Morning",
      },
    ],
  },
  {
    id: 21,
    kanjiId: 21, // 生 - Sei, Shou, I, U, Nama, Ha
    mainReadingRomaji: "sei / i(kiru)",
    usageExamples: [
      {
        japanese: "生まれる",
        romaji: "Umareru",
        english: "To be born",
      },
      {
        japanese: "先生",
        romaji: "Sensei",
        english: "Teacher",
      },
    ],
  },
  {
    id: 22,
    kanjiId: 22, // 五 - Go, Itsu
    mainReadingRomaji: "go / itsu",
    usageExamples: [
      {
        japanese: "五つ",
        romaji: "Itsutsu",
        english: "Five (things)",
      },
      {
        japanese: "五月",
        romaji: "Gogatsu",
        english: "May",
      },
    ],
  },
  {
    id: 23,
    kanjiId: 23, // 上 - Jou, Shou, Shan, Ue, A, Nobo
    mainReadingRomaji: "jou / ue",
    usageExamples: [
      {
        japanese: "上",
        romaji: "Ue",
        english: "Above / Up",
      },
      {
        japanese: "上がる",
        romaji: "Agaru",
        english: "To go up",
      },
    ],
  },
  {
    id: 24,
    kanjiId: 24, // 下 - Ka, Ge, Shita, Sa, Kuda
    mainReadingRomaji: "ka / shita",
    usageExamples: [
      {
        japanese: "下",
        romaji: "Shita",
        english: "Below / Down",
      },
      {
        japanese: "地下鉄",
        romaji: "Chikatetsu",
        english: "Subway",
      },
    ],
  },
  {
    id: 25,
    kanjiId: 25, // 外 - Gai, Ge, Soto, Hoka, Hazure
    mainReadingRomaji: "gai / soto",
    usageExamples: [
      {
        japanese: "外",
        romaji: "Soto",
        english: "Outside",
      },
      {
        japanese: "外国語",
        romaji: "Gaikokugo",
        english: "Foreign language",
      },
    ],
  },
  {
    id: 26,
    kanjiId: 26, // 左右 - Sayuu
    mainReadingRomaji: "sayuu",
    usageExamples: [
      {
        japanese: "左右",
        romaji: "Sayū",
        english: "Left and right",
      },
      {
        japanese: "彼に左右される",
        romaji: "Kare ni sayū sareru",
        english: "To be influenced by him",
      },
    ],
  },
  {
    id: 27,
    kanjiId: 27, // 名 - Mei, Myou, Na
    mainReadingRomaji: "mei / na",
    usageExamples: [
      {
        japanese: "名前",
        romaji: "Namae",
        english: "Name",
      },
      {
        japanese: "有名",
        romaji: "Yūmei",
        english: "Famous",
      },
    ],
  },
  {
    id: 28,
    kanjiId: 28, // 学 - Gaku, Mana
    mainReadingRomaji: "gaku / mana(bu)",
    usageExamples: [
      {
        japanese: "学校",
        romaji: "Gakkō",
        english: "School",
      },
      {
        japanese: "学ぶ",
        romaji: "Manabu",
        english: "To learn",
      },
    ],
  },
  {
    id: 29,
    kanjiId: 29, // 気 - Ki, Ke, Iki
    mainReadingRomaji: "ki",
    usageExamples: [
      {
        japanese: "天気",
        romaji: "Tenki",
        english: "Weather",
      },
      {
        japanese: "元気",
        romaji: "Genki",
        english: "Healthy / Energetic",
      },
    ],
  },
  {
    id: 30,
    kanjiId: 30, // 百 - Hyaku, Byaku, Pyaku, Momo
    mainReadingRomaji: "hyaku",
    usageExamples: [
      {
        japanese: "三百",
        romaji: "Sanbyaku",
        english: "Three hundred",
      },
      {
        japanese: "百科事典",
        romaji: "Hyakka jiten",
        english: "Encyclopedia",
      },
    ],
  },
  {
    id: 31,
    kanjiId: 31, // 聞 - Bun, Mon, Ki, Kikoe
    mainReadingRomaji: "bun / ki(ku)",
    usageExamples: [
      {
        japanese: "聞く",
        romaji: "Kiku",
        english: "To hear / To ask",
      },
      {
        japanese: "新聞",
        romaji: "Shinbun",
        english: "Newspaper",
      },
    ],
  },
  {
    id: 32,
    kanjiId: 32, // 書 - Sho, Ka
    mainReadingRomaji: "sho / ka(ku)",
    usageExamples: [
      {
        japanese: "書く",
        romaji: "Kaku",
        english: "To write",
      },
      {
        japanese: "図書館",
        romaji: "Toshokan",
        english: "Library",
      },
    ],
  },
  {
    id: 33,
    kanjiId: 33, // 話 - Wa, Hana, Hanashi
    mainReadingRomaji: "wa / hana(su)",
    usageExamples: [
      {
        japanese: "話す",
        romaji: "Hanasu",
        english: "To speak / To talk",
      },
      {
        japanese: "電話",
        romaji: "Denwa",
        english: "Telephone",
      },
    ],
  },
  {
    id: 34,
    kanjiId: 34, // 読 - Doku, Toku, Tou, Yo
    mainReadingRomaji: "doku / yo(mu)",
    usageExamples: [
      {
        japanese: "読む",
        romaji: "Yomu",
        english: "To read",
      },
      {
        japanese: "読書",
        romaji: "Dokujo",
        english: "Reading (as a hobby)",
      },
    ],
  },
  {
    id: 35,
    kanjiId: 35, // 友 - Yuu, Tomo
    mainReadingRomaji: "yuu / tomo",
    usageExamples: [
      {
        japanese: "友達",
        romaji: "Tomodachi",
        english: "Friend",
      },
      {
        japanese: "友情",
        romaji: "Yūjō",
        english: "Friendship",
      },
    ],
  },
  {
    id: 36,
    kanjiId: 36, // 間 - Kan, Ken, Aida, Ma
    mainReadingRomaji: "kan / aida",
    usageExamples: [
      {
        japanese: "時間",
        romaji: "Jikan",
        english: "Time",
      },
      {
        japanese: "間に合う",
        romaji: "Maniau",
        english: "To be in time for",
      },
    ],
  },
  {
    id: 37,
    kanjiId: 37, // 私 - Shi, Watakushi, Watashi
    mainReadingRomaji: "shi / watashi",
    usageExamples: [
      {
        japanese: "私",
        romaji: "Watashi",
        english: "I / Me",
      },
      {
        japanese: "私立",
        romaji: "Shiritsu",
        english: "Private (institution)",
      },
    ],
  },
  {
    id: 38,
    kanjiId: 38, // 今 - Kon, Kin, Ima
    mainReadingRomaji: "kon / ima",
    usageExamples: [
      {
        japanese: "今日",
        romaji: "Kyō",
        english: "Today",
      },
      {
        japanese: "今週",
        romaji: "Konshū",
        english: "This week",
      },
    ],
  },
  {
    id: 39,
    kanjiId: 39, // 何 - Ka, Nani, Nan
    mainReadingRomaji: "ka / nani",
    usageExamples: [
      {
        japanese: "何",
        romaji: "Nani / Nan",
        english: "What",
      },
      {
        japanese: "何時",
        romaji: "Nanji",
        english: "What time",
      },
    ],
  },
  {
    id: 40,
    kanjiId: 40, // 会 - Kai, E, A
    mainReadingRomaji: "kai / a(u)",
    usageExamples: [
      {
        japanese: "会う",
        romaji: "Au",
        english: "To meet",
      },
      {
        japanese: "会社",
        romaji: "Kaisha",
        english: "Company",
      },
    ],
  },
  {
    id: 41,
    kanjiId: 41, // 円 - En, Maru
    mainReadingRomaji: "en",
    usageExamples: [
      {
        japanese: "千円",
        romaji: "Sen'en",
        english: "One thousand yen",
      },
      {
        japanese: "円い",
        romaji: "Marui",
        english: "Round",
      },
    ],
  },
  {
    id: 42,
    kanjiId: 42, // 入 - Nyuu, Ju, I, Hai
    mainReadingRomaji: "nyuu / i(ru)",
    usageExamples: [
      {
        japanese: "入る",
        romaji: "Hairu",
        english: "To enter",
      },
      {
        japanese: "入り口",
        romaji: "Iriguchi",
        english: "Entrance",
      },
    ],
  },
  {
    id: 43,
    kanjiId: 43, // 子 - Shi, Su, Ko
    mainReadingRomaji: "shi / ko",
    usageExamples: [
      {
        japanese: "子供",
        romaji: "Kodomo",
        english: "Child",
      },
      {
        japanese: "男の子",
        romaji: "Otokonoko",
        english: "Boy",
      },
    ],
  },
  {
    id: 44,
    kanjiId: 44, // 五穀 - Gokoku
    mainReadingRomaji: "gokoku",
    usageExamples: [
      {
        japanese: "五穀豊穣",
        romaji: "Gokoku Hōjō",
        english: "Bountiful harvest (of five grains)",
      },
      {
        japanese: "五穀米",
        romaji: "Gokokumai",
        english: "Multi-grain rice",
      },
    ],
  },
  {
    id: 45,
    kanjiId: 45, // 五官 - Gokan
    mainReadingRomaji: "gokan",
    usageExamples: [
      {
        japanese: "五官を研ぎ澄ます",
        romaji: "Gokan o togisumasu",
        english: "To sharpen one's five senses",
      },
      {
        japanese: "五官で感じる",
        romaji: "Gokan de kanjiru",
        english: "To feel with one's five senses",
      },
    ],
  },
  {
    id: 46,
    kanjiId: 46, // 元 - Gen, Gan, Moto
    mainReadingRomaji: "gen / moto",
    usageExamples: [
      {
        japanese: "元気",
        romaji: "Genki",
        english: "Healthy / Energetic",
      },
      {
        japanese: "元日",
        romaji: "Ganjitsu",
        english: "New Year's Day",
      },
    ],
  },
  {
    id: 47,
    kanjiId: 47, // 切 - Setsu, Sai, Ki, Kire
    mainReadingRomaji: "setsu / ki(ru)",
    usageExamples: [
      {
        japanese: "切る",
        romaji: "Kiru",
        english: "To cut",
      },
      {
        japanese: "大切な",
        romaji: "Taisetsu na",
        english: "Important",
      },
    ],
  },
  {
    id: 48,
    kanjiId: 48, // 方 - Hou, Kata
    mainReadingRomaji: "hou / kata",
    usageExamples: [
      {
        japanese: "方",
        romaji: "Kata",
        english: "Person (polite) / Direction",
      },
      {
        japanese: "味方",
        romaji: "Mikata",
        english: "Ally / Friend",
      },
    ],
  },
  {
    id: 49,
    kanjiId: 49, // 午 - Go, Uma
    mainReadingRomaji: "go",
    usageExamples: [
      {
        japanese: "午前",
        romaji: "Gozen",
        english: "AM / Morning",
      },
      {
        japanese: "午後",
        romaji: "Gogo",
        english: "PM / Afternoon",
      },
    ],
  },
  {
    id: 50,
    kanjiId: 50, // 手 - Shu, Te, Ta
    mainReadingRomaji: "shu / te",
    usageExamples: [
      {
        japanese: "手",
        romaji: "Te",
        english: "Hand",
      },
      {
        japanese: "上手",
        romaji: "Jōzu",
        english: "Skillful / Good at",
      },
    ],
  },
  {
    id: 51,
    kanjiId: 51, // 文 - Bun, Mon, Fumi
    mainReadingRomaji: "bun",
    usageExamples: [
      {
        japanese: "文学",
        romaji: "Bungaku",
        english: "Literature",
      },
      {
        japanese: "文化",
        romaji: "Bunka",
        english: "Culture",
      },
    ],
  },
  {
    id: 52,
    kanjiId: 52, // 力 - Ryoku, Riki, Chikara
    mainReadingRomaji: "ryoku / chikara",
    usageExamples: [
      {
        japanese: "力",
        romaji: "Chikara",
        english: "Strength / Power",
      },
      {
        japanese: "努力",
        romaji: "Doryoku",
        english: "Effort",
      },
    ],
  },
  {
    id: 53,
    kanjiId: 53, // 心 - Shin, Kokoro
    mainReadingRomaji: "shin / kokoro",
    usageExamples: [
      {
        japanese: "心",
        romaji: "Kokoro",
        english: "Heart / Mind",
      },
      {
        japanese: "安心",
        romaji: "Anshin",
        english: "Relief / Peace of mind",
      },
    ],
  },
  {
    id: 54,
    kanjiId: 54, // 少 - Shou, Suku, Suko
    mainReadingRomaji: "shou / suku(nai)",
    usageExamples: [
      {
        japanese: "少ない",
        romaji: "Sukunai",
        english: "Few / Little",
      },
      {
        japanese: "少し",
        romaji: "Sukoshi",
        english: "A little bit",
      },
    ],
  },
  {
    id: 55,
    kanjiId: 55, // 太 - Tai, Ta, Futo
    mainReadingRomaji: "tai / futo(i)",
    usageExamples: [
      {
        japanese: "太い",
        romaji: "Futoi",
        english: "Thick / Fat",
      },
      {
        japanese: "太平洋",
        romaji: "Taiheiyō",
        english: "Pacific Ocean",
      },
    ],
  },
  {
    id: 56,
    kanjiId: 56, // 引 - In, Hi
    mainReadingRomaji: "in / hi(ku)",
    usageExamples: [
      {
        japanese: "引く",
        romaji: "Hiku",
        english: "To pull / To draw",
      },
      {
        japanese: "引用",
        romaji: "In'yō",
        english: "Quotation / Citation",
      },
    ],
  },
  {
    id: 57,
    kanjiId: 57, // 戸 - Ko, To
    mainReadingRomaji: "ko / to",
    usageExamples: [
      {
        japanese: "戸",
        romaji: "To",
        english: "Door",
      },
      {
        japanese: "江戸",
        romaji: "Edo",
        english: "Old Tokyo",
      },
    ],
  },
  {
    id: 58,
    kanjiId: 58, // 止 - Shi, Toma, Tome
    mainReadingRomaji: "shi / toma(ru)",
    usageExamples: [
      {
        japanese: "止まる",
        romaji: "Tomaru",
        english: "To stop (intransitive)",
      },
      {
        japanese: "中止",
        romaji: "Chūshi",
        english: "Cancellation / Suspension",
      },
    ],
  },
  {
    id: 59,
    kanjiId: 59, // 毛 - Mou, Ke
    mainReadingRomaji: "mou / ke",
    usageExamples: [
      {
        japanese: "毛",
        romaji: "Ke",
        english: "Hair / Fur",
      },
      {
        japanese: "毛布",
        romaji: "Mōfu",
        english: "Blanket",
      },
    ],
  },
  {
    id: 60,
    kanjiId: 60, // 父 - Fu, Chichi
    mainReadingRomaji: "fu / chichi",
    usageExamples: [
      {
        japanese: "父",
        romaji: "Chichi",
        english: "Father (my own)",
      },
      {
        japanese: "お父さん",
        romaji: "Otōsan",
        english: "Father (someone else's / polite)",
      },
    ],
  },
  {
    id: 61,
    kanjiId: 61, // 水 - Sui, Mizu
    mainReadingRomaji: "sui / mizu",
    usageExamples: [
      {
        japanese: "水",
        romaji: "Mizu",
        english: "Water",
      },
      {
        japanese: "水曜日",
        romaji: "Suiyōbi",
        english: "Wednesday",
      },
    ],
  },
  {
    id: 62,
    kanjiId: 62, // 火 - Ka, Hi, Ho
    mainReadingRomaji: "ka / hi",
    usageExamples: [
      {
        japanese: "火",
        romaji: "Hi",
        english: "Fire",
      },
      {
        japanese: "火曜日",
        romaji: "Kayōbi",
        english: "Tuesday",
      },
    ],
  },
  {
    id: 63,
    kanjiId: 63, // 田 - Den, Ta
    mainReadingRomaji: "den / ta",
    usageExamples: [
      {
        japanese: "田んぼ",
        romaji: "Tanbo",
        english: "Rice field",
      },
      {
        japanese: "山田",
        romaji: "Yamada",
        english: "Yamada (common Japanese surname)",
      },
    ],
  },
  {
    id: 64,
    kanjiId: 64, // 王 - Ou
    mainReadingRomaji: "ou",
    usageExamples: [
      {
        japanese: "国王",
        romaji: "Kokyū",
        english: "King",
      },
      {
        japanese: "女王",
        romaji: "Joō",
        english: "Queen",
      },
    ],
  },
  {
    id: 65,
    kanjiId: 65, // 玉 - Gyoku, Tama
    mainReadingRomaji: "gyoku / tama",
    usageExamples: [
      {
        japanese: "玉",
        romaji: "Tama",
        english: "Ball / Jewel",
      },
      {
        japanese: "宝玉",
        romaji: "Hōgyoku",
        english: "Gem / Jewel",
      },
    ],
  },
  {
    id: 66,
    kanjiId: 66, // 石 - Seki, Shaku, Koku, Ishi
    mainReadingRomaji: "seki / ishi",
    usageExamples: [
      {
        japanese: "石",
        romaji: "Ishi",
        english: "Stone",
      },
      {
        japanese: "宝石",
        romaji: "Hōseki",
        english: "Jewel / Gemstone",
      },
    ],
  },
  {
    id: 67,
    kanjiId: 67, // 白 - Haku, Byaku, Shiro, Shira
    mainReadingRomaji: "haku / shiro",
    usageExamples: [
      {
        japanese: "白い",
        romaji: "Shiroi",
        english: "White",
      },
      {
        japanese: "告白",
        romaji: "Kokuhaku",
        english: "Confession",
      },
    ],
  },
  {
    id: 68,
    kanjiId: 68, // 目 - Moku, Boku, Me
    mainReadingRomaji: "moku / me",
    usageExamples: [
      {
        japanese: "目",
        romaji: "Me",
        english: "Eye",
      },
      {
        japanese: "目的",
        romaji: "Mokuteki",
        english: "Purpose / Goal",
      },
    ],
  },
  {
    id: 69,
    kanjiId: 69, // 立 - Ritsu, Ryuu, Ta
    mainReadingRomaji: "ritsu / ta(tsu)",
    usageExamples: [
      {
        japanese: "立つ",
        romaji: "Tatsu",
        english: "To stand",
      },
      {
        japanese: "設立",
        romaji: "Setsuritsu",
        english: "Establishment / Foundation",
      },
    ],
  },
  {
    id: 70,
    kanjiId: 70, // 竹 - Chiku, Take
    mainReadingRomaji: "chiku / take",
    usageExamples: [
      {
        japanese: "竹",
        romaji: "Take",
        english: "Bamboo",
      },
      {
        japanese: "竹林",
        romaji: "Chikurin",
        english: "Bamboo grove",
      },
    ],
  },
  {
    id: 71,
    kanjiId: 71, // 糸 - Shi, Ito
    mainReadingRomaji: "shi / ito",
    usageExamples: [
      {
        japanese: "糸",
        romaji: "Ito",
        english: "Thread",
      },
      {
        japanese: "毛糸",
        romaji: "Keito",
        english: "Woolen yarn",
      },
    ],
  },
  {
    id: 72,
    kanjiId: 72, // 耳 - Ji, Mimi
    mainReadingRomaji: "ji / mimi",
    usageExamples: [
      {
        japanese: "耳",
        romaji: "Mimi",
        english: "Ear",
      },
      {
        japanese: "耳鼻科",
        romaji: "Jibika",
        english: "Ear, Nose, and Throat (ENT) doctor",
      },
    ],
  },
  {
    id: 73,
    kanjiId: 73, // 虫 - Chuu, Mushi
    mainReadingRomaji: "chuu / mushi",
    usageExamples: [
      {
        japanese: "虫",
        romaji: "Mushi",
        english: "Insect",
      },
      {
        japanese: "虫歯",
        romaji: "Mushiba",
        english: "Cavity (tooth decay)",
      },
    ],
  },
  {
    id: 74,
    kanjiId: 74, // 町 - Chou, Machi
    mainReadingRomaji: "chou / machi",
    usageExamples: [
      {
        japanese: "町",
        romaji: "Machi",
        english: "Town",
      },
      {
        japanese: "下町",
        romaji: "Shitamachi",
        english: "Old downtown area",
      },
    ],
  },
  {
    id: 75,
    kanjiId: 75, // 村 - Son, Mura
    mainReadingRomaji: "son / mura",
    usageExamples: [
      {
        japanese: "村",
        romaji: "Mura",
        english: "Village",
      },
      {
        japanese: "村長",
        romaji: "Sonchō",
        english: "Village head",
      },
    ],
  },
  {
    id: 76,
    kanjiId: 76, // 花 - Ka, Ke, Hana
    mainReadingRomaji: "ka / hana",
    usageExamples: [
      {
        japanese: "花",
        romaji: "Hana",
        english: "Flower",
      },
      {
        japanese: "花見",
        romaji: "Hanami",
        english: "Flower viewing (especially cherry blossoms)",
      },
    ],
  },
  {
    id: 77,
    kanjiId: 77, // 草 - Sou, Kusa
    mainReadingRomaji: "sou / kusa",
    usageExamples: [
      {
        japanese: "草",
        romaji: "Kusa",
        english: "Grass",
      },
      {
        japanese: "雑草",
        romaji: "Zassō",
        english: "Weed",
      },
    ],
  },
  {
    id: 78,
    kanjiId: 78, // 山 - San, Sen, Yama
    mainReadingRomaji: "san / yama",
    usageExamples: [
      {
        japanese: "山",
        romaji: "Yama",
        english: "Mountain",
      },
      {
        japanese: "富士山",
        romaji: "Fujisan",
        english: "Mount Fuji",
      },
    ],
  },
  {
    id: 79,
    kanjiId: 79, // 川 - Sen, Kawa
    mainReadingRomaji: "sen / kawa",
    usageExamples: [
      {
        japanese: "川",
        romaji: "Kawa",
        english: "River",
      },
      {
        japanese: "河川",
        romaji: "Kasen",
        english: "Rivers",
      },
    ],
  },
  {
    id: 80,
    kanjiId: 80, // 森 - Shin, Mori
    mainReadingRomaji: "shin / mori",
    usageExamples: [
      {
        japanese: "森",
        romaji: "Mori",
        english: "Forest",
      },
      {
        japanese: "森林",
        romaji: "Shinrin",
        english: "Forest (larger forest)",
      },
    ],
  },
  {
    id: 81,
    kanjiId: 81, // 雨 - U, Ame, Ama
    mainReadingRomaji: "u / ame",
    usageExamples: [
      {
        japanese: "雨",
        romaji: "Ame",
        english: "Rain",
      },
      {
        japanese: "大雨",
        romaji: "Ōame",
        english: "Heavy rain",
      },
    ],
  },
  {
    id: 82,
    kanjiId: 82, // 天 - Ten, Amatsu, Ame, Ama
    mainReadingRomaji: "ten",
    usageExamples: [
      {
        japanese: "天気",
        romaji: "Tenki",
        english: "Weather",
      },
      {
        japanese: "天国",
        romaji: "Tengoku",
        english: "Heaven",
      },
    ],
  },
  {
    id: 83,
    kanjiId: 83, // 空 - Kuu, Sora, Kara, A
    mainReadingRomaji: "kuu / sora",
    usageExamples: [
      {
        japanese: "空",
        romaji: "Sora",
        english: "Sky",
      },
      {
        japanese: "空気",
        romaji: "Kūki",
        english: "Air",
      },
    ],
  },
  {
    id: 84,
    kanjiId: 84, // 道 - Dou, Tou, Michi
    mainReadingRomaji: "dou / michi",
    usageExamples: [
      {
        japanese: "道",
        romaji: "Michi",
        english: "Road / Way",
      },
      {
        japanese: "柔道",
        romaji: "Jūdō",
        english: "Judo",
      },
    ],
  },
  {
    id: 85,
    kanjiId: 85, // 車 - Sha, Kuruma
    mainReadingRomaji: "sha / kuruma",
    usageExamples: [
      {
        japanese: "車",
        romaji: "Kuruma",
        english: "Car",
      },
      {
        japanese: "電車",
        romaji: "Densha",
        english: "Train",
      },
    ],
  },
  {
    id: 86,
    kanjiId: 86, // 音 - On, In, Oto, Ne
    mainReadingRomaji: "on / oto",
    usageExamples: [
      {
        japanese: "音",
        romaji: "Oto",
        english: "Sound",
      },
      {
        japanese: "音楽",
        romaji: "Ongaku",
        english: "Music",
      },
    ],
  },
  {
    id: 87,
    kanjiId: 87, // 早 - Sou, Satsu, Haya
    mainReadingRomaji: "sou / haya(i)",
    usageExamples: [
      {
        japanese: "早い",
        romaji: "Hayai",
        english: "Early / Fast",
      },
      {
        japanese: "早朝",
        romaji: "Sōchō",
        english: "Early morning",
      },
    ],
  },
  {
    id: 88,
    kanjiId: 88, // 足 - Soku, Ashi, Ta
    mainReadingRomaji: "soku / ashi",
    usageExamples: [
      {
        japanese: "足",
        romaji: "Ashi",
        english: "Foot / Leg",
      },
      {
        japanese: "足りる",
        romaji: "Tariru",
        english: "To be enough",
      },
    ],
  },
  {
    id: 89,
    kanjiId: 89, // 赤 - Seki, Shaku, Aka
    mainReadingRomaji: "seki / aka(i)",
    usageExamples: [
      {
        japanese: "赤い",
        romaji: "Akai",
        english: "Red",
      },
      {
        japanese: "赤ん坊",
        romaji: "Akanbō",
        english: "Baby",
      },
    ],
  },
  {
    id: 90,
    kanjiId: 90, // 青 - Sei, Shou, Ao
    mainReadingRomaji: "sei / ao(i)",
    usageExamples: [
      {
        japanese: "青い",
        romaji: "Aoi",
        english: "Blue",
      },
      {
        japanese: "青年",
        romaji: "Seinen",
        english: "Youth / Young man",
      },
    ],
  },
  {
    id: 91,
    kanjiId: 91, // 白 - Haku, Byaku, Shiro, Shira
    mainReadingRomaji: "haku / shiro",
    usageExamples: [
      {
        japanese: "白い",
        romaji: "Shiroi",
        english: "White",
      },
      {
        japanese: "空白",
        romaji: "Kūhaku",
        english: "Blank space / Vacancy",
      },
    ],
  },
  {
    id: 92,
    kanjiId: 92, // 高 - Kou, Taka
    mainReadingRomaji: "kou / taka(i)",
    usageExamples: [
      {
        japanese: "高い",
        romaji: "Takai",
        english: "High / Expensive",
      },
      {
        japanese: "高校",
        romaji: "Kōkō",
        english: "High school",
      },
    ],
  },
  {
    id: 93,
    kanjiId: 93, // 安 - An, Yasu
    mainReadingRomaji: "an / yasu(i)",
    usageExamples: [
      {
        japanese: "安い",
        romaji: "Yasui",
        english: "Cheap / Inexpensive",
      },
      {
        japanese: "安心",
        romaji: "Anshin",
        english: "Relief / Peace of mind",
      },
    ],
  },
  {
    id: 94,
    kanjiId: 94, // 新 - Shin, Atara, Ara, Nii
    mainReadingRomaji: "shin / atara(shii)",
    usageExamples: [
      {
        japanese: "新しい",
        romaji: "Atarashii",
        english: "New",
      },
      {
        japanese: "新聞",
        romaji: "Shinbun",
        english: "Newspaper",
      },
    ],
  },
  {
    id: 95,
    kanjiId: 95, // 古 - Ko, Furu
    mainReadingRomaji: "ko / furu(i)",
    usageExamples: [
      {
        japanese: "古い",
        romaji: "Furui",
        english: "Old",
      },
      {
        japanese: "中古",
        romaji: "Chūko",
        english: "Used / Secondhand",
      },
    ],
  },
  {
    id: 96,
    kanjiId: 96, // 多 - Ta, Oo
    mainReadingRomaji: "ta / oo(i)",
    usageExamples: [
      {
        japanese: "多い",
        romaji: "Ōi",
        english: "Many / Much",
      },
      {
        japanese: "多数",
        romaji: "Tasū",
        english: "Great number / Majority",
      },
    ],
  },
  {
    id: 97,
    kanjiId: 97, // 少 - Shou, Suku, Suko
    mainReadingRomaji: "shou / suku(nai)",
    usageExamples: [
      {
        japanese: "少ない",
        romaji: "Sukunai",
        english: "Few / Little",
      },
      {
        japanese: "少年",
        romaji: "Shōnen",
        english: "Boy",
      },
    ],
  },
  {
    id: 98,
    kanjiId: 98, // 広 - Kou, Hiro
    mainReadingRomaji: "kou / hiro(i)",
    usageExamples: [
      {
        japanese: "広い",
        romaji: "Hiroi",
        english: "Wide / Spacious",
      },
      {
        japanese: "広場",
        romaji: "Hiroba",
        english: "Square / Public space",
      },
    ],
  },
  {
    id: 99,
    kanjiId: 99, // 丸 - Gan, Maru
    mainReadingRomaji: "gan / maru(i)",
    usageExamples: [
      {
        japanese: "丸い",
        romaji: "Marui",
        english: "Round",
      },
      {
        japanese: "日の丸",
        romaji: "Hinomaru",
        english: "Japanese flag",
      },
    ],
  },
  {
    id: 100,
    kanjiId: 100, // 長 - Chou, Naga
    mainReadingRomaji: "chou / naga(i)",
    usageExamples: [
      {
        japanese: "長い間",
        romaji: "Nagai aida",
        english: "For a long time",
      },
      {
        japanese: "長所",
        romaji: "Chōsho",
        english: "Strong point / Merit",
      },
    ],
  },
];