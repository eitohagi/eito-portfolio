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
    text: [],
  },
  {
    slug: "deep-star",
    title: "深星",
    video: "/videos/deep-star.mp4",
    preview: "/videos/preview/deep-star.mp4",
    poster: "/posters/deep-star.jpg",
    text: [],
  },
  {
    slug: "flowing-wall",
    title: "流壁",
    video: "/videos/flowing-wall.mp4",
    preview: "/videos/preview/flowing-wall.mp4",
    poster: "/posters/flowing-wall.jpg",
    tile: "wide",
    text: [],
  },
  {
    slug: "rainbow-fish",
    title: "虹魚",
    video: "/videos/rainbow-fish.mp4",
    preview: "/videos/preview/rainbow-fish.mp4",
    poster: "/posters/rainbow-fish.jpg",
    text: [],
  },
  {
    slug: "planet",
    title: "惑星",
    video: "/videos/planet.mp4",
    preview: "/videos/preview/planet.mp4",
    poster: "/posters/planet.jpg",
    text: [],
  },
  {
    slug: "hydrangea",
    title: "紫陽花",
    video: "/videos/hydrangea.mp4",
    preview: "/videos/preview/hydrangea.mp4",
    poster: "/posters/hydrangea.jpg",
    text: [],
  },
  {
    slug: "life",
    title: "生命",
    video: "/videos/life.mp4",
    preview: "/videos/preview/life.mp4",
    poster: "/posters/life.jpg",
    tile: "whole",
    text: [],
  },
  {
    slug: "universe",
    title: "宇宙",
    video: "/videos/universe.mp4",
    preview: "/videos/preview/universe.mp4",
    poster: "/posters/universe.jpg",
    tile: "wide",
    text: [],
  },
];
