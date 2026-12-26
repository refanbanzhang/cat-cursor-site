(function () {
  'use strict';

  /* =====================================================================
     i18n
     ===================================================================== */
  var STORAGE_KEY = 'catcursor-lang';
  var HTML_LANG = { zh: 'zh-CN', en: 'en-US', ja: 'ja-JP', ko: 'ko-KR' };
  var STRINGS = {
    zh: {
      pageTitle: 'CatCursor — 光标照旧，多一只猫跟着｜macOS & Windows 桌面宠物',
      metaDesc: 'CatCursor 是一款免费的桌面小猫：跟着你的光标散步、拍爪、翻跟头、抱毛线球，也能直接让猫当光标。支持 macOS 14+ 与 Windows 10/11，7 款形象、43 段原声。',
      ogDesc: '跟着你的光标散步、拍爪、翻跟头、抱毛线球，或者让猫直接当光标。支持 macOS 14+ 与 Windows 10/11。',
      autoLabel: '自动',
      skip: '跳到主要内容',
      dlEyebrow: '免费下载',
      dlTitle: '给光标加一只猫',
      dlLead: '免费下载，选你的系统就行。两只安装包都很轻，一分钟内就能开始逗猫。',
      dlRecommended: '推荐 · 你的系统',
      macTitle: 'macOS 版', macSub: '通用 DMG · Apple 芯片 + Intel 通用',
      dlMac: '下载 CatCursor.dmg', macMeta: 'macOS 14 及以上 · 约 2.6 MB',
      macNoteTitle: '首次打开', macNoteHtml: '未做 Apple 公证：右键 <code>CatCursor.app</code> → 打开，之后就能正常双击。',
      winTitle: 'Windows 版', winSub: '单文件绿色 EXE · 无需安装',
      dlWin: '下载 CatCursor.exe', winMeta: 'Windows 10 / 11（64 位 x64）· 约 12.6 MB',
      winNoteTitle: '首次运行', winNoteHtml: '未做商业签名：SmartScreen 提示时点「更多信息」→「仍要运行」。单文件绿色版，无需安装。',
      footerText: 'CatCursor · 个人学习项目 · 猫的美术与原型致敬 <b>@bitan_builds</b>',
      footerNote: '所有动作都在本机完成，不上传任何数据'
    },
    en: {
      pageTitle: 'CatCursor — Keep your cursor. Add a cat. | macOS & Windows',
      metaDesc: 'CatCursor is a free desktop companion: a tiny cat that walks beside your pointer, swats on click, tumbles on scroll, hugs a ball of yarn, or becomes the cursor itself. 7 characters and 43 original sounds on macOS 14+ and Windows 10/11.',
      ogDesc: 'A tiny desktop cat that follows your cursor, swats, tumbles, hugs yarn, or becomes the cursor itself. macOS 14+ and Windows 10/11.',
      autoLabel: 'Auto',
      skip: 'Skip to main content',
      dlEyebrow: 'Free download',
      dlTitle: 'Add a cat to your cursor',
      dlLead: 'Free to download — just pick your system. Both installers are light and ready in under a minute.',
      dlRecommended: 'Recommended for you',
      macTitle: 'macOS', macSub: 'Universal DMG · Apple Silicon + Intel',
      dlMac: 'Download CatCursor.dmg', macMeta: 'macOS 14 or later · ~2.6 MB',
      macNoteTitle: 'First launch', macNoteHtml: 'Not notarized by Apple: right-click <code>CatCursor.app</code> → Open the first time, then double-click as usual.',
      winTitle: 'Windows', winSub: 'Portable single-file EXE · No install needed',
      dlWin: 'Download CatCursor.exe', winMeta: 'Windows 10 / 11 (64-bit x64) · ~12.6 MB',
      winNoteTitle: 'First run', winNoteHtml: 'Not commercially signed: if SmartScreen appears, choose <b>More info</b> → <b>Run anyway</b>. Portable single file, no install needed.',
      footerText: 'CatCursor · A personal learning project · Cat art & prototype credited to <b>@bitan_builds</b>',
      footerNote: 'Everything runs on your machine. No data is uploaded.'
    },
    ja: {
      pageTitle: 'CatCursor — カーソルはそのまま、猫がもう一匹。| macOS & Windows',
      metaDesc: 'CatCursor は無料のデスクトップ相棒。カーソルのそばを歩き、クリックでパンチ、スクロールで一回転、毛糸玉をだっこし、猫自身をカーソルにすることもできます。macOS 14 以降と Windows 10/11 に対応、7 キャラクター・43 音源。',
      ogDesc: 'カーソルのそばを歩き、クリックでパンチ、スクロールで一回転、毛糸玉をだっこ。猫自身をカーソルにすることも。macOS 14 以降と Windows 10/11 に対応。',
      autoLabel: '自動',
      skip: '本文へスキップ',
      dlEyebrow: '無料ダウンロード',
      dlTitle: 'カーソルに猫を足そう',
      dlLead: '無料ダウンロード。お使いの OS を選ぶだけ。どちらも軽くて、1 分以内に遊び始められます。',
      dlRecommended: 'あなたの OS におすすめ',
      macTitle: 'macOS 版', macSub: 'ユニバーサル DMG · Apple シリコン + Intel 対応',
      dlMac: 'CatCursor.dmg をダウンロード', macMeta: 'macOS 14 以降 · 約 2.6 MB',
      macNoteTitle: '初回起動時', macNoteHtml: 'Apple の公証なし：初回は <code>CatCursor.app</code> を右クリック →「開く」。以後は普通にダブルクリックで開けます。',
      winTitle: 'Windows 版', winSub: '単一ファイル EXE · インストール不要',
      dlWin: 'CatCursor.exe をダウンロード', winMeta: 'Windows 10 / 11（64 ビット x64）· 約 12.6 MB',
      winNoteTitle: '初回起動時', winNoteHtml: '商用署名なし：SmartScreen の警告では「詳細情報」→「実行」を選んでください。単一ファイルでインストール不要。',
      footerText: 'CatCursor · 個人学習プロジェクト · 猫のアートと原型は <b>@bitan_builds</b> に敬意を込めて',
      footerNote: 'すべての動作は手元で完結し、データは送信されません'
    },
    ko: {
      pageTitle: 'CatCursor — 커서는 그대로, 고양이 한 마리가 따라와요 | macOS & Windows',
      metaDesc: 'CatCursor는 무료 데스크톱 친구예요. 커서 곁을 따라 걸으며 클릭하면 앞발을 뻗고, 스크롤하면 한 바퀴 구르고, 털실 뭉치를 끌어안아요. 고양이 자체를 커서로 만들 수도 있죠. macOS 14 이상과 Windows 10/11, 캐릭터 7종, 오리지널 사운드 43개.',
      ogDesc: '커서 곁을 따라 걷고, 클릭하면 앞발을 뻗고, 스크롤하면 한 바퀴 구르고, 털실 뭉치를 끌어안아요. 고양이 자체를 커서로 만들 수도 있죠. macOS 14 이상 및 Windows 10/11 지원.',
      autoLabel: '자동',
      skip: '본문으로 건너뛰기',
      dlEyebrow: '무료 다운로드',
      dlTitle: '커서에 고양이 한 마리를 더하세요',
      dlLead: '무료 다운로드예요. 사용하는 시스템만 고르세요. 둘 다 가볍고 1분 안에 시작할 수 있어요.',
      dlRecommended: '내 시스템에 추천',
      macTitle: 'macOS 버전', macSub: '유니버설 DMG · Apple Silicon + Intel 지원',
      dlMac: 'CatCursor.dmg 다운로드', macMeta: 'macOS 14 이상 · 약 2.6 MB',
      macNoteTitle: '처음 실행할 때', macNoteHtml: 'Apple 공증은 없어요. 처음에는 <code>CatCursor.app</code>을 우클릭 → 열기, 그다음부터는 더블클릭으로 열면 돼요.',
      winTitle: 'Windows 버전', winSub: '단일 파일 포터블 EXE · 설치 불필요',
      dlWin: 'CatCursor.exe 다운로드', winMeta: 'Windows 10 / 11(64비트 x64) · 약 12.6 MB',
      winNoteTitle: '처음 실행할 때', winNoteHtml: '상용 서명은 없어요. SmartScreen이 뜨면 <b>추가 정보</b> → <b>실행</b>을 누르세요. 설치가 필요 없는 단일 파일이에요.',
      footerText: 'CatCursor · 개인 학습 프로젝트 · 고양이 아트와 프로토타입은 <b>@bitan_builds</b>에 경의를 표함',
      footerNote: '모든 동작은 내 컴퓨터에서 처리되며 데이터를 전송하지 않아요'
    }
  };

  function matchLang(tag) {
    var s = String(tag || '').toLowerCase().replace('_', '-');
    if (s === 'zh' || s.indexOf('zh-') === 0) return 'zh';
    if (s === 'ja' || s.indexOf('ja-') === 0) return 'ja';
    if (s === 'ko' || s.indexOf('ko-') === 0) return 'ko';
    if (s === 'en' || s.indexOf('en-') === 0) return 'en';
    return null;
  }
  function detectLang(navLanguages) {
    var list = navLanguages && navLanguages.length ? navLanguages : [];
    for (var i = 0; i < list.length; i++) {
      var m = matchLang(list[i]);
      if (m) return m;
    }
    return 'en';
  }
  function readSavedPref() {
    try {
      var v = localStorage.getItem(STORAGE_KEY);
      if (v === 'auto' || STRINGS[v]) return v;
    } catch (e) {}
    return 'auto';
  }

  var currentLang = 'zh';
  var dict = STRINGS.zh;
  var langPref = 'auto';
  function t(key) {
    var v = dict[key];
    if (v == null) v = STRINGS.en[key];
    return v != null ? v : key;
  }
  function $(id) { return document.getElementById(id); }
  function setMeta(attr, name, content) {
    var m = document.querySelector('meta[' + attr + '="' + name + '"]');
    if (m) m.setAttribute('content', content);
  }
  function resolveLang(pref) {
    if (pref !== 'auto' && STRINGS[pref]) return pref;
    var navs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language];
    return detectLang(navs);
  }
  function applyLang(pref) {
    langPref = (pref === 'auto' || STRINGS[pref]) ? pref : 'auto';
    currentLang = resolveLang(langPref);
    dict = STRINGS[currentLang];
    document.documentElement.lang = HTML_LANG[currentLang];
    document.title = t('pageTitle');
    setMeta('name', 'description', t('metaDesc'));
    setMeta('property', 'og:title', t('pageTitle'));
    setMeta('property', 'og:description', t('ogDesc'));
    setMeta('name', 'twitter:title', t('pageTitle'));
    setMeta('name', 'twitter:description', t('ogDesc'));

    var select = $('langSelect');
    if (select && select.value !== langPref) select.value = langPref;
    var autoOpt = $('langAutoOption');
    if (autoOpt) autoOpt.textContent = t('autoLabel');

    var nodes = document.querySelectorAll('[data-i18n],[data-i18n-html],[data-i18n-aria],[data-i18n-title],[data-i18n-alt]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i], k;
      if ((k = el.getAttribute('data-i18n'))) el.textContent = t(k);
      if ((k = el.getAttribute('data-i18n-html'))) el.innerHTML = t(k);
      if ((k = el.getAttribute('data-i18n-aria'))) el.setAttribute('aria-label', t(k));
      if ((k = el.getAttribute('data-i18n-title'))) el.title = t(k);
      if ((k = el.getAttribute('data-i18n-alt'))) el.alt = t(k);
    }
  }

  /* =====================================================================
     OS detection → recommended badge + card highlight
     ===================================================================== */
  var OS = 'none';
  function detectOS() {
    var ua = navigator.userAgent || '';
    var plat = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '';
    var s = (plat + ' ' + ua).toLowerCase();
    if (/iphone|ipad|ipod|android|mobile/.test(s)) return 'none';
    if (/mac/.test(s) && navigator.maxTouchPoints > 1) return 'none';
    if (/mac|darwin/.test(s)) return 'mac';
    if (/win/.test(s)) return 'win';
    return 'none';
  }
  function applyOS() {
    OS = detectOS();
    var badges = document.querySelectorAll('.rec-badge');
    for (var i = 0; i < badges.length; i++) {
      var card = badges[i].closest ? badges[i].closest('.dl-card') : null;
      var rec = !!(card && card.dataset.os === OS);
      badges[i].hidden = !rec;
      if (card) card.classList.toggle('is-rec', rec);
    }
  }

  /* =====================================================================
     Init
     ===================================================================== */
  function init() {
    applyOS();
    var select = $('langSelect');
    if (select) {
      select.value = readSavedPref();
      select.addEventListener('change', function () {
        var v = select.value;
        try { localStorage.setItem(STORAGE_KEY, v); } catch (e) {}
        applyLang(v);
      });
    }
    applyLang(readSavedPref());
    window.addEventListener('languagechange', function () {
      if (langPref === 'auto') applyLang('auto');
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
