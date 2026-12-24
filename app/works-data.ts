/**
 * 作品データ。作品を増やすときは、この配列に1件足すだけで
 * トップの一覧・詳細ページ・サイトマップに反映されます。
 *
 * video   : 詳細ページ用（高画質）
 * preview : 一覧用（軽量版）
 * poster  : 読み込み中とSNS共有で使う静止画。静止画の作品ではこれが作品そのもの
 *
 * 静止画の作品は video と preview を書かず、imageSize に縦横のピクセル数を書く。
 * year と text は、決まっていなければ省略・空のままでよい（表示されない）。
 */
export type Work = {
  slug: string;
  title: string;
  year?: string;
  video?: string;
  preview?: string;
  poster: string;
  imageSize?: { width: number; height: number };
  /**
   * 一覧での見せ方。省略すると正方形に切り抜く
   * wide : 2マスぶんの幅で全体を見せる（左右いっぱいに絵がある映像）
   * whole: 1マスの中に全体を収める（背景が黒い映像）
   */
  tile?: "wide" | "whole";
  /** 段落ごとに分けて書く */
  text: string[];
};

export const works: Work[] = [
  {
    slug: "light",
    title: "灯り",
    year: "2026",
    video: "/videos/street-light.mp4",
    preview: "/videos/preview/light.mp4",
    poster: "/posters/light.jpg",
    text: [
      "人工の光、都市の空気、そして照明と人がつくり出す音のかすかな気配を探る映像作品。",
      "雨の夜、人工の光はただ街路を照らすだけではない。雨と出会い、空気の中に散らばり、私たちを包む気配の一部になる。この作品は、街灯と雨の出会いを粒子の動きによって描いている。光の物理的なふるまいをそのまま再現するのではなく、自然と人がつくったもののあいだに生まれる、かすかな調和に目を向けた。人の手を経た音と光が雨の中で応え合い、人工と自然のあいだにある風景をかたちづくる。",
    ],
  },
  {
    slug: "star-flower",
    title: "星月華",
    year: "2026",
    video: "/videos/star-flower.mp4",
    preview: "/videos/preview/star-flower.mp4",
    poster: "/posters/star-flower.jpg",
    text: [
      "星と光、そして星雲のゆがみから着想を得た、粒子による映像作品。",
      "光は、見ることはできても、手に取ることはできない。空間を通り抜け、手の届かないところへ消えていく。もし、光をとらえて留めておけるメタマテリアルのようなレンズがあったなら。この作品は、そんな想像から始まっている。宇宙を旅する光をその中に留めておけるなら、宇宙のひとかけらを手のひらに収めることもできるかもしれない。「星月華」は、光を留めるという発想を通して、本来とどまることのできないものから生まれる、小さな宇宙を思い描く。",
    ],
  },
  {
    slug: "noble-lady",
    title: "貴婦人",
    poster: "/posters/noble-lady.jpg",
    imageSize: { width: 986, height: 692 },
    text: ["幾何学と曲線の歪の関係の中にどこか不穏な影を感じさせる婦人の横顔となっている。"],
  },
  {
    slug: "deep-star",
    title: "深星",
    video: "/videos/deep-star.mp4",
    preview: "/videos/preview/deep-star.mp4",
    poster: "/posters/deep-star.jpg",
    text: ["星が爆発し、周りの塵や星と合体する生命的な合成を表現。"],
  },
  {
    slug: "flowing-wall",
    title: "流壁",
    video: "/videos/flowing-wall.mp4",
    preview: "/videos/preview/flowing-wall.mp4",
    poster: "/posters/flowing-wall.jpg",
    tile: "wide",
    text: ["岩石の壁が流体のように変遷する空間。"],
  },
  {
    slug: "planet",
    title: "惑星",
    video: "/videos/planet.mp4",
    preview: "/videos/preview/planet.mp4",
    poster: "/posters/planet.jpg",
    text: ["流星が惑星の周回軌道から外れ放散していく映像ではあるが、放散を続けるだけでなく相関を持ちながら蠢いている。"],
  },
  {
    slug: "hydrangea",
    title: "紫陽花",
    video: "/videos/hydrangea.mp4",
    preview: "/videos/preview/hydrangea.mp4",
    poster: "/posters/hydrangea.jpg",
    text: ["ノイズという人工的に生み出された不規則さに目を向け自然の風景を表現。"],
  },
  {
    slug: "life",
    title: "生命",
    video: "/videos/life.mp4",
    preview: "/videos/preview/life.mp4",
    poster: "/posters/life.jpg",
    tile: "whole",
    text: ["幾何学的、数学的事象から生命を考察した作品。光の色の重なりにも注目していただきたい。"],
  },
  {
    slug: "crystal-noise",
    title: "クリスタルノイズ",
    video: "/videos/crystal-noise.mp4",
    preview: "/videos/preview/crystal-noise.mp4",
    poster: "/posters/crystal-noise.jpg",
    tile: "whole",
    text: ["結晶化する水晶の成長とそれにリアクティブに反応するオブジェクトを配置。"],
  },
  {
    slug: "universe",
    title: "宇宙",
    video: "/videos/universe.mp4",
    preview: "/videos/preview/universe.mp4",
    poster: "/posters/universe.jpg",
    tile: "wide",
    text: ["自分の考える宇宙の現象を同時固有的に映像化した作品だ。"],
  },
];
