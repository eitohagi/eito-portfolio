export type Project = {
  title: string;
  year: string;
  /** 短い事実の一覧。わかっているものだけ書く */
  facts: { label: string; value: string }[];
  text: string[];
  /** 正方形・音声付きの映像 */
  video?: { src: string; poster: string; label: string };
  link?: { label: string; href: string };
};

/** 参加したプロジェクト。上から順に表示する */
export const projects: Project[] = [
  {
    title: "Cafe Homeostasis",
    year: "2026",
    facts: [],
    text: ["ほめをテーマにしたコンセプトカフェの立ち上げに参加、映像作品を現在製作中"],
  },
  {
    title: "WOW Student Program 2026 — Ignite Your Creativity",
    year: "2026",
    facts: [
      { label: "主催", value: "WOW" },
      { label: "期間", value: "2026年8月4日 – 9月12日" },
      { label: "制作作品", value: "時雨光" },
    ],
    text: [
      "ビジュアルデザインスタジオWOWによる、学生のためのクリエイティブプログラムに参加。「未知なる時間」をテーマに、映像作品「時雨光」を制作した。",
      "光の変遷は現象の時雨である",
    ],
    video: {
      src: "/videos/shigure-hikari.mp4",
      poster: "/posters/shigure-hikari.jpg",
      label: "映像作品「時雨光」",
    },
    link: { label: "WOW STUDENT PROGRAM ↗", href: "https://studentprogram.wow.inc/" },
  },
];
