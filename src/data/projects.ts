export type Project = {
  id: string;
  title: string;
  description: string;
  body: string;
  tags: string[];
  image?: string;
  link?: string;
};

export const projects: Project[] = [
  {
    id: "imagination-studio",
    title: "Imagination Studio",
    description: "企画・開発・制作・運営を手がける合同会社。代表社員として運営。",
    body: "合同会社Imagination Studioは、企画・開発・制作・運営など幅広い活動を行う会社です。代表社員として運営しています。",
    tags: ["Company"],
    image: "/images/imagination-studio.jpg",
  },
  {
    id: "itouch-platform",
    title: "iTouch Platform",
    description:
      "大学・イベント向けの受付・チェックインプラットフォーム。学生証 / FeliCa / Apple Wallet 連携、iBeacon、E-POS を統合。",
    body: "iTouch Platformは、大学やイベント向けの受付・チェックインを統合するプラットフォームです。学生証やFeliCa、Apple Walletとの連携、iBeaconによる位置検知、E-POSとの統合など、物理とデジタルをつなぐ機能を備えています。",
    tags: ["TypeScript", "React", "NFC", "FeliCa"],
    image: "/images/itouch-platform.jpg",
  },
  {
    id: "imagination-server",
    title: "Imagination Server",
    description:
      "Minecraft / Bedrock サーバーの運用・開発。Discord 連携やアドオン開発を含むコミュニティプロジェクト。",
    body: "Imagination Serverは、Minecraft / Bedrockサーバーの運用・開発を行うコミュニティプロジェクトです。Discord連携やカスタムアドオンの開発など、技術的な取り組みを含みます。",
    tags: ["Minecraft", "Bedrock", "Discord"],
    image: "/images/imagination-server.jpg",
  },
  {
    id: "e-pos",
    title: "E-POS",
    description:
      "イベント向け電子決済・POS システム。iTouch Platform と連携。",
    body: "E-POSは、イベント向けの電子決済・POSシステムです。iTouch Platformと連携し、イベント会場での決済体験を提供します。",
    tags: ["POS", "Payment"],
    image: "/images/e-pos.jpg",
  },
];
