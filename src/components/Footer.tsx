"use client";

import { useAha } from "@/lib/providers";

const ECOSYSTEM_LINKS = [
  { href: "https://architect.psyverse.fun", en: "Architect", zh: "文明架构师" },
  { href: "https://chainmind.psyverse.fun", en: "ChainMind", zh: "链脑" },
  { href: "https://convergence.psyverse.fun", en: "Convergence", zh: "趋同图谱" },
  { href: "https://ideaspace.psyverse.fun", en: "IdeaSpace", zh: "概念空间" },
  { href: "https://ledger.psyverse.fun", en: "Ledger", zh: "生命账簿" },
  { href: "https://litho.psyverse.fun/?src=aha-psyverse", en: "Litho Workbench", zh: "光刻协作台" },
  { href: "https://bluefruit.psyverse.fun/?src=aha-psyverse", en: "BlueFruit", zh: "蓝果短剧" },
  { href: "https://ai-for-money.psyverse.fun/?src=aha-psyverse", en: "AI for Money", zh: "AI for Money" },
  { href: "https://potential.psyverse.fun", en: "Potential", zh: "繁星计划" },
  { href: "https://sovereignty.psyverse.fun", en: "Sovereignty", zh: "个人主权" },
  { href: "https://meaning.psyverse.fun", en: "Meaning", zh: "意义引擎" },
  { href: "https://platforms.psyverse.fun", en: "Platforms", zh: "发布矩阵" },
  { href: "https://psyverse-os.psyverse.fun", en: "Psyverse OS", zh: "主权OS" },
  { href: "https://genesis.psyverse.fun", en: "Genesis", zh: "文明推演" },
  { href: "https://sovereign-ai.psyverse.fun/?src=aha-psyverse", en: "Sovereign AI Hub (130 Tools)", zh: "Sovereign AI（130 工具）" },
  { href: "https://psyverse.fun/atlas?src=aha-psyverse", en: "Atlas", zh: "生态图谱" },
  { href: "https://psyverse.fun/pay?src=aha-psyverse&sku=master", en: "Reality Sovereignty", zh: "《现实主权》" },
  { href: "https://psyverse.fun/pay?src=aha-psyverse&sku=sovereign-ai&tier=starter#arsenal", en: "$9 Top-5 Starter Pack", zh: "$9 核心 5 件套" },
  { href: "https://psyverse.fun/pay?src=aha-psyverse&sku=sovereign-ai#arsenal", en: "All-128-Kit ($59)", zh: "128件套源码($59)" },
  { href: "https://psyverse.fun/payment?src=aha-psyverse", en: "Settlement", zh: "官方收款" },
];

export function Footer() {
  const { tr, lang } = useAha();
  return (
    <footer className="hairline mt-32">
      <div className="container-aha flex flex-col gap-6 py-12">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="font-display text-2xl tracking-tight">aha</div>
            <div className="mt-1 text-sm text-ash">{tr("footerTagline")}</div>
          </div>
          <div className="font-mono text-xs uppercase tracking-[0.14em] text-ash">
            {tr("footerPart")}{" "}
            <a href="https://psyverse.fun" className="text-paper hover:text-spark">
              {tr("footerPsyverse")}
            </a>
          </div>
        </div>
        <nav
          aria-label="Psyverse ecosystem"
          className="hairline flex flex-wrap items-center gap-x-5 gap-y-2 pt-5 font-mono text-[11px] uppercase tracking-[0.12em] text-ash"
        >
          {ECOSYSTEM_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-spark transition-colors"
            >
              {lang === "zh" ? item.zh : item.en}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
