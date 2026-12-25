// 站內頁面的入口清單：首頁「快速入口」、頁尾連結、內頁底部「接著看」都讀這一份。
// 新增頁面時在這裡加一筆，再到 components/NextPages.astro 決定哪些頁面底部要連過去。
// name：入口卡片上的標題（陣列＝希望斷行的位置，每一段不會被拆開）；sub：一行小字；footer：頁尾用的短名稱
export const PAGES = {
  'why-us':       { href: '/why-us/',       icon: '🤝', name: ['透過我們報名', '差在哪'], sub: '跟自己報名比一比', footer: '透過我們報名差在哪' },
  'agencies':     { href: '/agencies/',     icon: '🧭', name: ['可以報', '哪些旅行社'],   sub: '代理 50+ 家',     footer: '合作旅行社' },
  'how-to-book':  { href: '/how-to-book/',  icon: '📝', name: ['報名要', '準備什麼'],     sub: '報名流程與資料',        footer: '報名流程與資料' },
  'solo':         { href: '/solo/',         icon: '🏨', name: ['一個人', '跟團'],         sub: '配房與單人房差',        footer: '一個人跟團' },
  'packing-list': { href: '/packing-list/', icon: '🧳', name: ['出國', '行李清單'],       sub: '可以下載、列印',        footer: '出國行李清單' },
  'compare':      { href: '/compare/',      icon: '⚖️', name: ['兩個團', '差在哪'],       sub: '照 8 點比一比',         footer: '比較兩個團' },
};

// 首頁快速入口的順序；最後一格是首頁自己的「合作平台」區塊
export const HOME_QUICK = [
  PAGES['why-us'], PAGES['agencies'], PAGES['how-to-book'], PAGES['solo'], PAGES['packing-list'],
  { href: '#platforms', icon: '🎫', name: ['優惠碼', '與 eSIM'], sub: '票券、住宿、上網' },
];

// 頁尾列出的頁面（隱私權政策另外放在下面一行）
export const FOOTER_PAGES = ['why-us', 'agencies', 'how-to-book', 'solo', 'packing-list', 'compare'].map((k) => PAGES[k]);
