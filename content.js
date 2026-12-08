/* 算数アプリ — 単元データ
 * 毎週金曜のニュースレター要約（knowledge/weeks/ の Maths 欄）から AI が更新する。
 * ルール：
 *  - 型の id（gen.js の TYPES）は一度付けたら変えない（進捗が型 id に紐づく）
 *  - 名前・学校名など個人が特定できる情報は入れない
 *  - unit.status: "next"=今週・来週の予習 / "review"=やった単元の復習 / "bank"=いつでも
 *  - unit.separate: true＝普段の練習と混ぜない単元（Practise ボタンだけで出る）
 *  - mix: 1回（Start）の配分。単元 id と問題数。short は合計8問、long は合計14問
 */
window.MATH_CONTENT = {
  version: "2026-12-09",
  appName: "Skyline Maths",

  units: [
    {
      id: "m-pmc",
      status: "review",
      separate: true,   // 普段の練習とは混ぜない（Start の配分・混ぜて出す・ボスに入れない。この単元の Practise だけで出る）
      when: "PMC · 11–20 Nov",
      title: "PMC challenge problems",
      ja: "PMC 対策（数え上げの重なり・「〜より◯分の1多い」の比・6と9の倍数・面積から辺・周期と公倍数）",
      types: ["pmc-count", "pmc-ratio", "pmc-multiple", "pmc-area-side", "pmc-cycle"],
      source: "PMC 2018年11月の過去問（家で解いた・17/25）で落とした種類から（knowledge/PMC_過去問と形式.md）。校内実施 11/9〜11/20。普段の練習とは混ぜず、この単元の Practise だけで解く（純子さん希望・11/8）"
    },
    {
      id: "m-decimals",
      status: "next",
      when: "Lent preview",
      title: "Decimals",
      ja: "小数（位の値・×÷10/100/1000・四捨五入・小数×整数・わり算の答えを小数で）",
      types: ["dec-place", "dec-x10", "dec-round", "dec-mul", "dec-div"],
      source: "Year 6 Long Term Plan 2026~27（Lent：Decimals）の予習。knowledge/curriculum-coverage-y6.md の優先1位"
    },
    {
      id: "m-measure",
      status: "review",
      when: "Weeks of 2–23 Nov",
      title: "Perimeter, area & volume",
      ja: "測定（周の長さ・長方形/L字・平行四辺形・三角形の面積・直方体の体積）",
      types: ["meas-perimeter", "meas-area-rect", "meas-area-para", "meas-area-tri", "meas-volume"],
      source: "Michaelmas W10 ニュースレター（10/30・/news/13302）：分数の四則を続けつつ測定へ。perimeter, area, volume, formulae, parallelograms, triangles, cuboids, cm³, m³"
    },
    {
      id: "m-measure-units",
      status: "next",
      when: "Last week of term · 7 Dec",
      title: "Converting units: metric & imperial",
      ja: "単位の換算（長さ・面積・体積・リットル／重さ kg・g・t／時間／小数が出る換算／換算の文章題／マイルと km・インチと cm・ポンドと kg）",
      types: ["meas-convert-word", "meas-imperial", "meas-convert-dec", "meas-convert-mt", "meas-convert"],
      source: "Michaelmas W10 ニュースレター（10/30・/news/13302）の Key Vocabulary（cm³, m³, mm³, km³）＋W11（11/5・/news/13508）：長さ・重さ・体積・時間の換算（小数第3位まで）。W14（11/27・/news/13934）：分数を仕上げたあと、学期の最後の2週間は単位の換算。W15（12/4・/news/14069）：メートル法とヤード・ポンド法の換算、時間・重さ・長さの換算を文章題で、重さ（mass）とかさ（capacity）の計算"
    },
    {
      id: "m-measure-word",
      status: "review",
      when: "Weeks of 2 & 9 Nov",
      title: "Measurement word problems",
      ja: "測定の文章題（PMC 風：面積から辺・正方形・立方体を詰める・フェンス代）",
      types: ["meas-word"],
      source: "Michaelmas W10 ニュースレター（10/30・/news/13302）：PMC（Primary Mathematics Challenge）向けの文章題練習を継続"
    },
    {
      id: "m-frac-muldiv",
      status: "review",
      when: "Week of 30 Nov",
      title: "Multiplying & dividing fractions",
      ja: "分数のかけ算・わり算（整数との計算・ひっくり返してかける）",
      types: ["frac-mul", "frac-mul-whole", "frac-div-whole", "frac-div"],
      source: "Michaelmas W13 ニュースレター（11/20・/news/13708）：体積を仕上げて分数に戻る＝分数×整数・分数×分数 → 分数÷整数。効率のよい方法・約分。W14（11/27・/news/13934）：分数の計算を仕上げる週。もとは W9（10/23・/news/13125）"
    },
    {
      id: "m-frac-word",
      status: "review",
      when: "Week of 30 Nov",
      title: "Fraction word problems",
      ja: "分数の文章題（たし算・かけ算・わり算・〜の〜）",
      types: ["frac-word"],
      source: "Michaelmas W13 ニュースレター（11/20・/news/13708）：分数のかけ算・わり算を計算と考える問題（reasoning）に使う。W14（11/27・/news/13934）：かけ算・わり算をいろいろな場面の問題に使って仕上げる。もとは W9（10/23・/news/13125）"
    },
    {
      id: "m-frac-addsub",
      status: "review",
      when: "After half term · 19 Oct",
      title: "Adding & subtracting fractions",
      ja: "分母の違う分数のたし算・ひき算",
      types: ["frac-addsub-related", "frac-addsub-unlike", "frac-add-over-one"],
      source: "Michaelmas W8 ニュースレター（10/9）：休み明けは分母の違う分数のたし算・ひき算（公倍数で共通分母・約分）"
    },
    {
      id: "m-mixed",
      status: "review",
      when: "After half term · 19 Oct",
      title: "Mixed numbers",
      ja: "仮分数・帯分数とその計算",
      types: ["frac-to-mixed", "mixed-to-improper", "mixed-add", "mixed-sub"],
      source: "Michaelmas W8 ニュースレター（10/9）：仮分数・帯分数を含む計算、多段階の文章題"
    },
    {
      id: "m-longdiv",
      status: "review",
      when: "Week of 5 Oct",
      title: "Long division",
      ja: "長いわり算（4桁÷2桁・余りあり）",
      types: ["div-4by2-exact", "div-4by2-rem", "div-3by2-rem"],
      source: "Michaelmas W7 ニュースレター（10/2）：長いわり算（筆算）を正確に → その後、分数の復習"
    },
    {
      id: "m-fractions",
      status: "review",
      when: "Week of 5 Oct",
      title: "Simplifying & equivalent fractions",
      ja: "約分・同値分数",
      types: ["frac-simplify", "frac-simplify-big", "frac-equiv-up", "frac-equiv-down"],
      source: "Michaelmas W7 ニュースレター（10/2）：約分、約数・倍数を使って同値分数を見つける"
    },
    {
      id: "m-mult",
      status: "review",
      when: "Earlier this term",
      title: "Long multiplication",
      ja: "4桁×2桁のかけ算",
      types: ["mul-4by2", "mul-4by2-zero"],
      source: "わり算の確かめ算・筆算の土台として（ニュースレター W7 の長いわり算の前提）"
    }
  ],

  mix: {
    short: [["m-measure-units", 4], ["m-frac-muldiv", 1], ["m-frac-word", 1], ["m-mixed", 1], ["m-decimals", 1]],
    long: [["m-measure-units", 6], ["m-frac-muldiv", 2], ["m-frac-word", 1], ["m-measure", 1], ["m-measure-word", 1], ["m-mixed", 1], ["m-decimals", 2]]
  }
};
