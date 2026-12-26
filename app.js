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
      navPlayground: '游乐场', navFeatures: '玩法', navCoats: '形象', navDownload: '下载', navCta: '免费下载',
      heroBadge: 'v1.1 更新 · 新增双光标模式',
      heroTitleHtml: '光标照旧，<br><span class="hl">多一只猫</span>跟着。',
      heroLead: '它跟着你的光标散步、拍爪、翻跟头；拖住毛线球会伸出双爪抱住不放。也可以反过来——让猫直接当光标。',
      heroCtaMac: '下载 macOS 版', heroCtaWin: '下载 Windows 版', heroCtaChoose: '选择你的系统下载',
      heroTry: '在线逗猫',
      heroStats: '7 款形象 · 43 段原声 · 4 种语言',
      heroMetaOs: 'macOS 14+ · Windows 10/11', heroMetaFree: '免费 · 本地运行，无需联网',
      heroSticker: '在线可玩 · 摸摸看',
      heroStageCaption: '↑ 网页模拟体验，装着玩更香。安装后，它会在你真正的桌面上跟着跑。',
      playgroundAria: 'CatCursor 互动游乐场：移动指针或触摸来逗猫',
      playgroundTitle: 'CatCursor 游乐场',
      stickyNoteHtml: '记得喝水<br>摸摸猫',
      stageHint: '移动鼠标，或直接点一下舞台',
      stageHintCat: '现在，猫就是你的光标',
      stageKeyHint: '方向键移动光标，空格拍爪，M 喵一声，R 转圈，N 打盹',
      modeAria: '切换光标模式', modeSystem: '系统光标', modeCat: '猫咪光标',
      actPaw: '拍爪', actMeow: '喵一声', actSpin: '转圈', actNap: '打盹', actWake: '叫醒',
      yarnAria: '毛线球：按住拖动，松手抛出',
      bubbleMeow: '喵～', bubbleSpin: '转晕了…', bubbleHold: '抱住啦！',
      ticker1: '拍爪', ticker2: '翻跟头', ticker3: '抱毛线球', ticker4: '转圈摔倒',
      ticker5: '伸懒腰', ticker6: '喵一声', ticker7: '拖文件伸爪', ticker8: '呼噜呼噜',
      featEyebrow: '01 · 玩法', featTitle: '它不只会跟着你。', featLead: '从轻轻一点到随手一拖，每个小动作都有回应。',
      trickTitle: '点、滚、甩，都有戏', trickLead: '不用找按钮，手上的动作就是开关。',
      trickClickTitle: '单击 · 拍爪', trickClickDesc: '左拍、右拍、双拍连击，点得越快越起劲。',
      trickScrollTitle: '滚轮 · 翻跟头', trickScrollDesc: '页面照常滚动，猫在旁边翻个跟头。',
      trickShakeTitle: '猛甩 · 转圈摔倒', trickShakeDesc: '轻轻摇会转圈冒爱心，猛甩直接四脚朝天。',
      yarnTitle: '毛线球，抱住就不撒手', yarnLead: '左键按住球体或绳尾，稍停或一拖，它就会伸出双爪抱起来；松手一抛，球带着物理滚动飞出去。',
      yarnTag1: '可拖拽', yarnTag2: '真实滚动',
      dualTitle: '一猫两用，光标随心换', dualLead: '在菜单栏一键切换，不用重启：系统箭头照旧，猫在旁边跟；或者隐藏箭头，让猫直接当指针。',
      dualEmergency: '紧急热键立刻恢复系统光标',
      hugTitle: '拖文件，它帮你抱住', hugLead: '在桌面或文件夹里拖动文件、图标时，它站起身伸出双前爪抱住跟着走，松手才放下。全程不拦截，文件照常拖拽。',
      soundBigUnit: '段原声', soundTitle: '43 段原声，自带音效组',
      soundLead: '猫叫、狗吠、仓鼠吱吱、拍爪、呼噜、摔倒、睡眠循环……每只动物都有各自的音色与叫法。',
      moreTitle: '还有一堆小动作',
      more1: '停久了：坐下 → 趴下 → 睡着',
      more2: '<kbd>⌥L</kbd> / <kbd>Alt+L</kbd> 头顶转沙滩球',
      more3: '预设 A / B：右键滚轮照常，或原味娱乐',
      more4: '中 / 英 / 日 / 韩，跟随系统自动切换',
      coatsEyebrow: '02 · 形象', coatsTitle: '七位室友，随时换班。',
      coatsLead: '全部开放，无需解锁。在菜单「皮肤」里一键切换，每只都有自己的原声与音色。',
      coatsPickerAria: '选择猫咪或动物形象', coatsUnlocked: '7 / 7 已解锁',
      coatBlack: '黑猫', coatOrange: '橘猫', coatDog: '棕狗', coatPug: '巴哥', coatDachshund: '腊肠犬', coatHamster: '金丝仓鼠', coatRabbit: '灰兔',
      coatVoiceMeow: '喵', coatVoiceWoof: '汪', coatVoiceSqueak: '吱',
      coatPitchHigh: '清亮 ×1.06', coatPitchLow: '低沉 ×0.88', coatPitchOrig: '原声 ×1.00',
      coatDescBlack: '招牌黑猫，两只金色圆眼睛像纽扣。叫声清亮一点，跟它本人一样精神。',
      coatDescOrange: '披着虎斑条纹的橘猫，走路慢悠悠，嗓音比黑猫更低、更软。',
      coatDescDog: '热情摇尾巴的棕狗，会「汪」一声，也会「汪汪」连着叫两段。',
      coatDescPug: '一脸认真的巴哥，跑起来摇摇摆摆，累了就呼哧呼哧喘气。',
      coatDescDachshund: '小短腿大热情的腊肠犬，走起路来尾巴翘得老高，脚步却很稳。',
      coatDescHamster: '圆滚滚的金丝仓鼠，轻轻一碰就「吱」一声，跑起来像一颗滚动的糯米团。',
      coatDescRabbit: '竖着长耳朵的灰兔，叫之前还要先酝酿一下，然后才轻轻吱声。',
      dlEyebrow: '03 · 下载', dlTitle: '把这只猫领回桌面。',
      dlLead: '免费下载，选你的系统就行。两只安装包都很轻，一分钟内就能开始逗猫。',
      dlRecommended: '推荐 · 你的系统',
      macTitle: 'macOS 版', macSub: '通用 DMG · Apple 芯片 + Intel 通用',
      dlMac: '下载 CatCursor.dmg', macMeta: 'macOS 14 及以上 · 约 2.6 MB',
      macNoteTitle: '首次打开', macNoteHtml: '未做 Apple 公证：右键 <code>CatCursor.app</code> → 打开，之后就能正常双击。',
      winTitle: 'Windows 版', winSub: '单文件绿色 EXE · 无需安装',
      dlWin: '下载 CatCursor.exe', winMeta: 'Windows 10 / 11（64 位 x64）· 约 12.6 MB',
      winNoteTitle: '首次运行', winNoteHtml: '未做商业签名：SmartScreen 提示时点「更多信息」→「仍要运行」。单文件绿色版，无需安装。',
      shortcutsTitle: '记住这几个键，随时叫猫、随时收猫',
      scShow: '显示 / 隐藏', scMeow: '喵一声', scBall: '沙滩球', scSos: '紧急恢复系统光标',
      coffeeTitle: '请小猫喝杯咖啡', coffeeBody: '免费下载使用。如果喜欢它，欢迎打赏支持后续维护，感谢每一份心意。',
      coffeeCta: 'Buy me a coffee',
      footerText: 'CatCursor · 个人学习项目 · 猫的美术与原型致敬 <b>@bitan_builds</b>',
      footerNote: '所有动作都在本机完成，不上传任何数据', footerTop: '回到顶部 ↑'
    },
    en: {
      pageTitle: 'CatCursor — Keep your cursor. Add a cat. | macOS & Windows',
      metaDesc: 'CatCursor is a free desktop companion: a tiny cat that walks beside your pointer, swats on click, tumbles on scroll, hugs a ball of yarn, or becomes the cursor itself. 7 characters and 43 original sounds on macOS 14+ and Windows 10/11.',
      ogDesc: 'A tiny desktop cat that follows your cursor, swats, tumbles, hugs yarn, or becomes the cursor itself. macOS 14+ and Windows 10/11.',
      autoLabel: 'Auto',
      skip: 'Skip to main content',
      navPlayground: 'Playground', navFeatures: 'Tricks', navCoats: 'Characters', navDownload: 'Download', navCta: 'Get it free',
      heroBadge: 'NEW in v1.1 · Dual cursor modes',
      heroTitleHtml: 'Keep your cursor.<br><span class="hl">Add a cat.</span>',
      heroLead: 'A tiny companion that pads along beside your pointer, swats on click, tumbles on scroll, and hugs a ball of yarn. Or flip it: let the cat itself be the cursor.',
      heroCtaMac: 'Download for macOS', heroCtaWin: 'Download for Windows', heroCtaChoose: 'Choose your platform',
      heroTry: 'Play with it here',
      heroStats: '7 characters · 43 sounds · 4 languages',
      heroMetaOs: 'macOS 14+ · Windows 10/11', heroMetaFree: 'Free · Runs locally, no network needed',
      heroSticker: 'Try it · it responds',
      heroStageCaption: '↑ A web simulation. The real thing follows you around your actual desktop.',
      playgroundAria: 'CatCursor interactive playground: move your pointer or tap to play with the cat',
      playgroundTitle: 'CatCursor Playground',
      stickyNoteHtml: 'Stay hydrated<br>pet the cat',
      stageHint: 'Move your pointer, or tap the stage',
      stageHintCat: 'Now the cat is your cursor',
      stageKeyHint: 'Arrow keys move the cursor, Space swats, M meows, R spins, N naps',
      modeAria: 'Switch cursor mode', modeSystem: 'System cursor', modeCat: 'Cat cursor',
      actPaw: 'Paw', actMeow: 'Meow', actSpin: 'Spin', actNap: 'Nap', actWake: 'Wake',
      yarnAria: 'Yarn ball: drag to hold, release to toss',
      bubbleMeow: 'Meow!', bubbleSpin: 'Whoa, dizzy…', bubbleHold: 'Got it!',
      ticker1: 'Paw swat', ticker2: 'Scroll tumble', ticker3: 'Yarn hug', ticker4: 'Spin & flop',
      ticker5: 'Big stretch', ticker6: 'Meow', ticker7: 'Drag & hug', ticker8: 'Purr machine',
      featEyebrow: '01 · Tricks', featTitle: 'It does more than follow.', featLead: 'From a stray click to a lazy drag, every little move gets an answer.',
      trickTitle: 'Click. Scroll. Shake.', trickLead: 'No buttons to find. Your hands are the controls.',
      trickClickTitle: 'Click · Swat', trickClickDesc: 'Left, right, or double-paw combos. Faster clicks, bigger swings.',
      trickScrollTitle: 'Scroll · Tumble', trickScrollDesc: 'The page scrolls as usual while the cat does a flip.',
      trickShakeTitle: 'Shake · Spin & flop', trickShakeDesc: 'A gentle wiggle spins hearts out; a hard shake sends it sprawling.',
      yarnTitle: 'Yarn ball? Mine now.', yarnLead: 'Press and hold the ball or its tail, then drag: two paws reach out and scoop it up. Let go to toss it with real rolling physics.',
      yarnTag1: 'Draggable', yarnTag2: 'Real rolling',
      dualTitle: 'One cat, two cursor modes', dualLead: 'Flip modes from the menu bar, no restart: keep your system arrow with the cat alongside, or hide the arrow and let the cat take over.',
      dualEmergency: 'Emergency hotkey restores your cursor instantly',
      hugTitle: 'Dragging files? It hugs them.', hugLead: 'Drag a file or icon on your desktop and the cat stands up, wraps both paws around it, and rides along. It never intercepts the drop.',
      soundBigUnit: 'sounds', soundTitle: '43 original sounds, built in',
      soundLead: 'Meows, barks, squeaks, paw taps, purrs, tumbles and sleep loops — each animal has its own voice and pitch.',
      moreTitle: 'And a pile of small delights',
      more1: 'Idle: sit → lie down → snooze',
      more2: '<kbd>⌥L</kbd> / <kbd>Alt+L</kbd> beach ball on its head',
      more3: 'Preset A / B: normal right-click & scroll, or full-on chaos',
      more4: 'Chinese / English / Japanese / Korean, auto-matched to your system',
      coatsEyebrow: '02 · Characters', coatsTitle: 'Seven roommates, ready for duty.',
      coatsLead: 'All unlocked from day one. Switch from the Skin menu; each brings its own voice and sound.',
      coatsPickerAria: 'Choose a character', coatsUnlocked: '7 / 7 unlocked',
      coatBlack: 'Black Cat', coatOrange: 'Orange Tabby', coatDog: 'Brown Dog', coatPug: 'Pug', coatDachshund: 'Dachshund', coatHamster: 'Golden Hamster', coatRabbit: 'Gray Rabbit',
      coatVoiceMeow: 'Meow', coatVoiceWoof: 'Woof', coatVoiceSqueak: 'Squeak',
      coatPitchHigh: 'Bright ×1.06', coatPitchLow: 'Mellow ×0.88', coatPitchOrig: 'Original ×1.00',
      coatDescBlack: 'The signature black cat with two gold button eyes. A touch brighter meow, as lively as it looks.',
      coatDescOrange: "An orange tabby with tiger stripes and a slow saunter. Its meow is lower and softer than the black cat's.",
      coatDescDog: 'A brown dog with a wagging tail. One woof, or a two-part woof-woof when excited.',
      coatDescPug: 'A very serious pug that waddles when it runs and pants when it is pooped.',
      coatDescDachshund: 'Short legs, huge enthusiasm. A dachshund with a proudly raised tail and a steady trot.',
      coatDescHamster: 'A round golden hamster. One little squeak per nudge, rolling along like a sticky rice ball.',
      coatDescRabbit: 'A gray rabbit with tall ears. It takes a tiny pause to wind up before a soft squeak.',
      dlEyebrow: '03 · Download', dlTitle: 'Take the cat home.',
      dlLead: 'Free to download — just pick your system. Both installers are light and ready in under a minute.',
      dlRecommended: 'Recommended for you',
      macTitle: 'macOS', macSub: 'Universal DMG · Apple Silicon + Intel',
      dlMac: 'Download CatCursor.dmg', macMeta: 'macOS 14 or later · ~2.6 MB',
      macNoteTitle: 'First launch', macNoteHtml: 'Not notarized by Apple: right-click <code>CatCursor.app</code> → Open the first time, then double-click as usual.',
      winTitle: 'Windows', winSub: 'Portable single-file EXE · No install needed',
      dlWin: 'Download CatCursor.exe', winMeta: 'Windows 10 / 11 (64-bit x64) · ~12.6 MB',
      winNoteTitle: 'First run', winNoteHtml: 'Not commercially signed: if SmartScreen appears, choose <b>More info</b> → <b>Run anyway</b>. Portable single file, no install needed.',
      shortcutsTitle: 'A few keys to call the cat — or tuck it away',
      scShow: 'Show / hide', scMeow: 'Meow', scBall: 'Beach ball', scSos: 'Restore system cursor',
      coffeeTitle: 'Buy the Cat a Coffee', coffeeBody: 'Free to download and use. If you like it, a coffee helps support ongoing maintenance. Thank you!',
      coffeeCta: 'Buy me a coffee',
      footerText: 'CatCursor · Personal learning project · Cat art & prototype tribute to <b>@bitan_builds</b>',
      footerNote: 'Everything runs on your machine. No data is uploaded.', footerTop: 'Back to top ↑'
    },
    ja: {
      pageTitle: 'CatCursor — カーソルはそのまま、そばに猫をもう一匹。| macOS & Windows',
      metaDesc: 'CatCursor は無料のデスクトップ相棒。カーソルのそばを歩き、クリックでパンチ、スクロールで一回転、毛糸玉をだっこし、猫自身をカーソルにすることもできます。macOS 14 以降と Windows 10/11 に対応、7 キャラクター・43 音源。',
      ogDesc: 'カーソルのそばを歩き、クリックでパンチ、スクロールで一回転、毛糸玉をだっこ。猫自身をカーソルにすることも。macOS 14 以降と Windows 10/11 に対応。',
      autoLabel: '自動',
      skip: '本文へスキップ',
      navPlayground: 'あそび場', navFeatures: 'できること', navCoats: 'キャラ', navDownload: 'ダウンロード', navCta: '無料ダウンロード',
      heroBadge: 'v1.1 新登場 · 2 つのカーソルモード',
      heroTitleHtml: 'カーソルはそのまま、<br><span class="hl">猫がもう一匹</span>。',
      heroLead: 'カーソルのそばを歩き、クリックでパンチ、スクロールで一回転。毛糸玉を抱えて離さない、ちょっとおせっかいな相棒です。逆転の発想で、猫をカーソルにすることも。',
      heroCtaMac: 'macOS 版をダウンロード', heroCtaWin: 'Windows 版をダウンロード', heroCtaChoose: 'お使いの OS を選ぶ',
      heroTry: 'その場であそぶ',
      heroStats: '7 キャラ · 43 音源 · 4 言語',
      heroMetaOs: 'macOS 14 以降 · Windows 10/11', heroMetaFree: '無料 · ローカル動作、ネット不要',
      heroSticker: '触れてみて · 反応する',
      heroStageCaption: '↑ ウェブ上の体験版です。インストールすると、本当のデスクトップを歩き回ります。',
      playgroundAria: 'CatCursor インタラクティブ広場：ポインターを動かすかタップして猫とあそぶ',
      playgroundTitle: 'CatCursor あそび場',
      stickyNoteHtml: '水分補給と<br>猫なで',
      stageHint: 'カーソルを動かすか、ステージをタップ',
      stageHintCat: 'いま、猫がカーソルです',
      stageKeyHint: '矢印キーで移動、スペースでパンチ、M でニャー、R でくるり、N でおひるね',
      modeAria: 'カーソルモードを切り替え', modeSystem: 'システムカーソル', modeCat: '猫カーソル',
      actPaw: 'パンチ', actMeow: 'ニャー', actSpin: 'くるり', actNap: 'おひるね', actWake: '起こす',
      yarnAria: '毛糸玉：ドラッグでつかんで、離すと投げる',
      bubbleMeow: 'にゃー', bubbleSpin: '目が回る…', bubbleHold: 'つかまえた！',
      ticker1: 'パンチ', ticker2: 'スクロールで一回転', ticker3: '毛糸玉だっこ', ticker4: 'くるりと転倒',
      ticker5: 'のびーっ', ticker6: 'ニャー', ticker7: 'ファイルだっこ', ticker8: 'ゴロゴロ',
      featEyebrow: '01 · できること', featTitle: 'ただついてくるだけじゃない。', featLead: '軽いクリックから何気ないドラッグまで、動きにはちゃんと反応。',
      trickTitle: 'クリック、スクロール、シェイク。', trickLead: 'ボタンを探す必要なし。手の動きがそのまま操作に。',
      trickClickTitle: 'クリック · パンチ', trickClickDesc: '左・右・両手パンチ。連打するほどノリノリに。',
      trickScrollTitle: 'ホイール · 一回転', trickScrollDesc: 'ページは普通にスクロール、猫はそばで一回転。',
      trickShakeTitle: 'シェイク · くるりと転倒', trickShakeDesc: '軽く振ればハートをまいて回転、強く振ればひっくり返る。',
      yarnTitle: '毛糸玉、つかんだら離さない', yarnLead: 'ボールかしっぽを押さえて少し待つかドラッグすると、両手でだっこ。離せば物理演算つきで転がっていきます。',
      yarnTag1: 'ドラッグ可', yarnTag2: '転がり物理',
      dualTitle: '一匹で二役、カーソルを切り替え', dualLead: 'メニューバーから再起動なしで切り替え。矢印はそのまま猫がそばに、または矢印を隠して猫がポインターに。',
      dualEmergency: '緊急ホットキーで即座にカーソルを復元',
      hugTitle: 'ファイルをドラッグ、両手でだっこ。', hugLead: 'デスクトップやフォルダでファイルをドラッグすると、立ち上がって両手でだっこして一緒に移動。ドロップは邪魔しません。',
      soundBigUnit: '音源', soundTitle: '43 個のオリジナル音源を内蔵',
      soundLead: 'ニャー、ワン、チューチュー、パンチ音、ゴロゴロ、転倒、睡眠ループ。動物ごとに違う声と音色。',
      moreTitle: 'まだまだ小ネタいろいろ',
      more1: 'ほっとくと：おすわり → 伏せ → おやすみ',
      more2: '<kbd>⌥L</kbd> / <kbd>Alt+L</kbd> 頭の上でビーチボール',
      more3: 'プリセット A / B：右クリックとスクロールを通常通りに、または全力であそぶ',
      more4: '中・英・日・韓、システムに合わせて自動切替',
      coatsEyebrow: '02 · キャラクター', coatsTitle: '7 匹のルームメイト、いつでも交代。',
      coatsLead: 'すべて最初から開放。メニューの「スキン」で切り替えられ、それぞれに専用の声と効果音があります。',
      coatsPickerAria: 'キャラクターを選ぶ', coatsUnlocked: '7 / 7 解放済み',
      coatBlack: '黒猫', coatOrange: '茶トラ', coatDog: '茶色い犬', coatPug: 'パグ', coatDachshund: 'ダックスフント', coatHamster: 'ゴールデンハムスター', coatRabbit: 'グレーのうさぎ',
      coatVoiceMeow: 'ニャー', coatVoiceWoof: 'ワン', coatVoiceSqueak: 'チュッ',
      coatPitchHigh: '高め ×1.06', coatPitchLow: '低め ×0.88', coatPitchOrig: 'オリジナル ×1.00',
      coatDescBlack: '看板猫の黒猫。金色の丸い目はボタンみたい。鳴き声は少し高めで、見た目どおり元気いっぱい。',
      coatDescOrange: '虎柄の茶トラ。のんびり歩くのが好きで、鳴き声は黒猫より低くてやわらかめ。',
      coatDescDog: 'しっぽを振る茶色い犬。ひと声の「ワン」も、続けて二声の「ワンワン」も。',
      coatDescPug: '真面目な顔のパグ。走るとよちよち、疲れるとハアハア息切れ。',
      coatDescDachshund: '短い足に大きなやる気。しっぽをぴんと上げて、しっかり歩くダックスフント。',
      coatDescHamster: 'まんまるなゴールデンハムスター。ちょんと触ると「チュッ」と鳴き、お団子みたいに転がります。',
      coatDescRabbit: '長い耳を立てた灰色のうさぎ。鳴く前にちょっとためてから、小さくチュッと鳴きます。',
      dlEyebrow: '03 · ダウンロード', dlTitle: 'この猫を、デスクトップへ。',
      dlLead: '無料ダウンロード。お使いの OS を選ぶだけ。どちらも軽くて、1 分以内に遊び始められます。',
      dlRecommended: 'あなたの OS におすすめ',
      macTitle: 'macOS 版', macSub: 'ユニバーサル DMG · Apple シリコン + Intel 対応',
      dlMac: 'CatCursor.dmg をダウンロード', macMeta: 'macOS 14 以降 · 約 2.6 MB',
      macNoteTitle: '初回起動時', macNoteHtml: 'Apple の公証なし：初回は <code>CatCursor.app</code> を右クリック →「開く」。以後は普通にダブルクリックで開けます。',
      winTitle: 'Windows 版', winSub: '単一ファイル EXE · インストール不要',
      dlWin: 'CatCursor.exe をダウンロード', winMeta: 'Windows 10 / 11（64 ビット x64）· 約 12.6 MB',
      winNoteTitle: '初回起動時', winNoteHtml: '商用署名なし：SmartScreen の警告では「詳細情報」→「実行」を選んでください。単一ファイルでインストール不要。',
      shortcutsTitle: '覚えておきたいキー。呼ぶのも、しまうのも一瞬。',
      scShow: '表示 / 非表示', scMeow: 'ニャー', scBall: 'ビーチボール', scSos: 'カーソルを緊急復元',
      coffeeTitle: '猫にコーヒーを一杯', coffeeBody: '無料でダウンロードしてお使いいただけます。気に入っていただけたら、コーヒー一杯分のご支援で今後の開発を応援していただけます。',
      coffeeCta: 'Buy me a coffee',
      footerText: 'CatCursor · 個人学習プロジェクト · 猫のアートと原型は <b>@bitan_builds</b> に敬意を込めて',
      footerNote: 'すべての動作は手元で完結し、データは送信されません', footerTop: 'ページ上部へ ↑'
    },
    ko: {
      pageTitle: 'CatCursor — 커서는 그대로, 고양이 한 마리가 따라와요 | macOS & Windows',
      metaDesc: 'CatCursor는 무료 데스크톱 친구예요. 커서 곁을 따라 걸으며 클릭하면 앞발을 뻗고, 스크롤하면 한 바퀴 구르고, 털실 뭉치를 끌어안아요. 고양이 자체를 커서로 만들 수도 있죠. macOS 14 이상과 Windows 10/11, 캐릭터 7종, 오리지널 사운드 43개.',
      ogDesc: '커서 곁을 따라 걷고, 클릭하면 앞발을 뻗고, 스크롤하면 한 바퀴 구르고, 털실 뭉치를 끌어안아요. 고양이 자체를 커서로 만들 수도 있죠. macOS 14 이상 및 Windows 10/11 지원.',
      autoLabel: '자동',
      skip: '본문으로 건너뛰기',
      navPlayground: '놀이터', navFeatures: '기능', navCoats: '캐릭터', navDownload: '다운로드', navCta: '무료 다운로드',
      heroBadge: 'v1.1 업데이트 · 듀얼 커서 모드',
      heroTitleHtml: '커서는 그대로,<br><span class="hl">고양이 한 마리</span>가 따라와요.',
      heroLead: '커서 곁을 따라 걸으며 클릭하면 앞발을 뻗고, 스크롤하면 한 바퀴 구르고, 털실 뭉치는 두 앞발로 끌어안아요. 반대로 고양이 자체를 커서로 만들 수도 있죠.',
      heroCtaMac: 'macOS용 다운로드', heroCtaWin: 'Windows용 다운로드', heroCtaChoose: '내 시스템 선택하기',
      heroTry: '여기서 놀아보기',
      heroStats: '캐릭터 7종 · 사운드 43개 · 언어 4종',
      heroMetaOs: 'macOS 14+ · Windows 10/11', heroMetaFree: '무료 · 로컬 실행, 네트워크 불필요',
      heroSticker: '눌러보세요 · 반응해요',
      heroStageCaption: '↑ 웹에서 체험하는 시뮬레이션. 설치하면 실제 데스크톱에서 따라다녀요.',
      playgroundAria: 'CatCursor 인터랙티브 놀이터: 포인터를 움직이거나 탭해서 고양이와 놀아보세요',
      playgroundTitle: 'CatCursor 놀이터',
      stickyNoteHtml: '물 마시고<br>고양이 쓰담',
      stageHint: '포인터를 움직이거나 무대를 탭하세요',
      stageHintCat: '이제 고양이가 곧 커서예요',
      stageKeyHint: '방향키로 이동, 스페이스로 앞발, M은 야옹, R은 빙글, N은 낮잠',
      modeAria: '커서 모드 전환', modeSystem: '시스템 커서', modeCat: '고양이 커서',
      actPaw: '앞발', actMeow: '야옹', actSpin: '빙글', actNap: '낮잠', actWake: '깨우기',
      yarnAria: '털실 뭉치: 끌어서 잡고, 놓으면 던져요',
      bubbleMeow: '야옹~', bubbleSpin: '어지러워…', bubbleHold: '잡았다!',
      ticker1: '앞발 콕', ticker2: '스크롤 한 바퀴', ticker3: '털실 껴안기', ticker4: '빙글 넘어지기',
      ticker5: '쭉 늘어나기', ticker6: '야옹', ticker7: '파일 껴안기', ticker8: '그르릉',
      featEyebrow: '01 · 기능', featTitle: '그냥 따라오기만 하진 않아요.', featLead: '가벼운 클릭부터 무심한 드래그까지, 모든 움직임에 반응해요.',
      trickTitle: '클릭, 스크롤, 흔들기.', trickLead: '버튼을 찾을 필요 없어요. 손짓이 곧 조작법.',
      trickClickTitle: '클릭 · 앞발', trickClickDesc: '왼발, 오른발, 양발 콤보. 빠르게 누를수록 신나요.',
      trickScrollTitle: '스크롤 · 한 바퀴', trickScrollDesc: '페이지는 그대로 스크롤되고, 고양이는 옆에서 한 바퀴.',
      trickShakeTitle: '흔들기 · 빙글 넘어지기', trickShakeDesc: '살살 흔들면 하트를 뿌리며 돌고, 세게 흔들면 나자빠져요.',
      yarnTitle: '털실 뭉치는 잡으면 놓지 않아요', yarnLead: '공이나 실 끝을 누른 채 잠시 멈추거나 끌면 두 앞발로 끌어안아요. 놓으면 물리 법칙대로 굴러가죠.',
      yarnTag1: '드래그 가능', yarnTag2: '실제 굴림',
      dualTitle: '고양이 하나로 커서 두 가지', dualLead: '메뉴 막대에서 재시작 없이 전환해요. 화살표는 그대로 두고 고양이를 곁에 두거나, 화살표를 숨기고 고양이를 포인터로.',
      dualEmergency: '비상 단축키로 즉시 커서 복구',
      hugTitle: '파일을 끌면 두 팔로 껴안아요.', hugLead: '데스크톱이나 폴더에서 파일을 끌면 일어나 두 앞발로 껴안고 따라와요. 드롭은 방해하지 않아요.',
      soundBigUnit: '사운드', soundTitle: '오리지널 사운드 43개 내장',
      soundLead: '야옹, 멍멍, 찍찍, 앞발 소리, 그르릉, 넘어짐, 수면 루프까지. 동물마다 목소리와 음색이 달라요.',
      moreTitle: '자잘한 재미도 가득',
      more1: '가만히 두면: 앉기 → 엎드리기 → 잠들기',
      more2: '<kbd>⌥L</kbd> / <kbd>Alt+L</kbd> 머리 위 비치볼',
      more3: '프리셋 A / B: 우클릭·스크롤 그대로, 또는 온전히 놀기',
      more4: '중·영·일·한, 시스템 언어에 맞춰 자동 전환',
      coatsEyebrow: '02 · 캐릭터', coatsTitle: '일곱 룸메이트, 언제든 교대해요.',
      coatsLead: "모두 처음부터 열려 있어요. 메뉴의 '스킨'에서 바꾸면 각자의 목소리와 사운드가 따라와요.",
      coatsPickerAria: '캐릭터 선택', coatsUnlocked: '7 / 7 잠금 해제',
      coatBlack: '검은 고양이', coatOrange: '치즈 고양이', coatDog: '갈색 강아지', coatPug: '퍼그', coatDachshund: '닥스훈트', coatHamster: '골든햄스터', coatRabbit: '회색 토끼',
      coatVoiceMeow: '야옹', coatVoiceWoof: '멍멍', coatVoiceSqueak: '찍찍',
      coatPitchHigh: '맑음 ×1.06', coatPitchLow: '차분함 ×0.88', coatPitchOrig: '원음 ×1.00',
      coatDescBlack: '대표 검은 고양이. 금색 동그란 눈이 단추 같아요. 울음소리는 조금 맑고, 보기만큼 활발해요.',
      coatDescOrange: '호랑이 무늬 치즈 고양이. 느긋하게 걷고, 검은 고양이보다 낮고 부드러운 목소리예요.',
      coatDescDog: "꼬리를 신나게 흔드는 갈색 강아지. '멍' 한 번, 신나면 '멍멍' 두 번 짖어요.",
      coatDescPug: '아주 진지한 표정의 퍼그. 뛸 땐 뒤뚱뒤뚱, 지치면 헥헥대요.',
      coatDescDachshund: '짧은 다리, 넘치는 열정. 꼬리를 높이 세우고 씩씩하게 걷는 닥스훈트.',
      coatDescHamster: "동그란 골든햄스터. 살짝 건드리면 '찍' 하고 울고, 찹쌀떡처럼 굴러다녀요.",
      coatDescRabbit: '긴 귀를 세운 회색 토끼. 울기 전에 잠깐 숨을 고른 뒤 나지막이 찍찍 울어요.',
      dlEyebrow: '03 · 다운로드', dlTitle: '이 고양이를 데스크톱으로.',
      dlLead: '무료 다운로드예요. 사용하는 시스템만 고르세요. 둘 다 가볍고 1분 안에 시작할 수 있어요.',
      dlRecommended: '내 시스템에 추천',
      macTitle: 'macOS 버전', macSub: '유니버설 DMG · Apple Silicon + Intel 지원',
      dlMac: 'CatCursor.dmg 다운로드', macMeta: 'macOS 14 이상 · 약 2.6 MB',
      macNoteTitle: '처음 실행할 때', macNoteHtml: 'Apple 공증은 없어요. 처음에는 <code>CatCursor.app</code>을 우클릭 → 열기, 그다음부터는 더블클릭으로 열면 돼요.',
      winTitle: 'Windows 버전', winSub: '단일 파일 포터블 EXE · 설치 불필요',
      dlWin: 'CatCursor.exe 다운로드', winMeta: 'Windows 10 / 11(64비트 x64) · 약 12.6 MB',
      winNoteTitle: '처음 실행할 때', winNoteHtml: '상용 서명은 없어요. SmartScreen이 뜨면 <b>추가 정보</b> → <b>실행</b>을 누르세요. 설치가 필요 없는 단일 파일이에요.',
      shortcutsTitle: '고양이를 부르고 숨기는 단축키',
      scShow: '보이기 / 숨기기', scMeow: '야옹', scBall: '비치볼', scSos: '시스템 커서 긴급 복구',
      coffeeTitle: '고양이에게 커피 한 잔', coffeeBody: '무료로 내려받아 쓸 수 있어요. 마음에 드셨다면 커피 한 잔으로 후속 유지보수를 응원해 주세요. 감사합니다!',
      coffeeCta: 'Buy me a coffee',
      footerText: 'CatCursor · 개인 학습 프로젝트 · 고양이 아트와 프로토타입은 <b>@bitan_builds</b>에 경의를 표함',
      footerNote: '모든 동작은 내 컴퓨터에서 처리되며 데이터를 전송하지 않아요', footerTop: '맨 위로 ↑'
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
  function t(key, fallback) {
    var v = dict[key];
    if (v == null) v = STRINGS.en[key];
    if (v == null) v = fallback != null ? fallback : key;
    return v;
  }
  function $(id) { return document.getElementById(id); }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function prefersReduced() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  /* =====================================================================
     Language application
     ===================================================================== */
  var langPref = 'auto';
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
    updateCta();
    renderCoat(activeCoat, false);
    if (pg) pg.onLang();
  }

  /* =====================================================================
     OS detection → hero CTA + recommended badge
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
  function updateCta() {
    var cta = $('heroCta'), txt = $('heroCtaText');
    if (!cta || !txt) return;
    if (OS === 'mac') {
      cta.href = './downloads/CatCursor.dmg';
      cta.setAttribute('download', '');
      cta.dataset.os = 'mac';
      txt.textContent = t('heroCtaMac');
    } else if (OS === 'win') {
      cta.href = './downloads/CatCursor.exe';
      cta.setAttribute('download', '');
      cta.dataset.os = 'win';
      txt.textContent = t('heroCtaWin');
    } else {
      cta.href = '#download';
      cta.removeAttribute('download');
      cta.dataset.os = 'none';
      txt.textContent = t('heroCtaChoose');
    }
  }
  function applyOS() {
    OS = detectOS();
    var badges = document.querySelectorAll('.rec-badge');
    for (var i = 0; i < badges.length; i++) {
      var card = badges[i].closest ? badges[i].closest('.dl-card') : null;
      badges[i].hidden = !(card && card.dataset.os === OS);
    }
    updateCta();
  }

  /* =====================================================================
     Character trading card
     ===================================================================== */
  var COATS = [
    { id: 'black', img: 'assets/coat-black.png', num: '01', name: 'coatBlack', desc: 'coatDescBlack', voice: 'coatVoiceMeow', pitch: 'coatPitchHigh' },
    { id: 'orange', img: 'assets/coat-orange.png', num: '02', name: 'coatOrange', desc: 'coatDescOrange', voice: 'coatVoiceMeow', pitch: 'coatPitchLow' },
    { id: 'dog', img: 'assets/coat-dog.png', num: '03', name: 'coatDog', desc: 'coatDescDog', voice: 'coatVoiceWoof', pitch: 'coatPitchOrig' },
    { id: 'pug', img: 'assets/coat-pug.png', num: '04', name: 'coatPug', desc: 'coatDescPug', voice: 'coatVoiceWoof', pitch: 'coatPitchOrig' },
    { id: 'dachshund', img: 'assets/coat-dachshund.png', num: '05', name: 'coatDachshund', desc: 'coatDescDachshund', voice: 'coatVoiceWoof', pitch: 'coatPitchOrig' },
    { id: 'hamster', img: 'assets/coat-hamster.png', num: '06', name: 'coatHamster', desc: 'coatDescHamster', voice: 'coatVoiceSqueak', pitch: 'coatPitchOrig' },
    { id: 'rabbit', img: 'assets/coat-rabbit.png', num: '07', name: 'coatRabbit', desc: 'coatDescRabbit', voice: 'coatVoiceSqueak', pitch: 'coatPitchOrig' }
  ];
  var activeCoat = 'black';
  function renderCoat(id, animate) {
    var idx = 0;
    for (var i = 0; i < COATS.length; i++) if (COATS[i].id === id) idx = i;
    var c = COATS[idx];
    activeCoat = c.id;
    var feature = $('coatFeature');
    if (!feature) return;
    feature.dataset.coat = c.id;
    var img = $('coatImg');
    if (img) {
      if (img.getAttribute('src') !== c.img) img.setAttribute('src', c.img);
      img.alt = t(c.name);
      if (animate) {
        img.classList.remove('swap');
        void img.offsetWidth;
        img.classList.add('swap');
      }
    }
    var set = function (elId, val) { var el = $(elId); if (el) el.textContent = val; };
    set('coatBigNum', c.num);
    set('coatIndex', c.num + ' / 07');
    set('coatVoice', t(c.voice));
    set('coatPitch', t(c.pitch));
    set('coatName', t(c.name));
    set('coatDesc', t(c.desc));
    var opts = document.querySelectorAll('.coat-opt');
    for (var j = 0; j < opts.length; j++) {
      var on = opts[j].getAttribute('data-coat') === c.id;
      opts[j].classList.toggle('is-active', on);
      opts[j].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }
  function initCoats() {
    var picker = $('coatPicker');
    if (!picker) return;
    var opts = picker.querySelectorAll('.coat-opt');
    var choose = function (id, focus) {
      renderCoat(id, true);
      if (focus) {
        for (var i = 0; i < opts.length; i++) {
          if (opts[i].getAttribute('data-coat') === id) { opts[i].focus(); break; }
        }
      }
    };
    for (var i = 0; i < opts.length; i++) {
      (function (btn, index) {
        btn.addEventListener('click', function () { choose(btn.getAttribute('data-coat'), false); });
        btn.addEventListener('keydown', function (e) {
          var next = -1;
          if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (index + 1) % opts.length;
          else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (index - 1 + opts.length) % opts.length;
          else if (e.key === 'Home') next = 0;
          else if (e.key === 'End') next = opts.length - 1;
          if (next >= 0) {
            e.preventDefault();
            choose(opts[next].getAttribute('data-coat'), true);
          }
        });
      })(opts[i], i);
    }
    renderCoat(activeCoat, false);
  }

  /* =====================================================================
     Playground
     ===================================================================== */
  var pg = null;
  function nowMs() { return (window.performance && performance.now) ? performance.now() : Date.now(); }
  function syncNapUI() {
    var sleeping = pg ? pg.isSleeping() : false;
    var label = $('actNapLabel'), btn = $('actNap');
    if (label) label.textContent = t(sleeping ? 'actWake' : 'actNap');
    if (btn) btn.setAttribute('aria-pressed', sleeping ? 'true' : 'false');
  }
  function initPlayground() {
    var stage = $('stage');
    if (!stage) return;
    var cat = $('demoCat');
    var catPos = $('catPos');
    var catDir = $('catDir');
    var catAnim = $('catAnim');
    var catFx = $('catFx');
    var bubbleEl = $('catBubble');
    var yarn = $('yarnBall');
    var fakeCursor = $('fakeCursor');
    var hint = $('stageHint');
    var btnModeSystem = $('modeSystem');
    var btnModeCat = $('modeCat');
    var btnPaw = $('actPaw'), btnMeow = $('actMeow'), btnSpin = $('actSpin'), btnNap = $('actNap');

    var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    var reduced = !!(mq && mq.matches);

    var W = stage.clientWidth || 560, H = stage.clientHeight || 412;
    var CAT_CX = 79, CAT_CY = 83;          // visual center offset inside the 150×150 box
    var HS_X = 75, HS_Y = 94.5;            // hotspot offset inside the box (50% / 63%)
    var HS_OX = HS_X - CAT_CX, HS_OY = HS_Y - CAT_CY;
    var YR = 31;                           // yarn radius
    var COLLAR = 0;

    var mode = 'system';
    var sleeping = false;
    var carrying = false;
    var dragging = false;
    var mouseInside = false;
    var touchActive = false;
    var keyboardMode = false;
    var lastLeave = -1e9;
    var faceLeft = false;
    var bubbleKey = null, bubbleTimer = 0;
    var animTimers = {};

    // initial pointer + cat positions
    var px = W * 0.38, py = H * 0.4;
    var ptx = px, pty = py;
    var catX = clamp(px + 62, 66, Math.max(66, W - 66));
    var catY = clamp(py + 40, 122, Math.max(122, H - 82));
    var yarnState = {
      x: clamp(W * 0.16, YR + 12, W - YR - 12),
      y: clamp(H - 88, YR + 12, H - YR - 12),
      vx: 0, vy: 0, rot: 0,
      offX: 0, offY: 0, startX: 0, startY: 0, lastX: 0, lastY: 0, lastT: 0,
      moved: false, holdTimer: 0, kbCarry: false
    };

    function clampCat(x, y) {
      return {
        x: clamp(x, 66, Math.max(66, W - 66)),
        y: clamp(y, 122, Math.max(122, H - 82))
      };
    }
    function targetFromPointer() {
      var tx, ty;
      if (mode === 'cat') { tx = px - HS_OX; ty = py - HS_OY; }
      else { tx = px + 62; ty = py + 40; }
      return clampCat(tx, ty);
    }
    function localPoint(e) {
      var r = stage.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    }
    function setPointerTarget(p) {
      ptx = clamp(p.x, 4, Math.max(4, W - 4));
      pty = clamp(p.y, 4, Math.max(4, H - 4));
    }

    /* ----- speech bubble, stars, rings ----- */
    function showBubble(key, duration) {
      bubbleKey = key;
      bubbleEl.textContent = t(key);
      catPos.classList.add('is-talking');
      if (bubbleTimer) clearTimeout(bubbleTimer);
      bubbleTimer = setTimeout(function () {
        catPos.classList.remove('is-talking');
        bubbleTimer = 0;
      }, duration || 1200);
    }
    function burst(n) {
      if (reduced || !catFx) return;
      while (catFx.childNodes.length > 18) catFx.removeChild(catFx.firstChild);
      var count = n || 5;
      for (var i = 0; i < count; i++) {
        var s = document.createElement('span');
        s.className = 'star-bit' + (i % 2 ? ' coral' : '');
        var deg = count > 1 ? (-165 + i * (330 / (count - 1))) : 0;
        var ang = deg * Math.PI / 180 + (Math.random() - 0.5) * 0.3;
        var dist = 36 + Math.random() * 26;
        s.style.setProperty('--dx', (Math.cos(ang) * dist).toFixed(1) + 'px');
        s.style.setProperty('--dy', (Math.sin(ang) * dist - 10).toFixed(1) + 'px');
        s.style.setProperty('--rot', (Math.random() * 160 - 80).toFixed(0) + 'deg');
        var size = Math.round(10 + Math.random() * 9);
        s.style.width = size + 'px';
        s.style.height = size + 'px';
        s.style.animationDelay = (i * 22) + 'ms';
        catFx.appendChild(s);
        (function (el, delay) {
          setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 1000 + delay);
        })(s, i * 22);
      }
    }
    function tapRing(x, y, gold) {
      if (reduced) return;
      var r = document.createElement('span');
      r.className = 'tap-ring' + (gold ? ' gold' : '');
      r.style.left = x + 'px';
      r.style.top = y + 'px';
      stage.appendChild(r);
      setTimeout(function () { if (r.parentNode) r.parentNode.removeChild(r); }, 540);
    }

    /* ----- sleep / nap ----- */
    function setSleep(on, quiet) {
      on = !!on;
      if (sleeping === on) return;
      sleeping = on;
      cat.classList.toggle('is-sleep', sleeping);
      stage.classList.toggle('is-napping', sleeping);
      if (sleeping) {
        if (yarnState.kbCarry) { yarnState.kbCarry = false; setCarry(false, true); yarnState.vx = 0; yarnState.vy = 0; }
        setCarry(false, true);
      }
      syncNapUI();
      if (!quiet && !sleeping && !reduced) burst(3);
    }

    /* ----- cat actions ----- */
    function clearAction(name) {
      catAnim.classList.remove('is-' + name);
      if (animTimers[name]) { clearTimeout(animTimers[name]); animTimers[name] = 0; }
    }
    function triggerAction(name) {
      if (sleeping) setSleep(false, true);
      if (reduced) {
        if (name === 'meow') showBubble('bubbleMeow', 1100);
        else if (name === 'spin') showBubble('bubbleSpin', 1100);
        return;
      }
      clearAction(name);
      void catAnim.offsetWidth; // restart animation
      catAnim.classList.add('is-' + name);
      var dur = name === 'spin' ? 970 : 580;
      animTimers[name] = setTimeout(function () {
        catAnim.classList.remove('is-' + name);
        animTimers[name] = 0;
      }, dur);
      if (name === 'paw') burst(5);
      else if (name === 'meow') { showBubble('bubbleMeow', 1150); burst(3); }
      else if (name === 'spin') { showBubble('bubbleSpin', 1150); burst(4); }
    }

    /* ----- cursor mode ----- */
    function setMode(next) {
      mode = (next === 'cat') ? 'cat' : 'system';
      stage.setAttribute('data-mode', mode);
      var isCat = mode === 'cat';
      if (btnModeCat) { btnModeCat.classList.toggle('is-active', isCat); btnModeCat.setAttribute('aria-pressed', isCat ? 'true' : 'false'); }
      if (btnModeSystem) { btnModeSystem.classList.toggle('is-active', !isCat); btnModeSystem.setAttribute('aria-pressed', isCat ? 'false' : 'true'); }
      if (sleeping) setSleep(false, true);
      if (pg) pg.onLang();
    }

    /* ----- yarn ----- */
    function setYarnVisual() {
      yarn.style.transform = 'translate3d(' + (yarnState.x - YR).toFixed(2) + 'px,' + (yarnState.y - YR).toFixed(2) + 'px,0) rotate(' + yarnState.rot.toFixed(1) + 'deg)';
    }
    function setCarry(on, quiet) {
      on = !!on;
      if (carrying === on) return;
      carrying = on;
      catPos.classList.toggle('is-carry', on);
      if (on && !quiet) {
        if (sleeping) setSleep(false, true);
        showBubble('bubbleHold', 1300);
        burst(4);
      }
    }
    function clampYarn() {
      yarnState.x = clamp(yarnState.x, YR + 8, Math.max(YR + 8, W - YR - 8));
      yarnState.y = clamp(yarnState.y, YR + 8, Math.max(YR + 8, H - YR - 8));
    }
    function stepYarn(k) {
      if (dragging || yarnState.kbCarry) return;
      var minX = YR + 6, maxX = Math.max(minX, W - YR - 6);
      var minY = YR + 6, maxY = Math.max(minY, H - YR - 6);
      var x = yarnState.x + yarnState.vx * k;
      var y = yarnState.y + yarnState.vy * k;
      if (x < minX) { x = minX; if (yarnState.vx < 0) yarnState.vx = -yarnState.vx * 0.72; }
      else if (x > maxX) { x = maxX; if (yarnState.vx > 0) yarnState.vx = -yarnState.vx * 0.72; }
      if (y < minY) { y = minY; if (yarnState.vy < 0) yarnState.vy = -yarnState.vy * 0.72; }
      else if (y > maxY) { y = maxY; if (yarnState.vy > 0) yarnState.vy = -yarnState.vy * 0.72; }
      var dx = x - yarnState.x;
      yarnState.rot += dx * 1.65;
      yarnState.x = x; yarnState.y = y;
      var fr = Math.pow(0.974, k);
      yarnState.vx *= fr; yarnState.vy *= fr;
      if (Math.abs(yarnState.vx) < 0.05) yarnState.vx = 0;
      if (Math.abs(yarnState.vy) < 0.05) yarnState.vy = 0;
    }

    var pointerId = null;
    yarn.addEventListener('pointerdown', function (e) {
      if (e.button != null && e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      if (sleeping) setSleep(false, true);
      var p = localPoint(e);
      pointerId = e.pointerId;
      dragging = true;
      if (yarnState.kbCarry) { yarnState.kbCarry = false; }
      yarnState.moved = false;
      yarnState.offX = yarnState.x - p.x;
      yarnState.offY = yarnState.y - p.y;
      yarnState.startX = yarnState.x; yarnState.startY = yarnState.y;
      yarnState.lastX = yarnState.x; yarnState.lastY = yarnState.y;
      yarnState.lastT = nowMs();
      yarnState.vx = 0; yarnState.vy = 0;
      yarnState.rot = yarnState.rot || 0;
      yarn.classList.add('is-dragging');
      try { yarn.setPointerCapture(e.pointerId); } catch (err) {}
      keyboardMode = false;
      if (e.pointerType === 'touch') touchActive = true; else mouseInside = true;
      setPointerTarget(p);
      if (yarnState.holdTimer) clearTimeout(yarnState.holdTimer);
      yarnState.holdTimer = setTimeout(function () {
        yarnState.holdTimer = 0;
        if (dragging && !carrying) setCarry(true);
      }, 140);
    });
    yarn.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      e.preventDefault();
      var p = localPoint(e);
      var r = stage.getBoundingClientRect();
      var cx = e.clientX - r.left, cy = e.clientY - r.top;
      p = { x: cx, y: cy };
      var tnow = nowMs();
      var nx = clamp(p.x + yarnState.offX, YR + 8, Math.max(YR + 8, W - YR - 8));
      var ny = clamp(p.y + yarnState.offY, YR + 8, Math.max(YR + 8, H - YR - 8));
      if (!yarnState.moved && Math.hypot(nx - yarnState.startX, ny - yarnState.startY) > 3) {
        yarnState.moved = true;
        if (!carrying) setCarry(true);
      }
      var dt = Math.max(1, tnow - yarnState.lastT);
      var instX = (nx - yarnState.lastX) / dt * 16.667;
      var instY = (ny - yarnState.lastY) / dt * 16.667;
      yarnState.vx = yarnState.vx * 0.5 + instX * 0.5;
      yarnState.vy = yarnState.vy * 0.5 + instY * 0.5;
      yarnState.x = nx; yarnState.y = ny;
      yarnState.lastX = nx; yarnState.lastY = ny; yarnState.lastT = tnow;
      setPointerTarget(p);
    });
    function endYarnDrag(e) {
      if (!dragging) return;
      dragging = false;
      if (yarnState.holdTimer) { clearTimeout(yarnState.holdTimer); yarnState.holdTimer = 0; }
      yarn.classList.remove('is-dragging');
      try { if (pointerId != null) yarn.releasePointerCapture(pointerId); } catch (err) {}
      pointerId = null;
      var tnow = nowMs();
      if (tnow - yarnState.lastT > 85) { yarnState.vx = 0; yarnState.vy = 0; }
      var speed = Math.hypot(yarnState.vx, yarnState.vy);
      if (speed > 26) { yarnState.vx *= 26 / speed; yarnState.vy *= 26 / speed; }
      if (speed < 1.1) { yarnState.vx = 0; yarnState.vy = 0; }
      if (!yarnState.moved && !carrying) {
        // quick tap on the yarn = a little swat
        if (sleeping) setSleep(false, true);
        triggerAction('paw');
        var dir = catX > yarnState.x ? -1 : 1;
        yarnState.vx = dir * 7.5;
        yarnState.vy = -2.4;
      }
      setCarry(false);
      if (e) {
        if (e.pointerType === 'touch') { touchActive = false; lastLeave = tnow; }
        else if (mouseInside) {
          var r = stage.getBoundingClientRect();
          if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) {
            mouseInside = false; lastLeave = tnow;
          }
        }
      }
    }
    yarn.addEventListener('pointerup', endYarnDrag);
    yarn.addEventListener('pointercancel', endYarnDrag);
    yarn.addEventListener('lostpointercapture', function () { if (dragging) endYarnDrag(null); });
    yarn.addEventListener('keydown', function (e) {
      if (e.key === ' ' || e.key === 'Spacebar' || e.key === 'Enter') {
        e.preventDefault();
        e.stopPropagation();
        if (sleeping) setSleep(false, true);
        if (yarnState.kbCarry) {
          yarnState.kbCarry = false;
          setCarry(false);
          var dir = faceLeft ? -1 : 1;
          yarnState.vx = dir * 9;
          yarnState.vy = -2.6;
        } else {
          yarnState.kbCarry = true;
          yarnState.vx = 0; yarnState.vy = 0;
          keyboardMode = true;
          setCarry(true);
          if (e.target && e.target.focus) { /* keep focus on yarn */ }
        }
      }
    });
    yarn.addEventListener('blur', function () {
      if (yarnState.kbCarry) {
        yarnState.kbCarry = false;
        setCarry(false);
        yarnState.vx = 0; yarnState.vy = 0;
      }
    });

    /* ----- stage pointer + keyboard ----- */
    stage.addEventListener('pointerenter', function (e) {
      if (e.pointerType === 'touch') return;
      mouseInside = true;
      keyboardMode = false;
      setPointerTarget(localPoint(e));
      if (sleeping) setSleep(false, true);
    });
    stage.addEventListener('pointermove', function (e) {
      if (dragging) return;
      setPointerTarget(localPoint(e));
      if (e.pointerType === 'touch') touchActive = true; else { mouseInside = true; keyboardMode = false; }
      if (sleeping) setSleep(false, true);
    });
    stage.addEventListener('pointerleave', function (e) {
      if (dragging) return;
      if (e.pointerType === 'touch') return;
      mouseInside = false;
      keyboardMode = false;
      lastLeave = nowMs();
    });
    stage.addEventListener('pointerdown', function (e) {
      if (e.target && e.target.closest && e.target.closest('.yarn')) return;
      if (e.button != null && e.button !== 0) return;
      e.preventDefault();
      var p = localPoint(e);
      if (e.pointerType === 'touch') touchActive = true; else mouseInside = true;
      keyboardMode = false;
      setPointerTarget(p);
      if (e.pointerType === 'touch') { px = ptx; py = pty; }
      if (sleeping) setSleep(false, true);
      triggerAction('paw');
      tapRing(clamp(p.x, 0, W), clamp(p.y, 0, H), mode === 'cat');
      try { stage.focus({ preventScroll: true }); } catch (err) { try { stage.focus(); } catch (e2) {} }
    });
    function releaseTouch(e) {
      if (e.pointerType === 'touch') {
        touchActive = false;
        lastLeave = nowMs();
      }
    }
    stage.addEventListener('pointerup', releaseTouch);
    stage.addEventListener('pointercancel', releaseTouch);

    stage.addEventListener('keydown', function (e) {
      var key = e.key;
      var onYarn = e.target === yarn;
      if (onYarn && (key === ' ' || key === 'Spacebar' || key === 'Enter')) return;
      var step = e.shiftKey ? 40 : 24;
      var handled = true;
      if (key === 'ArrowLeft') { keyboardMode = true; setPointerTarget({ x: ptx - step, y: pty }); }
      else if (key === 'ArrowRight') { keyboardMode = true; setPointerTarget({ x: ptx + step, y: pty }); }
      else if (key === 'ArrowUp') { keyboardMode = true; setPointerTarget({ x: ptx, y: pty - step }); }
      else if (key === 'ArrowDown') { keyboardMode = true; setPointerTarget({ x: ptx, y: pty + step }); }
      else if (key === ' ' || key === 'Spacebar' || key === 'Enter') triggerAction('paw');
      else if (key === 'm' || key === 'M') triggerAction('meow');
      else if (key === 'r' || key === 'R') triggerAction('spin');
      else if (key === 'n' || key === 'N') setSleep(!sleeping);
      else handled = false;
      if (handled) e.preventDefault();
    });
    stage.addEventListener('blur', function () { keyboardMode = false; });

    if (btnModeSystem) btnModeSystem.addEventListener('click', function () { setMode('system'); });
    if (btnModeCat) btnModeCat.addEventListener('click', function () { setMode('cat'); });
    if (btnPaw) btnPaw.addEventListener('click', function () { triggerAction('paw'); });
    if (btnMeow) btnMeow.addEventListener('click', function () { triggerAction('meow'); });
    if (btnSpin) btnSpin.addEventListener('click', function () { triggerAction('spin'); });
    if (btnNap) btnNap.addEventListener('click', function () { setSleep(!sleeping); });

    /* ----- resize ----- */
    function measure() {
      var nw = stage.clientWidth, nh = stage.clientHeight;
      if (!nw || !nh || (nw === W && nh === H)) return;
      W = nw; H = nh;
      catX = clamp(catX, 66, Math.max(66, W - 66));
      catY = clamp(catY, 122, Math.max(122, H - 82));
      ptx = clamp(ptx, 4, W - 4); pty = clamp(pty, 4, H - 4);
      px = clamp(px, 4, W - 4); py = clamp(py, 4, H - 4);
      clampYarn();
    }
    if (window.ResizeObserver) new ResizeObserver(measure).observe(stage);
    window.addEventListener('resize', measure);

    /* ----- animation loop ----- */
    var lastTs = 0, autoT = 0, prevPx = px, pvx = 0, prevAuto = false;
    function frame(ts) {
      if (!lastTs) lastTs = ts;
      var dt = clamp(ts - lastTs, 1, 48);
      lastTs = ts;
      var k = dt / 16.667;

      // yarn physics
      stepYarn(k);

      // pointer simulation: autopilot orbit when the user is away
      var auto = !mouseInside && !touchActive && !keyboardMode && !sleeping && !dragging && !carrying && !reduced && (ts - lastLeave > 900);
      if (auto) {
        autoT += dt / 1000;
        var cx = W * 0.5, cy = H * 0.5;
        var rx = Math.min(W * 0.26, 150), ry = Math.min(H * 0.18, 62);
        ptx = clamp(cx + Math.sin(autoT * 0.68) * rx, 26, Math.max(26, W - 92));
        pty = clamp(cy + Math.sin(autoT * 1.02 + 1.1) * ry, 44, Math.max(44, H - 60));
        var af = 1 - Math.exp(-dt / 230);
        px += (ptx - px) * af;
        py += (pty - py) * af;
      } else {
        px = ptx; py = pty;
      }
      prevAuto = auto;

      // facing from horizontal pointer motion
      var dxp = px - prevPx;
      pvx = pvx * 0.72 + dxp * 0.28;
      prevPx = px;
      if (!sleeping) {
        if (carrying && !yarnState.kbCarry) faceLeft = false;
        else if (pvx < -0.12) faceLeft = true;
        else if (pvx > 0.12) faceLeft = false;
      }
      catDir.classList.toggle('face-left', faceLeft);

      // cat target
      var tx, ty, tau;
      if (sleeping) {
        tx = catX; ty = catY;
        tau = 0;
      } else if (carrying && !yarnState.kbCarry) {
        tx = yarnState.x - 34;
        ty = clamp(yarnState.y + 2, 62, Math.max(62, H - 20));
        tau = 0.065;
      } else {
        var tp = targetFromPointer();
        tx = tp.x; ty = tp.y;
        var ny = pty;
        if (reduced) tau = 0;
        else if (mode === 'cat') tau = 0.03;
        else tau = 0.1;
      }
      var f = tau <= 0 ? 1 : 1 - Math.exp(-dt / (tau * 1000));
      catX += (tx - catX) * f;
      catY += (ty - catY) * f;

      // keyboard-held yarn stays glued to the cat's paws
      if (yarnState.kbCarry) {
        yarnState.x = clamp(catX + 36, YR + 8, Math.max(YR + 8, W - YR - 8));
        yarnState.y = clamp(catY + 2, YR + 8, Math.max(YR + 8, H - YR - 8));
      }

      catPos.style.transform = 'translate3d(' + (catX - CAT_CX).toFixed(2) + 'px,' + (catY - CAT_CY).toFixed(2) + 'px,0)';
      fakeCursor.style.transform = 'translate3d(' + px.toFixed(2) + 'px,' + py.toFixed(2) + 'px,0)';
      setYarnVisual();

      requestAnimationFrame(frame);
    }

    pg = {
      getMode: function () { return mode; },
      isSleeping: function () { return sleeping; },
      refreshMotion: function () { reduced = !!(mq && mq.matches); },
      onLang: function () {
        if (hint) hint.textContent = t(mode === 'cat' ? 'stageHintCat' : 'stageHint');
        if (bubbleKey && catPos.classList.contains('is-talking')) bubbleEl.textContent = t(bubbleKey);
        syncNapUI();
      }
    };

    // first paint before the loop starts
    catPos.style.transform = 'translate3d(' + (catX - CAT_CX).toFixed(2) + 'px,' + (catY - CAT_CY).toFixed(2) + 'px,0)';
    fakeCursor.style.transform = 'translate3d(' + px.toFixed(2) + 'px,' + py.toFixed(2) + 'px,0)';
    setYarnVisual();
    pg.onLang();
    requestAnimationFrame(frame);
  }

  /* =====================================================================
     Init
     ===================================================================== */
  function init() {
    document.documentElement.classList.add('js');
    applyOS();
    initCoats();
    initPlayground();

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
    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      var onChange = function () { if (pg) pg.refreshMotion(); };
      if (mq.addEventListener) mq.addEventListener('change', onChange);
      else if (mq.addListener) mq.addListener(onChange);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
