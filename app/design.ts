/**
 * 文字の大きさ・余白・列の数などの設定。
 * npm run dev で開くと右下に「調整」ボタンが出て、画面を見ながら試せます。
 * mobile = 幅768px未満 / pc = 768px以上
 */

/**
 * Adobe Fonts の Web プロジェクトID（埋め込みコードの use.typekit.net/xxxxxxx.js の xxxxxxx）。
 * 空の間は、Mac / Windows に入っている明朝体で代用表示します。
 */
export const adobeFontsProjectId = "";

export type Param = {
  key: string;
  label: string;
  group: string;
  unit: "px" | "em" | "%" | "";
  min: number;
  max: number;
  step: number;
  mobile: number;
  pc: number;
};

export const params: Param[] = [
  { key: "opening-name", label: "名前の大きさ", group: "最初の画面", unit: "px", min: 14, max: 120, step: 1, mobile: 26, pc: 34 },
  { key: "opening-spacing", label: "名前の字間", group: "最初の画面", unit: "em", min: 0, max: 1.5, step: 0.05, mobile: 0.4, pc: 0.5 },
  { key: "opening-text", label: "紹介文の大きさ", group: "最初の画面", unit: "px", min: 10, max: 40, step: 1, mobile: 14, pc: 16 },
  { key: "eclipse-size", label: "日食の大きさ", group: "最初の画面", unit: "px", min: 200, max: 3600, step: 20, mobile: 860, pc: 1500 },
  { key: "eclipse-opacity", label: "日食の明るさ", group: "最初の画面", unit: "", min: 0, max: 1, step: 0.05, mobile: 0.9, pc: 0.9 },
  { key: "hand-size", label: "手の大きさ", group: "最初の画面", unit: "px", min: 80, max: 800, step: 5, mobile: 185, pc: 365 },
  { key: "hand-gap", label: "手と中心の間隔", group: "最初の画面", unit: "px", min: 0, max: 500, step: 5, mobile: 70, pc: 95 },
  { key: "bird-size", label: "鳥の大きさ", group: "最初の画面", unit: "px", min: 20, max: 300, step: 2, mobile: 50, pc: 84 },
  { key: "bird-count", label: "鳥の数", group: "最初の画面", unit: "", min: 0, max: 80, step: 1, mobile: 14, pc: 24 },
  { key: "bird-top", label: "鳥の高さ（上から）", group: "最初の画面", unit: "%", min: 0, max: 100, step: 1, mobile: 19, pc: 16 },
  { key: "work-columns", label: "一覧の列の数", group: "作品", unit: "", min: 1, max: 8, step: 1, mobile: 2, pc: 4 },
  { key: "work-title", label: "一覧の作品名", group: "作品", unit: "px", min: 10, max: 60, step: 1, mobile: 13, pc: 17 },
  { key: "work-gap", label: "作品どうしの間隔", group: "作品", unit: "px", min: 0, max: 80, step: 1, mobile: 2, pc: 2 },
  { key: "detail-title", label: "詳細の作品名", group: "作品", unit: "px", min: 24, max: 200, step: 1, mobile: 48, pc: 88 },
  { key: "detail-text", label: "説明文の大きさ", group: "作品", unit: "px", min: 12, max: 48, step: 1, mobile: 17, pc: 22 },
  { key: "detail-leading", label: "説明文の行間", group: "作品", unit: "", min: 1.2, max: 3, step: 0.05, mobile: 2, pc: 2.1 },
  { key: "spirit-text", label: "精神の文字", group: "そのほか", unit: "px", min: 14, max: 80, step: 1, mobile: 22, pc: 36 },
  { key: "closing-text", label: "最後の英文", group: "そのほか", unit: "px", min: 20, max: 140, step: 1, mobile: 32, pc: 72 },
  { key: "label", label: "小さな見出し", group: "そのほか", unit: "px", min: 9, max: 24, step: 1, mobile: 11, pc: 12 },
  { key: "side", label: "左右の余白", group: "そのほか", unit: "px", min: 8, max: 200, step: 2, mobile: 24, pc: 40 },
];

const declarations = (size: "mobile" | "pc") =>
  params.map((p) => `--${p.key}:${p[size]}${p.unit}`).join(";");

export const designCss = `:root{${declarations("mobile")}}@media(min-width:768px){:root{${declarations("pc")}}}`;
