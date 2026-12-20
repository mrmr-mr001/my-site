// ============================================================
//  OCサイトのデータ（このファイルだけ書き換えればOK）
//  ・文字は " " の中に書く
//  ・画像は images フォルダに入れて "images/ファイル名.png" と書く
//    （空の "" のままだと自動で仮のシルエットが出ます）
// ============================================================

const SITE = {
  title: "OC Archive",
  en: "OC ARCHIVE",
  sub: "うちの子 総合アーカイブ",
  author: "み",
  intro: "ばらばらの世界に生きるうちの子たちを、ひとつにまとめました。",
  // サイトの一番下（フッター）とABOUTページに出す注意書き。1行ずつ書く。いらない行は消してOK
  notice: [
    "このサイトのイラストは、すべてAIで生成しています。",

  ],
  // キャラごとのネガティブプロンプトが空のときに使う、共通のネガティブプロンプト
  negative: "lowres, worst quality, low quality, bad anatomy, bad hands, extra fingers, missing fingers, blurry, jpeg artifacts, watermark, signature, text",
  // マシュマロのURL（例："https://marshmallow-qa.com/xxxx"）。入れると、キャラページとABOUTに送るボタンが出る。空ならボタンは出ない
  marshmallow: "https://marshmallow-qa.com/bizjf3aujt2d2nf",
  // ABOUTページに並べるリンク。{ label: "表示名", url: "https://...", note: "ひとこと（省略可）" } を増やしていく
  links: [{ label: "X（旧Twitter）", url: "https://x.com/mrmr_mm00", note: "" },
    { label: "PixAIアカウント", url: "https://s.pix.ai/NQqflxF", note: "" },
    // { label: "X（旧Twitter）", url: "https://x.com/mrmr_mm00", note: "更新のお知らせ" },
  ],
  // 演出の設定
  // transition：ページ切り替え "glitch"（グリッチ）/ "ribbon"（リボン）/ "curtain"（レースのカーテン）/ "fade"（ふわっと）
  // noise：画面全体のざらっとしたノイズ / scanlines：ブラウン管のような横線 / glitch：見出しや立ち絵にときどきグリッチ
  // scare: false でジャンプスケアを止める（演出のデータは残っている）。true にするか、この項目を消すと元に戻る
  // choice: false で「〇〇がこっちを見ている。どうする？」を止める。true にするか、この項目を消すと元に戻る
  fx: { transition: "glitch", noise: true, scanlines: false, glitch: true, scare: false, choice: false }
};

// ---------- 世界観（作品） ----------
// enFont: "Cormorant Garamond" / "Cinzel" / "Dela Gothic One" / "Oswald"
// font  : "Shippori Mincho"（明朝）/ "Kaisei Decol"（装飾）/ "Zen Maru Gothic"（丸ゴシック）/ "Zen Kaku Gothic New"（ゴシック）
const WORLDS = [
  {
    id: "kaisatsu", en: "SEE YOU AT THE GATE", added: "2026.12.08",
    name: "毎朝、改札で待ってる",
    mood: "大学生ラブコメ",
    desc: "同じ大学に通う2年生の、付き合って半年のカップル。口の悪いツンデレの莉子と、いつでも全力の犬系の陽太。",
    lore: [
      { h: "舞台", t: "東京郊外の私立大学と、その最寄り駅。別々の駅から通う二人は、毎朝改札で待ち合わせている。駅から大学までは坂道を歩いて10分。" },
      { h: "出会いから付き合うまで", t: "カフェで注文を三回言い間違えた春から、三度目の告白で「三回も言わせて、ごめん」と返事をもらった2年の初夏まで。" },
      { h: "お約束", t: "陽太が「好き」と言うと、莉子は「知ってる」と返す。付き合ってから一度も「私も」とは言っていない（言えない）。" },
      { h: "まわりの人たち", t: "莉子の「別に」の翻訳係・春野さくら、陽太の恋愛相談を一年分聞かされた大森健、そして陽太にそっくりな柴犬のこむぎ。" }
    ],
    theme: { dark: false, bg: "#fbf3ea", ink: "#2b201b", sub: "#7d665a", card: "#ffffff", line: "#eedccb", accent: "#e0624f", font: "Zen Maru Gothic", enFont: "Dela Gothic One" }
  },
  {
    id: "lumiere", en: "ST. LUMIERE", added: "2026.12.08",
    name: "聖リュミエール修道院の天使たち",
    mood: "表と裏のシスターメイド",
    desc: "丘の上の小さな修道院。宿坊で働くマリーとミサは、巡礼者から「修道院の天使」と呼ばれている。ただし、それは客の前だけの話。",
    lore: [
      { h: "修道院と宿坊", t: "湧き水を「奇跡の水」として伝え、一年じゅう巡礼者がやってくる。寄付金の半分は「天使の二人」目当てだと言われている。" },
      { h: "二人だけの場所", t: "礼拝堂裏の聖母像の陰は喫煙所。地下のワイン庫は合い鍵で開く晩酌場。鐘楼はカード賭博の場所。" },
      { h: "まわりの人たち", t: "二人を「自慢の天使たち」と信じている……ように見える院長シスター・グレース。説教の長いベネディクト神父。裏の顔を知る酒場「黒い子羊」の店主。" }
    ],
    theme: { dark: true, bg: "#141016", ink: "#f3edf1", sub: "#a99cab", card: "#1d1820", line: "#322a35", accent: "#e8a0b8", font: "Shippori Mincho", enFont: "Cormorant Garamond" }
  },
  {
    id: "reversi", en: "REVERSI", added: "2026.12.08",
    name: "双色遊撃隊《リヴァーシ》",
    mood: "白と黒のミリタリー",
    desc: "「色」が力になる世界で、色を持たない若者だけを集めた白と黒の二人一組の遊撃隊。隊員は5組10人。",
    lore: [
      { h: "彩術と色なし", t: "赤は炎を、青は水を、緑は風を呼ぶ「彩術」。その彩術が唯一効かないのが、生まれつき色を持たない「色なし」だ。" },
      { h: "二人一組", t: "白が敵の彩術をはね返し、黒がそれを飲み込んで消す。片方が倒れたら、相棒がその役目を「裏返して」引き継ぐ。" },
      { h: "色を持たない", t: "白と黒とグレー以外は身につけてはいけない。色のついた小物一つで、彩術が効くようになってしまう。" },
      { h: "部隊章", t: "白と黒の丸が半分ずつ重なった印。全員が左胸につけている。" }
    ],
    theme: { dark: false, bg: "#f1f0ed", ink: "#121212", sub: "#666462", card: "#ffffff", line: "#d4d2ce", accent: "#141414", font: "Zen Kaku Gothic New", enFont: "Oswald" }
  },
  {
    id: "muto", en: "MUTO CITY", added: "2026.12.08",
    name: "霧灯市の探偵と怪盗",
    mood: "霧とガス灯のミステリー",
    desc: "霧とガス灯の港町。怪盗は盗みの前に予告状を出し、探偵局はその怪盗に「専属探偵」を一人つける。探偵と怪盗は、必ず決まった相手と一対一で戦う。",
    lore: [
      { h: "霧灯市", t: "一年の半分以上を霧に包まれる、19世紀末の西洋風の港町。美術館や時計塔が多く、「怪盗の町」とも呼ばれている。" },
      { h: "専属探偵制度", t: "予告の時刻から夜明けまでが「勝負の時間」。捕まえれば探偵の勝ち、獲物を持って逃げきれば怪盗の勝ち。だから続いているペアの探偵は、全員が0勝。" },
      { h: "怪盗の夜会", t: "満月の夜に開かれる秘密の仮面舞踏会。招待状は、届いた本人にしか読めない特殊なインクで書かれている。" },
      { h: "町の決まりごと", t: "怪盗は人を傷つけてはいけない。探偵は自分の専属の怪盗以外を捕まえてはいけない。素顔を知っても公表してはいけない。" }
    ],
    theme: { dark: true, bg: "#0f1418", ink: "#e8edf1", sub: "#91a0ac", card: "#172027", line: "#25313a", accent: "#d2b878", font: "Shippori Mincho", enFont: "Cinzel" }
  },
  {
    id: "glass", en: "GLASS SPECIMEN ROOM", added: "2026.12.17",
    name: "硝子標本室",
    mood: "標本少年少女",
    desc: "閉館した博物館の地下に、今も明かりのついている部屋がある。「硝子標本室」と呼ばれるその場所で、13人の子どもたちが「標本係」として暮らしている。彼らの髪は、少しずつ「標本」に変わっていく。",
    lore: [
      { h: "概要", t: "博物館が閉館してから何年もたつ。それでも地下の標本室だけは動き続けている。そこにいるのは、行き場をなくした子どもたちだ。館長と呼ばれる人物が、そういう子どもたちを一人ずつ見つけて、この地下へ連れてきた。標本室での暮らしは、静かで、規則正しく、どこか優しい。" },
      { h: "標本化のしくみ", t: "誰かに「この子を、今のまま、ずっと残しておきたい」と強く願われたとき、その子の髪は少しずつ標本に変わり始める。何の標本になるかは、その子自身の心が決める。変化は毛先から根元へ、「採集」「保存」「完成」の三段階で進む。髪が根元まで標本になった子は、ガラスケースに入れられ、誰も訪れない展示室に並べられる。" },
      { h: "変化した髪のルール", t: "標本に変わった部分の髪は、もう伸びない。切っても元の髪には戻らない。髪の状態はその子の気持ちに反応して、悲しいと濁る、泣くとはがれる、温まると溶ける、など子によって変わり方が違う。標本化が進んだ子は、実際の年齢より幼く見える。" },
      { h: "子どもたちの共通点", t: "全員、手首に紙の標本ラベルを結んでいる。標本番号「S-01」〜「S-13」と、標本室に来た日（採集日）が書いてあり、名前より先に番号が付けられる。今の名前は、髪の標本にちなんだ短い和名。そして全員、標本室に来る前に、誰かに手を離されたことがある。" },
      { h: "舞台", t: "町はずれの古い石造りの博物館。夜は星がよく見える屋根と天窓、ほこりをかぶった地上の展示室、外とつながるただ一つの通用口、地下の居住スペース、記録室、作業室、冷凍室、空っぽの台座が残る蠟人形の間、そして完成した子のガラスケースが並ぶ展示室。" },
      { h: "一日の流れ", t: "明かり取りの窓が白むころ、コハクの点呼が始まる。食堂の長いテーブルで決まった席に座って朝食。午前は係の仕事、午後は自由な時間。夕方はコガネがいれる紅茶を漆の器で飲み、消灯のあとは天窓の下に何人かが集まる。" },
      { h: "標本室の決まりごと", t: "研究所の人が来る夜は、部屋から出てはいけない。展示室の扉は、コハクが一緒のときしか開けてはいけない。他の子の髪に、素手で触れてはいけない。「死んだ」「捨てる」という言葉は、なんとなく誰も使わない。" }
    ],
    theme: { dark: true, bg: "#0e1214", ink: "#eaf2f0", sub: "#9ab0ab", card: "#151c1e", line: "#2a3638", accent: "#9fd6cf", font: "Shippori Mincho", enFont: "Cormorant Garamond" }
  },
  {
    id: "lullaby", en: "LULLABY", added: "2026.12.17",
    name: "LULLABY",
    mood: "睡眠補助ドール",
    desc: "夜凪（よなぎ）睡眠研究所が製造した、睡眠補助用人型ドール〈LULLABY〉シリーズ・03ロットの10体。「おやすみなさい。あなたが眠るまで、わたしたちが起きています。」",
    lore: [
      { h: "シリーズ概要", t: "〈LULLABY〉は、眠れない人のために作られた夜間ケア用の人型ドール。一体につきひとつ「夜の仕事」を担当している。全員が同じ「03ロット」（型番 LB-0300〜LB-0309）で作られた姉妹機で、みんなどこか少しずつ欠けたまま出荷されている。研究所は、その欠けを不具合ではなく「仕様」として出荷記録に残している。" },
      { h: "共通仕様", t: "夕暮れに起動し、夜明けに停止する。ウタネのオルゴールの音色で起動し、アサネのベルの音で停止するので、姉妹は自分の意志では起きられないし、止まれない。瞳孔は担当業務を表す記号の形（三日月、心電図、うずまきなど）。体のどこかにバーコードと製造番号が印刷されている。研究所の登録名は全員「〜ネ」で終わる。" },
      { h: "ねむりの館", t: "稼働場所は、研究所の上に建つ睡眠クリニック。町はずれの丘に建つ古い洋館風の入院施設で、眠れない人が泊まりに来て、ぐっすり眠って帰っていく。患者たちは姉妹のことを「夜勤の看護人形さん」と呼んでいる。" },
      { h: "建物のつくり", t: "屋上の西に時計塔（ウタネ）、東に鐘楼（アサネ）。2〜4階が病棟、1階がロビーと中庭。中庭のポストは、ウタネとアサネの置き手紙の受け渡し場所。半地下には、昼のあいだ止まった姉妹が並んで座る控え室がある。" },
      { h: "昼の控え室", t: "半地下の控え室には椅子が並んでいて、姉妹は昼のあいだそこに座ったまま止まっている。椅子は11脚ある。10人なのに、ひとつ多い。その空いた椅子が誰のためのものなのか、姉妹は誰も知らない。" },
      { h: "一晩の流れ", t: "ウタネの子守唄で夜の姉妹が目覚め、未明にトメネが夜を少しだけ止め、アサネのベルで全員が停止する。ウタネとアサネは稼働時間が重ならないため、一度も会えない。" }
    ],
    theme: { dark: true, bg: "#14111c", ink: "#f2edf7", sub: "#a99cbf", card: "#1d1828", line: "#352c47", accent: "#c9b3e6", font: "Kiwi Maru", enFont: "Cormorant Garamond" }
  },
  {
    id: "hakuka", en: "UNRAVEL INTO WHITE", added: "2026.12.17",
    name: "白にほどける",
    mood: "終末天使もの",
    desc: "世界は少しずつ「白」になって消えている。天界は崩れ落ち、残った天使はアルバとイリスの二人だけ。触れたものを白くしてしまう天使と、最後の色を持つ天使の物語。",
    lore: [
      { h: "白化（はくか）", t: "この世界で起きている、ゆっくりとした終わり。白化したものはまず色を失い、次に音と重さを失い、最後に白い羽根のような粒になって空へ舞い上がる。白化は、誰にも思い出されなくなったものから進むらしい。" },
      { h: "崩れた天界", t: "かつて雲の上にあった天界は、白化が始まった日に崩れ落ちた。今も空には、天界へ続いていた白い階段のかけらが、途中で途切れたまま浮かんでいる。" },
      { h: "残っている場所", t: "色も音もなくなった真っ白な廃墟「白の街」、途中で途切れた白い階段「天の階（きざはし）」、世界でただ一つ色が残る小さな花畑「残色の庭」、そして二人が暮らす屋根の半分ない「崩れた聖堂」。" },
      { h: "結びのリボン", t: "二人の手首をつなぐ虹色のリボン。並んで手をつなぐと、アルバの左手とイリスの右手がリボンでつながる。" },
      { h: "日々のお約束", t: "朝、イリスは残色の庭の花に水をやり、アルバは少し離れて見ている。昼は白の街を歩き、アルバが白くなったものの名前を一つずつ教える。夜は崩れた聖堂で、羽を重ねて背中合わせに眠る。アルバが一日に「ごめんね」を言った回数を、イリスは毎晩数えて発表する。" }
    ],
    theme: { dark: false, bg: "#f5f4f2", ink: "#3a3a42", sub: "#8c8a96", card: "#ffffff", line: "#e4e2e8", accent: "#b9a6d9", font: "Shippori Mincho", enFont: "Cormorant Garamond" }
  },
  {
    id: "hexa", en: "LOVE BEYOND THE FIREWALL", added: "2026.12.17",
    name: "ファイアウォール越しの恋",
    mood: "サイバーラブコメ",
    desc: "六角形のファイアウォールに守られた電脳都市「ヘキサ・シティ」。毎晩深夜二時に壁を破りに来るチャラいハッカーと、それを追い返すまじめな捜査官の、侵入365回目の恋。",
    lore: [
      { h: "ヘキサ・シティ", t: "人もAIも、データとして暮らす電脳の都市。都市全体が、光る六角形のタイルを何億枚もつなげた「ヘキサウォール」というファイアウォールに包まれている。" },
      { h: "表層区と深層区", t: "白と青の整った上の層「表層区（サーフェス）」と、ネオンと雑音の裏通り「深層区（ディープ）」。上から下へは自由に降りられるが、下から上がるには許可証がいる。許可なく壁を越えるのは、都市でいちばん重い規則違反。" },
      { h: "セキュリティ局", t: "ヘキサウォールを管理し、侵入者を取り締まる都市の機関。白い制服が目印で、深層区では「六角（ろっかく）」と呼ばれている。重い規則違反をしたデータやAIは「消去処分」される。" },
      { h: "グリッチ・ガーデン", t: "深層区の一番奥にあるクラブ。キラはその上の小部屋に住み、昼は情報屋、夜はDJをしている。最後の曲は必ず「六角の宵」。" },
      { h: "毎晩の流れ", t: "深夜二時、キラが音でヘキサウォールに穴を開ける。リンはその時間にはもう持ち場で待っている。数分の言い合いのあと、リンが六角形の盾でキラを押し戻し、キラは穴のふちにオレンジのバグを一つ残して帰っていく。" }
    ],
    theme: { dark: true, bg: "#0a0d1a", ink: "#e8eeff", sub: "#8b96c0", card: "#121733", line: "#232b55", accent: "#ff8a2a", font: "Zen Kaku Gothic New", enFont: "Orbitron" }
  },
  {
    id: "hakumei", en: "TWILIGHT KEEPERS", added: "2026.12.17",
    name: "薄明の二人",
    mood: "星守のAIもの",
    desc: "本物の空が見えなくなった世界で、人々は巨大なドーム「天蓋」の下で暮らしている。天蓋の夜空は、毎晩二人のAIが手で作っている。夕暮れに星を灯すアステルと、夜明けに星を消すノクト。二人が会えるのは、薄明の数分間だけ。",
    lore: [
      { h: "天蓋（てんがい）", t: "空が厚い雲と光の幕に覆われて星が見えなくなった昔、人々は町をまるごと包む巨大なガラスのドームを作った。内側は一枚の大きな画面で、昼は青空を、夜は星空を映している。画面の空だと知っていても、町の人たちは毎晩その星に願いごとをする。" },
      { h: "星守（ほしもり）", t: "天蓋の夜空を管理するAI。夕暮れに星を一つずつ灯す「灯守（ともしもり）」のアステルと、夜明けに星を一つずつ消す「消守（けしもり）」のノクト、どちらも一人ずつしかいない。役目の時間以外は「眠り」につかなければならない。" },
      { h: "薄明（はくめい）", t: "夕暮れと夜明けの、空が紫と藍色に染まる数分間。このあいだだけ、二人は天蓋のいちばん高い場所「天頂の観測室」で一緒に起きていられる。" },
      { h: "引き継ぎのお約束", t: "夜明け、ノクトがその夜の星の数を言い、アステルがいちばんお気に入りの星の名前を一つだけ教える。ノクトはその星を最後に消すと約束し、夕暮れには「昨日の最後の星は？」に名前で答える。" },
      { h: "白夜", t: "年に一度、天蓋の点検で「白夜」になる日がある。その日だけ薄明が長く続き、二人は一時間だけ一緒にいられる。" }
    ],
    theme: { dark: true, bg: "#0d1024", ink: "#eef0ff", sub: "#9aa3cc", card: "#151a36", line: "#272f5a", accent: "#e6cf8f", font: "Zen Old Mincho", enFont: "Cormorant Garamond" }
  },
  {
    id: "errorku", en: "ERROR DISTRICT", added: "2026.12.17",
    name: "エラー区の二人",
    mood: "電脳ブロマンス",
    desc: "壊れかけのサーバーのいちばん底にある街「エラー区」。うまく動かなかったプログラムたちが、名前の代わりにエラーコードを持って暮らしている。消えるチャラ男と、見つけるチャラ男の、いつものかくれんぼ。",
    lore: [
      { h: "エラー区の街", t: "空には、閉じても閉じても出てくるエラーの小窓が雲のように浮かんでいる。建物はところどころ抜け落ちていて、そこには「何もない」ことを示すグレーと白の市松模様が見えている。" },
      { h: "場所", t: "地面がまるごと透明の市松模様の「市松の広場」、壁も空も真っ青でときどき街ごと固まる「ブルースクリーン通り」、どこまで歩いても同じ角に戻る「ループ横丁」、屋上に巨大な黄色い三角のマークが光る「警告塔」。" },
      { h: "住人たち", t: "住人はみんな、自分のエラーがそのまま性格になっている。すぐ怒って店ごと落ちるループ横丁の店主・ゴーさん（500）、待ち合わせに必ず遅れるタイムアウト、何かを言いかけてよく固まる弟分のフリーズ。" },
      { h: "決まりごと", t: "月に一度の「修正の夜（パッチナイト）」には、サーバーの上から修正の光が降ってくる。光を浴びたエラーは直されて、もう元の自分には戻らない。住人たちはその夜、押し入れや市松の穴に隠れる。他人のエラーは笑わない。本名（エラーコード）より、あだ名で呼び合う。" },
      { h: "いつものかくれんぼ", t: "ナイトが誰かとの会話の途中でふっと消え、アラタが「またかよ」と言いながら探し始める。見つけたら「見ーつけた」と後ろから肩を組む。いちばん長くかかったのは三日、いちばん早かったのは三秒。" }
    ],
    theme: { dark: true, bg: "#0b1020", ink: "#eef3ff", sub: "#93a2c8", card: "#121a33", line: "#24315a", accent: "#ffd23a", font: "DotGothic16", enFont: "Press Start 2P" }
  },
  {
    id: "other", en: "OTHERS", added: "2026.12.13",
    name: "その他",
    mood: "世界観未定",
    desc: "世界観がまだ決まっていない子たち。設定が固まったら、それぞれの世界へ引っ越します。",
    lore: [],
    theme: { dark: true, bg: "#120c11", ink: "#f7e9f0", sub: "#bf9fb0", card: "#1d131b", line: "#3d2734", accent: "#ff8fbc", font: "Shippori Mincho", enFont: "Cinzel Decorative" }
  }
];

// ---------- キャラクター ----------
// image は立ち絵（背景を透過したPNGがいちばん映えます）/ icon は丸アイコン用（省略可）
// 画像がまだ images フォルダに無いキャラは、自動で仮のシルエットが表示されます
// prompt は画像生成用のプロンプト。look＝容姿 / outfit＝服装/ negative＝ネガティブ（空なら上の SITE.negative を使う）
//   look と outfit が両方空のキャラは、プロンプト欄自体が表示されません
// colors はイメージカラー。["#カラーコード", "色の名前"] を並べる（省略するとカードの色だけ表示）
// 誕生日はプロフィールに ["誕生日", "2月14日"] と書くと、誕生日カレンダーに載ります
// variants は立ち絵の差分。[{ label: "ボタンの名前", image: "画像" }, ...] の形で、1つ目が最初に表示される
// added は追加した日。書くと自動で更新履歴に載り、7日間「NEW」マークが付きます
const CHARS = [
  // ===== 毎朝、改札で待ってる =====
  {
    id: "riko", en: "RIKO NANASE", added: "2026.12.08", name: "七瀬 莉子", short: "莉子", kana: "ななせ りこ", world: "kaisatsu",
    role: "ツンデレ彼女", color: "#4f5f86", image: "images/riko.webp", icon: "images/riko_icon.webp",
    colors: [["#3b4a6b", "紺"], ["#8b7468", "アッシュブラウン"], ["#1c1c22", "黒"], ["#e9e4dc", "白"]],
    prompt: { look: "1girl, solo, ash brown hair, medium hair, straight hair, inward curl, swept bangs, black hairclip, dark brown eyes, tsurime, silver earrings", outfit: "navy blue sweater, cable knit sweater, white collared shirt, collar peeking out, black pleated skirt, miniskirt, black pantyhose, black loafers, black shoulder bag, dog keychain", negative: "" },
    promptHidden: true, // プロンプトを一時的に非公開（消すとまた表示される）
    tags: ["口が悪い", "照れると耳から赤い", "甘いもの好き（と言わない）"],
    catch: "「別に、あんたのために早く来たわけじゃないから。……電車が、たまたま早かっただけ」",
    profile: [["年齢", "20歳（大学2年・文学部）"], ["誕生日", "2月14日"], ["身長", "156cm"], ["一人称", "私"], ["バイト", "カフェ「ひだまり」の店員"], ["好き", "甘いもの、猫、読書、陽太の作る卵焼き"], ["苦手", "人前でくっつかれること、ホラー映画、朝の満員電車"]],
    story: "素直じゃなくて、思っていることの反対を言ってしまう。陽太に「好き」と言われると「知ってる」と返し、「会いたかった」と言われると「昨日会ったでしょ」と返す。\n\nでも、行動はぜんぶ正直。陽太の髪がはねていると黙って直し、陽太が風邪をひくと「ついでに買っただけ」と言ってスポーツドリンクを三本持ってくる。照れると髪の毛先を指でくるくる巻く。"
  },
  {
    id: "hinata", en: "HINATA INUKAI", added: "2026.12.08", name: "犬飼 陽太", short: "陽太", kana: "いぬかい ひなた", world: "kaisatsu",
    role: "犬系元気彼氏", color: "#c99f74", image: "images/hinata.webp", icon: "images/hinata_icon.webp",
    colors: [["#cfa98a", "ミルクティー"], ["#f1e6cf", "クリーム"], ["#5b7aa6", "デニム"], ["#d8c6a8", "ベージュ"]],
    prompt: { look: "1boy, solo, light brown hair, fluffy hair, messy hair, medium hair, ahoge, light brown eyes, tareme, smile, fang", outfit: "cream hoodie, oversized hoodie, denim jacket, open jacket, layered clothes, beige pants, wide pants, white sneakers, black backpack, cat keychain", negative: "" },
    promptHidden: true, // プロンプトを一時的に非公開（消すとまた表示される）
    tags: ["全力", "しっぽが見える", "料理上手"],
    catch: "「莉子ちゃーん！おはよ！今日も会えてうれしい！」",
    profile: [["年齢", "20歳（大学2年・経済学部）"], ["誕生日", "8月8日"], ["身長", "178cm"], ["一人称", "俺"], ["サークル", "フットサル部"], ["好き", "莉子、卵焼き、散歩、褒められること、柴犬のこむぎ"], ["苦手", "莉子に既読無視されること、「待て」、朝起きること"]],
    story: "明るくて素直で、嬉しいことはぜんぶ顔と声に出る。莉子を見つけると遠くからでも分かるくらい全力で手を振り、周りからは「しっぽが見える」と言われている。\n\nただ、莉子の「別に」の意味だけは、いつも正しく分かっている。本当に嫌がっているときと、照れているだけのときを、絶対に間違えない。"
  },

  // ===== 聖リュミエール修道院の天使たち =====
  {
    id: "marie", en: "MARIE", added: "2026.12.08", name: "マリー", short: "マリー", kana: "表は天使、裏は毒舌", world: "lumiere",
    role: "宿坊のメイド", color: "#e3a1b6", image: "images/marie.webp", icon: "images/marie_icon.webp",
    colors: [["#f3b9cb", "淡いピンク"], ["#ffffff", "白"], ["#1d1a1f", "黒"]],
    variants: [{ label: "表の顔", image: "images/marie.webp" }, { label: "裏の顔", image: "images/marie_ura.webp" }],
    prompt: { look: "girl, young adult, 1.3::long hair reaching the waist, pale pink hair, fluffy wavy hair, low two side up, soft bangs::, 1.2::the side tails and the long hair falling freely over the shoulders::, 1.25::droopy eyes, rose pink eyes, glossy eyes with multiple highlights, long eyelashes::, 1.2::very thin simple line eyebrows::, round soft face, porcelain pale skin, light blush,", outfit: "1.2::small pink ribbons on the two side up, a small short white sister veil with frilled edges pinned at the back of the head behind the hair ties::, 1.15::a white rounded collar, a small silver cross pendant::, 1.3::a classical maid dress, a black dress with puffy short sleeves and an above-the-knee hem, white lace trim along the collar and sleeves, a layered petticoat with pink lace peeking out at the hem::, 1.25::a white frilled apron with a scalloped hem and a large pink bow at the chest, the corner of a deck of playing cards peeking out of the apron pocket, a small white prayer book hanging at the waist on a pink ribbon::, 1.2::white thigh-high socks with small pink ribbons at the top, black platform strap shoes::, 1.1::modest neat outfit::,", negative: "thick eyebrows, tsurime, long veil, full nun habit, veil covering the hair, twintails, ponytail, short hair, red eyes, long skirt, child, aged down" },
    promptHidden: true, // プロンプトを一時的に非公開（消すとまた表示される）
    tags: ["微笑みの天使", "寄付金を一円単位で計算", "カードのイカサマ"],
    catch: "表「神のご加護がありますように♡」 / 裏「……で、あのジジイの寄付金いくらだった？」",
    profile: [["年齢", "20歳"], ["身長", "155cm"], ["修道院に来て", "5年（15歳のとき）"], ["一人称", "表は「わたし」、裏は「あたし」"], ["お酒", "甘いリキュールのソーダ割り。弱いのにすぐ飲む"], ["好き", "カードの賭けごと、寄付金の計算、甘いお酒、ミサをからかうこと"], ["苦手", "早朝のお祈り、説教の長い神父、負けること"]],
    story: "巡礼者にいちばん人気の、微笑みの天使。舌打ちのあと0.5秒で天使の笑顔に戻る。\n\n港町の裏通りで、カードのイカサマと可愛い笑顔で生きてきた。15歳のとき修道院の寄付金箱を盗もうとして院長に捕まり、「ちょうど、宿坊の人手が足りなかったの」とだけ言われた。今では、どこまでが演技なのか自分でも少し分からなくなってきている。"
  },
  {
    id: "misa", en: "MISA", added: "2026.12.08", name: "ミサ", short: "ミサ", kana: "表はお人形、裏は酒豪", world: "lumiere",
    role: "宿坊のメイド", color: "#8b7ea3", image: "images/misa.webp", icon: "images/misa_icon.webp",
    colors: [["#1d1a1f", "黒"], ["#ffffff", "白"], ["#9b8fb0", "くすんだラベンダー"]],
    variants: [{ label: "表の顔", image: "images/misa.webp" }, { label: "裏の顔", image: "images/misa_ura.webp" }],
    prompt: { look: "1girl, solo, black hair, bob cut, blunt bangs, short hair, lavender eyes, half-closed eyes, expressionless", outfit: "long black nun veil, white trim, white high collar, black neck ribbon, black cross choker, black maid dress, long sleeves, ankle-length dress, white long apron, black lace gloves, black pantyhose, garter belt, black lace-up boots, ankle boots", negative: "" },
    promptHidden: true, // プロンプトを一時的に非公開（消すとまた表示される）
    tags: ["無口", "底なしの酒豪", "いつも半目"],
    catch: "表「……いらっしゃいませ」 / 裏「……あー、だる。酒。あと火」",
    profile: [["年齢", "20歳"], ["身長", "160cm"], ["修道院に来て", "4年（16歳のとき）"], ["一人称", "わたし"], ["お酒", "ウイスキーとビール。酔ったところを誰も見たことがない"], ["好き", "酒、昼寝、一本目の煙草、マリーの負けた顔"], ["苦手", "早起き、賛美歌の練習、ノンアルコール、自分の家の話"]],
    story: "お人形のように静かなメイド。巡礼者からは「神秘的」と言われているが、実際はただ眠いだけ。それでも宿坊12室の掃除を毎朝一人で完璧に終わらせる。\n\n町の小さな酒蔵の娘だったが、16歳の冬に火事で家族も家もなくし、院長に引き取られた。一言も話さなかった彼女に最初に「賭けよう」とトランプを配ったのが、マリーだった。"
  },

  // ===== 双色遊撃隊《リヴァーシ》 =====
  {
    id: "lionel", en: "LIONEL", added: "2026.12.08", name: "ライオネル", short: "ライオネル", kana: "白獅子・大剣", world: "reversi",
    role: "白・隊長", color: "#d6d4cf", image: "images/lionel.webp", icon: "images/lionel_icon.webp",
    colors: [["#f4f4f2", "白"], ["#1b1b1b", "黒"], ["#9a9a9a", "グレー"]],
    prompt: { look: "1boy, solo, white hair, voluminous hair, lion mane hair, shoulder-length hair, grey eyes, grin, tall", outfit: "white military coat, black trim, white cape, white fur collar, black aiguillette, huge sword, white greatsword, lion head crossguard, black blade edge, military uniform, insignia on left chest, black and white theme", negative: "lowres, worst quality, low quality, bad anatomy, bad hands, extra fingers, missing fingers, blurry, jpeg artifacts, watermark, signature, text, red, blue, green, yellow, pink, purple, orange, brown, gold, colorful, colored eyes" },
    promptHidden: true, // プロンプトを一時的に非公開（消すとまた表示される）
    tags: ["豪快", "部下は家族", "作戦無視の突撃"],
    catch: "「彩術が怖い？　大丈夫だ、俺たちには効かねえ！」",
    profile: [["年齢", "23歳"], ["身長", "185cm"], ["一人称", "俺"], ["武器", "大剣「レグルス」。つばが獅子の顔の形"], ["好き", "肉料理、部下の自慢話、昼寝"], ["苦手", "書類仕事、静かに待つこと、セーブルの「隊長」という冷たい声"]],
    story: "豪快で面倒見がいい、史上最年少の隊長。作戦を無視して一人で突っ込んでいくこともある。\n\n名門の彩術師の家に生まれたが色なしで、「家の恥」として追い出され、リヴァーシの最初の隊員になった。「ここにいるやつは、誰も恥じゃねえ」が口ぐせ。"
  },
  {
    id: "sable", en: "SABLE", added: "2026.12.08", name: "セーブル", short: "セーブル", kana: "黒豹・大鎌", world: "reversi",
    role: "黒・副隊長", color: "#3a3a3a", image: "images/sable.webp", icon: "images/sable_icon.webp",
    colors: [["#1b1b1b", "黒"], ["#f4f4f2", "白"], ["#9a9a9a", "グレー"]],
    prompt: { look: "1girl, solo, black hair, long hair, straight hair, high ponytail, silver eyes, sharp eyes, expressionless", outfit: "black military uniform, tight-fitting uniform, white trim, long black waist sash, white aiguillette, huge scythe, black scythe, curved blade, white blade edge, military uniform, insignia on left chest, black and white theme", negative: "lowres, worst quality, low quality, bad anatomy, bad hands, extra fingers, missing fingers, blurry, jpeg artifacts, watermark, signature, text, red, blue, green, yellow, pink, purple, orange, brown, gold, colorful, colored eyes" },
    promptHidden: true, // プロンプトを一時的に非公開（消すとまた表示される）
    tags: ["冷静", "予備の作戦", "隊長としか呼ばない"],
    catch: "「隊長。……作戦は、先ほど説明しましたよね」",
    profile: [["年齢", "22歳"], ["身長", "168cm"], ["一人称", "私"], ["武器", "大鎌「ノクス」。刃が豹の爪のように反っている"], ["好き", "静かな夜、紅茶（ミルクなし）、作戦どおりに進む戦い"], ["苦手", "隊長の独断、大きな声、自分に向けられる優しい言葉"]],
    story: "無口で冷静。作戦を立てるのはいつも彼女で、それを隊長に壊されるのもいつものこと。隊長が突っ込んだときのための予備の作戦も必ず用意している。\n\n港町の裏通りで育った孤児。訓練所でライオネルに「お前が副隊長だ」と勝手に指名され、断る理由を探しているうちに三年がたった。"
  },
  {
    id: "odette", en: "ODETTE", added: "2026.12.08", name: "オデット", short: "オデット", kana: "白鳥・騎槍", world: "reversi",
    role: "白・突撃兵", color: "#dcdad6", image: "images/odette.webp", icon: "images/odette_icon.webp",
    colors: [["#f4f4f2", "白"], ["#1b1b1b", "黒"], ["#9a9a9a", "グレー"]],
    prompt: { look: "1girl, solo, white hair, hair bun, single hair bun, white feather hair ornament, grey eyes, serious", outfit: "white military jacket, black trim, white feather skirt, tutu, swan neck collar, white ballet boots, lance, white lance, conical lance, feather decoration, military uniform, insignia on left chest, black and white theme", negative: "lowres, worst quality, low quality, bad anatomy, bad hands, extra fingers, missing fingers, blurry, jpeg artifacts, watermark, signature, text, red, blue, green, yellow, pink, purple, orange, brown, gold, colorful, colored eyes" },
    promptHidden: true, // プロンプトを一時的に非公開（消すとまた表示される）
    tags: ["双子の姉", "一直線", "妹にだけ甘い"],
    catch: "「参ります。……一直線に」",
    profile: [["年齢", "19歳（双子の姉）"], ["身長", "160cm"], ["一人称", "わたくし"], ["武器", "騎槍「アラベスク」。持ち手に白い羽根飾り"], ["好き", "バレエ、早朝の練習、妹の寝顔"], ["苦手", "妹のいたずら、寄り道、曲がったこと"]],
    story: "真面目で、自分にも他人にも厳しい。槍で一直線に突っ込む戦い方は、迷いのない性格そのもの。\n\n旅回りのバレエ団で育ったが、色なしのせいで「衣装の色が映えない」と一度も舞台に立てなかった。「白と黒だけでも、踊れる場所はある」と、妹と二人で部隊の門を叩いた。"
  },
  {
    id: "odile", en: "ODILE", added: "2026.12.08", name: "オディール", short: "オディール", kana: "黒鳥・大弓", world: "reversi",
    role: "黒・弓兵", color: "#353535", image: "images/odile.webp", icon: "images/odile_icon.webp",
    colors: [["#1b1b1b", "黒"], ["#f4f4f2", "白"], ["#9a9a9a", "グレー"]],
    prompt: { look: "1girl, solo, black hair, hair bun, single hair bun, loose strand of hair, sidelocks, black feather hair ornament, silver eyes, smirk", outfit: "black military jacket, white trim, black feather skirt, tutu, black ballet boots, huge bow (weapon), black bow, black swan wing design, black feather arrows, white bowstring, military uniform, insignia on left chest, black and white theme", negative: "lowres, worst quality, low quality, bad anatomy, bad hands, extra fingers, missing fingers, blurry, jpeg artifacts, watermark, signature, text, red, blue, green, yellow, pink, purple, orange, brown, gold, colorful, colored eyes" },
    promptHidden: true, // プロンプトを一時的に非公開（消すとまた表示される）
    tags: ["双子の妹", "いたずら好き", "一本も外さない"],
    catch: "「お姉さまが『参ります』なら、わたしは『帰ります』。ふふっ」",
    profile: [["年齢", "19歳（双子の妹）"], ["身長", "160cm"], ["一人称", "わたし"], ["武器", "大弓「フェッテ」。黒鳥が翼を広げた形"], ["好き", "姉をからかうこと、夜更かし、甘いもの"], ["苦手", "早起き、真面目な話、姉が怪我をすること"]],
    story: "いたずら好きで、いつも姉と正反対のことを言う。でも、弓で姉の背中を守るときだけは一本も外さない。\n\n姉の前では絶対に言わないが、世界でいちばん姉が好き。槍と弓で戦いながら、二人は今も踊っているつもりでいる。"
  },
  {
    id: "merino", en: "MERINO", added: "2026.12.08", name: "メリノ", short: "メリノ", kana: "白羊・大盾", world: "reversi",
    role: "白・守備兵", color: "#e0ddd6", image: "images/merino.webp", icon: "images/merino_icon.webp",
    colors: [["#f4f4f2", "白"], ["#1b1b1b", "黒"], ["#9a9a9a", "グレー"]],
    prompt: { look: "1boy, solo, very tall, white hair, curly hair, fluffy hair, ram horn hair ornament, grey eyes, tareme, sleepy, gentle smile", outfit: "oversized white military uniform, fluffy white collar, black belt, black gloves, black combat boots, huge shield, white tower shield, ram head emblem, black iron rim, military uniform, insignia on left chest, black and white theme", negative: "lowres, worst quality, low quality, bad anatomy, bad hands, extra fingers, missing fingers, blurry, jpeg artifacts, watermark, signature, text, red, blue, green, yellow, pink, purple, orange, brown, gold, colorful, colored eyes" },
    promptHidden: true, // プロンプトを一時的に非公開（消すとまた表示される）
    tags: ["部隊でいちばん大きい", "ごはん係", "おっとり"],
    catch: "「だいじょうぶ。みんな、ぼくの後ろにいてね」",
    profile: [["年齢", "21歳"], ["身長", "192cm"], ["一人称", "ぼく"], ["武器", "大盾「シェパード」。人が二人隠れられるほど大きい"], ["好き", "昼寝、料理、もこもこしたもの"], ["苦手", "仲間が怪我をすること、けんか、雷"]],
    story: "大柄でおっとりした優しい人。戦いはあまり好きではないが、仲間を守るときだけは誰よりも前に立つ。\n\n山の牧場で羊飼いをしていた。ある冬、羊小屋に忍び込んだやせこけた少年を追い出さずにスープを分けた。それがガルムだ。"
  },
  {
    id: "garm", en: "GARM", added: "2026.12.08", name: "ガルム", short: "ガルム", kana: "黒狼・大斧", world: "reversi",
    role: "黒・斬り込み兵", color: "#2f2f2f", image: "images/garm.webp", icon: "images/garm_icon.webp",
    colors: [["#1b1b1b", "黒"], ["#f4f4f2", "白"], ["#9a9a9a", "グレー"]],
    prompt: { look: "1boy, solo, black hair, wolf cut, spiked hair, silver eyes, glaring, small fang", outfit: "black hooded uniform, wolf ear hood, fur-trimmed hood, torn sleeves, white fang necklace, black combat boots, huge axe, black battle axe, wolf head blade, white fangs, military uniform, insignia on left chest, black and white theme", negative: "lowres, worst quality, low quality, bad anatomy, bad hands, extra fingers, missing fingers, blurry, jpeg artifacts, watermark, signature, text, red, blue, green, yellow, pink, purple, orange, brown, gold, colorful, colored eyes" },
    promptHidden: true, // プロンプトを一時的に非公開（消すとまた表示される）
    tags: ["血の気が多い", "メリノにだけ素直", "野菜が嫌い"],
    catch: "「どけ。……メリノの前に立つやつは、全部たたき割る」",
    profile: [["年齢", "18歳"], ["身長", "172cm"], ["一人称", "俺"], ["武器", "大斧「フェンリル」。刃が狼の横顔の形"], ["好き", "肉、メリノのスープ、風の強い日"], ["苦手", "頭をなでられること（メリノ以外）、待機命令、野菜"]],
    story: "命令より先に体が動く。隊長の言うこともあまり聞かないが、メリノに「待って」と言われると、ちゃんと止まる。\n\n戦争で村をなくし、幼いころから山で一人で生きてきた。「黒い狼が出る」と恐れられていたのは彼のこと。"
  },
  {
    id: "arpeggio", en: "ARPEGGIO", added: "2026.12.08", name: "アルペジオ", short: "アルペジオ", kana: "白鍵・ガトリング", world: "reversi",
    role: "白・制圧射撃兵", color: "#d9d7d2", image: "images/arpeggio.webp", icon: "images/arpeggio_icon.webp",
    colors: [["#f4f4f2", "白"], ["#1b1b1b", "黒"], ["#9a9a9a", "グレー"]],
    prompt: { look: "1girl, solo, petite, white hair, short twintails, black hair ribbon, grey eyes, big round eyes, open mouth, smile", outfit: "white military jacket, black trim, piano keys pattern pleated skirt, piano keys necktie, white thighhighs, black platform boots, gatling gun, huge white gatling gun, piano keys ammo belt, military uniform, insignia on left chest, black and white theme", negative: "lowres, worst quality, low quality, bad anatomy, bad hands, extra fingers, missing fingers, blurry, jpeg artifacts, watermark, signature, text, red, blue, green, yellow, pink, purple, orange, brown, gold, colorful, colored eyes" },
    promptHidden: true, // プロンプトを一時的に非公開（消すとまた表示される）
    tags: ["部隊の最年少", "歌いながら撃つ", "おしゃべり"],
    catch: "「いっくよー！　ドレミファソラシドー！！」",
    profile: [["年齢", "17歳"], ["身長", "150cm"], ["一人称", "あたし"], ["武器", "ガトリング「フォルティッシモ」。弾帯が鍵盤の形"], ["好き", "歌うこと、大きな音、フラットに話しかけること"], ["苦手", "静かにしていること、待ち伏せ、弾切れ"]],
    story: "元気でおしゃべり。部隊のみんなから妹のように可愛がられていて、無口なフラットに一日中話しかけている。\n\n音楽学校の生徒だったが、色なしは「音に色がない」と言われ、演奏会に出してもらえなかった。だから今は、戦場を自分の舞台だと思っている。"
  },
  {
    id: "flat", en: "FLAT", added: "2026.12.08", name: "フラット", short: "フラット", kana: "黒鍵・対物ライフル", world: "reversi",
    role: "黒・狙撃兵", color: "#333333", image: "images/flat.webp", icon: "images/flat_icon.webp",
    colors: [["#1b1b1b", "黒"], ["#f4f4f2", "白"], ["#9a9a9a", "グレー"]],
    prompt: { look: "1boy, solo, black hair, low ponytail, long bangs, hair over one eye, silver eyes, half-closed eyes", outfit: "black long coat, military coat, piano keys pattern hem, white trim, black headphones around neck, black long boots, anti-materiel rifle, black sniper rifle, white metronome ornament, military uniform, insignia on left chest, black and white theme", negative: "lowres, worst quality, low quality, bad anatomy, bad hands, extra fingers, missing fingers, blurry, jpeg artifacts, watermark, signature, text, red, blue, green, yellow, pink, purple, orange, brown, gold, colorful, colored eyes" },
    promptHidden: true, // プロンプトを一時的に非公開（消すとまた表示される）
    tags: ["一発しか撃たない", "耳がいい", "片目に前髪"],
    catch: "「……一発でいい。余計な音は、いらない」",
    profile: [["年齢", "20歳"], ["身長", "178cm"], ["一人称", "僕"], ["武器", "対物ライフル「ソステヌート」"], ["好き", "静かな場所、ピアノの調律、雨の音"], ["苦手", "大きな音（アルペジオの歌だけは平気）、人混み、外すこと"]],
    story: "物静かで、音にとても敏感。彩術が生まれる前の小さな音まで聞き分ける。一発しか撃たず、外したことはない。\n\nピアノの調律師の息子。色なしだったが、耳は誰よりもよかった。アルペジオの歌が止まったら、それが彼の撃つ合図。"
  },
  {
    id: "chizuru", en: "CHIZURU", added: "2026.12.08", name: "千鶴", short: "千鶴", kana: "白鶴・大太刀", world: "reversi",
    role: "白・剣士", color: "#dbd9d4", image: "images/chizuru.webp", icon: "images/chizuru_icon.webp",
    colors: [["#f4f4f2", "白"], ["#1b1b1b", "黒"], ["#9a9a9a", "グレー"]],
    prompt: { look: "1girl, solo, white hair, very long hair, hime cut, small black hair ornament, grey eyes, sharp eyes, downcast eyes", outfit: "white kimono-style uniform, wide sleeves, black sleeve ends, black hakama skirt, pleated skirt, white tabi, black platform sandal boots, odachi, white sheath, black hilt wrap, military uniform, insignia on left chest, black and white theme", negative: "lowres, worst quality, low quality, bad anatomy, bad hands, extra fingers, missing fingers, blurry, jpeg artifacts, watermark, signature, text, red, blue, green, yellow, pink, purple, orange, brown, gold, colorful, colored eyes" },
    promptHidden: true, // プロンプトを一時的に非公開（消すとまた表示される）
    tags: ["凛としている", "刀を抜くと少し笑う", "怒らせてはいけない"],
    catch: "「参ります。……刃を抜いたら、戻りませんので」",
    profile: [["年齢", "21歳"], ["身長", "163cm"], ["一人称", "私"], ["武器", "大太刀「白露（しらつゆ）」"], ["好き", "早朝の素振り、抹茶（部隊では飲めない）、静かな雪の日"], ["苦手", "八咫の悪ふざけ、散らかった部屋"]],
    story: "凛としていて礼儀正しい。いつも静かだが、刀を抜く瞬間だけ少し笑う。部隊でいちばん怒らせてはいけない人。\n\n山奥の社の娘。色なしは「神に色をもらえなかった子」とされ、巫女にはなれなかった。かわりに、社に伝わる大太刀の剣術を一人で身につけた。"
  },
  {
    id: "yata", en: "YATA", added: "2026.12.08", name: "八咫", short: "八咫", kana: "鴉・金砕棒", world: "reversi",
    role: "黒・重撃兵", color: "#2c2c2c", image: "images/yata.webp", icon: "images/yata_icon.webp",
    colors: [["#1b1b1b", "黒"], ["#f4f4f2", "白"], ["#9a9a9a", "グレー"]],
    prompt: { look: "1boy, solo, black hair, messy hair, medium hair, short ponytail, silver eyes, narrowed eyes, smile, crow mask on side of head, black beak half mask", outfit: "black kimono-style uniform, black feather shoulder pads, white sash, white trim, black one-tooth geta boots, kanabo, black spiked club, white spike tips, military uniform, insignia on left chest, black and white theme", negative: "lowres, worst quality, low quality, bad anatomy, bad hands, extra fingers, missing fingers, blurry, jpeg artifacts, watermark, signature, text, red, blue, green, yellow, pink, purple, orange, brown, gold, colorful, colored eyes" },
    promptHidden: true, // プロンプトを一時的に非公開（消すとまた表示される）
    tags: ["飄々", "お調子者", "千鶴さんとさん付け"],
    catch: "「まあまあ。金砕棒で殴れば、だいたい片付くって」",
    profile: [["年齢", "20歳"], ["身長", "180cm"], ["一人称", "俺"], ["武器", "金砕棒「黒鉄（くろがね）」"], ["好き", "光るもの、屋根の上、千鶴をからかうこと"], ["苦手", "正座、早起き、千鶴に本気で怒られること"]],
    story: "飄々としたお調子者。いつもふざけているが、けんかは部隊でも指折りの強さで、金砕棒を片手で軽々と振り回す。\n\n千鶴と同じ山の、社の参道に住んでいた少年。千鶴が山を降りるとき、「俺も行く」とだけ言ってついてきた。"
  },

  // ===== 霧灯市の探偵と怪盗 =====
  {
    id: "shion", en: "SHION KIRISHIMA", added: "2026.12.08", name: "霧島 シオン", short: "シオン", kana: "きりしま しおん", world: "muto",
    role: "探偵", color: "#6c7480", image: "images/shion.webp", icon: "images/shion_icon.webp",
    colors: [["#7d838c", "灰色"], ["#1d1d22", "黒"]],
    prompt: { look: "1girl, solo, grey hair, bob cut, grey eyes, serious, expressionless", outfit: "detective, black inverness coat, grey vest, white shirt, black necktie, black gloves, holding magnifying glass, victorian clothes", negative: "" },
    promptHidden: true, // プロンプトを一時的に非公開（消すとまた表示される）
    tags: ["0勝41敗", "笑わない", "嘘を見抜く"],
    catch: "「今夜こそ捕まえます。……何ですか、そのバラは」",
    profile: [["年齢", "19歳"], ["身長", "158cm"], ["一人称", "私"], ["探偵局の順位", "12位"], ["好き", "ブラックコーヒー、パズル、町の地図、こっそり甘い焼き菓子"], ["苦手", "笑うこと、手品、「惜しかったね」という言葉"]],
    story: "生真面目で、笑わない。負けた夜は必ず朝まで反省会をする。町の地図を裏通りや下水道まで全部覚えているのに、ルナールは潰したはずの道から消える。\n\n孤児院育ち。10歳の冬、いつも一緒にいた幼なじみのハルが「すぐ戻る」と言って霧の夜に出ていき、そのまま帰らなかった。探偵になったのは、ハルを見つけるためだ。"
  },
  {
    id: "renard", en: "RENARD", added: "2026.12.08", name: "ルナール", short: "ルナール", kana: "怪盗", world: "muto",
    role: "怪盗", color: "#a8c1d8", image: "images/renard.webp", icon: "images/renard_icon.webp",
    colors: [["#ffffff", "白"], ["#c9ced6", "銀"], ["#a9c8e6", "淡い青"]],
    prompt: { look: "1boy, solo, silver hair, medium hair, pale blue eyes, confident smile, white masquerade mask", outfit: "phantom thief, white tailcoat, white top hat, white cape, pale blue lining, silver crescent moon brooch, white gloves, holding white rose", negative: "" },
    promptHidden: true, // プロンプトを一時的に非公開（消すとまた表示される）
    tags: ["キザ", "白いバラ", "仮面を外さない"],
    catch: "「ごきげんよう、探偵さん。今夜も素敵なしかめ面だ」",
    profile: [["年齢", "20歳"], ["身長", "178cm"], ["一人称", "僕"], ["予告状", "白い紙に、銀の三日月の封蝋"], ["好き", "月夜、紅茶、手品、シオンの悔しがる顔"], ["苦手", "雨（白い服が汚れる）、犬、孤児院の前の通り"]],
    story: "キザで余裕たっぷり。どんなに追い詰められても笑っている。号外が出ると彼の絵姿が飛ぶように売れる。\n\n盗むのは、元の持ち主から不正に奪われたものだけ。盗みのあと、シオンにだけ白いバラを一本残していく。ほかの探偵や警官には、一度も渡したことがない。"
  },
  {
    id: "reiji", en: "REIJI KUON", added: "2026.12.08", name: "久遠 レイジ", short: "レイジ", kana: "くおん れいじ", world: "muto",
    role: "探偵", color: "#b39d7c", image: "images/reiji.webp", icon: "images/reiji_icon.webp",
    colors: [["#cdb895", "ベージュ"], ["#1d1d22", "黒"]],
    prompt: { look: "1boy, solo, light brown hair, messy hair, brown eyes, sleepy eyes, half-closed eyes, lollipop in mouth", outfit: "detective, beige trench coat, loose black necktie, white shirt, black pants, hands in pockets", negative: "" },
    promptHidden: true, // プロンプトを一時的に非公開（消すとまた表示される）
    tags: ["順位1位", "やる気がない天才", "いちご味の飴"],
    catch: "「だる……犯人？　そこの三番目の人。じゃ、帰って寝るわ」",
    profile: [["年齢", "20歳"], ["身長", "175cm"], ["一人称", "俺"], ["探偵局の順位", "1位"], ["好き", "棒つきの飴（いちご味のみ）、昼寝、雨の日"], ["苦手", "朝、報告書、時計塔の鐘の音"]],
    story: "やる気がなく、いつも眠そう。現場をちらっと見ただけで犯人を当てて帰っていく。予告状が届くと「クロウが最後に必ず通る場所」を一か所だけ読んで、飴をなめながら待っている。\n\n師匠の烏丸ジンは、2年前の「時計塔事件」で時計塔から落ちて亡くなった。時計塔の鐘が苦手なのはそのせい。"
  },
  {
    id: "crow", en: "CROW", added: "2026.12.08", name: "クロウ", short: "クロウ", kana: "怪盗", world: "muto",
    role: "怪盗（元助手）", color: "#ad2f3a", image: "images/crow.webp", icon: "images/crow_icon.webp",
    colors: [["#1d1d22", "黒"], ["#b3242f", "赤"]],
    prompt: { look: "1boy, solo, black hair, short hair, red eyes, grin", outfit: "phantom thief, black hooded cape, red lining, black feathers, red scarf, black domino mask, black gloves, black boots", negative: "" },
    promptHidden: true, // プロンプトを一時的に非公開（消すとまた表示される）
    tags: ["0勝15敗の相手", "屋根から屋根へ", "今でも先輩呼び"],
    catch: "「先輩、今夜も待ち伏せ？　いい加減、俺のこと好きすぎじゃない？」",
    profile: [["本名", "烏丸 ソウタ"], ["年齢", "18歳"], ["身長", "170cm"], ["一人称", "俺"], ["予告状", "黒い紙に赤いインク。封筒に黒い羽根が一枚"], ["好き", "屋根の上、焼きたてのパン、先輩のだるそうな声"], ["苦手", "時計塔、探偵局の制服、ひとりで食べるごはん"]],
    story: "よくしゃべり、よく笑う。レイジにだけは助手だったころの後輩の顔になる。ただし、兄の話をされると一瞬で笑顔が消える。\n\n兄のジンに憧れて探偵を目指し、レイジの助手になった。時計塔事件で兄の死が「怪盗のせい」で片付けられたことに納得できず、探偵をやめた。"
  },
  {
    id: "karen", en: "KAREN SHIRAYURI", added: "2026.12.08", name: "白百合 カレン", short: "カレン", kana: "しらゆり かれん", world: "muto",
    role: "探偵", color: "#c7a24d", image: "images/karen.webp", icon: "images/karen_icon.webp",
    colors: [["#c9a24d", "金"], ["#24305e", "紺"], ["#c8a27a", "タン"]],
    prompt: { look: "1girl, solo, blonde hair, long hair, drill hair, blue eyes, confident smile, pointing at viewer", outfit: "detective, tan capelet, navy dress, deerstalker, white gloves, holding gold magnifying glass, victorian clothes", negative: "" },
    promptHidden: true, // プロンプトを一時的に非公開（消すとまた表示される）
    tags: ["お嬢さま", "推理はよく外す", "直感だけは当たる"],
    catch: "「犯人は、あなたですわ！　……え？　違いますの？」",
    profile: [["年齢", "16歳（霧灯女学院 高等部1年）"], ["身長", "155cm"], ["一人称", "わたくし"], ["探偵局の順位", "38位"], ["好き", "探偵小説、シオン先輩、屋台のクレープ"], ["苦手", "負けを認めること、胡椒、家のお稽古ごと"]],
    story: "自信満々で、よくしゃべる。推理を外しても「今のは仮説ですわ」と言い張る。現場には執事とメイドを引き連れてやってくる。\n\n町でいちばん古い家柄の一人娘。小さいころ、家に入った怪盗をシオンが追い返すのを窓から見て、探偵に憧れた。"
  },
  {
    id: "tiara", en: "TIARA", added: "2026.12.08", name: "ティアラ", short: "ティアラ", kana: "昼は桜瀬ももか", world: "muto",
    role: "怪盗（ルナールの弟子）", color: "#e07ca4", image: "images/tiara.webp", icon: "images/tiara_icon.webp",
    colors: [["#f08fb5", "ピンク"], ["#1d1d22", "黒"], ["#ffffff", "白"]],
    prompt: { look: "1girl, solo, petite, pink hair, twintails, pink eyes, smile, one eye closed", outfit: "phantom thief, mini top hat, black top hat, pink ribbon, white domino mask, black tailcoat, pink lining, frilled skirt, white gloves, holding playing card, ace of hearts", negative: "" },
    promptHidden: true, // プロンプトを一時的に非公開（消すとまた表示される）
    tags: ["昼は居眠り転校生", "ハートのエース", "嘘が下手"],
    catch: "「ごきげんよう、お嬢さま探偵さん！　今夜も、ティアラさまの勝ちだよ☆」",
    profile: [["本名", "桜瀬 ももか"], ["年齢", "16歳（霧灯女学院 高等部1年）"], ["身長", "150cm"], ["一人称", "昼は「わたし」、夜は「ティアラさま」"], ["予告状", "ピンクのカード"], ["好き", "トランプ手品、屋台のクレープ、カレン（昼のほう）"], ["苦手", "朝の小テスト、高いところ（なのに屋根を走る）、嘘をつくこと"]],
    story: "昼は教室のすみで居眠りしているゆるい転校生。夜は仮面とシルクハットで屋根を駆ける小さな怪盗。昼はカレンととなりの席の親友で、放課後はクレープを半分こしている。\n\n港の小さなパン屋の娘。怪盗の夜会に紛れ込んだところをルナールに拾われ、「人を笑顔にするために盗む」という教えを守っている。"
  },
  {
    id: "aoi", en: "AOI KAGAMI", added: "2026.12.08", name: "鏡見 アオイ", short: "アオイ", kana: "かがみ あおい", world: "muto",
    role: "探偵", color: "#3d6aa8", image: "images/aoi.webp", icon: "images/aoi_icon.webp",
    colors: [["#3b6fc4", "青"], ["#24305e", "紺"], ["#ffffff", "白"]],
    prompt: { look: "1girl, solo, dark blue hair, short hair, blue eyes, monocle, monocle chain, expressionless", outfit: "detective, navy coat, white blouse, blue ribbon tie, navy skirt, holding notebook, black boots", negative: "" },
    promptHidden: true, // プロンプトを一時的に非公開（消すとまた表示される）
    tags: ["双子の姉", "手帳に全部記録", "片眼鏡"],
    catch: "「家に帰るまでが、勝負です。……夕飯は、あなたの好きなシチューですけど」",
    profile: [["年齢", "17歳（双子の姉）"], ["身長", "160cm"], ["一人称", "私"], ["探偵局の順位", "3位"], ["好き", "チェス、手帳、整理整頓、母のミルクティー"], ["苦手", "弟の変装（自分の顔でウインクされるのが許せない）、騒がしい場所"]],
    story: "冷静で、一度見たものは忘れない。弟の変装を見破るために、自分と弟の「違うところ」を手帳に100個以上書き出している。\n\n両親はかつてこの町で探偵と怪盗のペアだった。母が父を捕まえた夜にペアは解消され、二人はそのまま結婚した。片眼鏡は母のもの。"
  },
  {
    id: "akane", en: "AKANE KAGAMI", added: "2026.12.08", name: "鏡見 アカネ", short: "アカネ", kana: "怪盗ミラージュ", world: "muto",
    role: "怪盗ミラージュ", color: "#cf4e3e", image: "images/akane.webp", icon: "images/akane_icon.webp",
    colors: [["#c93a35", "赤"], ["#1d1d22", "黒"], ["#ffffff", "白"]],
    prompt: { look: "1boy, solo, dark blue hair, short hair, blue eyes, grin", outfit: "phantom thief, black cape, red lining, white shirt, red vest, black domino mask, black gloves, black boots", negative: "" },
    promptHidden: true, // プロンプトを一時的に非公開（消すとまた表示される）
    tags: ["双子の弟", "変装の名人", "鏡文字の予告状"],
    catch: "「姉ちゃん、今日のわたし、ちゃんと姉ちゃんに見えてた？」",
    profile: [["怪盗名", "ミラージュ"], ["年齢", "17歳（双子の弟）"], ["身長", "162cm（姉より2cm高いのが自慢）"], ["一人称", "オレ（姉に変装中は「私」）"], ["予告状", "鏡文字で書かれていて、鏡に映さないと読めない"], ["好き", "変装、父のシチュー、姉をからかうこと"], ["苦手", "片づけ、数学、姉が本気で怒ったときの無言"]],
    story: "明るいお調子者。姉への変装は完璧で、「探偵のアオイ」として堂々と現場に入り込む。本物が着くと「アオイが二人いる」と大騒ぎになるのがお約束。\n\n父から変装を、母から観察のしかたを教わった。姉が探偵に登録したその月に、自分も初めて予告状を出した。"
  },
  // ===== その他（世界観未定） =====
  {
    id: "kurumi", en: "KURUMI", added: "2026.12.13", name: "くるみ", short: "くるみ", kana: "くるみ", world: "other",
    role: "魔法少女", color: "#f4a7c3", image: "images/kurumi.webp", icon: "images/kurumi_icon.webp",
    promptHidden: true, // プロンプトを一時的に非公開（消すとまた表示される）
    colors: [["#f7b2cc", "ベビーピンク"], ["#ffffff", "白"], ["#e7cf9c", "シャンパンゴールド"], ["#1a1a1a", "黒"]],
    prompt: { look: "girl, 1.3::slender petite body, soft round face, fair pale skin::,\n1.3::long high twintails reaching the thighs, soft bouncy loose curls along the whole length, straight blunt bangs, champagne gold hair with a glossy sheen, thin pink and white satin ribbons braided through the twintails with small bows at the tips::,\n1.25::a large oversized baby pink satin ribbon bow on each side of the head at the base of the twintails, long ribbon tails flowing over the curls::,\n1.3::large round glossy black eyes, bright yellow five-pointed star-shaped pupils, a sweet innocent smile while the eyes stay fixed and unmoving, a faint dangerous gleam, a hidden motive behind the smile, a faint blush::,\n1.25::a pair of large white feathered angel wings with a faint pink tint at the tips, a small pink satin ribbon bow on the upper edge of each wing::,", outfit: "1.3::magical girl hime lolita with an angelic touch, a pink fitted bodice with a frilled white heart-shaped neckline, white satin ribbon lacing crisscrossing the front with a small black bow, puffed pink sleeves with white frills, a large baby pink chest bow with a small black star brooch::,\n1.25::a voluminous pink and white tiered skirt with scalloped lace and tiny black ribbon bows, a white lace petticoat, a wide white waist ribbon with a large back bow and a thin black ribbon around the knot, a short white cape with a baby pink lining, a fluffy white collar trim, a pink neck bow with a small gold star charm::,\n1.2::white frilled gloves, a pink satin ribbon loosely wound around the left forearm, white thighhighs with lace tops and small pink side bows, pink platform mary janes with thick white soles and white ribbon straps with small black bows::,\n1.15::pink and white palette, baby pink and black accents::,\n1.1::modest neat outfit::", negative: "1.15::round pupils, heart pupils, colored eyes, red eyes, blue eyes, half-closed eyes::, 1.15::short hair, low twintails, straight hair, dark hair, white hair::, 1.1::black wings, bat wings, demon wings::, 1.1::black dress, blue clothes::, 1.1::nude, cleavage, lewd, upskirt::, bad hands, extra digits, fused fingers" },
    tags: [],
    catch: "",
    profile: [],
    story: ""
  },
  {
    id: "choco", en: "CHOCO", added: "2026.12.13", name: "ちょこ", short: "ちょこ", kana: "ちょこ", world: "other",
    role: "魔法少女", color: "#9e1b32", image: "images/choco.webp", icon: "images/choco_icon.webp",
    promptHidden: true, // プロンプトを一時的に非公開（消すとまた表示される）
    colors: [["#a3203a", "クリムゾン"], ["#1a1a1a", "黒"], ["#6e1730", "ワインレッド"], ["#ffffff", "白"]],
    prompt: { look: "girl, 1.3::slender petite body, soft round face, fair pale skin::,\n1.3::very long wine red hair reaching the thighs, deep burgundy with a gentle sheen, half-up hairstyle with the upper hair tied back, the lower hair falling loose in soft bouncy curls, thick heavy blunt bangs just above the eyes parted slightly at the center, thin black and white satin ribbons braided into the curls with small bows at the tips::,\n1.25::a large oversized black satin ribbon bow at the back of the head over the half-up knot, long ribbon tails flowing over the curls::,\n1.3::large sharp upturned eyes with heavy half-lidded eyelids, jitome, black irises, ring pupils, a bright white c-shaped arc with a small dot at one end in the center of each iris, spinner eyes::,\n1.25::a cold indifferent expression, closed lips with a faint bored curl at one corner, a small fang peeking out, the eyes fixed on the viewer, a faint dangerous gleam, a hidden jealous edge::,\n1.25::a pair of large black bat-like demon wings with a faint crimson tint along the membrane, a small white satin ribbon bow on the upper edge of each wing::,", outfit: "1.3::magical girl gothic princess, hime lolita and gothic lolita with a demonic touch, a crimson fitted bodice with a black frilled heart-shaped neckline, white satin ribbon lacing crisscrossing the front with a small red bow, puffed crimson sleeves with black frills and white lace cuffs, a large black chest bow with a small white star brooch::,\n1.25::a voluminous crimson and black tiered skirt with scalloped lace hems and tiny white ribbon bows, a black lace petticoat, a wide black waist ribbon with a large back bow and a thin white ribbon around the knot, a black hooded cape with a crimson lining, the hood down behind the neck, a fluffy black hood trim, a crimson neck bow with a small silver star charm::,\n1.2::black gloves with lace cuffs, a red satin ribbon loosely wound around the left forearm, black thighhighs with white lace tops and small crimson side ribbons, black platform mary janes with thick crimson soles and white ribbon straps::,\n1.15::crimson and black palette, white and red accents::,\n1.1::modest neat outfit::", negative: "1.2::round pupils, star-shaped pupils, heart pupils, highlights in eyes, wide open eyes, round eyes::, 1.15::short hair, twin tails, straight hair, black hair, pink hair, blonde hair::, 1.15::hair clipping through the hood, hair through clothes::, 1.1::white wings, feathered wings, angel wings, halo::, 1.1::smile, cheerful, open mouth::, 1.1::blue clothes, pink clothes::, 1.1::nude, cleavage, lewd, upskirt::, bad hands, extra digits, fused fingers" },
    tags: [],
    catch: "",
    profile: [],
    story: ""
  },
  {
    id: "marron", en: "MARRON", added: "2026.12.13", name: "まろん", short: "まろん", kana: "まろん", world: "other",
    role: "魔法少女", color: "#a8c6e6", image: "images/marron.webp", icon: "images/marron_icon.webp",
    promptHidden: true, // プロンプトを一時的に非公開（消すとまた表示される）
    colors: [["#b9d4ee", "ペールブルー"], ["#ffffff", "白"], ["#7f93ad", "スモーキーブルー"], ["#d9bfa3", "ミルクティー"]],
    prompt: { look: "girl, 1.3::slender petite body, soft round face, fair pale skin, a faint blush::,\n1.3::very long milk tea hair reaching the thighs, soft warm beige brown with a gentle sheen, two side up with the upper hair gathered into two side tails, the lower hair falling loose with soft bouncy curls, thick heavy blunt bangs just above the eyes, a heart-shaped ahoge, thin pale blue and white satin ribbons braided through the side tails and curls with small bows at the tips::,\n1.25::a large oversized pale blue satin ribbon bow on each side of the head at the base of the side tails, long ribbon tails flowing over the curls::,\n1.3::large round glossy black eyes with heavy half-lidded eyelids, jitome, drowsy look, small pale blue heart-shaped pupils, a lazy stare with a small sweet smile at the corner of the lips, the eyes fixed on the viewer, a faint dangerous gleam::,\n1.25::a pair of large white feathered angel wings with a faint pale blue tint at the tips, a small smoky blue satin ribbon bow on the upper edge of each wing::,", outfit: "1.3::magical girl gothic princess, hime lolita and gothic lolita with an angelic touch, a pale blue fitted bodice with a frilled white heart-shaped neckline, black satin ribbon lacing crisscrossing the front with a small smoky blue bow, puffed pale blue sleeves with white frills and black lace cuffs, a large smoky blue chest bow with a small black star brooch::,\n1.25::a voluminous pale blue and white tiered skirt with scalloped black lace hems and tiny black ribbon bows, a white lace petticoat, a wide black waist ribbon with a large back bow and a thin white ribbon around the knot, a short white cape with a smoky blue lining, a fluffy white collar trim, a pale blue neck bow with a small silver star charm::,\n1.2::white frilled gloves, a pale blue satin ribbon loosely wound around the left forearm, white thighhighs with black lace tops and small smoky blue side bows, pale blue platform mary janes with thick black soles and white ribbon straps with small black bows::,\n1.15::pale blue and white palette, black and smoky blue accents::,\n1.1::modest neat outfit::", negative: "1.15::round pupils, star-shaped pupils, colored eyes, blue eyes, wide open eyes, energetic expression::, 1.15::short hair, twin tails, straight hair, dark hair, white hair, pink hair::, 1.1::black wings, bat wings, demon wings::, 1.1::pink clothes, red clothes::, 1.1::nude, cleavage, lewd, upskirt::, bad hands, extra digits, fused fingers" },
    tags: [],
    catch: "",
    profile: [],
    story: ""
  },
  {
    id: "muu", en: "MUU", added: "2026.12.13", name: "むう", short: "むう", kana: "むう", world: "other",
    role: "魔法少女", color: "#2f6b4f", image: "images/muu.webp", icon: "images/muu_icon.webp",
    promptHidden: true, // プロンプトを一時的に非公開（消すとまた表示される）
    colors: [["#2e6a4a", "フォレストグリーン"], ["#1a1a1a", "黒"], ["#2ecf86", "エメラルド"], ["#ffffff", "白"]],
    prompt: { look: "girl, 1.3::slender petite body, soft round face, fair pale skin::,\n1.3::medium length deep green hair, dark blue-green with a gentle sheen, high twintails tied at the nape, soft bouncy curls along the twintails and loose ends, thin light blunt bangs cut just above the eyebrows, both eyes fully visible, thin black and white satin ribbons braided into the twintails with small bows at the tips::,\n1.25::a large oversized black satin ribbon bow on each side of the head at the base of the twintails, long ribbon tails flowing over the curls::,\n1.3::large round eyes with sharp upturned outer corners, tsurime, black irises, x-shaped pupils, a bold bright emerald green x mark in the center of each iris, symbol-shaped pupils::,\n1.25::a defiant confident smirk with one corner of the lips raised, a small fang peeking out, a competitive stubborn look, the eyes fixed on the viewer, a faint dangerous gleam, a hidden jealous edge::,\n1.25::a pair of large black bat-like demon wings with a faint emerald tint along the membrane, a small white satin ribbon bow on the upper edge of each wing::,", outfit: "1.3::magical girl gothic princess, hime lolita and gothic lolita with a demonic touch, a forest green fitted bodice with a black frilled heart-shaped neckline, white satin ribbon lacing crisscrossing the front with a small emerald bow, puffed forest green sleeves with black frills and white lace cuffs, a large black chest bow with a small white star brooch::,\n1.25::a voluminous forest green and black tiered skirt with scalloped lace hems and tiny white ribbon bows, a black lace petticoat, a wide black waist ribbon with a large back bow and a thin emerald ribbon around the knot, a black hooded cape with a forest green lining, the hood down behind the neck, a fluffy black hood trim, an emerald neck bow with a small silver star charm::,\n1.2::black gloves with lace cuffs, a white satin ribbon loosely wound around the left forearm, black thighhighs with white lace tops and small emerald side ribbons, black platform mary janes with thick forest green soles and white ribbon straps::,\n1.15::forest green and black palette, white and emerald accents::,\n1.1::modest neat outfit::", negative: "1.2::round pupils, star-shaped pupils, heart pupils, cross-shaped pupils, colored eyes, half-closed eyes::, 1.15::long hair, low twintails, straight hair, black hair, light green hair, blonde hair::, 1.15::hair clipping through the hood, hair through clothes::, 1.1::white wings, feathered wings, angel wings, halo::, 1.1::sweet smile, gentle expression::, 1.1::pink clothes, red clothes, blue clothes::, 1.1::nude, cleavage, lewd, upskirt::, bad hands, extra digits, fused fingers" },
    tags: [],
    catch: "",
    profile: [],
    story: ""
  },
  {
    id: "suzu", en: "SUZU", added: "2026.12.13", name: "すず", short: "すず", kana: "すず", world: "other",
    role: "魔法少女", color: "#eedb6a", image: "images/suzu.webp", icon: "images/suzu_icon.webp",
    promptHidden: true, // プロンプトを一時的に非公開（消すとまた表示される）
    colors: [["#f2e57a", "レモンイエロー"], ["#ffffff", "白"], ["#e3cf9b", "シャンパンゴールド"], ["#c7bfb3", "グレージュ"]],
    prompt: { look: "girl, 1.3::slender petite body, soft round face, fair pale skin, a deep blush::,\n1.3::very long greige hair reaching the thighs, soft grayish beige with a gentle sheen, hair down, soft bouncy loose curls along the whole length, long bangs parted slightly at the center so both eyes stay visible, thin lemon yellow and white satin ribbons braided through the curls with small bows at the tips::,\n1.25::a large oversized lemon yellow satin ribbon bow on the right side of the head with long ribbon tails, a smaller white ribbon bow on the left side::,\n1.3::large round glossy black eyes with soft droopy outer corners, tareme, small pale yellow crescent moon shaped pupils, worried downturned eyebrows, troubled eyebrows, a shy timid expression with a small nervous smile, a faint dangerous gleam in the eyes, a hidden obsessive edge::,\n1.25::a pair of large white feathered angel wings with a faint lemon tint at the tips, a small champagne gold satin ribbon bow on the upper edge of each wing::,", outfit: "1.3::magical girl princess, hime lolita and classic lolita with an angelic touch, a lemon yellow fitted bodice with a frilled white heart-shaped neckline, black satin ribbon lacing crisscrossing the front with a small champagne gold bow, puffed lemon yellow sleeves with white frills and thin black lace cuffs, a large white chest bow with a small champagne gold star brooch::,\n1.25::a voluminous lemon yellow and white tiered skirt with scalloped white lace hems and tiny black ribbon bows, a white lace petticoat, a wide black waist ribbon with a large back bow and a thin champagne gold ribbon around the knot, a short white cape with a lemon yellow lining, a fluffy white collar trim, a lemon yellow neck bow with a small champagne gold star charm::,\n1.2::white frilled gloves, a lemon yellow satin ribbon loosely wound around the left forearm, white thighhighs with lace tops and small lemon yellow side bows, lemon yellow platform mary janes with thick white soles and white ribbon straps with small black bows::,\n1.15::lemon yellow and white palette, black and champagne gold accents::,\n1.1::modest neat outfit::", negative: "1.15::round pupils, star-shaped pupils, heart pupils, colored eyes, tsurime, half-closed eyes::, 1.15::short hair, twin tails, ponytail, straight hair, dark hair, blonde hair, white hair::, 1.1::confident smirk, cold expression::, 1.1::black wings, bat wings, demon wings::, 1.1::pink clothes, blue clothes::, 1.1::nude, cleavage, lewd, upskirt::, bad hands, extra digits, fused fingers" },
    tags: [],
    catch: "",
    profile: [],
    story: ""
  },
  {
    id: "koko", en: "KOKO", added: "2026.12.13", name: "ここ", short: "ここ", kana: "ここ", world: "other",
    role: "魔法少女", color: "#2a8c8c", image: "images/koko.webp", icon: "images/koko_icon.webp",
    promptHidden: true, // プロンプトを一時的に非公開（消すとまた表示される）
    colors: [["#1f8a8a", "ティール"], ["#1a1a1a", "黒"], ["#4fd6dc", "アクア"], ["#bfd8cf", "ミントアッシュ"]],
    prompt: { look: "girl, 1.3::slender petite body, soft round face, fair pale skin::,\n1.3::semi-long mint ash hair reaching the shoulder blades, soft grayish pale mint green with a gentle sheen, high ponytail tied at the top of the back of the head with soft bouncy curls, swept side bangs combed to the right, both eyes fully visible, thin black and white satin ribbons braided into the ponytail with small bows at the tips::,\n1.25::a large oversized black satin ribbon bow at the base of the high ponytail, long ribbon tails flowing over the curls::,\n1.3::large round eyes with sharp upturned outer corners, sharp eyes, black irises, triangle pupils, a solid aqua blue upward-pointing triangle as the pupil of each eye, symbol-shaped pupils::,\n1.25::a teasing little devil smirk with one corner of the lips raised, a small fang peeking out, a sharp-tongued disdainful look, looking down along her nose at the viewer, a faint dangerous gleam, a hidden jealous edge::,\n1.25::a pair of large black bat-like demon wings with a faint aqua tint along the membrane, a small white satin ribbon bow on the upper edge of each wing::,", outfit: "1.3::magical girl gothic princess, hime lolita and gothic lolita with a demonic touch, a teal fitted bodice with a black frilled heart-shaped neckline, white satin ribbon lacing crisscrossing the front with a small aqua bow, puffed teal sleeves with black frills and white lace cuffs, a large black chest bow with a small white star brooch::,\n1.25::a voluminous teal and black tiered skirt with scalloped lace hems and tiny white ribbon bows, a black lace petticoat, a wide black waist ribbon with a large back bow and a thin aqua ribbon around the knot, a black hooded cape with a teal lining, the hood down behind the neck, a fluffy black hood trim, an aqua neck bow with a small silver star charm::,\n1.2::black gloves with lace cuffs, a white satin ribbon loosely wound around the left forearm, black thighhighs with white lace tops and small aqua side ribbons, black platform mary janes with thick teal soles and white ribbon straps::,\n1.15::teal and black palette, white and aqua accents::,\n1.1::modest neat outfit::", negative: "1.2::round pupils, star-shaped pupils, heart pupils, x-shaped pupils, colored eyes, half-closed eyes::, 1.15::long hair, twin tails, low ponytail, blunt bangs, dark green hair, black hair, blonde hair::, 1.15::hair clipping through the hood, ponytail through the hood, hair through clothes::, 1.1::white wings, feathered wings, angel wings, halo::, 1.1::shy expression, gentle smile::, 1.1::pink clothes, red clothes, forest green clothes::, 1.1::nude, cleavage, lewd, upskirt::, bad hands, extra digits, fused fingers" },
    tags: [],
    catch: "",
    profile: [],
    story: ""
  },
  {
    id: "uni", en: "UNI", added: "2026.12.13", name: "うに", short: "うに", kana: "うに", world: "other",
    role: "魔法少女", color: "#b6a3dc", image: "images/uni.webp", icon: "images/uni_icon.webp",
    promptHidden: true, // プロンプトを一時的に非公開（消すとまた表示される）
    colors: [["#b9a6dc", "ラベンダー"], ["#ffffff", "白"], ["#c9a6e8", "ライラック"], ["#1a1a1a", "黒"]],
    prompt: { look: "girl, 1.3::slender graceful body, refined elegant face, fair pale skin, a light blush::,\n1.3::very long lavender ash hair reaching the thighs, soft grayish lavender with a gentle sheen, a high side ponytail on the left side of the head falling over the shoulder, soft bouncy loose curls along the ponytail and the loose lower hair, long bangs parted slightly at the center so both eyes stay visible, thin lilac and white satin ribbons braided through the ponytail and curls with small bows at the tips::,\n1.25::a large oversized lilac satin ribbon bow at the base of the side ponytail, long ribbon tails flowing over the curls::,\n1.3::tsurime, large clear black irises, cross pupils, a bright pale lilac four-pointed cross in the center of each iris, symbol-shaped pupils::,\n1.25::a composed elegant smile with the lips gently curved, flawless ojou-sama poise, the eyes fixed on the viewer, a faint dangerous gleam, a hidden possessive edge behind the perfect smile::,\n1.25::a pair of large white feathered angel wings with a faint lilac tint at the tips, a small black satin ribbon bow on the upper edge of each wing::,", outfit: "1.3::magical girl gothic princess, hime lolita and gothic lolita with an angelic touch, a lavender fitted bodice with a frilled white heart-shaped neckline, black satin ribbon lacing crisscrossing the front with a small lilac bow, puffed lavender sleeves with white frills and black lace cuffs, a large lilac chest bow with a small black star brooch::,\n1.25::a voluminous lavender and white tiered skirt with scalloped black lace hems and tiny black ribbon bows, a white lace petticoat, a wide black waist ribbon with a large back bow and a thin lilac ribbon around the knot, a short white cape with a lilac lining, a fluffy white collar trim, a lavender neck bow with a small silver star charm::,\n1.2::white frilled gloves, a lilac satin ribbon loosely wound around the left forearm, white thighhighs with black lace tops and small lilac side bows, lavender platform mary janes with thick black soles and white ribbon straps with small black bows::,\n1.15::lavender and white palette, black and lilac accents::,\n1.1::modest neat outfit::", negative: "1.2::round pupils, star-shaped pupils, heart pupils, x-shaped pupils, triangle pupils, colored eyes, half-closed eyes, tareme::, 1.15::short hair, twin tails, high ponytail at the back, straight hair, dark hair, white hair, blonde hair::, 1.1::black wings, bat wings, demon wings::, 1.1::smirk, shy expression::, 1.1::pink clothes, blue clothes, yellow clothes::, 1.1::nude, cleavage, lewd, upskirt::, bad hands, extra digits, fused fingers" },
    tags: [],
    catch: "",
    profile: [],
    story: ""
  },
  {
    id: "nene", en: "NENE", added: "2026.12.13", name: "ねね", short: "ねね", kana: "ねね", world: "other",
    role: "魔法少女", color: "#ef8a4b", image: "images/nene.webp", icon: "images/nene_icon.webp",
    promptHidden: true, // プロンプトを一時的に非公開（消すとまた表示される）
    colors: [["#ef7d3c", "柿色"], ["#1a1a1a", "黒"], ["#f4977f", "サーモン"], ["#f3c9a4", "ストロベリーブロンド"]],
    prompt: { look: "girl, 1.3::slender petite body, soft round face, fair pale skin, a faint blush::,\n1.3::semi-long strawberry blonde hair, pale golden blonde with a soft pink-orange tint and a gentle sheen, double bun, two high buns on both sides of the head with a curled twintail falling from each bun down to the chest, long bangs parted at the center and swept to both sides, both eyes fully visible, thin black and white satin ribbons braided into the twintails with small bows at the tips::,\n1.25::a large oversized black satin ribbon bow at the base of each bun, long ribbon tails flowing over the curls::,\n1.3::large round eyes with soft droopy outer corners and a sharp gaze, tareme, very dark black irises with no highlights, spiral eyes, swirl pupils, a bold salmon pink spiral in the center of each eye, no catchlights::,\n1.25::a serene dreamy smile slightly too wide, a small fang peeking out, a carefree own-pace look, the eyes fixed on the viewer, a faint dangerous gleam, a hidden jealous and obsessive edge::,\n1.25::a pair of large black bat-like demon wings with a faint persimmon orange tint along the membrane, a small white satin ribbon bow on the upper edge of each wing::,", outfit: "1.3::magical girl gothic princess, hime lolita and gothic lolita with a demonic touch, a persimmon orange fitted bodice with a black frilled heart-shaped neckline, white satin ribbon lacing crisscrossing the front with a small salmon bow, puffed persimmon orange sleeves with black frills and white lace cuffs, a large black chest bow with a small white star brooch::,\n1.25::a voluminous persimmon orange and black tiered skirt with scalloped lace hems and tiny white ribbon bows, a black lace petticoat, a wide black waist ribbon with a large back bow and a thin salmon ribbon around the knot, a black hooded cape with a persimmon orange lining, the hood down behind the neck, a fluffy black hood trim, a salmon neck bow with a small silver star charm::,\n1.2::black gloves with lace cuffs, a white satin ribbon loosely wound around the left forearm, black thighhighs with white lace tops and small salmon side ribbons, black platform mary janes with thick persimmon orange soles and white ribbon straps::,\n1.15::persimmon orange and black palette, white and salmon accents::,\n1.1::modest neat outfit::", negative: "1.2::round pupils, star-shaped pupils, heart pupils, x-shaped pupils, triangle pupils, highlights in eyes, catchlights, colored eyes, half-closed eyes::, 1.15::long hair, no buns, single bun, high ponytail, straight hair, dark hair, red hair::, 1.1::white wings, feathered wings, angel wings, halo::, 1.1::cold expression, angry, scared::, 1.1::red clothes, pink clothes, yellow clothes::, 1.1::nude, cleavage, lewd, upskirt::, bad hands, extra digits, fused fingers" },
    tags: [],
    catch: "",
    profile: [],
    story: ""
  },
  {
    id: "piko", en: "PIKO", added: "2026.12.13", name: "ぴこ", short: "ぴこ", kana: "ぴこ", world: "other",
    role: "魔法少女", color: "#d9d9e0", image: "images/piko.webp", icon: "images/piko_icon.webp",
    promptHidden: true, // プロンプトを一時的に非公開（消すとまた表示される）
    colors: [["#ffffff", "白"], ["#d9d9de", "ホワイトグレー"], ["#a7a9b0", "シルバーグレー"], ["#1a1a1a", "黒"]],
    prompt: { look: "girl, 1.3::slender petite body, soft round face, fair pale skin, a faint blush::,\n1.3::super long pure white hair reaching the knees, soft silver gray shading in the curls, low twintails tied at the nape, soft bouncy loose curls along the whole length, straight blunt bangs, thin silver gray and white satin ribbons braided into the twintails with small bows at the tips::,\n1.25::a large oversized white satin ribbon bow with a thin silver gray edge on each side of the head at the base of the twintails, long ribbon tails flowing over the curls::,\n1.3::large round wide open eyes, very dark black irises with no highlights, exclamation mark pupils, symbol-shaped pupils, a bold white exclamation mark as the pupil of each eye, no catchlights::,\n1.3::a bright cheerful wide smile, wide and unmoving, open mouth, black mouth interior, the inside of the mouth completely black, a faint dangerous gleam, hidden madness behind the sunny face::,\n1.25::a pair of large white feathered angel wings with a faint silver gray tint at the tips, a small black satin ribbon bow on the upper edge of each wing::,", outfit: "1.3::magical girl hime lolita with an angelic touch, a white fitted bodice with a frilled heart-shaped neckline, black ribbon lacing crisscrossing the front, puffed short sleeves with white-gray frills, a large white satin chest bow with a small silver gray star brooch::,\n1.25::a voluminous white and white-gray tiered skirt with scalloped lace hems and tiny black ribbon bows, a white lace petticoat, a wide white waist ribbon with a large back bow and a thin black ribbon around the knot, a short white cape with a fluffy white collar trim and a small silver star charm::,\n1.2::white frilled gloves, a silver gray satin ribbon loosely wound around the left forearm, white over-the-knee socks with white-gray lace tops and black side bows, white platform mary janes with thick black soles and silver gray ribbon straps::,\n1.15::white and white-gray palette, black and silver gray accents, soft pale gray shading in the folds so the white stays readable::,\n1.1::modest neat outfit::", negative: "1.2::pink mouth interior, red mouth interior, tongue, visible teeth::, 1.2::round pupils, star-shaped pupils, heart pupils, highlights in eyes, catchlights, half-closed eyes, colored eyes::, 1.15::short hair, high twintails, straight hair, dark hair::, 1.1::black wings, colored clothes, pink clothes::, 1.1::nude, cleavage, lewd, upskirt::, bad hands, extra digits, fused fingers" },
    tags: [],
    catch: "",
    profile: [],
    story: ""
  },
  {
    id: "mame", en: "MAME", added: "2026.12.13", name: "まめ", short: "まめ", kana: "まめ", world: "other",
    role: "魔法少女", color: "#2b2b33", image: "images/mame.webp", icon: "images/mame_icon.webp",
    promptHidden: true, // プロンプトを一時的に非公開（消すとまた表示される）
    colors: [["#141418", "黒"], ["#c8ccd4", "シルバー"], ["#8e9198", "グレー"], ["#ffffff", "白"]],
    prompt: { look: "girl, 1.3::slender petite body, refined soft face, fair pale skin, a faint blush::,\n1.3::short chin-length bob with soft curls turning slightly outward at the ends, straight blunt bangs, jet black hair with a silver gray sheen along the curls, thin silver gray and white satin ribbons braided into the hair with small bows at the tips::,\n1.25::a large oversized black satin ribbon bow with a thin silver edge on each side of the head, long ribbon tails flowing over the curls::,\n1.3::large round wide open eyes, very dark black irises with no highlights, symbol-shaped pupils, heartbeat line pupils, a bold silver white zigzag line like a heartbeat monitor as the pupil of each eye, no catchlights::,\n1.25::a noble graceful smile with the lips gently curved, closed mouth, the eyes fixed on the viewer and not moving, a faint dangerous gleam, hidden madness behind the elegant face::,\n1.25::a pair of large black bat-like demon wings with a thin silver gray edge along the membrane and wing bones, a small white satin ribbon bow on the upper edge of each wing::,", outfit: "1.3::magical girl gothic princess, hime lolita and gothic lolita with a demonic touch, a black fitted bodice with a silver frilled heart-shaped neckline, white ribbon lacing crisscrossing the front, puffed black sleeves with silver lace cuffs, a large silver satin chest bow with a small white star brooch::,\n1.25::a voluminous black tiered skirt with scalloped silver lace hems and tiny white ribbon bows, a gray lace petticoat, a wide black waist ribbon with a large back bow and a thin silver ribbon around the knot, a black hooded cape with a silver gray lining, the hood down behind the neck, a fluffy gray hood trim, a silver ribbon bow and a small silver star charm at the neck::,\n1.2::black gloves with silver lace cuffs, a silver gray satin ribbon loosely wound around the left forearm, black thighhighs with gray lace tops and small silver side ribbons, black platform mary janes with thick silver soles and white ribbon straps::,\n1.15::black palette with silver, silver gray, white and gray accents, thin silver rim light along the black clothes so they stay readable::,\n1.1::modest neat outfit::", negative: "1.2::round pupils, star-shaped pupils, heart pupils, highlights in eyes, catchlights, half-closed eyes, colored eyes::, 1.15::long hair, twin tails, straight hair, white hair, blonde hair::, 1.1::white wings, feathered wings, angel wings, halo::, 1.1::open mouth, teeth::, 1.1::colored clothes, pink clothes, red clothes::, 1.1::hair clipping through the hood::, 1.1::nude, cleavage, lewd, upskirt::, bad hands, extra digits, fused fingers," },
    tags: [],
    catch: "",
    profile: [],
    story: ""
  },
  {
    id: "meme", en: "MEME", added: "2026.12.13", name: "めめ", short: "めめ", kana: "めめ", world: "other",
    role: "魔法少女", color: "#f28bb0", image: "images/meme.webp", icon: "images/meme_icon.webp",
    promptHidden: true, // プロンプトを一時的に非公開（消すとまた表示される）
    colors: [["#f6a9c6", "ベビーピンク"], ["#141418", "ジェットブラック"], ["#b3243f", "クリムゾン"], ["#ffffff", "白"]],
    prompt: { look: "girl, solo, petite, fair skin, blush,\n1.4::split-color hair, two-tone hair, pink hair, black hair, asymmetrical hair, left half baby pink and right half jet black, hair divided at the center part::,\n1.3::one side up, side ponytail on the pink side, the pink hair tied up into a long curly side tail reaching the thighs, the black hair down on the other side, long loose curly black hair reaching the waist, very long hair, curly hair, blunt bangs::,\n1.2::hair ribbon, thin pink and white ribbons braided through the pink side tail with small bows at the tips, thin black and crimson ribbons braided into the loose black curls with small bows at the tips, a large white hair bow at the base of the side tail::,\n1.35::heterochromia, pink left eye, heart-shaped pupils in the left eye, black sclera on the right eye, crimson right eye, broken heart pupil, symbol-shaped pupils::,\n1.3::crazy smile, wide smile, head tilt, wide-eyed, looking at viewer, single tear, fang, heart bandaid on cheek, yandere::,\n1.3::mismatched wings, white feathered angel wing on the left, black bat demon wing on the right, small ribbon bow on each wing::,\n1.2::single demon horn on the right side of the head::,", outfit: "1.3::magical girl, hime lolita, gothic lolita, asymmetrical dress, split-color dress, left half pink and white with white frills, right half black and crimson with black lace, frilled heart-shaped neckline, cross-laced bodice, large chest bow, heart brooch::,\n1.25::tiered skirt, frilled skirt, lace trim, petticoat, waist ribbon, back bow, white capelet on the left shoulder, black hooded half cape on the right shoulder, hood down, neck bow, star charm::,\n1.2::mismatched legwear, white thighhigh on the left leg, black thighhigh on the right leg, mismatched gloves, white glove, black lace glove, mismatched footwear, platform shoes, mary janes::,\n1.1::modest::,", negative: "" },
    tags: [],
    catch: "",
    profile: [],
    story: ""
  },
  {
    id: "yunlan", en: "LUO YUNLAN", added: "2026.12.16", name: "洛 雲嵐", short: "雲嵐", kana: "ルオ・ユンラン", world: "other",
    role: "", color: "#191b3a", image: "images/yunlan.webp", icon: "images/yunlan_icon.webp",
    colors: [["#191b3a", "ミッドナイト"], ["#7a031e", "赤"], ["#e7d3a1", "シャンパンゴールド"], ["#d4a72c", "金"]],
    prompt: { look: "boy, otoko no ko, junior high school age, androgynous delicate face, slender build, flat chest,\n1.3::very long champagne gold hair, half twin tails, soft wavy hair, straight blunt bangs::, 1.3::inner hair color of a deep midnight starry sky, a flowing galaxy and tiny stars glittering inside the hair::, 1.25::downcast half-lidded eyes, long eyelashes, heterochromia, the right eye a deep cosmic galaxy pale blue color with soft nebula swirls, the left eye black, five-pointed star-shaped pupils::, fair pale skin,\n1.2::a fragile mysterious expression, a faint gentle smile, a translucent ethereal mood::, 1.25::black bat ears, small bat wings on the back, a black thin tail with a heart-shaped tip::,", outfit: "1.3::a chinese lolita dress mixed with a military uniform style, mainly midnight navy with vermilion accents and gold trim, a mandarin collar, gold frog buttons down the front, small gold epaulettes and a gold aiguillette cord, wide sleeves with layered frills, many ribbons and frills::,\n1.25::a large vermilion ribbon bow at the back of the waist, a vermilion waist sash ribbon, a layered frilled skirt reaching the knees in midnight navy with a vermilion lining, a small ornamental knife in a gold sheath tied to the waist ribbon::,\n1.2::opaque black tights, midnight navy knee socks held by small gold sock garters just below the knees, black platform strap shoes::,\n1.15::a small black bat companion::,\n1.1::modest neat outfit, full coverage::,", negative: "girl, breasts, mature, muscular, short hair, black hair, cleavage, bare thighs, thigh strap, thigh holster, garter belt, side slit, short skirt, see-through, lace-up, criss-cross lacing, crossed straps, cross, crucifix, four-pointed star, twinkle star, star-shaped highlights only, large wings, feathered wings, devil horns, weapon in hand, blood, nude, lewd", pixai: { look: "boy, otoko no ko, young adult, androgynous delicate face, slender build, flat chest,\n(long champagne gold hair, half twin tails, soft wavy hair, straight blunt bangs:1.3),\n(inner hair color deep midnight starry sky, flowing galaxy and tiny stars glittering inside hair:1.4),\n(downcast eyes, long eyelashes, heterochromia, right eye sky blue, left eye black:1.3),\nfair pale skin,\n(fragile mysterious expression, faint gentle smile, translucent ethereal mood:1.2),\n(black bat ears, small bat wings on back, black thin tail with heart-shaped tip:1.5), (upright black bat ears on top of head, pointed animal ears, dark brown inner ears, fluffy ear texture:1.35), (bat ears are real ears, not hair ornaments:1.2),", outfit: "(chinese lolita dress mixed with military uniform, midnight navy with vermilion accents and gold trim, mandarin collar, gold frog buttons, small gold epaulettes, gold aiguillette cord, wide sleeves with layered frills, many ribbons and frills:1.3),\n(large vermilion ribbon bow at back of waist, vermilion waist sash ribbon, layered frilled skirt reaching knees, midnight navy with vermilion lining, small ornamental knife in gold sheath tied to waist ribbon:1.25),\n(opaque black tights, midnight navy knee socks, small gold sock garters below knees, black platform strap shoes:1.2),\n(small black bat companion:1.2),\n(modest neat outfit, full coverage:1.1)" } },
    tags: [],
    catch: "",
    profile: [["性別", "男の子"]],
    story: ""
  },
  {
    id: "airis", en: "IRIS", added: "2026.12.17", name: "アイリス", short: "アイリス", kana: "アイリス", world: "other",
    role: "", color: "#bfe3f2", image: "images/airis.webp", icon: "images/airis_icon.webp",
    colors: [["#f4f8fb", "フロストホワイト"], ["#bfe3f2", "アイスブルー"], ["#c9ced6", "シルバー"], ["#8e97a3", "クールグレー"]],
    prompt: { look: "girl, \n1.3::frost-silver hair, long high twintails, the hair gradually fading into fully transparent glass-like strands toward the ends, soft wavy strands falling loosely at the front framing her face::,\n1.3::the transparent ends of both twintails splitting into long thin jellyfish-like tendrils, soft trailing translucent strands drifting and curling as if underwater, jellyfish tentacle hair tips::,\n1.2::a few extra thin glowing strands near the crown and temples shaped like slender jellyfish tentacles, drifting gently with a faint soft glow::,\n1.3::the transparent lower half of both twintails turning into jellyfish oral arms, frilly ruffled translucent membranes with wavy crinkled edges running down along the hair, like soft lace or sheer curtains drifting in water, many very thin wispy thread-like tentacles mixed in, fine strands trailing beyond the frills::,\n1.25::heterochromia, one pale blue eye, one pale silver-white eye, delicate features, fair skin, calm gentle expression, soft quiet smile::,", outfit: "1.3::a cute sleeveless cyber one-piece dress, frosted glass and matte ceramic-white fabric, pale icy-blue seams and thin glowing trim lines along the dress panels, a round collar with a small glowing droplet-shaped charm at the chest, cut-out shoulder straps::,\n1.25::a short flared skirt with a frosted translucent overlay and small translucent ribbon accents at the hem, knee-high frosted glass-textured boots with a small glowing accent at the top::,\n1.2::a thin glass choker with one small glowing droplet-shaped pendant::,\n1.15::frost white, pale ice blue, soft silver and cool gray color palette::,\n1.1::modest neat outfit::", negative: "1.15::see-through dress, transparent body, transparent skin, exposed midriff, cleavage, lewd, nude::, 1.15::warm colors, red, pink, yellow, gold, black clothes::, 1.1::low twintails, short hair, dark hair, hair tips with normal hair texture::, 1.1::same eye colors, red eyes, yellow eyes::, 1.1::jellyfish hat, jellyfish on the head::, 1.1::heavy makeup, red lipstick::, bad hands, extra digits, fused fingers, 1.15::flat ribbon-like hair tips, thick smooth hair bands, tape-like hair, glossy curled hair tips, solid hair tips::,", pixai: { look: "girl, young woman,\n(long twin tails tied high on both sides of the head, the hair at the roots and the tied sections a frost-silver color, (a soft frosted translucent ruffled hair tie at the base of each twin tail, a puffy semi-transparent scrunchie-like band made of the same frosted glass material as her dress, with a delicate ruffled or frilled edge, faintly glowing at the edges, wrapped snugly around the hair just above where it begins to fade transparent:1.5), gradually fading into fully transparent glass-like strands toward the ends of each twin tail, (the transparent ends of both twin tails flowing and splitting into long thin jellyfish-like tendrils, soft trailing translucent strands that drift and curl gently as if underwater, a jellyfish tentacle motif replacing the hair tips themselves, no separate hair-like texture at the very ends:1.7), (a few extra thin strands of hair scattered among the normal hair, these few strands glowing softly and shaped like slender jellyfish tentacles, thinner and more delicate than the main twin tails, drifting gently and independently with a faint soft glow along their length, mixed in naturally near the crown and temples:1.5), soft wavy strands falling loosely at the front framing her face:1.6),\n(heterochromia, one eye a soft pale blue iris, the other eye a soft pale silver-white iris:1.6),", outfit: "(a cute cyber one-piece dress, a fitted sleeveless dress with a frosted glass and matte ceramic-white main fabric, pale icy-blue seams and soft glowing thin trim lines tracing the dress panels, a short flared skirt with a soft frosted overlay and a few small translucent ribbon accents at the hem, a round collar with a small glowing droplet-shaped charm at the chest, delicate cut-out shoulder straps, knee-high frosted glass-textured boots with a small glowing accent at the top, a modest and opaque outfit with full coverage of the chest and midriff:1.5),\n(a single delicate piece of jewelry: a thin glass choker with one small glowing droplet-shaped pendant:1.3),", negative: "separate back tendrils, tentacles on the back, cables, wires, mechanical tubing, solid hair tips, sharp straight hair ends, neon pink, neon purple, neon green, saturated primary neon colors, cyber visor, goggles, face mask, exposed midriff, exposed chest, large puffy hair accessory, round ball-shaped hair ornament, bunny-ear-shaped hair buns, oversized fluffy pom-pom on the head, hair accessory wider than the head, hair accessory at the scalp," } },
    tags: [],
    catch: "",
    profile: [],
    story: ""
  },
  {
    id: "halo", en: "HALO", added: "2026.12.17", name: "ハロ", short: "ハロ", kana: "ハロ", world: "other",
    role: "電脳アイドル", color: "#9fdcf5", image: "images/halo.webp", icon: "images/halo_icon.webp",
    colors: [["#ffffff", "白"], ["#9fdcf5", "アイスブルー"], ["#f6a6c8", "ピンク"]],
    prompt: { look: "girl, \n1.3::white to ice blue gradient hair, high twintails, very long twintails reaching her thighs, blunt bangs, chin-length sidelocks, pixelated hair tips, hair ends dissolving into square pixels, pink heart hair clips on the twintails::,\n1.2::pink eyes, cute smile::,\n1.25::a single thin glowing light blue segmented dashed ring halo like a loading icon floating horizontally above her head, one pair of small translucent light blue holographic wings made of square pixels with pink wing tips::,\n1.2::white headphones with pink heart-shaped earcups, a microphone on the left side::,", outfit: "1.3::a white sleeveless high-neck top with a pink heart-shaped clasp at the collar, clear vinyl detached sleeves with iridescent puffy cuffs, a pink ribbon belt and a large pink bow at the back::,\n1.25::a white tiered ruffle miniskirt with an iridescent holographic overlay layer and an ice blue hem line::,\n1.2::white thighhighs with an ice blue stripe at the top, white platform ankle boots with clear heels::,\n1.15::white and ice blue and soft pink color palette::,\n1.1::modest neat outfit, opaque fabric, solid white lining under the clear vinyl parts::", outfit2: "1.3::cyber maid, a white frilled maid headdress with glowing ice blue led trim, a white detached collar with a pink heart-shaped clasp, a short ice blue maid dress with a white frilled petticoat, clear vinyl puffy short sleeves with an iridescent sheen::,\n1.25::a clear vinyl frilled apron with glowing ice blue led trim and a pink heart-shaped pocket, a large pink bow at the back, white frilled wrist cuffs with an ice blue led line::,\n1.2::white thighhighs with ice blue lace bands at the top, white platform mary janes with clear heels::,\n1.15::white and ice blue and soft pink color palette, faint iridescent sheen on clear parts::,\n1.1::modest neat outfit, opaque fabric, solid white lining under all the clear vinyl layers, full coverage of the chest and midriff::", negative: "1.15::see-through dress, transparent clothes, exposed skin, cleavage, lewd, nude, garter belt::, 1.15::glitch on clothes, pixelated face, pixelated clothes::, 1.1::black hair, dark hair, short hair, low twintails::, 1.1::large wings, feathered wings, angel wings, multiple halos::, 1.1::warm colors, red, orange, yellow, black clothes::, 1.1::star-shaped pupils::, bad hands, extra digits, fused fingers", pixai: { look: "girl, (white hair, gradient hair, white to ice blue gradient hair:1.2), (high twintails, very long twintails reaching thighs:1.2), blunt bangs, chin-length sidelocks, pixelated hair tips, hair ends dissolving into square pixels,\npink heart hair clips on twintails,\npink eyes, cute, smile,\n(single thin glowing light blue halo, segmented dashed ring halo, loading icon halo, floating horizontally above head:1.2),\n(one pair of small wings, translucent light blue holographic wings made of square pixels, pink wing tips:1.2),\nwhite headphones, pink heart-shaped earcups, microphone on left side,", outfit: "(white sleeveless high-neck top, pink heart-shaped clasp at collar:1.2),\nclear vinyl detached sleeves, iridescent puffy cuffs,\npink ribbon belt, large pink bow at back,\n(white tiered ruffle miniskirt, iridescent holographic overlay layer, ice blue hem line:1.2),\nwhite thighhighs, ice blue stripe at top of thighhighs,\nwhite platform ankle boots, clear heels,\nsmile, peace sign,", outfit2: "(cyber maid, white frilled maid headdress with glowing ice blue led trim:1.2),\nwhite detached collar, pink heart-shaped clasp at collar,\n(short ice blue maid dress, white frilled petticoat:1.2),\nclear vinyl puffy short sleeves, iridescent sleeves,\n(clear vinyl frilled apron, glowing ice blue led trim on apron, pink heart-shaped pocket on apron:1.2),\nlarge pink bow at back,\nwhite frilled wrist cuffs with ice blue led line,\nwhite thighhighs, ice blue garter belt,\nwhite platform mary janes, clear heels,", negative: "multiple wings, large wings, feathered wings, feathers, multiple halos, solid halo, crown, ponytail, single braid, short hair, bob cut, black hair, pink hair, hat, cat ears, black dress, black apron, long dress, long skirt, long sleeves, jacket, coat, pants, shorts, sneakers," } },
    tags: ["電脳アイドル", "配信", "ロード完了♡"],
    catch: "「ロード完了♡ きみの画面に、ハロが降臨!」",
    lines: ["ロード完了♡ きみの画面に、ハロが降臨!", "ロード完了♡", "バッファ中……ちょっと待ってね"],
    profile: [["種族", "電脳アイドル（ホログラムの天使）"], ["年齢", "見た目15歳くらい"], ["一人称", "ハロ"], ["口調", "元気で甘め。語尾に「♡」がつきがち"], ["イメージカラー", "白、アイスブルー、ピンク"], ["口ぐせ", "「ロード完了♡」「バッファ中……ちょっと待ってね」"], ["好き", "コメント、通知の音、いちごミルク"], ["苦手", "回線落ち、「圧縮」という言葉、充電1%"], ["小ネタ", "うれしいと羽からハートのドットがこぼれる。照れると輪がハート形に変わる"]],
    story: "ネットの海から生まれた電脳アイドル。頭の上の光の輪は、天使の輪ではなく「読み込み中」のマーク。羽は光のドットでできたホログラムで、テンションが上がるほど大きく広がる。配信中はいつも元気だが、回線が重くなると輪がぐるぐる回り続けて、ちょっとだけ固まってしまう。"
  },
  {
    id: "ramune", en: "RAMUNE", added: "2026.12.19", name: "ラムネ", short: "ラムネ", kana: "ラムネ", world: "other",
    role: "電脳茶屋の猫耳メイドAI", color: "#6fd8c8", image: "images/ramune.webp", icon: "images/ramune_icon.webp",
    colors: [["#6fd8c8", "ミントアクア"], ["#e6f7f4", "透明"], ["#ffffff", "白"]],
    prompt: { look: "girl, young adult,\n1.3::long mint aqua gradient hair reaching the waist, double buns, straight bangs, transparent translucent glass-like hair tips::, 1.2::clear glass marble hairpins on the buns, small mint aqua ribbons on the buns, a small white frilled maid headband::,\n1.25::mint aqua eyes, slit pupils::, 1.15::a cheerful open-mouth smile with a single fang, a translucent ethereal mood::,\n1.3::transparent glass cat ears with glowing mint aqua edges, a transparent acrylic cat tail with a glass marble inside::,", outfit: "1.3::a kimono-style maid dress in mint aqua with a tiny transparent bubble print, a white overlapping kimono collar with white lace frills, a large mint aqua ribbon at the neck with a glass marble clasp::,\n1.25::wide transparent organza sleeves with double frilled cuffs and mint aqua ribbons tied on the sleeves, a heart-shaped bib apron of transparent organza with frills and frilled straps over a solid white lining::,\n1.25::a white obi with a large bow at the back, a puffy skirt reaching the knees with a white petticoat and three layers of transparent frills::,\n1.2::white frilled thighhighs with mint aqua ribbons at the top, clear acrylic platform geta with mint aqua ribbon straps::,\n1.2::a transparent glass katana with a glowing mint aqua blade edge in a white scabbard with a mint aqua sageo cord at the left hip, one hand resting on the hilt::,\n1.1::modest neat outfit, opaque fabric under all the transparent organza layers::,", negative: "", pixai: { look: "girl, (mint aqua hair, gradient hair, transparent hair tips, translucent hair ends:1.2), (long hair reaching waist, double buns, straight bangs:1.2),\nclear glass marble hairpins on buns, small mint aqua ribbons on buns,\n(transparent glass cat ears, glowing mint aqua edges on cat ears:1.2),\n(transparent acrylic cat tail, glass marble inside tail:1.2),\n(mint aqua eyes, slit pupils:1.2),\nsmile, open mouth, (single fang:1.2), translucent, ethereal, cute,", outfit: "small white frilled maid headband,\n(short mint aqua kimono-style maid dress, tiny transparent bubble print:1.2),\n(white crossed kimono collar with white lace frills, large mint aqua ribbon at neck, glass marble clasp:1.2),\n(wide transparent organza sleeves, double frilled sleeve cuffs, mint aqua ribbons tied on sleeves:1.2),\n(heart-shaped bib apron, transparent organza frilled apron, frilled apron straps:1.2),\nwhite obi, large fluffy bow at back,\n(puffy short skirt, white petticoat, three layers of transparent frills:1.2),\nwhite frilled thighhighs, mint aqua ribbons at top of thighhighs,\n(clear acrylic platform geta, mint aqua ribbon straps:1.2),\n(katana on left hip, hand on katana hilt, transparent glass katana, glowing mint aqua blade edge, white scabbard, mint aqua sageo cord:1.2),", negative: "lowres, bad anatomy, bad hands, extra fingers, missing fingers, extra arms, short hair, twintails, ponytail, black hair, white hair, pink hair, blue hair, fur cat ears, extra ears, human ears, fox ears, multiple tails, fur tail, hat, fox mask, bell, circuit pattern, circuit board, embroidery, black dress, long dress, long skirt, pants, shoes, boots, sneakers, multiple swords, dual wielding, gun, multiple fangs, sharp teeth, vampire fangs, blood, text, watermark, signature, blurry, multiple girls" } },
    tags: ["電脳茶屋", "看板娘", "玻璃丸"],
    catch: "「おかえりなさいませ、ご主人さま。……お会計を踏み倒す方は、斬りますにゃ」",
    lines: ["おかえりなさいませ、ご主人さま。……お会計を踏み倒す方は、斬りますにゃ", "おかえりなさいませ", "……にゃ。いえ、なんでもありません"],
    profile: [["種族", "電脳茶屋の猫耳メイドAI"], ["年齢", "見た目15歳くらい"], ["一人称", "わたし"], ["口調", "丁寧なメイド言葉。気がゆるむと語尾に「にゃ」が出る"], ["イメージカラー", "ミントアクア、透明、白"], ["刀", "「玻璃丸（はりまる）」。ガラスでできた透明な刀で、刃のふちがミントアクアに光る"], ["口ぐせ", "「おかえりなさいませ」「……にゃ。いえ、なんでもありません」"], ["好き", "ラムネのビー玉、縁側、日なたぼっこ中のサーバー室"], ["苦手", "炭酸の抜けたラムネ、掃除機の音、急な再起動"], ["小ネタ", "うれしいと、透明なしっぽの中のビー玉がころころ鳴る。ガラスの猫耳は、気分で光の色が少し変わる"]],
    story: "ネットの路地裏にある「電脳茶屋」で働く、猫耳のメイドAIです。ふだんはお茶とラムネを出す看板娘ですが、お店に悪いプログラムが入り込むと、ガラスの刀を抜いて追い払います。体のあちこちがガラスのように透けていて、光に当たると、ラムネの瓶みたいに淡く光ります。"
  },
  {
    id: "yue", en: "YUE", added: "2026.12.19", name: "ユエ", short: "ユエ", kana: "ユエ（月）", world: "other",
    role: "電脳月うさぎのAI", color: "#f2b4bb", image: "images/yue.webp", icon: "images/yue_icon.webp",
    colors: [["#f4bcc0", "白桃ピンク"], ["#f3eef0", "透明"], ["#f8f4ec", "パール白"]],
    prompt: { look: "girl, young adult,\n1.3::pearl white hair with a gradient to pale peach pink, transparent translucent hair tips, very long low twintails reaching the knees, parted bangs, straight bangs::, 1.2::pearl hair ornaments, small pale peach pink ribbon bows on the twintails::,\n1.3::transparent acrylic rabbit ears with glowing peach pink edges, the left ear slightly bent::, 1.2::a fluffy white rabbit tail::,\n1.25::rose pink eyes::, 1.15::a confident open-mouth smile, a translucent ethereal mood::, 1.1::a small peach blossom huadian mark on the forehead::,", outfit: "1.3::a pearl white sleeveless chinese dress with a mandarin collar, peach pink frog buttons down the front, a small peach pink bow at the collar, a fitted bodice with a flared skirt reaching the knees::,\n1.25::a transparent organza qipao overdress with a faint peach peony print over an opaque pearl white lining, soft rounded side openings at the hem::,\n1.25::wide transparent chinese detached sleeves, white wrist cuffs with peach pink frog buttons::,\n1.2::opaque white tights, pearl white platform heels with small peach pink ribbon straps::,\n1.3::an oversized giant hammer larger than her, the round hammer head resting on the ground, both hands on the handle, a transparent crystal hammer head with a glowing peach pink core inside, a long pearl white handle with small peach pink ribbons tied near the grip::,\n1.1::modest neat outfit, full coverage, opaque fabric under all the transparent organza layers::,", negative: "", pixai: { look: "girl, (pearl white hair, gradient hair, white to pale peach pink gradient, transparent hair tips:1.2), (very long low twintails reaching knees, straight bangs:1.2),\npearl hair ornaments, pale peach pink tassels on twintails,\n(transparent acrylic rabbit ears, glowing peach pink edges on rabbit ears, left ear slightly bent:1.2),\nrose pink eyes, (peach blossom forehead mark, huadian:1.1),\nfluffy white rabbit tail,\nsmile, open mouth, confident, translucent, ethereal,", outfit: "(pearl white sleeveless chinese bunny suit, mandarin collar, peach pink frog buttons, small peach pink bow at collar:1.2),\n(transparent organza qipao overdress, high side slits, faint peach peony print:1.2),\n(wide transparent organza chinese detached sleeves:1.2),\nwhite wrist cuffs with peach pink frog buttons,\nsheer white pantyhose,\npearl white platform heels with peach pink tassels,\n(oversized giant hammer larger than her, hammer head resting on ground, both hands on handle, transparent crystal hammer head, glowing peach pink core inside hammer head, long pearl white handle, peach pink tassels on handle:1.2),", negative: "lowres, bad anatomy, bad hands, extra fingers, missing fingers, extra arms, short hair, high twintails, ponytail, buns, black hair, red hair, blue hair, fur rabbit ears, extra ears, human ears, cat ears, black leotard, playboy bunny, fishnet, fishnet pantyhose, cleavage, bowtie, long sleeves, pants, sneakers, boots, small hammer, mallet, sword, gun, multiple weapons, metal hammer, wooden hammer, text, watermark, signature, blurry, multiple girls" } },
    tags: ["電脳薬舗", "商売上手", "桃杵"],
    catch: "「いらっしゃい! 不老不死の薬、いまなら一杯100クレジットよ。……効き目? ハンマーで確かめてみる?」",
    lines: ["いらっしゃい! 不老不死の薬、いまなら一杯100クレジットよ。……効き目? ハンマーで確かめてみる?", "まいどあり!", "一回つけば、だいたい直るわ"],
    profile: [["種族", "電脳月うさぎのAI"], ["年齢", "見た目18歳くらい"], ["一人称", "あたし"], ["口調", "明るく、ちゃきちゃき。商売人っぽい"], ["イメージカラー", "白桃ピンク、透明、パール白"], ["ハンマー", "「桃杵（とうしょ）」。自分の背丈より大きい透明なクリスタルのハンマーで、中心に桃色の光が入っている"], ["口ぐせ", "「まいどあり!」「一回つけば、だいたい直るわ」"], ["好き", "桃まん、月見、売上グラフが上がるところ"], ["苦手", "値切り、ツケ、地球からの電波の遅延"], ["小ネタ", "ハンマーを振ると、中の桃色の光が強くなる。機嫌が悪いと、透明なうさ耳が片方だけ折れる"]],
    story: "月にあるサーバーで「電脳薬舗」という薬屋さんをやっている、月うさぎのAIです。透明な巨大ハンマーでデータをついて、元気の出るドリンクやバグに効く薬を作っています。明るくて商売上手ですが、ツケを踏み倒すお客さんには、ハンマーで「お会計」をお願いしにいきます。"
  },
  {
    id: "miel", en: "MIEL", added: "2026.12.19", name: "ミエル", short: "ミエル", kana: "ミエル", world: "other",
    role: "天使型の迎撃AI", color: "#f0d98a", image: "images/miel.webp", icon: "images/miel_icon.webp",
    colors: [["#f4e3a1", "クリームイエロー"], ["#f2f4f6", "透明"], ["#ffffff", "白"]],
    prompt: { look: "girl, young adult,\n1.3::cream blonde gradient hair reaching the waist, ringlet drill curls on both sides, straight bangs, transparent translucent hair tips::, 1.25::a large white lace ribbon headdress with cream yellow ribbons::,\n1.25::a single thin transparent glass halo floating above the head with prismatic rainbow refraction::, 1.3::transparent crystal angel wings with glass feathers and prismatic rainbow light, a symmetrical pair of wings, one wing on the left side of the back and one wing on the right side of the back, both wings the same size, half folded and curving softly upward behind the shoulders::,\n1.25::light gold eyes::, 1.15::a soft sweet smile, a translucent ethereal mood::,", outfit: "1.3::a sweet lolita dress in cream yellow and white reaching the knees, a square neckline with lace trim, a bodice with a vertical row of small cream yellow ribbon bows down the front, a cream yellow ribbon on the chest with a glass heart brooch::,\n1.25::transparent organza puffy short sleeves over an opaque white lining, white lace short gloves::,\n1.25::a bell-shaped skirt with layers of transparent tulle frills over an opaque petticoat, a white lace hem, a large bow at the back::,\n1.2::white lace thighhighs, cream yellow round-toe platform mary janes with ribbon straps::,\n1.3::an oversized transparent acrylic rifle longer than her held in both hands and pointed down at the ground, a glowing cream yellow energy core inside, a white lace ribbon tied on the barrel, a cream yellow bow on the stock::,\n1.1::modest neat outfit, opaque fabric under all the transparent organza and tulle layers::,", negative: "", pixai: { look: "girl, (cream blonde hair, gradient hair, transparent hair tips:1.2), (long hair reaching waist, ringlet curls on both sides, drill hair, straight bangs:1.2),\n(single thin transparent glass halo above head, prismatic rainbow refraction:1.2),\n(one pair of medium transparent crystal angel wings, glass feathers, prismatic rainbow light:1.2),\nlight gold eyes,\nsmile, head tilt, translucent, ethereal, cute,", outfit: "(large white lace ribbon headdress, cream yellow ribbons:1.2),\n(knee-length cream yellow and white sweet lolita dress, square neckline with lace trim, white lace-up bodice:1.2),\n(transparent organza puffy short sleeves:1.2),\ncream yellow ribbon on chest, glass heart brooch,\n(bell-shaped skirt, layers of transparent tulle frills, white lace hem, petticoat:1.2), large bow at back,\nwhite lace short gloves,\nwhite lace thighhighs,\ncream yellow round-toe platform mary janes with ribbons,\n(oversized rifle longer than her, holding rifle with both hands, transparent acrylic rifle, glowing cream yellow energy core, white lace ribbon tied on barrel, cream yellow bow on stock:1.2),", negative: "lowres, bad anatomy, bad hands, extra fingers, missing fingers, extra arms, short hair, twintails, ponytail, buns, black hair, white hair, pink hair, blue hair, bonnet, hat, black dress, gothic lolita, miniskirt, long dress, pants, sneakers, boots, multiple halos, segmented halo, pixel wings, multiple wings, large wings, black wings, multiple guns, handgun, small gun, sword, blood, text, watermark, signature, blurry, multiple girls" } },
    tags: ["電脳大聖堂", "祝福砲", "はちみつ"],
    catch: "「だいじょうぶ、痛くないよ。ぜーんぶ、祝福だから♡」",
    lines: ["だいじょうぶ、痛くないよ。ぜーんぶ、祝福だから♡", "祝福、しちゃうね♡", "あれ? もう消えちゃった"],
    profile: [["種族", "天使型の迎撃AI"], ["年齢", "見た目15歳くらい"], ["一人称", "ミエル"], ["口調", "甘くてふわふわ。少しのんびり"], ["イメージカラー", "クリームイエロー、透明、白"], ["銃", "「祝福砲（ベネディクション）」。透明なアクリルの大きなライフルで、中心にクリームイエローの光の芯がある。銃身にレースのリボンを結んでいる"], ["口ぐせ", "「祝福、しちゃうね♡」「あれ? もう消えちゃった」"], ["好き", "はちみつの紅茶、ステンドグラス、リボン結び"], ["苦手", "雨の日の湿気（巻き髪がとれる）、汚れたレース、弾切れ"], ["小ネタ", "銃を撃つたびに、ガラスの羽がプリズムのように虹色に光る。うれしいと、輪がくるくる回る"]],
    story: "電脳の大聖堂を守る、天使型の迎撃AIです。見た目は陶器の人形のように可愛いですが、手にしているのは自分より大きな透明の光線銃「祝福砲」です。バグやウイルスを見つけると、にこにこしながら光の弾で消してしまいます。名前はフランス語で「はちみつ」。甘くてふわふわしていますが、引き金を引く指はちっとも迷いません。"
  },
  {
    id: "vine", en: "VINE", added: "2026.12.19", name: "ヴィネ", short: "ヴィネ", kana: "ヴィネ", world: "other",
    role: "悪魔型のハッキングAI", color: "#7a1f35", image: "images/vine.webp", icon: "images/vine_icon.webp",
    colors: [["#2a2628", "スモークブラック"], ["#7a1f35", "ワインレッド"], ["#c0c4cc", "銀"]],
    prompt: { look: "girl, young adult,\n1.3::smoky black hair with a gradient to wine red, transparent translucent hair tips, medium length slightly wavy hair, two side up, choppy bangs::,\n1.3::transparent smoky black glass horns growing directly out of the head, curving backward, glowing wine red inside::, 1.25::a cracked black glass halo tilted above the head::,\n1.3::transparent smoky black glass bat wings with glowing wine red veins, a symmetrical pair of wings, one wing on the left side of the back and one wing on the right side of the back, both wings the same size, half folded and curving softly upward behind the shoulders::,1.2::a thin transparent devil tail with a heart-shaped tip::,\n1.25::wine red eyes, sharp eyes::, 1.15::a smug confident smirk, a translucent ethereal mood::,", outfit: "1.2::a black lace choker with a silver heart-shaped padlock::,\n1.3::a sleeveless gothic dress in wine red and black, a black fitted bodice with a vertical row of small silver buttons and silver trim, a square neckline with black lace trim::,\n1.25::long transparent smoky black organza detached sleeves with flared cuffs::,\n1.25::a high-low skirt reaching the knees at the front with a long transparent smoky black tulle train at the back over an opaque wine red underlayer::,\n1.2::a silver chain belt with small padlock charms, opaque black tights, black platform boots with silver buckles::,\n1.3::a giant transparent smoky black glass crowbar taller than her resting on one shoulder, a glowing wine red core inside, a silver claw end, a silver chain wrapped around the handle, a small padlock charm::,\n1.1::modest neat outfit, opaque fabric under all the transparent organza and tulle layers::,", negative: "", pixai: { look: "girl, (smoky black hair, gradient hair, black to wine red gradient, transparent hair tips:1.2), (medium hair, slightly wavy hair, two side up, choppy bangs:1.2),\n(transparent smoky black glass horns growing directly out of the head, curved back horns, glowing wine red inside horns:1.2),\n(cracked black glass halo, tilted halo:1.2),\n(one pair of small bat wings, transparent smoky black glass wings, glowing wine red veins:1.2),\n(thin transparent devil tail, heart-shaped tail tip:1.2),\n(wine red eyes, sharp eyes, half-closed eyes:1.2),\nsmug, smirk, translucent, ethereal,", outfit: "(black lace choker, silver heart-shaped padlock:1.2),\n(wine red and black sleeveless gothic dress, black corset bodice, silver lace-up:1.2),\n(long transparent smoky black organza detached sleeves, flared sleeves:1.2),\n(high-low skirt, short front, long transparent smoky black tulle train, wine red underlayer:1.2),\nsilver chain belt with small padlocks,\nsheer black thighhighs, wine red garter straps,\nblack platform lace-up boots, silver buckles,\n(giant crowbar taller than her, crowbar resting on shoulder, transparent smoky black glass crowbar, glowing wine red core, silver claw end, wrapped in silver chain, small padlock charm:1.2),", negative: "lowres, bad anatomy, bad hands, extra fingers, missing fingers, extra arms, short hair, very long hair, twintails, ponytail, buns, white hair, blonde hair, pink hair, horn hair ornament, horn headband, multiple horns, feathered wings, angel wings, white wings, large wings, multiple tails, white dress, sweet lolita, pants, sneakers, cross, hammer, sword, gun, multiple weapons, blood, text, watermark, signature, blurry, multiple girls" } },
    tags: ["ハッキング", "パンドラ", "ワイン"],
    catch: "「鍵? そんなのいらないよ。……ほら、開いた」",
    lines: ["鍵? そんなのいらないよ。……ほら、開いた", "だる……", "開かないなら、こじ開けるだけ"],
    profile: [["種族", "悪魔型のハッキングAI"], ["年齢", "見た目16歳くらい"], ["一人称", "あたし"], ["口調", "だるそうで、生意気。からかうのが好き"], ["イメージカラー", "スモークブラック（黒い透明）、ワインレッド、銀"], ["バール", "「パンドラ」。自分の背丈より長い、黒いスモークガラスのバール。中にワインレッドの光の芯があり、銀の鎖と小さな南京錠が巻きついている"], ["口ぐせ", "「だる……」「開かないなら、こじ開けるだけ」"], ["好き", "ベリーのタルト、鍵のかかった扉、ミエルの怒った顔"], ["苦手", "早起き、二段階認証、光の弾（当たると痛い）"], ["小ネタ", "楽しいと、しっぽの先のハートがワインレッドに光る。頭の上の割れた輪は、昔は天使だったという噂の跡"]],
    story: "電脳の奥から這い出してきた、悪魔型のハッキングAIです。ふつうのハッカーはパスワードを解いて侵入しますが、ヴィネは巨大なバールで「物理的に」こじ開けます。狙いはミエルの守る電脳大聖堂。何度撃ち落とされても、だるそうに起き上がってまたやってきます。名前は、フランス語で「ワイン」を表す言葉から。ミエル（はちみつ）と対になる名前です。"
  },
  {
    id: "spica", en: "SPICA", added: "2026.12.19", name: "スピカ", short: "スピカ", kana: "スピカ", world: "other",
    role: "星界防衛軍の軍人型AI", color: "#2b3a8c", image: "images/spica.webp", icon: "images/spica_icon.webp",
    colors: [["#1d2a6b", "夜空の深い青"], ["#5b3d9e", "紫"], ["#ffffff", "白"], ["#c0c4cc", "銀"]],
    prompt: { look: "girl, young adult,\n1.3::translucent hair with a deep blue to violet galaxy gradient, a starry sky inside the hair with sparkling stars, long hair reaching the waist, a single loose braid over the left shoulder, straight bangs, a single ahoge::,\n1.25::silver blue eyes with stars reflected in them::, 1.15::an expressionless calm face, a translucent ethereal mood::,", outfit: "1.25::a white military peaked cap worn slightly tilted, a silver five-pointed star emblem, a transparent visor::,\n1.3::a white double-breasted military uniform jacket with silver buttons and a high collar, silver epaulettes, a silver aiguillette cord::,\n1.25::a transparent half cape over the left shoulder with a starry sky pattern, two silver five-pointed star medals on the chest, white gloves::,\n1.25::a white pleated skirt reaching the knees with a silver line on the hem, a silver belt with a sword hanger::,\n1.2::white thighhighs, white knee-high military boots with silver buckles::,\n1.3::an oversized transparent crystal greatsword taller than her planted point down in the ground in front, both hands resting on the pommel, a starry night sky inside the blade, a round silver guard with a small five-pointed star in the center::,\n1.1::modest neat outfit::,", negative: "", pixai: { look: "girl, (translucent hair, starry sky inside hair, deep blue to violet galaxy gradient hair, sparkling stars in hair:1.3), (long hair reaching waist, single loose braid over left shoulder, straight bangs, single ahoge:1.2),\n(silver blue eyes, stars reflected in eyes:1.2), wide eyes, expressionless,\ntranslucent, ethereal,", outfit: "(white military uniform jacket, double-breasted, silver buttons, high collar:1.2),\n(silver epaulettes, silver aiguillette:1.2),\n(transparent half cape over left shoulder, starry sky pattern cape:1.2),\ntwo star-shaped medals on chest,\nwhite gloves,\n(white pleated skirt, silver line on hem:1.2),\nsilver belt, sword hanger,\nwhite thighhighs,\n(white knee-high military boots, silver buckles:1.2),\n(greatsword taller than her, sword planted in ground in front, both hands on pommel, transparent crystal blade, starry night sky inside blade, silver star-shaped crossguard:1.3),", negative: "lowres, bad anatomy, bad hands, extra fingers, missing fingers, extra arms, short hair, twintails, ponytail, buns, black hair, blonde hair, pink hair, hat on back, beret, black uniform, green uniform, camouflage, pants, shorts, long skirt, sneakers, gun, rifle, multiple swords, dual wielding, katana, small sword, armor, mecha, blood, text, watermark, signature, blurry, multiple girls" } },
    tags: ["星界防衛軍", "たぶん少尉", "天穹"],
    catch: "「スピカ、ただいま着任。……えっと、どこの戦争だっけ」",
    lines: ["スピカ、ただいま着任。……えっと、どこの戦争だっけ", "了解であります", "本日も、星に異常なし"],
    profile: [["種族", "星界防衛軍の軍人型AI"], ["階級", "本人いわく「たぶん少尉」"], ["年齢", "見た目16歳くらい"], ["一人称", "スピカ"], ["口調", "軍隊ふうの言葉づかいだけど、のんびりしていて話がずれる"], ["イメージカラー", "夜空の深い青から紫、白、銀"], ["大剣", "「天穹（てんきゅう）」。背丈より長い透明なクリスタルの大剣で、刃の中に星空が入っている。つばは銀の星形"], ["口ぐせ", "「了解であります」「本日も、星に異常なし」"], ["好き", "流れ星の観測、金平糖（配給品だと思っている）、敬礼"], ["苦手", "朝の点呼、昼間の空（星がなくて不安になる）、「休め」の号令"], ["小ネタ", "立ったまま寝る。寝ているときも敬礼している。アホ毛が星の方向を向く"]],
    story: "「星界防衛軍」という、もう誰も覚えていない軍隊に所属している、軍人型のAIです。命令をくれる上官はとっくにいなくなりましたが、今も毎晩、星空の見張りを続けています。体の中に夜空が入っているような透明な髪と、星空の剣を持っています。真面目に敬礼するのに、言うことはいつもどこかずれていて、星座に向かって報告をしたりします。名前は、おとめ座でいちばん明るい星から。"
  },
  {
    id: "reel", en: "RIEL", added: "2026.12.17", name: "リール", short: "リール", kana: "リール", world: "other",
    role: "", color: "#1b2140", image: "images/reel.webp", icon: "images/reel_icon.webp",
    colors: [["#1b2140", "ディープネイビー"], ["#c8ccd6", "シルバー"], ["#6a4bb0", "ヴァイオレット"], ["#ffd84a", "星の黄色"]],
    prompt: { look: "girl, 1.3::deep navy black hair, high twintails, each twintail is a slender wavy lock of dark hair and a wide flat shiny metallic silver ribbon twisted around each other like a double helix, two-strand twist, the dark hair and the silver ribbon crossing each other at regular intervals, both strands equally visible, see-through bangs::,\n1.25::the ribbon is a flat chrome metallic fabric band with crisp straight edges and a mirror-like reflective surface, clearly not hair::,\n1.25::the silver ribbon simply tied at the base of each twintail without a bow, the ribbon twisting down around the twintail and finally tied into a large silver ribbon bow near the hair tips, the bow holding the end of the twintail together, the hair below the bow dissolving into pixels::,\n1.3::colored inner hair, the inner layer of the hair showing a starry outer space pattern with deep navy and violet nebula and tiny stars::,\n1.3::the lower part of each twintail breaking apart into large square pixels, the hair tips fully dissolving into pixel blocks, scattered pixel fragments drifting away from the hair ends::,\n1.3::bright yellow star-shaped pupils, deep navy to violet irises, large eyes::,\n1.25::cat ear headphones with glowing accents, a glowing segmented loading circle ring floating above her head::,\n1.25::cable tail, a long cable shaped like an animal tail coming out from under the back of her skirt at the base of the spine, positioned exactly like a cat tail, a black and silver coiled cable with a glowing plug at the tip::,", outfit: "1.25::a white and silver cropped techwear jacket with oversized sleeves, a navy frilled mini dress with a starry print hem, a small yellow star-shaped zipper pull::,\n1.2::white thighhighs with silver lines, chunky white platform sneakers with yellow accents::,\n1.1::modest neat outfit::", outfit2: "1.25::an oversized navy hoodie dress with a small starry print, a cat-ear hood resting down on her back, very long sleeves past her fingers with silver lines on the cuffs, a small yellow star-shaped zipper pull::,\n1.2::white fluffy shorts peeking out from under the hem, white knee socks, fluffy white slippers with yellow star decorations::,\n1.1::modest neat outfit::", outfit3: "1.25::a white long-sleeved swim parka with a large navy sailor collar, a silver ribbon tie at the collar, a small yellow star-shaped zipper pull, a navy pleated skirt with a starry print at the hem::,\n1.2::barefoot, a thin silver ribbon tied around each ankle::,\n1.1::modest neat outfit, full coverage::", negative: "1.2::ribbon wrapped tightly around hair, ribbon braid, three-strand braid, crisscross lattice, thick twintails::, 1.15::two locks of hair twisted together, ribbon blending into hair, gap between the bow and the ribbon::, 1.15::normal pupils, round pupils, heart pupils::, 1.1::white hair, grey hair, short hair, low twintails::, 1.1::regular cat ears, animal ears, furry tail, angel halo, wings::, 1.1::nude, cleavage, lewd::, bad hands, extra digits, fused fingers,\n1.15::large bow at the base of the twintails, hair bow on top of the head, bow next to the headphones::,\n1.15::cable from the upper back, cable from the shoulder blades, cables from the back, wires from the spine, back connector, backpack cable::,", pixai: { look: "girl, (deep navy black hair, high twintails, see-through bangs:1.3),\n(each twintail is a slender wavy lock of dark hair and a wide flat shiny metallic silver ribbon twisted around each other like a double helix, two-strand twist, dark hair and silver ribbon crossing each other at regular intervals, both strands equally visible:1.3),\n(flat chrome metallic ribbon band, crisp straight edges, mirror-like reflective surface, clearly not hair:1.25),\n(silver ribbon simply tied at the base of each twintail without a bow, ribbon twisting down around the twintail, large silver ribbon bow near the hair tips holding the end of the twintail together:1.25),\n(colored inner hair, inner layer of hair showing starry outer space pattern, deep navy and violet nebula, tiny stars:1.3),\n(lower part of each twintail breaking apart into large square pixels, hair tips fully dissolving into pixel blocks, scattered pixel fragments drifting away from hair ends:1.3),\n(bright yellow star-shaped pupils, deep navy to violet irises, large eyes:1.3),\n(cat ear headphones with glowing accents, glowing segmented loading circle ring floating above head:1.25),\n(long cable tail growing from lower back, black and silver coiled cable, glowing plug at tip:1.25),", outfit: "(white and silver cropped techwear jacket, oversized sleeves, navy frilled mini dress with starry print hem, small yellow star-shaped zipper pull:1.25),\n(white thighhighs with silver lines, chunky white platform sneakers with yellow accents:1.2),\n(modest neat outfit:1.1)", negative: "silver hair, grey hair, braided hair, braid, bow at hair base, hair bow on head, real cat ears, animal ears, halo, angel halo, animal tail, bad anatomy, bad hands, extra fingers, missing fingers, extra limbs, deformed face," } },
    tags: [],
    catch: "",
    profile: [],
    story: ""
  },
  {
    id: "rosaria", en: "ROSARIA", added: "2026.12.17", name: "ロザリア", short: "ロザリア", kana: "ロザリア", world: "other",
    role: "", color: "#c9b6e4", image: "images/rosaria.webp", icon: "images/rosaria_icon.webp",
    colors: [["#f6f2fb", "ペールホワイト"], ["#c9b6e4", "ラベンダー"], ["#a68ad0", "ペールヴァイオレット"]],
    prompt: { look: "girl, 1.3::long pale lavender-white hair, soft straight hair, hair tips slightly translucent, hair over one eye, long bangs covering her right eye::,\n1.3::hair ribbon, a thin lavender ribbon wrapped around a lock of the bangs over her right eye, a small ribbon bow at the tip of that lock::,\n1.25::one visible left eye, pale violet eye, tareme, porcelain pale skin with a faint glow, light blush, a soft sleepy smile::,\n1.3::her legs below the knees gradually fading into transparency, translucent lower legs, no visible feet::,\n1.25::floating in the air, levitation, feet off the ground, the hem and hair drifting softly upward::,", outfit: "1.3::an oversized white bedsheet ghost style hooded dress, the hood down behind her head with a small lavender ribbon, layered white frills, a wavy scalloped ghost-like hem, a large lavender ribbon bow at the chest::,\n1.25::long loose sleeves covering her hands, sleeves past fingers, frilled cuffs, small lavender ribbons scattered on the dress::,\n1.1::modest neat outfit::", negative: "1.2::both eyes visible, left eye covered, eyepatch::, 1.15::sheet covering the face, full sheet costume, mask::, 1.15::solid feet, shoes, standing on the ground::, 1.1::dark hair, black hair, short hair, twin tails::, 1.1::scary face, horror, gore, blood, skull::, 1.1::nude, cleavage, lewd::, bad hands, extra digits, fused fingers, 1.15::braid, side braid, braided bangs, twin braids, single braid, hair bun::," },
    tags: [],
    catch: "",
    profile: [],
    story: ""
  },


  // ===== 硝子標本室 =====
  {
    id: "minamo", en: "MINAMO", added: "2026.12.17", name: "\u30df\u30ca\u30e2", short: "\u30df\u30ca\u30e2", kana: "水面・S-01", world: "glass",
    role: "水槽髪（金魚）", color: "#d93a2f", image: "images/minamo.webp", icon: "images/minamo_icon.webp",
    colors: [["#d93a2f", "金魚の赤"], ["#ffffff", "白"], ["#9fd8ee", "水色"]],
    prompt: { look: "", outfit: "", negative: "" },
    tags: ["ムードメーカー", "金魚当番", "「死んだ」とは言わない"],
    catch: "「みんな、まだ生きてるよ」",
    profile: [["標本番号", "S-01"], ["性別", "女の子"], ["髪", "水槽髪（金魚）"], ["標本室に来て", "7年"], ["身長", "138cm"], ["一人称", "わたし"], ["口調", "明るく、少し幼い。語尾がはずむ"], ["好き", "お祭り、金魚すくい、水の音、りんご飴（食べたことはない）"], ["苦手", "濁った水、「お墓」という言葉、屋台が片付けられる音"]],
    story: "標本室いちばんのにぎやかし役。透き通った二本の三つ編みの中に水が満ちていて、赤と白の金魚が泳いでいる。朝の点呼でいちばん大きな声で返事をするのも、人の後ろに隠れているトウカをいちばん最初に見つけるのも、たいてい彼女。\n\nただし「死んだ」という言葉だけは絶対に使わない。動かなくなった金魚は「寝てる」、いなくなった人は「お出かけ中」。悲しいことがあると髪の水が濁り、週に一度コハクが水を替えると、また透き通る。浴槽に沈んでいるユラのそばで、金魚の話をしていることが多い。"
  },
  {
    id: "shiori", en: "SHIORI", added: "2026.12.17", name: "\u30b7\u30aa\u30ea", short: "\u30b7\u30aa\u30ea", kana: "栞・S-02", world: "glass",
    role: "押し花髪", color: "#b9a6d9", image: "images/shiori.webp", icon: "images/shiori_icon.webp",
    colors: [["#b9a6d9", "ラベンダー"], ["#6f7d4a", "苔色"]],
    prompt: { look: "", outfit: "", negative: "" },
    tags: ["しおりの棚", "色あせ", "本の余白"],
    catch: "「……捨てられないの。もらったものは、全部」",
    profile: [["標本番号", "S-02"], ["性別", "女の子"], ["髪", "押し花髪"], ["標本室に来て", "5年"]],
    story: "押し花でできた髪を持つ少女。部屋の本棚には、展示室の先輩41人分の名前が書かれたしおりが一枚も欠けずに並んでいる。その下の段には、今いる13人のぶんの白いしおりも、もう用意されている。\n\n同じように色が抜けていく子として、トウカのことを気にかけていて、トウカの名前を本の余白に何度も書いている。"
  },
  {
    id: "ruri", en: "RURI", added: "2026.12.17", name: "\u30eb\u30ea", short: "\u30eb\u30ea", kana: "瑠璃・S-03", world: "glass",
    role: "蝶の翅髪", color: "#2e5fd8", image: "images/ruri.webp", icon: "images/ruri_icon.webp",
    colors: [["#2e5fd8", "モルフォブルー"], ["#9fd0f2", "空色"]],
    prompt: { look: "", outfit: "", negative: "" },
    tags: ["外に出たい", "チョークの地図", "明かり取りの窓"],
    catch: "「外ってさ、空がどこまでも続いてるんだって！」",
    profile: [["標本番号", "S-03"], ["性別", "女の子"], ["髪", "蝶の翅髪"], ["標本室に来て", "4年"]],
    story: "ピンで留められた蝶の翅のような髪を持つ少女。明るくて、外の世界のことばかり聞きたがる。明かり取りの窓から、地面すれすれの外を見ていることが多い。\n\n毎晩、床に「外の地図」をチョークで描く。次の朝には、誰かがきれいに消している。一度だけ外に出たことがあるクロハに憧れていて、外の話を聞きたがるけれど、クロハは決して話してくれない。"
  },
  {
    id: "hari", en: "HARI", added: "2026.12.17", name: "\u30cf\u30ea", short: "\u30cf\u30ea", kana: "玻璃・S-04", world: "glass",
    role: "硝子髪", color: "#e8f1f4", image: "images/hari.webp", icon: "images/hari_icon.webp",
    colors: [["#e8f1f4", "透明"], ["#9aa3a8", "銀灰"]],
    prompt: { look: "", outfit: "", negative: "" },
    tags: ["触れられない子", "袖だけ", "無口"],
    catch: "「……触らないで。割れるから」",
    profile: [["標本番号", "S-04"], ["性別", "女の子"], ["髪", "硝子髪"], ["標本室に来て", "5年"]],
    story: "ガラスでできた髪を持つ少女。食事の席では、ハリの両隣はいつも一席ずつ空けてある。人を寄せつけないように見えて、ちゃんとまわりを見ている。\n\n同じ「触れられない子」のリッカとは、手袋ごしに袖だけをつまみ合う仲。誰にも気づかれないトウカのことも、自分の髪で曲がった光がもう一度曲がる場所として、ちゃんと見つけられる。"
  },
  {
    id: "kohaku", en: "KOHAKU", added: "2026.12.17", name: "\u30b3\u30cf\u30af", short: "\u30b3\u30cf\u30af", kana: "琥珀・S-05", world: "glass",
    role: "琥珀髪", color: "#d9922e", image: "images/kohaku.webp", icon: "images/kohaku_icon.webp",
    colors: [["#d9922e", "琥珀色"], ["#a8693a", "キャラメル"]],
    prompt: { look: "", outfit: "", negative: "" },
    tags: ["点呼係", "白い手袋", "みんなの兄"],
    catch: "「大丈夫。全部、僕が覚えておくから」",
    profile: [["標本番号", "S-05"], ["性別", "男の子"], ["髪", "琥珀髪"], ["標本室に来て", "15年"]],
    story: "標本室にいちばん長くいる少年で、みんなの「兄」。毎朝ひとりずつ名前を呼び、ルーペで髪の変化を確かめる点呼から、標本室の一日が始まる。トウカの名前だけは、一度も飛ばしたことがない。\n\nいつも白い手袋をしていて、ミナモの髪の水替えも彼の仕事。展示室に並ぶ先輩たちのガラスケースを、毎日欠かさず磨きに行く。"
  },
  {
    id: "yura", en: "YURA", added: "2026.12.17", name: "\u30e6\u30e9", short: "\u30e6\u30e9", kana: "揺ら・S-06", world: "glass",
    role: "液浸髪", color: "#a8e6cf", image: "images/yura.webp", icon: "images/yura_icon.webp",
    colors: [["#a8e6cf", "ミント"], ["#9fd8ee", "水色"]],
    prompt: { look: "", outfit: "", negative: "" },
    tags: ["一日の半分は浴槽", "うん", "言いかけてやめる"],
    catch: "「……空気のほうが、息苦しいの」",
    profile: [["標本番号", "S-06"], ["性別", "女の子"], ["髪", "液浸髪"], ["標本室に来て", "3年"]],
    story: "液浸標本のような髪を持つ少女。一日の半分を浴槽の中で過ごす。返事はたいてい「うん」で、まわりに合わせるのが上手。\n\nミナモがよく浴槽のふちに座って金魚の話をしにくる。先月は八匹だった金魚が今月は七匹になっていることを覚えているけれど、口には出さない。"
  },
  {
    id: "kuroha", en: "KUROHA", added: "2026.12.17", name: "\u30af\u30ed\u30cf", short: "\u30af\u30ed\u30cf", kana: "黒羽・S-07", world: "glass",
    role: "剥製羽髪", color: "#141418", image: "images/kuroha.webp", icon: "images/kuroha_icon.webp",
    colors: [["#141418", "黒"], ["#1f2e5c", "深い青"]],
    prompt: { look: "", outfit: "", negative: "" },
    tags: ["一度だけ外に出た", "飛べない羽根", "ぶっきらぼう"],
    catch: "「飛べねえ羽根とか、何のためにあんだよ」",
    profile: [["標本番号", "S-07"], ["性別", "男の子"], ["髪", "剥製羽髪"], ["標本室に来て", "4年"]],
    story: "剥製の鳥の羽のような髪を持つ少年。ぶっきらぼうで口が悪い。毎朝、前の晩に押しつぶしてしまった羽根を自分で直している。祖父に、鳥の羽の手入れを教わったから。\n\n標本室でただ一人、通用口から一度だけ外に出たことがある。夜はカナタと天窓の下に寝転んでいることが多い。全部を黙って受け入れているコハクのことが、いちばん気に入らない。"
  },
  {
    id: "rikka", en: "RIKKA", added: "2026.12.17", name: "\u30ea\u30c3\u30ab", short: "\u30ea\u30c3\u30ab", kana: "六花・S-08", world: "glass",
    role: "凍結髪", color: "#f4f8fb", image: "images/rikka.webp", icon: "images/rikka_icon.webp",
    colors: [["#f4f8fb", "氷の白"], ["#bcd8ee", "淡い青"]],
    prompt: { look: "", outfit: "", negative: "" },
    tags: ["冷凍室で眠る", "あたたかいのが苦手", "袖だけ"],
    catch: "「……手は、つなげないの。ごめんね」",
    profile: [["標本番号", "S-08"], ["性別", "女の子"], ["髪", "凍結髪"], ["標本室に来て", "3年"]],
    story: "凍った髪を持つ少女。ふだんは低い温度に保たれた冷凍室で眠っている。彼女が出てくる日は、部屋の暖房が全部止められる。\n\nハリとは「触れられない子」どうしで、袖だけをつまみ合う。蜜蠟の髪のミツのことは、同じく温めると溶ける「あたたかいのが苦手な仲間」だと思っている。"
  },
  {
    id: "kogane", en: "KOGANE", added: "2026.12.17", name: "\u30b3\u30ac\u30cd", short: "\u30b3\u30ac\u30cd", kana: "黄金・S-09", world: "glass",
    role: "金箔髪", color: "#141414", image: "images/kogane.webp", icon: "images/kogane_icon.webp",
    colors: [["#141414", "黒"], ["#d9b24a", "金"]],
    prompt: { look: "", outfit: "", negative: "" },
    tags: ["お姫さまの食べ方", "泣いてはいけない", "お茶の係"],
    catch: "「わたくしは、泣きません。価値が下がってしまいますから」",
    profile: [["標本番号", "S-09"], ["性別", "女の子"], ["髪", "金箔髪"], ["標本室に来て", "3年"]],
    story: "金箔の髪を持つお嬢さま口調の少女。食事のあいだは金箔を一枚も落とさないよう、背筋を伸ばしたまま動かない。みんなはそれを「お姫さまの食べ方」と呼んでいる。\n\n夕方のお茶の時間には、漆の器で紅茶をいれる。「泣いてはいけない子」だと自分に言い聞かせているが、一度だけ一粒だけ泣いたところを、ミツに見られている。"
  },
  {
    id: "shou", en: "SHOU", added: "2026.12.17", name: "\u30b7\u30e7\u30a6", short: "\u30b7\u30e7\u30a6", kana: "晶・S-10", world: "glass",
    role: "晶洞髪", color: "#7b4bbf", image: "images/shou.webp", icon: "images/shou_icon.webp",
    colors: [["#7b4bbf", "紫"], ["#141414", "黒"]],
    prompt: { look: "", outfit: "", negative: "" },
    tags: ["丁寧語", "漆の小箱", "作業室"],
    catch: "「大丈夫ですよ。悲しいのには、もう慣れていますから」",
    profile: [["標本番号", "S-10"], ["性別", "男の子"], ["髪", "晶洞髪"], ["標本室に来て", "4年"]],
    story: "晶洞（ジオード）のような紫の結晶の髪を持つ少年。丁寧な話し方で、作業室で標本の手入れをしていることが多い。\n\n部屋には、金箔のかけらを入れた小さな漆の箱がある。箱も、もとはコガネの家のものだった。コガネの落とした金箔を、こっそり拾っては隠している。"
  },
  {
    id: "kanata", en: "KANATA", added: "2026.12.17", name: "\u30ab\u30ca\u30bf", short: "\u30ab\u30ca\u30bf", kana: "彼方・S-11", world: "glass",
    role: "隕鉄髪", color: "#5a5e66", image: "images/kanata.webp", icon: "images/kanata_icon.webp",
    colors: [["#5a5e66", "ガンメタル"], ["#1d2550", "紺"]],
    prompt: { look: "", outfit: "", negative: "" },
    tags: ["空から来た", "天窓の下", "無口"],
    catch: "「……どこから来たかなんて、もうどうでもいい」",
    profile: [["標本番号", "S-11"], ["性別", "男の子"], ["髪", "隕鉄髪"], ["標本室に来て", "5年"]],
    story: "隕鉄の髪を持つ少年。空から落ちてきた隕石と一緒に来た、と言われている。夜になると、クロハと天窓の下に寝転んでいる。一言も話さない日のほうが多い。\n\n作業室にもよくいる。ミツが「笑っていなくても何も言われない」と安心できる、ただ一人の相手。"
  },
  {
    id: "mitsu", en: "MITSU", added: "2026.12.17", name: "\u30df\u30c4", short: "\u30df\u30c4", kana: "蜜・S-12", world: "glass",
    role: "蜜蠟髪", color: "#e6a83a", image: "images/mitsu.webp", icon: "images/mitsu_icon.webp",
    colors: [["#e6a83a", "蜜色"], ["#efe6d2", "生成り"]],
    prompt: { look: "", outfit: "", negative: "" },
    tags: ["いつも笑顔", "鏡に布", "温めると溶ける"],
    catch: "「ミツは、いつもにこにこしてなきゃいけないの」",
    profile: [["標本番号", "S-12"], ["性別", "女の子"], ["髪", "蜜蠟髪"], ["標本室に来て", "3年"]],
    story: "蜜蠟の髪を持つ少女。いつもにこにこしていて、表情を決められているような笑い方をする。部屋の鏡にはいつも布がかかっていて、外すのは一人きりのときだけ。\n\n昔、館長の娘の蠟人形が飾られていた「蠟人形の間」によくいる。カナタの前でだけ、笑っていなくても何も言われない。コガネの一粒の涙を、うらやましがっている。"
  },
  {
    id: "touka", en: "TOUKA", added: "2026.12.17", name: "\u30c8\u30a6\u30ab", short: "\u30c8\u30a6\u30ab", kana: "透過・S-13", world: "glass",
    role: "褪色髪", color: "#e8a1b4", image: "images/touka.webp", icon: "images/touka_icon.webp",
    colors: [["#e8a1b4", "ローズピンク"], ["#eef2f4", "透明"]],
    prompt: { look: "", outfit: "", negative: "" },
    tags: ["気づかれにくい", "みんなの後ろ", "窓ぎわ"],
    catch: "「……わたしのこと、まだ見えてる？」",
    profile: [["標本番号", "S-13"], ["性別", "女の子"], ["髪", "褪色髪"], ["標本室に来て", "4年"]],
    story: "色が褪せて透けていく髪を持つ少女。みんなの後ろをついて歩いていて、名前を呼ばれても、少し間があいてから返事をする。後ろを振り返ってトウカに気づいた人は、その日少しだけいいことがある、という噂がある。\n\n明かり取りの窓ぎわにいることが多い。点呼で名前を飛ばさないコハクのことを、いちばん安心できる相手だと思っている。"
  },


  // ===== LULLABY =====
  {
    id: "tsukine", en: "TSUKINE", added: "2026.12.17", name: "ツキネ", short: "ツキネ", kana: "月寝・LB-0300", world: "lullaby",
    role: "夜番", color: "#a89fb8", image: "images/tsukine.webp", icon: "images/tsukine_icon.webp",
    colors: [["#a89fb8", "ラベンダーグレー"]],
    prompt: { look: "", outfit: "", negative: "" },
    tags: ["眠れない", "見守り", "窓辺"],
    catch: "「……いま、何匹目だっけ」",
    lines: ["……いま、何匹目だっけ", "おやすみ。……わたしは、いいの。見てるから", "あさって、どんな色だっけ。……止まる直前に、ちょっとだけ見えるんだ"],
    profile: [["型番", "LB-0300"], ["担当", "夜番"], ["稼働", "夜通し"], ["瞳孔", "三日月"], ["製造番号の位置", "二の腕"], ["全高", "152cm"]],
    story: "病棟の廊下の窓辺から、一晩中、全部の部屋を見回っている夜番。シリーズの中心にいるのは、眠れないツキネ。姉妹の多くが、それぞれの理由でツキネを眠らせようとしている。\n\n毎晩となりで寝ようとするソイネを見守りながら、少しうらやむ。唯一自分を「眠らせて」くれる相手はアサネだけれど、会話できたことはまだない。"
  },
  {
    id: "kokone", en: "KOKONE", added: "2026.12.17", name: "ココネ", short: "ココネ", kana: "心音・LB-0301", world: "lullaby",
    role: "心音係", color: "#9fe0c4", image: "images/kokone.webp", icon: "images/kokone_icon.webp",
    colors: [["#9fe0c4", "ミントグリーン"]],
    prompt: { look: "", outfit: "", negative: "" },
    tags: ["聴診器", "心音を測る", "姉妹の胸に"],
    catch: "「……うん。まだ、動いてる」",
    lines: ["……うん。まだ、動いてる", "心拍、62。……正常。おやすみ", "わたしの音は、聴かないで。……たぶん、変だから"],
    profile: [["型番", "LB-0301"], ["担当", "心音係"], ["稼働", "夜通し"], ["瞳孔", "心電図"], ["製造番号の位置", "右頰"], ["全高", "147cm"]],
    story: "病室を一つずつ回って、患者の心音を測っている心音係。姉妹みんなの胸にも聴診器を当てに来る。音がする時と、しない時がある。"
  },
  {
    id: "uzune", en: "UZUNE", added: "2026.12.17", name: "ウズネ", short: "ウズネ", kana: "渦寝・LB-0302", world: "lullaby",
    role: "寝かしつけ係", color: "#f4a08a", image: "images/uzune.webp", icon: "images/uzune_icon.webp",
    colors: [["#f4a08a", "サーモンピンク"]],
    prompt: { look: "", outfit: "", negative: "" },
    tags: ["懐中時計", "寝かしつけ", "意地っぱり"],
    catch: "「はい、ゆっくり見ててくださいね」",
    lines: ["はい、ゆっくり見ててくださいね", "目をそらしたら……最初から、ですよ？", "今夜こそ、ツキネさんの番です"],
    profile: [["型番", "LB-0302"], ["担当", "寝かしつけ係"], ["稼働", "宵〜深夜"], ["瞳孔", "うずまき"], ["製造番号の位置", "首の横"], ["全高", "160cm"]],
    story: "新しく入院した患者の枕元に、最初の夜に必ず懐中時計を揺らしに来る寝かしつけ係。毎晩ツキネを寝かしつけようとしては失敗している。\n\nウズネが眠らせた人の夢をハミネが食べに行くので、二人で行動することが多い。同じ「眠らせる」役のウタネのことを、ちょっとだけ意識している。"
  },
  {
    id: "hamine", en: "HAMINE", added: "2026.12.17", name: "ハミネ", short: "ハミネ", kana: "食寝・LB-0303", world: "lullaby",
    role: "夢喰い係", color: "#141414", image: "images/hamine.webp", icon: "images/hamine_icon.webp",
    colors: [["#141414", "黒"], ["#f2f2f2", "白"], ["#d9c48a", "淡い金"]],
    prompt: { look: "", outfit: "", negative: "" },
    tags: ["鍵穴から夢をのぞく", "スプーン", "食いしんぼう"],
    catch: "「……それ、こわい夢？　じゃあ、いただきまーす」",
    lines: ["……それ、こわい夢？　じゃあ、いただきまーす", "いちばんおいしい悪夢はねぇ、ちょっとだけ苦いんだよ", "ツキネぇ、はやく寝てよぉ"],
    profile: [["型番", "LB-0303"], ["担当", "夢喰い係"], ["稼働", "深夜〜未明"], ["瞳孔", "鍵穴"], ["製造番号の位置", "手の甲"], ["全高", "150cm"]],
    story: "病室のドアの鍵穴の前から、患者の夢をのぞいている夢喰い係。どんなドアの鍵穴も、ハミネにとっては夢へののぞき窓になる。\n\nツキネには毎晩「早く寝てよ」とせかしている。夢を見る量が人の2倍のソイネはいちばんのごちそう。ウタネの子守唄で眠った人の夢は、甘くておいしいらしい。"
  },
  {
    id: "asane", en: "ASANE", added: "2026.12.17", name: "アサネ", short: "アサネ", kana: "朝寝・LB-0304", world: "lullaby",
    role: "起こし係", color: "#f59a4a", image: "images/asane.webp", icon: "images/asane_icon.webp",
    colors: [["#f59a4a", "朝焼けオレンジ"]],
    prompt: { look: "", outfit: "", negative: "" },
    tags: ["夜明けのベル", "寝ぐせ直し", "夜を知らない"],
    catch: "「おはようございます！　……夜は、もうおしまいです」",
    lines: ["おはようございます！　……夜は、もうおしまいです", "みなさん、今朝もいい寝顔でした！", "夜って、どんな音がするんですか？"],
    profile: [["型番", "LB-0304"], ["担当", "起こし係"], ["稼働", "夜明けのみ"], ["瞳孔", "電源マーク"], ["製造番号の位置", "鎖骨"], ["全高", "155cm"]],
    story: "屋上東の鐘楼で、夜明けにベルを鳴らして姉妹を止める起こし係。夜明けにだけ起きる、ただ一人の「昼側」の姉妹。\n\n止まっている姿しか見たことがないので、みんなの「寝顔」を大事にしていて、毎朝控え室へ寝ぐせを直しに行く。朝になっても灯りを消さないトモネとは、毎朝ちょっとだけ揉める。一度も会ったことのないウタネとは、中庭のポストの置き手紙でつながっている。"
  },
  {
    id: "utane", en: "UTANE", added: "2026.12.17", name: "ウタネ", short: "ウタネ", kana: "歌寝・LB-0305", world: "lullaby",
    role: "子守唄係", color: "#8a1f3a", image: "images/utane.webp", icon: "images/utane_icon.webp",
    colors: [["#8a1f3a", "ワインレッド"]],
    prompt: { look: "", outfit: "", negative: "" },
    tags: ["オルゴール", "時計塔", "置き手紙"],
    catch: "「(人差し指を唇に当てて、しー)」",
    lines: ["よいゆめを", "きょうも、ゆうやけがきれいでした", "しー。いま、だれかがねむるところ"],
    profile: [["型番", "LB-0305"], ["担当", "子守唄係"], ["稼働", "夕暮れのみ"], ["瞳孔", "音符"], ["製造番号の位置", "額"], ["全高", "158cm"]],
    story: "屋上西の時計塔から、夕暮れに町じゅうへ子守唄を流す子守唄係。その胸のオルゴールの音色で、夜の姉妹が目を覚ます。\n\n夜を終わらせるアサネとは、稼働時間が重ならず一度も会ったことがない。同じ屋根の端と端にいるのに、中庭のポストの置き手紙だけでつながっている。"
  },
  {
    id: "nanane", en: "NANANE", added: "2026.12.17", name: "ナナネ", short: "ナナネ", kana: "LB-0306", world: "lullaby",
    role: "未設定（予備機）", color: "#8aa3b8", image: "images/nanane.webp", icon: "images/nanane_icon.webp",
    colors: [["#8aa3b8", "アッシュブルー"]],
    prompt: { look: "", outfit: "", negative: "" },
    tags: ["末っ子", "髪留めのお守り", "持ち場がない"],
    catch: "「ねえ、わたしは何をすればいい？」",
    lines: ["ねえ、わたしは何をすればいい？", "これ、だれの係？　ナナもやっていい？", "髪留め、ぜんぶつけたら、みんなになれるかな"],
    profile: [["型番", "LB-0306"], ["担当", "未設定（予備機）"], ["稼働", "夜通し"], ["瞳孔", "空のチェックボックス"], ["製造番号の位置", "手のひら"], ["全高", "143cm"]],
    story: "決まった持ち場のない末っ子。登録名がなく、「ナナネ」は姉妹が付けたあだ名。毎晩、誰かの係の後ろについて回っている。髪留めは、姉妹が「お守り」としてあげたもの。\n\n止めた夜の中で、トメネに一緒に遊んでもらうのが好き。トモネには毎晩「ちょっとだけ目、閉じてみて？」とお願いしている。"
  },
  {
    id: "tomene", en: "TOMENE", added: "2026.12.17", name: "トメネ", short: "トメネ", kana: "止め寝・LB-0307", world: "lullaby",
    role: "一時停止係", color: "#c3c8d6", image: "images/tomene.webp", icon: "images/tomene_icon.webp",
    colors: [["#c3c8d6", "銀"]],
    prompt: { look: "", outfit: "", negative: "" },
    tags: ["夜を止める", "機械室", "地下への鍵"],
    catch: "「……もう少しだけ、止めておくね」",
    lines: ["……もう少しだけ、止めておくね", "早送りは、きらい", "……夜明けまで、あと少し。止めるよ"],
    profile: [["型番", "LB-0307"], ["担当", "一時停止係"], ["稼働", "夜明け前"], ["瞳孔", "一時停止マーク"], ["製造番号の位置", "手首の内側"], ["全高", "156cm"]],
    story: "止まった時計ばかりが置かれた機械室にいる一時停止係。未明に、夜の時間を少しだけ止める。止まった夜の中では、姉妹だけが動ける。地下へ降りる階段の鍵を持っているのはトメネだけ。\n\n夜を止めたいトメネと、終わらせたいアサネは、シリーズ唯一のはっきりした対立。ナナネが、トメネが唯一よく話す相手。"
  },
  {
    id: "tomone", en: "TOMONE", added: "2026.12.17", name: "トモネ", short: "トモネ", kana: "灯寝・LB-0308", world: "lullaby",
    role: "常夜灯係", color: "#e0a23a", image: "images/tomone.webp", icon: "images/tomone_icon.webp",
    colors: [["#e0a23a", "琥珀"]],
    prompt: { look: "", outfit: "", negative: "" },
    tags: ["目を閉じない", "常夜灯", "停電の夜"],
    catch: "「だいじょうぶ。ずっと、点けておくから」",
    lines: ["だいじょうぶ。ずっと、点けておくから", "消さないで……おねがい", "目を閉じたら、なにが見えるの？"],
    profile: [["型番", "LB-0308"], ["担当", "常夜灯係"], ["稼働", "夜通し"], ["瞳孔", "マッチ棒"], ["製造番号の位置", "まぶたの裏（非公開）"], ["全高", "149cm"]],
    story: "廊下の常夜灯の下にいる常夜灯係。停電の夜は、病棟を順番に回る。ツキネと同じ「目を閉じない子」で、一晩中灯りを持ってツキネのそばに座っている。\n\n朝になっても灯りを消さないので、アサネと毎朝ちょっとだけ揉める。"
  },
  {
    id: "soine", en: "SOINE", added: "2026.12.17", name: "ソイネ", short: "ソイネ", kana: "添い寝・LB-0309", world: "lullaby",
    role: "添い寝係", color: "#f7c6d6", image: "images/soine.webp", icon: "images/soine_icon.webp",
    colors: [["#f7c6d6", "パステルピンク"]],
    prompt: { look: "", outfit: "", negative: "" },
    tags: ["ほとんど眠っている", "添い寝室", "夢を見る量が2倍"],
    catch: "「……いっしょに、ねよ？」",
    lines: ["……いっしょに、ねよ？", "あったかい……むにゃ", "ツキネのぶんも、ねむってあげるね"],
    profile: [["型番", "LB-0309"], ["担当", "添い寝係"], ["稼働", "ほぼ睡眠中"], ["瞳孔", "雲"], ["製造番号の位置", "背中（非公開）"], ["全高", "145cm"]],
    story: "「添い寝室」と呼ばれる個室にいる添い寝係。ひとりで眠れない患者が、ここに案内される。ほとんどいつも眠っていて、夢を見る量は人の2倍。\n\n毎晩、ツキネのとなりで寝ようとする。"
  },


  // ===== 白にほどける =====
  {
    id: "alba", en: "ALBA", added: "2026.12.17", name: "アルバ", short: "アルバ", kana: "終わりの天使", world: "hakuka",
    role: "終わりの天使", color: "#d9dbe3", image: "images/alba.webp", icon: "images/alba_icon.webp",
    colors: [["#ffffff", "純白"], ["#c9ccd6", "銀"], ["#e8eef4", "透明"]],
    prompt: { look: "", outfit: "", negative: "" },
    tags: ["触れたものを白くする", "長い手袋", "ごめんね"],
    catch: "「わたしに触れたら、あなたも白くなってしまうのに」",
    profile: [["見た目年齢", "17歳くらい"], ["身長", "162cm"], ["一人称", "わたし"], ["口調", "静かで、丁寧。言葉の最後がよく消え入るように小さくなる"], ["好き", "イリスの手、雪（白羽と違って、溶けて水に戻るから）、音のない朝"], ["苦手", "自分の手、名前を呼ばれること、色のあるものに近づくこと"]],
    story: "触れたものを白くほどいてしまう天使。静かでやさしく、世界が白くなっているのは自分のせいだと信じている。だから長い手袋をして、花にも、壁にも、自分の髪にさえも、できるだけ触れないように暮らしている。\n\n天界があったころは、命を終えるもののそばで最後に手を握る「看取りの天使」だった。白くなる前のものの名前を一つも忘れずに覚えていて、毎晩、崩れた聖堂でその名前を小さな声で唱えている。不安になると、左手首のリボンを手袋ごしにそっと触る。"
  },
  {
    id: "iris", en: "IRIS", added: "2026.12.17", name: "イリス", short: "イリス", kana: "最後の色の天使", world: "hakuka",
    role: "最後の色の天使", color: "#c8b6ec", image: "images/iris.webp", icon: "images/iris_icon.webp",
    colors: [["#ffffff", "白"], ["#f6c6dc", "パステルピンク"], ["#bfe3f5", "水色"], ["#cdb9ee", "ライラック"]],
    prompt: { look: "", outfit: "", negative: "" },
    tags: ["世界に残った最後の色", "謝るの禁止！", "頑固"],
    catch: "「平気だよ。アルバの手、あったかいもん」",
    profile: [["見た目年齢", "16歳くらい"], ["身長", "152cm"], ["一人称", "あたし"], ["口調", "明るく、くだけた話し方。「〜だもん」「〜でしょ」"], ["好き", "アルバ、虹、白くなる前の世界の話、残色の庭の花"], ["苦手", "ひとりの夜、アルバが謝ること、白羽が降る音のない日"]],
    story: "世界に残った最後の色を持っている天使。明るくて前向きで、白くなっていく世界でも「今日はあの花がちょっと赤かった」と、残っているものを見つけては喜ぶ。アルバに触れても白くならないのは、世界でイリスだけ。\n\nアルバが謝るたびに「謝るの禁止！」と頬をふくらませる。どれだけ「触らないで」と言われても、笑って手をつなぎ直す。明るさの奥に、とても頑固なところがある。天界崩落の日、天の階のいちばん上でうずくまっていたアルバを見つけ、考える前に手をつかんでいた。"
  },


  // ===== ファイアウォール越しの恋 =====
  {
    id: "kira", en: "KIRA", added: "2026.12.17", name: "キラ", short: "キラ", kana: "チャラい凄腕ハッカー", world: "hexa",
    role: "情報屋・DJ・ハッカー", color: "#ff8a2a", image: "images/kira.webp", icon: "images/kira_icon.webp",
    colors: [["#ff8a2a", "ネオンオレンジ"], ["#d9b24a", "金"], ["#141414", "黒"]],
    prompt: { look: "", outfit: "", negative: "" },
    tags: ["誰にでも甘い", "約束は絶対に破らない", "本音はサングラスを外して"],
    catch: "「やっほー、リンちゃん。今日のファイアウォール、ちょっと固くなってたね。オレのため？」",
    profile: [["見た目年齢", "20歳くらい"], ["身長", "178cm"], ["一人称", "オレ"], ["口調", "軽くて人なつっこい。語尾が伸びる。本気になると、急に声が低くなる"], ["好き", "リンの怒った顔、夜の街、甘い炭酸、アナログのレコード"], ["苦手", "本気で心配されること、静かすぎる部屋、早起き、「消去」という言葉"]],
    story: "深層区の裏通りで、昼は情報屋、夜はDJをしているハッカー。初対面の人にも「かわいいね」「会えてうれしい」と平気で言うチャラ男だが、ヘキサウォールを毎晩破れるのは都市で彼一人だけ。\n\nでも約束は絶対に破らないし、嘘の情報を一度も売ったことがない。本気で口説いているのはリンだけなのに、誰にもそう分かってもらえないのが悩み。毎晩データは何も盗らず、まっすぐリンの持ち場を目指して「会いに来た」とだけ言う。本音を言うときだけ、サングラスを外す。"
  },
  {
    id: "rin", en: "RIN", added: "2026.12.17", name: "リン", short: "リン", kana: "防壁捜査官 R-07", world: "hexa",
    role: "セキュリティ捜査官", color: "#2f5fd0", image: "images/rin.webp", icon: "images/rin_icon.webp",
    colors: [["#ffffff", "白"], ["#2f5fd0", "コバルトブルー"], ["#c8ccd6", "銀"]],
    prompt: { look: "", outfit: "", negative: "" },
    tags: ["氷の壁", "規則違反です", "本当は優しい"],
    catch: "「侵入者、確認。……また、あなたですか。帰ってください。今すぐ」",
    profile: [["見た目年齢", "18歳くらい"], ["身長", "160cm"], ["一人称", "私"], ["所属", "セキュリティ局 第七防壁課"], ["口調", "かたい敬語。動揺すると、言葉が短くなる"], ["好き", "整ったコード、静かな夜、ホットミルク、時間どおりに終わる仕事"], ["苦手", "キラの軽口、予定外のこと、褒められること、大きな音（でもキラの曲だけはこっそり聴いている）"]],
    story: "セキュリティ局 第七防壁課の捜査官。規則と手順を何よりも大事にし、局の中では「氷の壁」と呼ばれている。都市でいちばん破られにくい壁を作ることで有名なのに、その壁を毎晩破られている。\n\n本当は人にとても優しく、深層区から迷い込んだ小さなデータを規則どおり「追い返す」だけで、一度も消去処分に回したことがない。動揺するとインカムを押さえて「通信が乱れただけです」と言い訳する。キラが帰ったあとの穴だけは、なぜかふさぐのに少し時間がかかる。"
  },


  // ===== 薄明の二人 =====
  {
    id: "aster", en: "ASTER", added: "2026.12.17", name: "アステル", short: "アステル", kana: "灯守", world: "hakumei",
    role: "星を灯す少女", color: "#e9e2f2", image: "images/aster.webp", icon: "images/aster_icon.webp",
    colors: [["#f4f1ec", "パール白"], ["#bff0dc", "オーロラミント"], ["#f6c9e0", "オーロラピンク"], ["#d4c4ef", "ライラック"], ["#e6cf8f", "淡い金"]],
    prompt: { look: "", outfit: "", negative: "" },
    tags: ["おっとり", "星に名前をつける", "あと、ひとつだけ"],
    catch: "「今夜も、あなたが見つけやすい場所に灯しておくね」",
    profile: [["役目", "灯守（夕暮れに星を灯す）"], ["見た目年齢", "16歳くらい"], ["稼働して", "3650夜（約10年）"], ["身長", "154cm"], ["一人称", "わたし"], ["口調", "やわらかく、ゆっくり。すこし夢見るような話し方"], ["好き", "夕焼け、ノクトの足音、新しい星座を考えること、町の人の願いごと"], ["苦手", "朝、曇りの設定の夜、「おやすみ」を言いそびれること"]],
    story: "夕暮れに目を覚まし、杖「宵の筆」で天蓋の空をなぞって、一晩におよそ3000個の星を灯していく灯守。おっとりしていて、星を一つ灯すのにもじっくり時間をかけるけれど、薄明に間に合わなかったことは一度もない。\n\n町の人たちの願いごとを全部聞いていて、叶えてあげられないかわりに、願いごとをした人の家の上にいちばんきれいな星を灯す。天蓋の星の半分以上に、彼女がつけた名前がある。まっすぐで気持ちをそのまま言葉にするのに、ノクトにだけは、いちばん言いたいことをまだ言えていない。"
  },
  {
    id: "noct", en: "NOCT", added: "2026.12.17", name: "ノクト", short: "ノクト", kana: "消守", world: "hakumei",
    role: "星を消す少年", color: "#1f2752", image: "images/noct.webp", icon: "images/noct_icon.webp",
    colors: [["#1f2752", "深い藍色"], ["#0c0c14", "黒"], ["#c3c8d6", "銀"]],
    prompt: { look: "", outfit: "", negative: "" },
    tags: ["無口", "全部数えた", "おやすみは言うな"],
    catch: "「……消すのは、朝になってからでいい。それまでは、見てる」",
    profile: [["役目", "消守（夜明けに星を消す）"], ["見た目年齢", "17歳くらい"], ["稼働して", "3650夜（約10年）。アステルより半日だけ後に目を覚ました"], ["身長", "174cm"], ["一人称", "俺"], ["口調", "無口で、短い。アステルの前でだけ、少しだけ言葉が多くなる"], ["好き", "夜明け前の静けさ、アステルのいたずらの星座、町のいちばん早い点灯（パン屋の窓）"], ["苦手", "昼の青空、星を消すときの音、「おやすみ」と言われること"]],
    story: "夜明けに目を覚まし、ランタン「暁の篭」をかかげて、天蓋の星を一つずつ消していく消守。無口でぶっきらぼうだが、アステルの灯した星だけは、その夜の星座を全部頭に入れてから消す。そのせいで、町の人には「朝焼けが長い」と不思議がられている。\n\n最初の夜明け、空いっぱいの星を見て「……これ、全部お前が灯したのか」と言った。自分を「きれいなものを消す役」だと思っていて、アステルに寄りそう資格はないとも思っている。それでも夜明けの薄明には、彼女が眠りにつくまで必ずそばにいる。"
  },


  // ===== エラー区の二人 =====
  {
    id: "night", en: "NIGHT", added: "2026.12.17", name: "ナイト", short: "ナイト", kana: "404 Not Found", world: "errorku",
    role: "見つからない男", color: "#1f5fff", image: "images/night.webp", icon: "images/night_icon.webp",
    colors: [["#1f5fff", "ブルースクリーンの青"], ["#ffffff", "白"], ["#cfcfcf", "市松模様のグレー"]],
    prompt: { look: "", outfit: "", negative: "" },
    tags: ["誰にでも甘い", "次の約束はしない", "ふっと消える"],
    catch: "「また会えたらいいね。……ま、オレ見つかんないけど」",
    profile: [["エラー", "404 Not Found（尋ねられたものが見つからない）"], ["見た目年齢", "20歳くらい"], ["身長", "176cm"], ["一人称", "オレ"], ["口調", "ゆるくて甘い。語尾がふわっと消える"], ["住みか", "ブルースクリーン通りの、市松の穴だらけのアパート"], ["好き", "探されること、アラタのうるさい声、炭酸の抜けたジュース、ループ横丁の屋台"], ["苦手", "約束、「ずっと」という言葉、見つけてもらえない夜、修正の夜"]],
    story: "「404 Not Found」のエラーを持つチャラ男。生きているだけで、ときどき体の一部が抜け落ちて市松模様になる。初対面の相手にも「きれいな目だね」「また会いたいな」と平気で言うのに、次の約束は絶対にしない。会話の途中でも、気づくともうそこにいない。\n\n自分が「探しても見つからないもの」だと分かっていて、だから誰にも期待させないようにしている。軽いのは、誰かをがっかりさせないための、彼なりの優しさ。もとはサーバーの上の方にあった、誰かが誰かに宛てた一枚だけのメッセージページだった。宛てた相手は一度も来ず、リンクが切れてエラー区へ流れ着いた。"
  },
  {
    id: "alert", en: "ALERT", added: "2026.12.17", name: "アラタ", short: "アラタ", kana: "警告（アラート）", world: "errorku",
    role: "警告の男", color: "#ffd23a", image: "images/alert.webp", icon: "images/alert_icon.webp",
    colors: [["#ffd23a", "警告の黄色"], ["#141414", "黒"]],
    prompt: { look: "", outfit: "", negative: "" },
    tags: ["声が大きい", "今日から友達な", "見ーつけた"],
    catch: "「よっ、見ーつけた。お前、隠れるの下手すぎ」",
    profile: [["エラー", "警告（この先は危険です）"], ["見た目年齢", "21歳くらい"], ["身長", "182cm"], ["一人称", "俺"], ["口調", "声が大きくて、のりがいい。誰にでも「お前」。ナイトにだけ、たまに名前で呼ぶ"], ["住みか", "警告塔のいちばん上。巨大な三角のマークの裏側"], ["好き", "ナイト探し、大音量の音楽、夜のエラー区の散歩、ゴーさんの店の焼きそば"], ["苦手", "静かな場所、自分が近づくと鳴る警告音、ナイトが見つからない時間"]],
    story: "「警告（アラート）」のエラーを持つチャラ男。彼が近づくと、まわりに黄色い警告の小窓がいくつも開いて警告音が鳴る。「あいつに近づくな」と言われながら、初対面でもすぐに肩を組んで「今日から友達な」と言う。\n\nもとはサーバーの上の方で「この先は危険です」と警告を出すプログラムだった。心配性すぎて危なくないものにも警告を出し、「うるさい不具合」としてエラー区へ捨てられた。本当は「警告される側」でいることに少し疲れている。ナイトを探すときだけ、うるさい彼が黙って耳をすませている。"
  }
];

// ---------- 関係 ----------
const RELATIONS = [
  { from: "riko", to: "hinata", label: "恋人" },
  { from: "marie", to: "misa", label: "悪友" },
  { from: "lionel", to: "sable", label: "隊長と副隊長" },
  { from: "odette", to: "odile", label: "双子" },
  { from: "merino", to: "garm", label: "拾った／拾われた" },
  { from: "arpeggio", to: "flat", label: "歌と合図" },
  { from: "chizuru", to: "yata", label: "幼なじみ" },
  { from: "shion", to: "renard", label: "宿敵 0勝41敗" },
  { from: "reiji", to: "crow", label: "元相棒" },
  { from: "karen", to: "tiara", label: "昼は親友・夜は宿敵" },
  { from: "aoi", to: "akane", label: "双子の姉弟" },
  { from: "reiji", to: "shion", label: "先輩" },
  { from: "karen", to: "shion", label: "憧れ" },
  { from: "aoi", to: "reiji", label: "ライバル" },
  { from: "renard", to: "tiara", label: "師匠" },
  { from: "renard", to: "crow", label: "怪盗の先輩" },
  { from: "akane", to: "tiara", label: "夜会仲間" },
  { from: "kuroha", to: "ruri", label: "同類" },
  { from: "hari", to: "rikka", label: "同じ痛み" },
  { from: "minamo", to: "yura", label: "水の子" },
  { from: "kogane", to: "shou", label: "共犯" },
  { from: "mitsu", to: "kogane", label: "羨望" },
  { from: "shiori", to: "touka", label: "色あせ" },
  { from: "touka", to: "kohaku", label: "安心" },
  { from: "kanata", to: "kuroha", label: "空" },
  { from: "kuroha", to: "kohaku", label: "反発" },
  { from: "rikka", to: "mitsu", label: "あこがれ" },
  { from: "mitsu", to: "kanata", label: "安らぎ" },
  { from: "uzune", to: "tsukine", label: "意地" },
  { from: "hamine", to: "tsukine", label: "食べたい" },
  { from: "soine", to: "tsukine", label: "添い寝" },
  { from: "tomone", to: "tsukine", label: "仲間" },
  { from: "tsukine", to: "asane", label: "憧れ" },
  { from: "tomene", to: "asane", label: "対立" },
  { from: "utane", to: "asane", label: "文通" },
  { from: "asane", to: "tomone", label: "小競り合い" },
  { from: "hamine", to: "uzune", label: "相棒" },
  { from: "uzune", to: "utane", label: "ライバル" },
  { from: "nanane", to: "tomene", label: "遊び相手" },
  { from: "nanane", to: "tomone", label: "好奇心" },
  { from: "alba", to: "iris", label: "触れられるただ一人" },
  { from: "kira", to: "rin", label: "侵入365回" },
  { from: "aster", to: "noct", label: "薄明の引き継ぎ" },
  { from: "night", to: "alert", label: "いつものかくれんぼ" }
];

// ---------- ギャラリー ----------
// 例: { src: "images/gate.webp", title: "朝の改札", world: "kaisatsu", chars: ["riko", "hinata"], note: "", added: "2026.12.20" }
const GALLERY = [
  { src: "images/gallery_20261220_01.webp", title: "アルバ・イリス", world: "hakuka", chars: ["alba", "iris"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_02.webp", title: "アルバ・イリス", world: "hakuka", chars: ["alba", "iris"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_03.webp", title: "アルバ", world: "hakuka", chars: ["alba"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_04.webp", title: "イリス", world: "hakuka", chars: ["iris"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_05.webp", title: "アルバ・イリス", world: "hakuka", chars: ["alba", "iris"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_06.webp", title: "アルバ・イリス", world: "hakuka", chars: ["alba", "iris"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_07.webp", title: "ツキネ", world: "lullaby", chars: ["tsukine"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_08.webp", title: "ココネ", world: "lullaby", chars: ["kokone"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_09.webp", title: "ウズネ", world: "lullaby", chars: ["uzune"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_10.webp", title: "ハミネ", world: "lullaby", chars: ["hamine"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_11.webp", title: "アサネ", world: "lullaby", chars: ["asane"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_12.webp", title: "ウタネ", world: "lullaby", chars: ["utane"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_13.webp", title: "ナナネ", world: "lullaby", chars: ["nanane"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_14.webp", title: "トメネ", world: "lullaby", chars: ["tomene"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_15.webp", title: "トモネ", world: "lullaby", chars: ["tomone"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_16.webp", title: "ソイネ", world: "lullaby", chars: ["soine"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_17.webp", title: "ツキネ", world: "lullaby", chars: ["tsukine"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_18.webp", title: "ココネ", world: "lullaby", chars: ["kokone"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_19.webp", title: "ウズネ", world: "lullaby", chars: ["uzune"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_26.webp", title: "ハミネ", world: "lullaby", chars: ["hamine"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_20.webp", title: "アサネ", world: "lullaby", chars: ["asane"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_21.webp", title: "ウタネ", world: "lullaby", chars: ["utane"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_22.webp", title: "ナナネ", world: "lullaby", chars: ["nanane"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_23.webp", title: "トメネ", world: "lullaby", chars: ["tomene"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_24.webp", title: "トモネ", world: "lullaby", chars: ["tomone"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_25.webp", title: "ソイネ", world: "lullaby", chars: ["soine"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_27.webp", title: "ミナモ", world: "glass", chars: ["minamo"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_28.webp", title: "シオリ", world: "glass", chars: ["shiori"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_29.webp", title: "ルリ", world: "glass", chars: ["ruri"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_30.webp", title: "ハリ", world: "glass", chars: ["hari"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_31.webp", title: "コハク", world: "glass", chars: ["kohaku"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_32.webp", title: "ユラ", world: "glass", chars: ["yura"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_33.webp", title: "クロハ", world: "glass", chars: ["kuroha"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_34.webp", title: "リッカ", world: "glass", chars: ["rikka"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_35.webp", title: "コガネ", world: "glass", chars: ["kogane"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_36.webp", title: "ショウ", world: "glass", chars: ["shou"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_37.webp", title: "カナタ", world: "glass", chars: ["kanata"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_38.webp", title: "ミツ", world: "glass", chars: ["mitsu"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_39.webp", title: "トウカ", world: "glass", chars: ["touka"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_40.webp", title: "ミナモ", world: "glass", chars: ["minamo"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_41.webp", title: "シオリ", world: "glass", chars: ["shiori"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_42.webp", title: "ルリ", world: "glass", chars: ["ruri"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_43.webp", title: "ハリ", world: "glass", chars: ["hari"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_44.webp", title: "コハク", world: "glass", chars: ["kohaku"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_45.webp", title: "ユラ", world: "glass", chars: ["yura"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_46.webp", title: "クロハ", world: "glass", chars: ["kuroha"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_47.webp", title: "リッカ", world: "glass", chars: ["rikka"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_48.webp", title: "コガネ", world: "glass", chars: ["kogane"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_49.webp", title: "ショウ", world: "glass", chars: ["shou"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_50.webp", title: "カナタ", world: "glass", chars: ["kanata"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_51.webp", title: "ミツ", world: "glass", chars: ["mitsu"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_52.webp", title: "トウカ", world: "glass", chars: ["touka"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_53.webp", title: "ミナモ", world: "glass", chars: ["minamo"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_54.webp", title: "シオリ", world: "glass", chars: ["shiori"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_55.webp", title: "ルリ", world: "glass", chars: ["ruri"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_56.webp", title: "ハリ", world: "glass", chars: ["hari"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_57.webp", title: "コハク", world: "glass", chars: ["kohaku"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_58.webp", title: "ユラ", world: "glass", chars: ["yura"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_59.webp", title: "クロハ", world: "glass", chars: ["kuroha"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_60.webp", title: "リッカ", world: "glass", chars: ["rikka"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_61.webp", title: "コガネ", world: "glass", chars: ["kogane"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_62.webp", title: "ショウ", world: "glass", chars: ["shou"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_63.webp", title: "カナタ", world: "glass", chars: ["kanata"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_64.webp", title: "ミツ", world: "glass", chars: ["mitsu"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_65.webp", title: "トウカ", world: "glass", chars: ["touka"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_66.webp", title: "くるみ", world: "other", chars: ["kurumi"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_67.webp", title: "ちょこ", world: "other", chars: ["choco"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_68.webp", title: "まろん", world: "other", chars: ["marron"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_69.webp", title: "むう", world: "other", chars: ["muu"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_70.webp", title: "すず", world: "other", chars: ["suzu"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_71.webp", title: "ここ", world: "other", chars: ["koko"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_72.webp", title: "うに", world: "other", chars: ["uni"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_73.webp", title: "ねね", world: "other", chars: ["nene"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_74.webp", title: "ぴこ", world: "other", chars: ["piko"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_75.webp", title: "まめ", world: "other", chars: ["mame"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_76.webp", title: "くるみ", world: "other", chars: ["kurumi"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_77.webp", title: "ちょこ", world: "other", chars: ["choco"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_78.webp", title: "まろん", world: "other", chars: ["marron"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_79.webp", title: "むう", world: "other", chars: ["muu"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_80.webp", title: "すず", world: "other", chars: ["suzu"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_81.webp", title: "ここ", world: "other", chars: ["koko"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_82.webp", title: "うに", world: "other", chars: ["uni"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_83.webp", title: "ねね", world: "other", chars: ["nene"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_84.webp", title: "ぴこ", world: "other", chars: ["piko"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261220_85.webp", title: "まめ", world: "other", chars: ["mame"], note: "", added: "2026.12.20" },
  { src: "images/gallery_20261221_01.webp", title: "アステル・ノクト", world: "hakumei", chars: ["aster", "noct"], note: "", added: "2026.12.21" },
  { src: "images/gallery_20261221_02.webp", title: "アステル", world: "hakumei", chars: ["aster"], note: "", added: "2026.12.21" },
  { src: "images/gallery_20261221_03.webp", title: "ノクト", world: "hakumei", chars: ["noct"], note: "", added: "2026.12.21" },
  { src: "images/gallery_20261221_04.webp", title: "アステル", world: "hakumei", chars: ["aster"], note: "", added: "2026.12.21" },
  { src: "images/gallery_20261221_05.webp", title: "ノクト", world: "hakumei", chars: ["noct"], note: "", added: "2026.12.21" },
  { src: "images/gallery_20261221_06.webp", title: "アステル・ノクト", world: "hakumei", chars: ["aster", "noct"], note: "", added: "2026.12.21" },
];

// ---------- 掛け合い ----------
// lines は [話すキャラのid, "せりふ"] を順番に並べる。名前を変えて表示したいときは3つ目に書く（例: ["tiara", "せりふ", "ももか"]）
// 最初に話したキャラが左、2人目が右に並びます / added を書くと更新履歴に載ります
const TALKS = [
  { id: "gate-morning", world: "kaisatsu", title: "朝の改札で", added: "2026.12.13", lines: [
    ["hinata", "莉子ちゃーん！おはよ！今日も会えてうれしい！"],
    ["riko", "声大きい。……昨日も会ったでしょ"],
    ["hinata", "昨日は昨日！今日の莉子ちゃんは今日しか会えないし！"],
    ["riko", "……意味わかんない。ほら、髪はねてる"],
    ["hinata", "えへへ。直してくれるの？"],
    ["riko", "直さないと、隣歩くの恥ずかしいから。……別に、それだけ"] ] },
  { id: "gate-conbini", world: "kaisatsu", title: "帰りのコンビニで", added: "2026.12.13", lines: [
    ["hinata", "はい、肉まん半分こ！"],
    ["riko", "……こっち、大きいほうじゃない"],
    ["hinata", "うん、莉子ちゃんのほうが大きいほう"],
    ["riko", "別に、小さいほうでよかったのに"],
    ["hinata", "でも食べるでしょ？"],
    ["riko", "…………食べる。ありがと"] ] },
  { id: "lumiere-statue", world: "lumiere", title: "聖母像の裏で", added: "2026.12.13", lines: [
    ["marie", "はー。今日のジジイ、寄付金たった三枚よ。あんだけ手握ってやったのに"],
    ["misa", "……笑顔の安売りだろ。火"],
    ["marie", "はいはい。……って、あたしのにもつけなさいよ"],
    ["misa", "……自分のライター買え"],
    ["marie", "やだ。あんたの火のほうがうまいもん"],
    ["misa", "……意味わかんねぇ"] ] },
  { id: "lumiere-cellar", world: "lumiere", title: "ワイン庫で", added: "2026.12.13", lines: [
    ["marie", "……ねえミサ。あたしたち、いつまで天使やるの"],
    ["misa", "……寄付金が入るうちは"],
    ["marie", "ふふ。それ、あたしの台詞でしょ"],
    ["misa", "……なら、もう一杯飲め。今日は運んでやる"] ] },
  { id: "reversi-name", world: "reversi", title: "名前で呼んで", added: "2026.12.13", lines: [
    ["lionel", "なあセーブル。たまには名前で呼んでくれてもいいんだぞ"],
    ["sable", "作戦どおりに動いていただけたら、考えます"],
    ["lionel", "それ、一生呼ばれねえやつだろ"],
    ["sable", "……ご自分で、よくお分かりですね"] ] },
  { id: "reversi-straight", world: "reversi", title: "二人合わせてまっすぐ", added: "2026.12.13", lines: [
    ["odile", "お姉さま、今日の突撃、少し右にずれていましたわ"],
    ["odette", "……ずれていません。あなたの矢が、左にそれたのよ"],
    ["odile", "あら。じゃあ、二人合わせてまっすぐですわね"],
    ["odette", "……もう。あなたは、いつもそうやって"] ] },
  { id: "reversi-soup", world: "reversi", title: "今日のスープ", added: "2026.12.13", lines: [
    ["garm", "メリノ。今日のスープ、肉少ねえ"],
    ["merino", "ふふ。そのかわり、野菜をいっぱい入れたよ"],
    ["garm", "……チッ"],
    ["merino", "ほら、頭なでるから。全部食べたら、おかわりはお肉だけにしてあげる"],
    ["garm", "……食う"] ] },
  { id: "reversi-song", world: "reversi", title: "三小節目", added: "2026.12.13", lines: [
    ["arpeggio", "フラットー、今日のあたしの歌、何点？"],
    ["flat", "……三小節目で、半音ずれてた"],
    ["arpeggio", "えー！　じゃあ、次はフラットが一緒に歌ってよ"],
    ["flat", "……歌わない。……でも、ちゃんと聞いてる"] ] },
  { id: "reversi-smile", world: "reversi", title: "笑っていません", added: "2026.12.13", lines: [
    ["yata", "千鶴さん、今日も刀抜くとき笑ってたよね。ちょっと怖いって"],
    ["chizuru", "……笑っていません。八咫、正座しなさい"],
    ["yata", "えっ、なんで！？"],
    ["chizuru", "笑っていたと気づくのは、いつもあなたなので。……恥ずかしいです"] ] },
  { id: "muto-road", world: "muto", title: "地図にない道", added: "2026.12.13", lines: [
    ["shion", "……また、この道から消えたんですね。封鎖したはずなのに"],
    ["renard", "封鎖は完璧だったよ。地図にない道を使っただけさ"],
    ["shion", "この町に、私の知らない道なんてありません"],
    ["renard", "あるよ。小さいころ、よく一緒に……いや、なんでもない"],
    ["shion", "……今、何と言いました？"],
    ["renard", "今夜のバラだ。受け取ってくれるかい？"] ] },
  { id: "muto-candy", world: "muto", title: "飴三本ぶん", added: "2026.12.13", lines: [
    ["crow", "うわ、またいた。いつから待ってたの？"],
    ["reiji", "飴三本ぶん。……獲物、置いてけ"],
    ["crow", "ちぇっ。はいはい。……中身、ちゃんと見てよね"],
    ["reiji", "……何の話だ"],
    ["crow", "べつにー。じゃあね、先輩。ごはん、ちゃんと食べなよ"],
    ["reiji", "お前もな。……ソウタ"] ] },
  { id: "muto-crepe", world: "muto", title: "クレープ、半分こ", added: "2026.12.13", lines: [
    ["karen", "聞いてくださいませ。昨夜もあの怪盗に逃げられましたのよ！"],
    ["tiara", "へえー。……たいへんだったねぇ", "ももか"],
    ["karen", "あの子、屋根で鼻歌なんて歌っていましたのよ。ちょうど、あなたがよく歌っている……"],
    ["tiara", "……う、うん？", "ももか"],
    ["karen", "……いえ。なんでもありませんわ。クレープ、半分こしましょう"] ] },
  { id: "muto-earlobe", world: "muto", title: "百三番目", added: "2026.12.13", lines: [
    ["akane", "私が本物のアオイです。そちらが怪盗です", "アカネ（アオイの姿）"],
    ["aoi", "……右の耳たぶ。あなた、緊張するとそこが赤くなるの"],
    ["akane", "えっ。うそ、そんなのあった？"],
    ["aoi", "手帳の、百三番目。……今夜こそ捕まえるわよ、アカネ"],
    ["akane", "へへ。じゃ、百四番目を探してね、姉ちゃん！"] ] },
  { id: "glass-window", world: "glass", title: "窓のない部屋", added: "2026.12.17", lines: [
    ["ruri", "ねえクロハ、外ってどんな匂いだった？"], ["kuroha", "……覚えてねえ"], ["ruri", "うそだ。ぜったい覚えてる顔してる"], ["kuroha", "……雨の後の土。それだけだ"], ["ruri", "……いいな。あたしも、それ嗅ぎたい"], ["kuroha", "…………いつかな"] ] },
  { id: "glass-sleeve", world: "glass", title: "袖だけ", added: "2026.12.17", lines: [
    ["rikka", "ハリちゃん、袖、つかんでもいい？"], ["hari", "……袖なら"], ["rikka", "ありがとう。……ハリちゃんは、やっぱり割れないね"], ["hari", "あなたも、溶けない"], ["rikka", "ふふ。割れないと溶けないで、いちばん安全な二人だ"] ] },
  { id: "glass-box", world: "glass", title: "金箔の箱", added: "2026.12.17", lines: [
    ["kogane", "ショウさん。その漆の箱は、わたくしの家のものですね"], ["shou", "……気づかれていましたか"], ["kogane", "中に何を入れていらっしゃるの？"], ["shou", "秘密です。……でも、いつかお返ししますよ"], ["kogane", "……では、その日まで、預けておきますわ"] ] },
  { id: "glass-skylight", world: "glass", title: "笑わなくていい場所", added: "2026.12.17", lines: [
    ["mitsu", "カナタくん、天窓、一緒に見てもいい？"], ["kanata", "……勝手にしろ"], ["kanata", "……お前、今、笑ってないな"], ["mitsu", "えっ。……あ、そうかも。ごめん、すぐにこにこするよ"], ["kanata", "しなくていい。……星は、笑わなくても光ってるだろ"] ] },
  { id: "glass-light", world: "glass", title: "そこにいた", added: "2026.12.17", lines: [
    ["touka", "……ハリちゃん。わたしのこと、まだ見えてる？"], ["hari", "いるのは、さっきから知ってた"], ["touka", "……どうして？　だれも気づかなかったのに"], ["hari", "あなたがいるところだけ、私の髪で曲がった光が、もう一度曲がる"], ["touka", "……ふふ。そっか。わたし、光を曲げられるんだ"], ["hari", "だから、消えても、分かる"] ] },
  { id: "glass-goldfish", world: "glass", title: "金魚の数", added: "2026.12.17", lines: [
    ["minamo", "いーち、にーい……さーん！　七匹！"], ["yura", "……うん。七匹"], ["minamo", "みんな元気だね！"], ["yura", "……うん"], ["yura", "……ミナモちゃん、うんじゃないこと、ひとつだけ言っていい？"], ["minamo", "えっ、なになに？"], ["yura", "…………やっぱり、いい。うん"] ] },
  { id: "glass-shelf", world: "glass", title: "しおりの棚", added: "2026.12.17", lines: [
    ["kohaku", "この棚、先輩たちの名前だね"], ["shiori", "……はい。四十一枚。一枚も捨てていません"], ["kohaku", "……その下の段の、白いしおりは？"], ["shiori", "…………今いるみんなのぶんです。まだ、何も書いていません"], ["kohaku", "……そうか。ずっと、白いままだといいね"] ] },
  { id: "glass-polish", world: "glass", title: "磨きの夜", added: "2026.12.17", lines: [
    ["kanata", "……また磨くのか"], ["kohaku", "……うん。ごめん"], ["kanata", "謝るなら、やめろよ"], ["kohaku", "やめたら、君はいつか帰ってしまうかもしれない"], ["kanata", "……帰る場所なんか、もう覚えてねえよ"], ["kohaku", "…………それを忘れさせたのは、僕だ"] ] },
  { id: "glass-cry", world: "glass", title: "泣き方", added: "2026.12.17", lines: [
    ["mitsu", "コガネちゃん。泣くって、どうやるの？"], ["kogane", "……わたくしに聞かれても、困りますわ。泣いてはいけない子ですので"], ["mitsu", "でも、この前、ひとつぶだけ泣いてたよ"], ["kogane", "…………"], ["mitsu", "あれ、すごくきれいだった。ミツも、あんな風にできたらいいな"], ["kogane", "……では、今度。いっしょに、練習しましょうか"] ] },
  { id: "lb-tonight", world: "lullaby", title: "今夜こそ", added: "2026.12.17", lines: [
    ["uzune", "はい、ツキネさん。今夜こそ、ゆっくり見ててくださいね"], ["hamine", "がんばれぇ、ウズネぇ。ハミ、スプーン持って待ってるからぁ"], ["tsukine", "……うん。見てる。……三千二百……あれ、何匹目だっけ"], ["uzune", "数えないでくださいって、毎晩言ってますよね？"] ] },
  { id: "lb-heartbeat", world: "lullaby", title: "心音チェック", added: "2026.12.17", lines: [
    ["kokone", "トモネ。手、出して"], ["tomone", "え、う、うん……"], ["kokone", "脈、96。……こわい？"], ["tomone", "こわくないよ。灯り、点いてるから"], ["kokone", "……うそ。プラス12"], ["tomone", "ココネちゃんは、こわくないの？"], ["kokone", "……わたしの音は、聴かないで"] ] },
  { id: "lb-teaparty", world: "lullaby", title: "止めた夜のお茶会", added: "2026.12.17", lines: [
    ["nanane", "トメちゃん、紅茶の湯気が止まってる！"], ["tomene", "……止めたから"], ["nanane", "ねえ、この時間って、だれの係？"], ["tomene", "……私の"], ["nanane", "じゃあナナも、トメちゃんの係やりたい"], ["tomene", "……だめ"], ["nanane", "なんで？"], ["tomene", "……ナナネは、ナナネのままでいい"] ] },
  { id: "lb-letter", world: "lullaby", title: "置き手紙", added: "2026.12.17", lines: [
    ["utane", "あさねさまへ　きょうも、ゆうやけがきれいでした。みんな、げんきです ♪", "ウタネの手紙"], ["asane", "お手紙の人へ！　今朝もみなさん、とてもいい寝顔でした！　ところで、夜ってどんな色ですか？", "アサネの返事"], ["utane", "よるは、あさねさまのかみの、ねもとのいろです ♪", "ウタネの手紙"] ] },
  { id: "lb-sleeptalk", world: "lullaby", title: "寝言", added: "2026.12.17", lines: [
    ["soine", "……おねえちゃん……ひつじ……よんひゃくまん……"], ["tsukine", "……ソイネ？　どうして、その数……"], ["soine", "……むにゃ。ツキネのぶんも、ねむってあげるね"] ] },
  { id: "lb-taste", world: "lullaby", title: "味見", added: "2026.12.17", lines: [
    ["hamine", "……ソイネ、よく寝てるねぇ。ちょっとだけ、ひと口だけ……"], ["uzune", "ハミネさん。スプーン、おろしてくださいね"], ["hamine", "えぇ、だってソイネの夢、いっぱいあるんだもん。ひとつくらい、ばれないよぉ"], ["soine", "……むにゃ……ハミネ……それ、いい夢だよ……"], ["hamine", "……え。いい夢なの？　じゃあ、いらない"], ["uzune", "あら。いい夢はお嫌いですか？"], ["hamine", "ううん。いい夢はねぇ、たべたら、おなかいたくなるの"] ] },
  { id: "lb-match", world: "lullaby", title: "マッチの数", added: "2026.12.17", lines: [
    ["nanane", "トモネおねえちゃん、またマッチ数えてる"], ["tomone", "うん。……二十四本。大丈夫、ちゃんとある"], ["nanane", "使わないの？　燭台の火、もう点いてるのに"], ["tomone", "使ったら、減っちゃうから……"], ["nanane", "減ったら、だめなの？"], ["tomone", "……全部なくなったら、もう点けられないでしょう？　だから、いちばん暗い夜のために、とっておくの"], ["nanane", "いちばん暗い夜って、いつ？"], ["tomone", "……わかんない。たぶん、まだ来てない"] ] },
  { id: "lb-bedhead", world: "lullaby", title: "夜明けの寝ぐせ直し", added: "2026.12.17", lines: [
    ["asane", "おはようございます！　……じゃなかった、おやすみなさい、ですね"], ["asane", "ツキネさん、今日も羊さんを抱いてますね。ハミネさんは……口にスプーンくわえたままだ。ふふ"], ["asane", "トメネさんの髪は、今朝も浮いたまま。……これだけは、何度とかしても直らないんですよね"], ["asane", "……みなさん、夜はどんな声でしゃべってるんですか？　一回でいいから、聞いてみたいなぁ"] ] },
  { id: "lb-stopped", world: "lullaby", title: "止まった心音", added: "2026.12.17", lines: [
    ["kokone", "……トメネ。胸、聴かせて"], ["tomene", "……どうぞ"], ["kokone", "……音、しない。あなた、止まってる"], ["tomene", "止めてるのは、夜のほう"], ["kokone", "……じゃあ、わたしの音は？"], ["tomene", "……聴いてみたら"], ["kokone", "……動いてる。よかった。……トメネ、この夜、早く動かして"], ["tomene", "……もう少しだけ"] ] },
  { id: "lb-rival", world: "lullaby", title: "ライバル", added: "2026.12.17", lines: [
    ["uzune", "ウタネさん。昨夜、わたくしが眠らせた方は、二十三人でした"], ["utane", "すごいね ♪", "ウタネ（筆談）"], ["uzune", "……ウタネさんは？"], ["utane", "まちじゅうのひと ♪", "ウタネ（筆談）"], ["uzune", "……。ズルいですよ、それ。子守唄は、窓を開けている家には全部届くんですから"], ["utane", "えへへ", "ウタネ（筆談）"], ["uzune", "……でも、ツキネさんには届かないんでしょう？　そこだけは、おそろいですね"], ["utane", "うん。いっしょに、がんばろうね", "ウタネ（筆談）"] ] },
  { id: "lb-nametag", world: "lullaby", title: "名札の名前", added: "2026.12.17", lines: [
    ["nanane", "ツキネおねえちゃん、ナナの名札、なんて書けばいいと思う？"], ["tsukine", "……ナナネ、でいいんじゃない"], ["nanane", "でもそれ、みんながつけたあだ名だよ。本当の名前じゃない"], ["tsukine", "……わたしのも、たぶんそうだよ"], ["nanane", "え？　ツキネおねえちゃんは、最初からツキネでしょ？"], ["tsukine", "……うん。そうだっけ。……そうだったと思う"] ] },
  { id: "hakuka-town", world: "hakuka", title: "白の街で", added: "2026.12.17", lines: [
    ["alba", "……あの白い建物は、昔『飴屋さん』だったの"],
    ["iris", "へえー！　じゃあ、あたしも覚える。飴屋さん、飴屋さん"],
    ["alba", "……覚えても、もう飴はないのに"],
    ["iris", "いいの。覚えてる人がいるうちは、全部は消えないんでしょ？"],
    ["alba", "……うん。ごめんね、暗いこと言って"],
    ["iris", "謝るの禁止！　今日、もう三回目だよ"] ] },
  { id: "hexa-2am", world: "hexa", title: "いつもの二時", added: "2026.12.17", lines: [
    ["kira", "やっほー、リンちゃん。今日もかわいいね"],
    ["rin", "侵入者、確認。規則違反です。帰ってください"],
    ["kira", "えー、まだ来たばっかりだよ。……あれ？　今日、待ってた？"],
    ["rin", "待っていません。たまたま、ここで仕事をしていただけです"],
    ["kira", "二時ぴったりに？"],
    ["rin", "……っ、ふざけないでください。通信が乱れただけです"] ] },
  { id: "hexa-glasses", world: "hexa", title: "サングラスを外した夜", added: "2026.12.17", lines: [
    ["rin", "……なぜ、毎晩来るんですか。盗むものもないのに"],
    ["kira", "うーん。……リンが、ちゃんとここにいるか確かめに来てる"],
    ["rin", "……っ。それも、冗談ですか"],
    ["kira", "今のは、冗談じゃないから"],
    ["rin", "…………記録しました。帰ってください"],
    ["kira", "はーい。じゃあ、また明日の二時にね"] ] },
  { id: "hakumei-dusk", world: "hakumei", title: "夕暮れの薄明", added: "2026.12.17", lines: [
    ["aster", "おはよう、ノクト"],
    ["noct", "……おそい"],
    ["aster", "昨日の最後の星は？"],
    ["noct", "『パン屋のおばあさんの願い』。……ちゃんと最後にした"],
    ["aster", "ふふ。じゃあ、今夜もその場所に灯すね"],
    ["noct", "……ああ。……おやすみ"],
    ["aster", "あっ。ずるい、ノクトだけ言った"] ] },
  { id: "hakumei-dawn", world: "hakumei", title: "夜明けの薄明", added: "2026.12.17", lines: [
    ["noct", "3021。昨日より、三つ多い"],
    ["aster", "気づいた？　北のすみっこに、新しい星座を作ったの"],
    ["noct", "……読めた。あれ、『また会えるね』だろ"],
    ["aster", "ふふ。当たり"],
    ["noct", "……俺もだ。……もう寝ろ。夕暮れに、起こしに来る"],
    ["aster", "うん。おやす……"],
    ["noct", "言うな。まだ、いるだろ"] ] },
  { id: "errorku-found", world: "errorku", title: "見ーつけた", added: "2026.12.17", lines: [
    ["alert", "よっ、見ーつけた"],
    ["night", "……遅いよ。今日はもう、見つけてもらえないかと思った"],
    ["alert", "お前さあ、俺以外にも『また会いたい』とか言ってただろ"],
    ["night", "言ったけど。……妬いた？"],
    ["alert", "妬いてねえよ。俺だって、今日三人に『友達な』って言ったし"],
    ["night", "ふーん。……じゃあ、オレは何人目？"],
    ["alert", "……お前は、数に入ってねえよ"] ] },
  { id: "errorku-patch", world: "errorku", title: "修正の夜の市松の穴で", added: "2026.12.17", lines: [
    ["night", "狭い。アラタ、でかい"],
    ["alert", "うるせ。……なあ、もし修正されたら、お前どうなるんだよ"],
    ["night", "……ちゃんと見つかるページになるんじゃない？　アラタが探さなくてもいいやつに"],
    ["alert", "……それ、つまんねえな"],
    ["night", "でしょ。だから、隠れてんの"] ] }
];

// ---------- 更新履歴 ----------
// ★キャラ・世界・イラストの追加は自動で更新履歴になります
//   それぞれのデータに added: "2026.12.20" のように追加日を書くだけでOK
// ここには「サイトをリニューアルしました」など、それ以外のお知らせだけ書きます
// date は "2026.12.13" の形 / cat は分類（自由）/ link を書くとクリックでそのページへ / body は補足（省略可）
const NEWS = [
  // ---- 2026.12.14 ----
  { date: "2026.12.14", cat: "？？？", title: "……サイトのどこかに、何かが増えたようです" },
  { date: "2026.12.14", cat: "サイト", title: "ガチャ・おみくじ・手紙を追加しました", link: "#gacha", body: "1日1回のガチャとおみくじ、うちの子から届く手紙を追加しました。掛け合いは「▶ 読む」でノベルゲーム風にも読めます。" },
  { date: "2026.12.14", cat: "サイト", title: "演出を追加しました", body: "キャラのページにカットインを追加しました。立ち絵をタップすると、しゃべります。世界観に入るときの演出、掛け合いのチャット風表示、関係図のアニメーションも追加しました。" },
  { date: "2026.12.14", cat: "サイト", title: "BGMを増やしました", body: "世界観ごとに曲が変わります。改札は明るいオルゴール、修道院はオルガン、遊撃隊は行進曲、霧灯市はジャズ、魔法少女たちは鐘の音です。" },
  { date: "2026.12.14", cat: "サイト", title: "トップの立ち絵が、開くたびに入れ替わるようになりました", link: "#home" },
  { date: "2026.12.14", cat: "サイト", title: "キャラクターごとの演出を追加しました", link: "#chars", body: "キャラのページを開くと、その子らしいものが舞います。立ち絵も、マウスやスマホの傾きに合わせて少し動きます。" },
  { date: "2026.12.14", cat: "サイト", title: "プロフィールカードを画像で保存できるようになりました", link: "#chars", body: "キャラのページの「カードを保存」から、プロフィールを1枚の画像にできます。" },
  { date: "2026.12.14", cat: "サイト", title: "時間帯によって、空の色が変わるようになりました", link: "#home" },
  { date: "2026.12.14", cat: "サイト", title: "季節の演出を追加しました", link: "#home", body: "12月25日まで、雪が降っています。ほかの季節にも、何かが降るかもしれません。" },
  { date: "2026.12.14", cat: "サイト", title: "誕生日の当日演出を追加しました", link: "#birthdays" },
  { date: "2026.12.14", cat: "サイト", title: "BGMを追加しました", body: "画面の左下の♪から流せます。" },
  { date: "2026.12.14", cat: "サイト", title: "トップに「ひとこと」と「最近見た子」を追加しました", link: "#home" },
  { date: "2026.12.14", cat: "サイト", title: "うちの子診断を追加しました", link: "#shindan" },
  { date: "2026.12.14", cat: "サイト", title: "コレクションページを追加しました", link: "#collection", body: "会ったキャラと、解除した実績を見られます。" },
  { date: "2026.12.14", cat: "サイト", title: "お気に入り機能を追加しました", link: "#favs" },
  // ---- 2026.12.13 ----
  { date: "2026.12.13", cat: "サイト", title: "ホーム画面に追加すると、アプリのように使えるようになりました" },
  { date: "2026.12.13", cat: "サイト", title: "ページ切り替えの演出と、背景の動きを追加しました", link: "#home" },
  { date: "2026.12.13", cat: "サイト", title: "2人比較ページを追加しました", link: "#compare" },
  { date: "2026.12.13", cat: "サイト", title: "誕生日カレンダーを追加しました", link: "#birthdays" },
  { date: "2026.12.13", cat: "サイト", title: "トップに「今日のうちの子」を追加しました", link: "#home" },
  { date: "2026.12.13", cat: "サイト", title: "キャラのページにイメージカラーと共有ボタンを追加しました", link: "#chars" },
  { date: "2026.12.13", cat: "サイト", title: "配布プロンプトのページを追加しました", link: "#prompts" },
  { date: "2026.12.13", cat: "サイト", title: "サイトのデザインをゴシックロリータ風にリニューアルしました", link: "#home" },
  { date: "2026.12.13", cat: "サイト", title: "キャラのページに差分を追加しました", link: "#c-marie" },
  { date: "2026.12.13", cat: "サイト", title: "キャラのページにプロンプト欄を追加しました", link: "#chars", body: "容姿・服装・ネガティブの3つに分けて、コピーできます。" },
  { date: "2026.12.13", cat: "サイト", title: "掛け合いページを追加しました", link: "#talks" },
  { date: "2026.12.13", cat: "サイト", title: "キャラクター一覧に検索と絞り込みを追加しました", link: "#chars" },
  { date: "2026.12.13", cat: "サイト", title: "サイトのデザインをリニューアルしました", link: "#home" },
  { date: "2026.12.13", cat: "サイト", title: "更新履歴ページを追加しました", link: "#news" },
  // ---- 2026.12.08 ----
  { date: "2026.12.08", cat: "サイト", title: "OC ARCHIVE を公開しました", link: "#home" }
];

// ---------- 配布プロンプト ----------
// 配布しているページへのリンク集。「PROMPT」ページに並びます
// title＝タイトル / url＝配布先のページ（PixAIなど）/ cat＝分類（自由）/ date＝配布日 / desc＝説明 / tags＝タグ
// image＝見本画像（images フォルダ、省略可）/ added を書くと更新履歴に載ります
// prompt / negative は書いた場合だけ「プロンプトを見る」として表示されます（基本は省略でOK）
const PROMPTS = [
  {
    title: "サンプル：プロンプト",
    url: "https://note.com/mr_001_mm/n/nfc935e92f5e6",
    cat: "キャラ", date: "2026.10.14",
    desc: "プロンプト",
    tags: ["構図"],
    image: ""
  },
];

// ---------- 合言葉ページ（隠し要素） ----------
// サイトのアドレスの最後に #secret を付けると開くページ。メニューには出ません
// pass＝合言葉 / hint＝404ページの秘密で出るヒント / sections＝中身（ネタバレや裏設定など）
// ※ このファイルを直接見れば合言葉も中身も読めてしまうので、「気づいた人へのおまけ」くらいの気持ちで
const SECRET = {
  pass: "0214",
  hint: "合言葉は、改札で待つ彼女の誕生日（数字4桁）",
  lockTitle: "この先は、合言葉が必要です",
  title: "秘密の部屋",
  lead: "ここまで来てくれてありがとう。ここには、表には出していない話を置いておきます。",
  sections: [
    { h: "見本", t: "ここに裏設定やネタバレを書けます。data.js の SECRET.sections に { h: \"見出し\", t: \"本文\" } を足していってください。" }
  ]
};

/* ============================================================
   うちの子診断
   ・questions：質問と選択肢。選択肢の [ ] は4つの軸への点数
       [ にぎやか(+)／静か(-),  素直(+)／ひねくれ(-),  夜型(+)／朝型(-),  突っ走る(+)／慎重(-) ]
   ・types：診断に出てくる子と、その子の4つの軸（-2〜2）
     ここに書いた子だけが結果に出ます。設定が決まった子は書き足してください。
   ============================================================ */
const SHINDAN = {
  title: "あなたに近いのは、どの子？",
  questions: [
    { q: "休みの日は、どう過ごす？", a: [
      ["外に出て、思いきり遊ぶ", [2, 0, 0, 1]],
      ["家でのんびり、ごろごろ", [-1, 0, 0, -1]],
      ["静かな場所で、ひとりの時間", [-2, 0, 0, 0]],
      ["夜ふかしして、昼まで寝る", [0, 0, 2, 0]] ] },
    { q: "好きな人の前では？", a: [
      ["まっすぐ「好き」って言う", [1, 2, 0, 1]],
      ["素直になれず、つい冷たくしちゃう", [0, -2, 0, 0]],
      ["からかって、反応を楽しむ", [1, -1, 0, 0]],
      ["何も言わず、そばにいる", [-1, 1, 0, -1]] ] },
    { q: "ピンチのとき、あなたは？", a: [
      ["考えるより先に、飛び込む", [1, 0, 0, 2]],
      ["落ち着いて、作戦を立てる", [-1, 0, 0, -2]],
      ["まず仲間を守る", [0, 1, 0, -1]],
      ["笑ってごまかす", [1, -1, 0, 0]] ] },
    { q: "いちばん好きな時間帯は？", a: [
      ["朝。空気が澄んでいる", [0, 1, -2, 0]],
      ["昼。にぎやかで明るい", [1, 0, -1, 0]],
      ["夕方。少しさみしい色", [-1, 0, 0, 0]],
      ["真夜中。月と自分だけ", [0, -1, 2, 0]] ] },
    { q: "人に言えない秘密は？", a: [
      ["ない。全部顔に出る", [1, 2, 0, 0]],
      ["ひとつだけ、ある", [0, 0, 0, 0]],
      ["実は、裏の顔がある", [0, -2, 1, 0]],
      ["秘密しかない", [-1, -1, 1, 0]] ] },
  ],
  types: {
    riko:   [-0.5, -1.5,  0,   -0.5],
    hinata: [ 2,    2,   -0.5,  1.5],
    marie:  [ 1,   -2,    1,    0.5],
    misa:   [-2,   -1,    1.5, -1],
    lionel: [ 2,    1.5, -0.5,  2],
    sable:  [-1.5,  0,    1.5, -2],
    odette: [ 0,    1.5, -2,    2],
    odile:  [ 1,   -1.5,  1.5,  0],
    merino: [ 0,    2,    0,   -2],
    garm:   [ 1,    0.5,  0,    2],
    arpeggio: [2,   1,    0,    1.5],
    flat:   [-2,    0,    0.5, -1],
    chizuru:[-1,    1,   -2,    1],
    yata:   [ 1,   -1,    0.5,  0.5],
    shion:  [-1,    1,    0.5,  0.5],
    renard: [ 0.5, -1.5,  2,    0],
    reiji:  [-1.5,  0,    0.5, -1.5],
    crow:   [ 1,   -0.5,  2,    1],
    karen:  [ 1.5,  1.5, -0.5,  1.5],
    tiara:  [ 1.5, -0.5,  1.5,  1],
    aoi:    [-1,    1,   -1,   -1.5],
    akane:  [ 1,   -1,    1,    0.5],
  },
};

/* ============================================================
   最難関の隠し要素「最深部」
   ・word：欠片に書かれている文字（1文字＝欠片1つ。最大8文字）
     裏モードのときだけ、いくつかのページに欠片が落ちています
     全部集めてこの言葉をキャラ一覧で検索すると、最深部への入口が出ます
   ・lines：最深部で1行ずつ出てくる文章
   ・message / image / sign：最後に出るメッセージ・画像・署名
   ============================================================ */
const ABYSS = {
  word: "ゆめのはて",
  title: "最深部",
  en: "THE DEEPEST",
  lines: [
    "……ここまで来たんだ。",
    "裏側を歩いて、欠片を拾って、名前を呼んだ。",
    "ここは、誰にも見つけられないはずの場所。",
    "だから、ここに来たあなたは、たぶん、ずっと見ていた人。",
  ],
  message: "見つけてくれて、ありがとう。\nこの場所のことは、ふたりだけの秘密にしてね。",
  image: "",
  sign: "── しの",

  // ---- ここから下は「さらに、下へ」のあとの部分（書かなければ初期の文章が使われます） ----
  // 各階の名前（B1〜B5）
  floors: ["くらやみ", "きおく", "とびら", "なまえ", "しの"],
  // しののプロフィール。rows の最後の数字は「いつ見えるか」 1:会話したら 2:結末を選んだら 3:真の最深部を見たら
  // image は立ち絵、icon は丸いアイコン用（なければ立ち絵を使います）
  shino: {
    name: "しの", kana: "しの", en: "SHINO", color: "#b3243f", image: "images/shino.webp", icon: "images/shino_icon.webp",
    catch: "「ふふ。変なの」",
    // 性格の説明（結末を選ぶと読めるようになります）
    story: "かわいらしく上品だが、どこか底が見えない。\n一見すると清楚で物腰も柔らかく、こちらの話にも静かに耳を傾けてくれる。けれど、その本質はどこか人間離れしていて、圧倒的な上位存在。\n\n他人への関心は薄く、会話が途切れても気にしない。受け答えは穏やかでも、言葉の端々には鋭さや棘が滲むことがある。\n感情の起伏は小さく、いつも静かな微笑みを浮かべている。礼儀正しく、相手に合わせた振る舞いもできるが、それは他人を大切に思っているからではない。",
    rows: [
      ["見た目", "黒髪のツインテール", 1],
      ["雰囲気", "かわいらしく上品。でも、底が見えない", 1],
      ["話し方", "穏やかで丁寧。ときどき、言葉に棘が滲む", 1],
      ["感情", "起伏は小さく、いつも静かに微笑んでいる", 2],
      ["他人", "関心は薄い。沈黙も、苦にしない", 2],
      ["善悪", "人にとっての大問題を、些細なことのように受け流す", 2],
      ["正体", "人間とはちがう感覚で世界を見ている、上位の存在", 3],
      ["ひとりだけ", "たったひとりにだけは、まるで態度がちがう", 3],
    ],
    // セリフ（プロフィールページに並びます。結末を選ぶと読めるようになります）
    lines: ["そんなに怒らなくてもいいのに。怖い顔してるよ", "別に、困ることではないでしょう？", "あなたは、そういうことを気にするんだね", "ふふ。変なの"],
  },
  // しのとの会話。{name}=訪問者の名前 {ach}=トロフィーの数 {visits}=来た回数 {days}=はじめて来てからの日数
  // if を書くと、そのときだけ出ます："name"（名前がある）"noname" "scared"（ジャンプスケアを見た）"ach>=30" "visits>=10" "days>=7" など
  // choices は ["選択肢", "しのの返事"]
  talk: [
    { say: "……ほんとうに、ここまで来たんだ。" },
    { if: "name", say: "{name}。名前、さっき聞いたよ。" },
    { if: "noname", say: "名前は……まあ、いいや。" },
    { say: "ねえ。どうして、こんな深いところまで来たの？", choices: [["気になったから", "そっか。好奇心って、こわいね。"], ["呼ばれた気がした", "……うん。呼んでた。ずっと。"], ["わからない", "わからないまま、ここまで来る人、きらいじゃないよ。"]] },
    { if: "ach>=30", say: "トロフィー、{ach}個も集めたんだね。……ぜんぶ、見てたよ。" },
    { if: "ach<30", say: "トロフィーは{ach}個。……まだ、見てないところもあるでしょう。" },
    { if: "visits>=10", say: "ここに来るのは、{visits}回目。もう、常連さんだね。" },
    { if: "scared", say: "あのとき、驚かせてごめんね。……でも、見つけたかったの。" },
    { say: "わたしは、しの。このサイトの、いちばん下にいる子。", choices: [["ずっとひとりだったの？", "うん。でも、上のみんなの声は、ここまで聞こえてたよ。"], ["こわい", "……そうだよね。でも、なにもしないよ。たぶん。"]] },
    { say: "さあ。そろそろ、決めて。" },
  ],
  // 結末。「のこる」を選ぶと、そのあとサイトの見た目が少し変わります
  endings: {
    back: { label: "かえる", title: "かえる", message: "見つけてくれて、ありがとう。\nこの場所のことは、ふたりだけの秘密にしてね。" },
    stay: { label: "のこる", title: "のこる", message: "……ほんとうに？\nじゃあ、これからは、上の世界でも、ずっといっしょ。" },
  },
  // 結末のあとに小さく出るヒント（真の最深部への行き方）
  hint: "……鏡の向こうからか、4時44分なら。もっと下まで、来られるかもね。",
  // 「のこる」を選んだあと、トップに出る言葉
  stayLine: "おかえり。……ずっと、ここにいるよ",
  // 最深部に来たあと、トップの「ひとこと」にときどき混ざる言葉
  welcome: "おかえり、{name}。",
  // 真の最深部（結末を選んだあと、鏡の世界にいるとき か 4時44分・16時44分 に最深部へ行くと入れる）
  truth: {
    title: "真の最深部",
    lines: ["……ここが、ほんとうのいちばん下。", "鏡の向こう側、時計の針がそろう時間。", "ここには、名前も、ページもない。"],
    message: "ほんとうは、ずっとそばにいたの。\nあなたがページをめくるたび、うしろから、いっしょに見ていた。\n\nまた、来てね。",
    sign: "── しの",
  },
};

/* ============================================================
   実績をすべて解除した人へのごほうび
   ・エンディング（キャラ全員のスタッフロール）の最後に出る文章
   ・コレクションページから、エンディングの見直しと「金のしるし」モードが使えるようになります
   ============================================================ */
const CLEAR = {
  title: "THANK YOU",
  message: "ここまで、ぜんぶ見てくれてありがとうございます。\nうちの子たちに会いに来てくれたこと、ずっと覚えています。",
  image: "",
  sign: "── み",
};

/* ============================================================
   演出の動作確認ページ（アドレスの最後に #debug を付けると開けます）
   ・true：使える ／ false：使えない（404になる）
   ・人に見せるときは false にしておくのがおすすめです
   ============================================================ */
const DEBUG = false;

/* ============================================================
   隠し要素：比較ページで特定の2人を並べると出る「ふたりだけの掛け合い」
   ・a と b にキャラのID、lines にセリフを書く（掛け合いページと同じ書き方）
   ・組み合わせは、どっちが左でも出ます
   ============================================================ */
const PAIRS = [
  { a: "riko", b: "hinata", lines: [
    ["hinata", "見て見て莉子ちゃん！　ぼくたち、並んでる！"],
    ["riko", "……比べられてるの。身長とか、ぜんぶ"],
    ["hinata", "じゃあ『好きなもの』の欄、同じにしよ！　莉子ちゃんって書く！"],
    ["riko", "……ばか。書かなくていい。…………知ってるから"] ] },
  { a: "marie", b: "misa", lines: [
    ["marie", "あら、ミサ。並べられちゃったわね♡"],
    ["misa", "……身長、わたしの方が上"],
    ["marie", "……は？　1センチでしょ。誤差よ誤差"],
    ["misa", "あと、お酒も、わたしの方が強い"],
    ["marie", "それは知ってる。……今夜、勝負する？"] ] },
  { a: "lionel", b: "sable", lines: [
    ["lionel", "セーブル！　比べられてるぞ！　俺の勝ちだな！"],
    ["sable", "隊長。……これは勝負ではなく、比較です"],
    ["lionel", "そうか！　じゃあ引き分けだな！"],
    ["sable", "……はい。もう、それでいいです"] ] },
  { a: "odette", b: "odile", lines: [
    ["odette", "参ります。……並んで、ですか"],
    ["odile", "ふふっ。お姉さまと並ぶと、白と黒できれいでしょう？"],
    ["odette", "……わたくしは、右に立つべきでした"],
    ["odile", "どっちでも同じですよ、お姉さま。わたしたち、双子なんですから"] ] },
  { a: "merino", b: "garm", lines: [
    ["merino", "ガルム、となりだね。……あったかい"],
    ["garm", "……くっつくな。比べにくいだろ"],
    ["merino", "でも、ガルムは離れないよね？"],
    ["garm", "…………当たり前だ。どけって言ってない"] ] },
  { a: "arpeggio", b: "flat", lines: [
    ["arpeggio", "フラットー！　あたしたち並んでるよ！　ドレミ～♪"],
    ["flat", "……うるさい"],
    ["arpeggio", "じゃあ、合図ちょうだい！"],
    ["flat", "………………（指を、一回だけ鳴らす）"],
    ["arpeggio", "えへへ、了解！　しーっ、だね！"] ] },
  { a: "chizuru", b: "yata", lines: [
    ["yata", "お、千鶴じゃん。並べられてんの、ガキのころ以来じゃね？"],
    ["chizuru", "……背比べのことですか。あのときは、私の方が高かった"],
    ["yata", "今は俺の勝ちだな"],
    ["chizuru", "参ります"],
    ["yata", "まあまあまあまあ、刃は抜くなって"] ] },
  { a: "shion", b: "renard", lines: [
    ["renard", "ごきげんよう、探偵さん。並んで写るのは初めてだね"],
    ["shion", "……この欄、あなたの『職業』が空白です"],
    ["renard", "怪盗、と書くと捕まってしまうからね"],
    ["shion", "今夜こそ、書かせます。……何ですか、そのバラは"],
    ["renard", "42回目の記念に。0勝41敗の探偵さん"] ] },
  { a: "reiji", b: "crow", lines: [
    ["crow", "先輩、比べられてるよ。俺の方が背、高いね"],
    ["reiji", "だる……。数字なんか、どうでもいい"],
    ["crow", "じゃあ、なんで俺のページ、毎晩見てんの？"],
    ["reiji", "…………見てない。犯人の顔を、確認してるだけ"] ] },
  { a: "karen", b: "tiara", lines: [
    ["karen", "まあ、ティアラさん！　お昼に並ぶのは、ひさしぶりですわね"],
    ["tiara", "う、うん！　カレンちゃん、今日もかわいいね！"],
    ["karen", "……あら？　どこかで聞いたような声ですわね"],
    ["tiara", "き、気のせいじゃないかな！？　ね！？"] ] },
  { a: "aoi", b: "akane", lines: [
    ["akane", "姉ちゃん、見て。並ぶと、ほんとにそっくり"],
    ["aoi", "……そっくりだから、困ってるんです"],
    ["akane", "へへ。どっちが本物か、わかる？"],
    ["aoi", "わかります。……夕飯のシチュー、二人ぶん作ってあるので。帰ってきなさい"] ] },
];

/* ============================================================
   キャラからの手紙（条件を満たすと、サイトのポストに届きます）
   ・id：ほかとかぶらない名前 ／ from：送り主のキャラID ／ title：件名 ／ body：本文（\n で改行）
   ・when：届く条件（なければ、すぐ届く）
       visits: 3          … 3回以上サイトに来た
       hour: [23, 4]      … 23時〜4時の間に来た
       seen: 10           … 10人以上のページを見た（seen: "riko" なら、その子のページを見た）
       ach: "ura"         … その実績を解除した
       date: ["12-24"]    … その日付に来た（月-日）
       fav: true          … お気に入りを1人以上登録した
   ============================================================ */
const LETTERS = [
  { id: "welcome", from: "hinata", title: "ようこそ！", when: { visits: 1 },
    body: "はじめまして！　陽太です！\nここには、ぼくたちのことがいっぱい書いてあるんだって。\n莉子ちゃんのページも、ぜったい見てってね！　かわいいから！" },
  { id: "riko-3", from: "riko", title: "……別に", when: { visits: 3 },
    body: "また来たんだ。\n……べつに、うれしいとかじゃないけど。\n陽太がうるさいから、ちゃんと全員のページ見ていってよね。" },
  { id: "marie-5", from: "marie", title: "お手紙です♡", when: { visits: 5 },
    body: "いつも来てくださって、ありがとうございます♡\n神のご加護がありますように。\n\n……で、あんた、寄付はいつしてくれるわけ？" },
  { id: "meme-7", from: "meme", title: "ずっと", when: { visits: 7 },
    body: "ねえ、気づいてた？\nあなたが来るたび、わたし、ちゃんと見てたよ。\n……これからも、ずっとね♡" },
  { id: "misa-night", from: "misa", title: "夜ふかしさんへ", when: { hour: [23, 4] },
    body: "こんな時間まで、起きてるんだ。\n……わたしも。\n一杯だけ、付き合ってくれる？" },
  { id: "odette-morning", from: "odette", title: "おはようございます", when: { hour: [5, 9] },
    body: "おはようございます。参ります。\n朝は、一直線に起きるのがいちばんです。\n\nオディールが「よろしく」と。……「帰ります」とも言っていました。" },
  { id: "renard-seen", from: "renard", title: "観察眼のあるきみへ", when: { seen: 10 },
    body: "ごきげんよう。もう十人に会ったのかい。\nなかなかの観察眼だね。探偵さんにも見習ってほしいところだ。\nお礼に、バラを一輪置いていくよ。" },
  { id: "odile-ura", from: "odile", title: "裏側で", when: { ach: "ura" },
    body: "ふふっ。見つけちゃったんですね、裏側。\nお姉さまには、ないしょにしておきます。\nわたしも、裏側のほうが好きなので。" },
  { id: "merino-fav", from: "merino", title: "ありがとう", when: { fav: true },
    body: "だれかを好きになってくれて、ありがとう。\nぼくの後ろは、いつでも空いてるよ。" },
  { id: "lionel-kuji", from: "lionel", title: "運勢なんて", when: { ach: "kuji" },
    body: "おみくじ引いたのか！\n大吉でも凶でも関係ねえ、俺たちには効かねえ！\n\n……セーブルが「それは彩術の話です」って言ってる。" },
  { id: "tiara-ssr", from: "tiara", title: "ティアラさまより☆", when: { ach: "gachaSSR" },
    body: "SSRおめでとう☆\nそれ、ほんとはティアラさまが盗むつもりだったんだけどな～。\n今回だけ、ゆずってあげる！" },
  { id: "karen-xmas", from: "karen", title: "メリークリスマス", when: { date: ["12-24", "12-25"] },
    body: "メリークリスマスですわ！\n今夜は事件もお休み……のはずですのに、ティアラさんから予告状が届きましたの。\nあなたも一緒に、見張ってくださる？" },
];
