"use client";

import Link from "next/link";
import { useAha } from "@/lib/providers";
import { useEffect, useRef } from "react";

export default function Home() {
  const { tr, lang } = useAha();
  const heroCanvasRef = useRef<HTMLCanvasElement>(null);

  // Hero canvas: animated wave field
  useEffect(() => {
    const canvas = heroCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let raf = 0;
    let t0 = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = (now: number) => {
      const t = (now - t0) / 1000;
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.lineWidth = 1;
      const cols = 28;
      const rows = 14;
      const cw = rect.width / cols;
      const rh = rect.height / rows;
      for (let i = 0; i <= cols; i++) {
        for (let j = 0; j <= rows; j++) {
          const x = i * cw;
          const y = j * rh;
          const dx = x - rect.width / 2;
          const dy = y - rect.height / 2;
          const r = Math.sqrt(dx * dx + dy * dy);
          const wave = Math.sin(r / 36 - t * 1.6) * 0.5 + 0.5;
          const a = wave * 0.4 + 0.04;
          ctx.fillStyle = `rgba(255, 225, 90, ${a})`;
          ctx.beginPath();
          ctx.arc(x, y, 1.4 + wave * 1.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <canvas
          ref={heroCanvasRef}
          className="absolute inset-0 h-full w-full opacity-70"
          aria-hidden="true"
        />
        <div className="absolute inset-0 grid-bg opacity-20" aria-hidden="true" />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 40%, rgba(11,11,14,0) 0%, rgba(11,11,14,0.7) 70%, rgba(11,11,14,1) 100%)",
          }}
          aria-hidden="true"
        />
        <div className="container-aha relative py-24 md:py-36">
          <div className="max-w-4xl animate-slide-up">
            <div className="eyebrow mb-4">{tr("heroEyebrow")}</div>
            <h1 className="display-h1 mb-6">{tr("heroTitle")}</h1>
            <p className="max-w-2xl text-lg text-ash md:text-xl">{tr("heroSubtitle")}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/fourier-transform" className="btn-primary">
                {tr("heroCta")} →
              </Link>
              <a href="#why" className="btn-ghost">
                {tr("heroSecondary")}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="container-aha py-24 md:py-32">
        <div className="mb-12 max-w-2xl">
          <div className="eyebrow mb-3">{tr("featuredEyebrow")}</div>
          <h2 className="display-h2">{tr("featuredTitle")}</h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <CategoryCard
            href="/fourier-transform"
            eyebrow={tr("catMath")}
            title={tr("fourierTitle")}
            desc={tr("fourierSubtitle")}
            accent
          />
          <CategoryCard
            href="/sorting-algorithms"
            eyebrow={tr("catAlgo")}
            title={tr("sortingTitle")}
            desc={tr("sortingSubtitle")}
            accent
          />
          <CategoryCard
            href="/gravity-simulation"
            eyebrow={tr("catPhysics")}
            title={tr("gravityTitle")}
            desc={tr("gravitySubtitle")}
            accent
          />
        </div>
      </section>

      {/* WHY */}
      <section id="why" className="border-y border-smoke/40 bg-graphite/30">
        <div className="container-aha py-20 md:py-28">
          <div className="grid gap-12 md:grid-cols-[auto_1fr] md:gap-20">
            <div>
              <div className="eyebrow mb-3">{tr("whyEyebrow")}</div>
              <h2 className="display-h2 max-w-md">{tr("whyTitle")}</h2>
            </div>
            <p className="max-w-2xl text-lg leading-relaxed text-ash md:text-xl">
              {tr("whyBody")}
            </p>
          </div>
        </div>
      </section>

      {/* COMING SOON */}
      <section className="container-aha py-24 md:py-32">
        <div className="mb-12 max-w-2xl">
          <div className="eyebrow mb-3">{tr("comingSoonTitle")}</div>
          <h2 className="display-h2">{tr("comingSoonSub")}</h2>
        </div>
        <div className="grid gap-3 md:grid-cols-3 lg:grid-cols-5">
          {[
            "v2Linear",
            "v2Calculus",
            "v2Probability",
            "v2Waves",
            "v2Optics",
            "v2Mechanics",
            "v2BFS",
            "v2Dijkstra",
            "v2Trees",
            "v2Coding",
          ].map((k) => (
            <div
              key={k}
              className="rounded-xl border border-smoke/60 bg-graphite/40 px-4 py-5"
            >
              <div className="font-display text-lg">{tr(k as any)}</div>
              <div className="stat mt-1">{tr("comingSoon")}</div>
            </div>
          ))}
        </div>
      </section>
      {/* SOVEREIGN INFRASTRUCTURE FUNNEL */}
      <section id="psyverse-sovereign-funnel" className="border-t border-smoke/40 py-20 md:py-28">
        <div className="container-aha">
          <div className="eyebrow mb-3">
            {lang === "zh" ? "现实主权基础设施 · 零中介抽成" : "SOVEREIGN INFRASTRUCTURE · 0% PLATFORM FEE"}
          </div>
          <h2 className="display-h2 mb-4 max-w-3xl">
            {lang === "zh"
              ? "别再让 12% 平台抽成每月吞掉 $400+ 现金流"
              : "Stop Losing $400+/mo on 12% Platform Fees"}
          </h2>
          <p className="mb-10 max-w-3xl text-base leading-relaxed text-ash md:text-lg">
            {lang === "zh"
              ? "散买各类 SaaS 与 AI API 每月烧掉 $2,632 和每周 20+ 小时，但是闭源套壳平台依然锁死你的利润率。耗时 30 天实测 130 款在线工具后，可先花 $9 入手核心 5 件套体验版，或直接把 128 套自托管 Node/CLI 源码包（$59 对比单买 $2,632 立省 $2,573）与 18 万字《现实主权》数字 OS（¥99 / $29）打包交付，支持 5 链 USDC/USDT、PayPal 与微信支付宝 0 抽成秒发。"
              : "Renting fragmented SaaS & AI APIs drains $2,632 and 20+ hours every week, however closed wrappers lock you out of your own margins. After 30 days auditing 130 live tools, start with the $9 Top-5 Starter Pack or bundle all 128 self-hosted Node/CLI kits ($59 vs $2,632 — save $2,573) plus the 180k-word Reality Sovereignty Digital OS ($29) with 0%-fee 5-chain USDC/USDT, PayPal & WeChat/Alipay checkout."}
          </p>
          <div className="grid gap-px bg-smoke/40 md:grid-cols-2">
            <a
              href="https://psyverse.fun/pay?src=aha-psyverse&sku=master"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-ink p-8 transition-colors hover:bg-graphite md:p-10"
            >
              <div className="font-mono text-xs tracking-[0.2em] text-spark">
                {lang === "zh" ? "旗舰著作 · ¥99 / ¥199 · $29 / $49" : "DIGITAL OS · $29 / $49 · ¥99 / ¥199"}
              </div>
              <h3 className="mt-3 font-display text-2xl tracking-tight transition-colors group-hover:text-spark md:text-3xl">
                {lang === "zh" ? "《现实主权》五卷本数字自贩机 →" : "Reality Sovereignty Digital Edition →"}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ash md:text-base">
                {lang === "zh"
                  ? "94 页精排矢量 PDF + 离线交互 Web-Book + Obsidian 双链知识库，直连 0% 抽成主权收银台。"
                  : "94-page vector PDF + offline Web-Book + Obsidian vault covering sovereign systems and direct checkout."}
              </p>
            </a>
            <a
              href="https://psyverse.fun/pay?src=aha-psyverse&sku=sovereign-ai#arsenal"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-ink p-8 transition-colors hover:bg-graphite md:p-10"
            >
              <div className="font-mono text-xs tracking-[0.2em] text-coral">
                {lang === "zh" ? "生产源码合辑 · $59 对比 $2,632（省 $2,573）" : "ALL-128-KIT · $59 VS $2,632 (SAVE $2,573)"}
              </div>
              <h3 className="mt-3 font-display text-2xl tracking-tight transition-colors group-hover:text-coral md:text-3xl">
                {lang === "zh" ? "Sovereign AI 128 件套源码包（130 工具）→" : "Sovereign AI All-128-Kit Bundle (130 Tools) →"}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ash md:text-base">
                {lang === "zh"
                  ? "130 款在线 Base USDC x402 API & MCP 端点 + 128 套 MIT 自托管源码包，支持 5 链 USDC/USDT 秒验解锁或 $9 核心 5 件套体验。"
                  : "130 live Base USDC x402 APIs & MCP endpoints plus 128 MIT self-hosted kits with 5-chain USDC/USDT verification or $9 Top-5 Starter Pack."}
              </p>
            </a>
          </div>
          <div className="mt-6 flex flex-wrap gap-6 font-mono text-[11px] uppercase tracking-[0.16em] text-ash">
            <a href="https://psyverse.fun/pay?src=aha-psyverse&sku=sovereign-ai&tier=starter#arsenal" target="_blank" rel="noopener noreferrer" className="hover:text-spark transition-colors">
              {lang === "zh" ? "$9 核心 5 件套体验版 ↗" : "$9 Top-5 Starter Pack ↗"}
            </a>
            <a href="https://sovereign-ai.psyverse.fun/sample?src=aha-psyverse" target="_blank" rel="noopener noreferrer" className="hover:text-spark transition-colors">
              {lang === "zh" ? "免费试用包 ↗" : "Free Sample Kit ↗"}
            </a>
            <a href="https://sovereign-ai.psyverse.fun/?src=aha-psyverse" target="_blank" rel="noopener noreferrer" className="hover:text-spark transition-colors">
              {lang === "zh" ? "Sovereign AI Hub 工具总站 ↗" : "Sovereign AI Hub ↗"}
            </a>
            <a href="https://ai-for-money.psyverse.fun/?src=aha-psyverse" target="_blank" rel="noopener noreferrer" className="hover:text-spark transition-colors">
              {lang === "zh" ? "AI 搞钱实战配方库 ↗" : "AI for Money Playbooks ↗"}
            </a>
            <a href="https://bluefruit.psyverse.fun/?src=aha-psyverse" target="_blank" rel="noopener noreferrer" className="hover:text-spark transition-colors">
              {lang === "zh" ? "蓝果短剧 · 12 节点 GPU ↗" : "BlueFruit Studio ↗"}
            </a>
            <a href="https://psyverse.fun/payment?src=aha-psyverse" target="_blank" rel="noopener noreferrer" className="hover:text-spark transition-colors">
              {lang === "zh" ? "微信 · 支付宝 · USDC · PayPal ↗" : "WeChat · Alipay · USDC · PayPal ↗"}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

function CategoryCard({
  href,
  eyebrow,
  title,
  desc,
  accent,
}: {
  href: string;
  eyebrow: string;
  title: string;
  desc: string;
  accent?: boolean;
}) {
  return (
    <Link href={href} className="group">
      <div className="card relative h-full overflow-hidden">
        <div className="eyebrow mb-4">{eyebrow}</div>
        <h3 className="font-display text-2xl tracking-tight md:text-3xl">{title}</h3>
        <p className="mt-3 text-sm text-ash md:text-base">{desc}</p>
        <div className="mt-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-spark transition group-hover:gap-3">
          Explore →
        </div>
        {accent && (
          <div
            className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-0 blur-3xl transition group-hover:opacity-50"
            style={{ background: "#FFE15A" }}
          />
        )}
      </div>
    </Link>
  );
}
