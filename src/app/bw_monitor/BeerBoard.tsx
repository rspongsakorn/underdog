"use client";

import { useEffect, useState } from "react";
import { Caveat, Oswald, Kanit, Inter } from "next/font/google";
import type { TappingBeer } from "@/lib/contentful";

const STAGE_WIDTH = 1920;
const STAGE_HEIGHT = 1080;

function useStageScale() {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (w > 0 && h > 0) {
        setScale(Math.min(w / STAGE_WIDTH, h / STAGE_HEIGHT));
      }
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(document.documentElement);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  return scale;
}

const caveat = Caveat({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-caveat" });
const oswald = Oswald({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-oswald" });
const kanit = Kanit({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-kanit" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-inter" });

function BeerIcon({ imageUrl }: { imageUrl: string | null }) {
  return (
    <div
      className="flex-shrink-0 w-[104px] h-[104px] rounded-full flex items-center justify-center text-[44px] overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: imageUrl ? `url('${imageUrl}')` : undefined,
        background: imageUrl ? undefined : "radial-gradient(circle at 35% 30%, oklch(0.55 0.13 60), oklch(0.32 0.08 60))",
        boxShadow:
          "0 0 0 2px oklch(0.95 0.03 95 / 0.35), 0 0 0 6px oklch(0.95 0.03 95 / 0.1)",
      }}
    >
      {!imageUrl && "🍺"}
    </div>
  );
}

function BeerDivider() {
  return (
    <div
      className="w-full my-[7px]"
      style={{ borderTop: "1px dashed oklch(0.95 0.02 95 / 0.22)" }}
    />
  );
}

const PROMO_ORANGE = "oklch(0.82 0.155 70)";

function PromoTag() {
  return (
    <div
      className={`${caveat.className} flex-shrink-0 self-center font-bold leading-none whitespace-nowrap px-4 pt-1 pb-1.5 ml-2 rounded-sm`}
      style={{
        transform: "rotate(-5deg)",
        fontSize: 30,
        color: "oklch(0.22 0.035 58)",
        background: "linear-gradient(180deg, oklch(0.82 0.155 70), oklch(0.73 0.165 58))",
        boxShadow: "0 8px 18px -10px oklch(0 0 0 / 0.8)",
      }}
    >
      Promotion!
    </div>
  );
}

function PriceColumn({ label, price, promo }: { label: string; price: number; promo: boolean }) {
  return (
    <div className="flex flex-col items-center">
      <span
        className={`${inter.className} font-medium uppercase`}
        style={{ fontSize: 17, color: "oklch(0.75 0.15 55)", letterSpacing: "2px" }}
      >
        {label}
      </span>
      <span
        className={`${inter.className} font-semibold leading-[1.15]`}
        style={{
          fontSize: promo ? 42 : 34,
          color: promo ? PROMO_ORANGE : "oklch(0.98 0.015 95)",
          letterSpacing: "0.2px",
        }}
      >
        {price}
        <span className="font-medium ml-[3px]" style={{ fontSize: promo ? 30 : 25 }}>
          ฿
        </span>
      </span>
    </div>
  );
}

function BeerRow({
  beer,
  num,
  soldOut,
  onToggle,
}: {
  beer: TappingBeer;
  num: number;
  soldOut: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      onClick={onToggle}
      className="relative flex items-center gap-5 py-[9px] px-1.5 cursor-pointer box-border"
    >
      {soldOut && (
        <div
          className="absolute -inset-1 flex items-center justify-center z-10"
          style={{ background: "oklch(0.2 0.012 160 / 0.72)" }}
        >
          <div
            className={`${caveat.className} font-bold text-[40px] tracking-wide -rotate-3 pb-0.5 px-3.5`}
            style={{
              color: "oklch(0.86 0.09 40)",
              borderBottom: "3px solid oklch(0.75 0.11 40 / 0.7)",
            }}
          >
            sold out
          </div>
        </div>
      )}
      <BeerIcon imageUrl={beer.imageUrl} />
      <div className="flex-1 min-w-0 flex flex-col justify-center">
        <div className="flex items-baseline gap-3">
          <span
            className={`${caveat.className} font-semibold flex-shrink-0`}
            style={{ fontSize: 30, color: "oklch(0.88 0.05 95 / 0.72)" }}
          >
            {num}.
          </span>
          <span
            className={`${caveat.className} font-bold leading-[1.05]`}
            style={{ fontSize: 50, color: "oklch(0.97 0.012 95)", letterSpacing: "0.5px" }}
          >
            {beer.name}
          </span>
          {beer.isPromotion && <PromoTag />}
        </div>
        <div className="flex items-center gap-3 mt-0.5 pl-[34px]">
          <span
            className={`${inter.className} font-medium uppercase`}
            style={{ fontSize: 15, color: "oklch(0.86 0.055 165)", letterSpacing: "3px" }}
          >
            {beer.style}
          </span>
          <span
            className="w-[5px] h-[5px] rounded-full flex-shrink-0"
            style={{ background: "oklch(0.8 0.05 95 / 0.5)" }}
          />
          <span
            className={`${caveat.className} font-semibold`}
            style={{ fontSize: 27, color: "oklch(0.92 0.08 92)" }}
          >
            {beer.abv}% abv
          </span>
        </div>
      </div>
      <div className="flex gap-6 flex-shrink-0 items-end justify-center min-w-[200px] ml-4">
        <PriceColumn label="330 ml" price={beer.price} promo={beer.isPromotion} />
        {beer.priceLitre != null && (
          <PriceColumn label="1 liter" price={beer.priceLitre} promo={beer.isPromotion} />
        )}
      </div>
    </div>
  );
}

export default function BeerBoard({ beers }: { beers: TappingBeer[] }) {
  const [soldOut, setSoldOut] = useState<Record<string, boolean>>({});
  const scale = useStageScale();

  const toggle = (id: string) => setSoldOut((s) => ({ ...s, [id]: !s[id] }));

  const mid = Math.ceil(beers.length / 2);
  const leftItems = beers.slice(0, mid);
  const rightItems = beers.slice(mid);

  return (
    <div className="fixed inset-0 flex items-center justify-center overflow-hidden bg-black">
      <div
        className={`${caveat.variable} ${oswald.variable} ${kanit.variable} ${inter.variable} relative overflow-hidden`}
        style={{
          width: STAGE_WIDTH,
          height: STAGE_HEIGHT,
          flexShrink: 0,
          transform: `scale(${scale})`,
          background:
            "radial-gradient(ellipse 1500px 1000px at 50% 32%, oklch(0.29 0.018 162), oklch(0.185 0.013 160) 82%)",
          fontFamily: "var(--font-caveat)",
        }}
      >
      <div
        className="absolute inset-0 pointer-events-none opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(oklch(1 0 0 / 0.055) 1px, transparent 1.6px)",
          backgroundSize: "3px 3px",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 620px 260px at 22% 22%, oklch(1 0 0 / 0.045), transparent 70%), radial-gradient(ellipse 520px 300px at 78% 72%, oklch(1 0 0 / 0.035), transparent 70%), radial-gradient(ellipse 400px 180px at 55% 90%, oklch(1 0 0 / 0.03), transparent 70%)",
        }}
      />
      <div className="relative flex flex-col items-center gap-3 pt-11">
        <div
          className="relative flex items-center justify-center py-4 px-[90px] pb-[18px] rounded-sm -rotate-[0.5deg]"
          style={{
            background:
              "linear-gradient(180deg, oklch(0.82 0.155 70), oklch(0.73 0.165 58))",
            boxShadow: "0 14px 30px -18px oklch(0 0 0 / 0.8)",
          }}
        >
          <div
            className="absolute inset-[5px] rounded-sm pointer-events-none"
            style={{ border: "1px solid oklch(0.25 0.05 55 / 0.35)" }}
          />
          <div
            className={`${oswald.className} font-bold uppercase leading-none`}
            style={{ fontSize: 56, color: "oklch(0.22 0.035 58)", letterSpacing: "7px" }}
          >
            Craft Beer on Tap
          </div>
        </div>
        <div
          className={`${inter.className} font-medium uppercase`}
          style={{ fontSize: 15, letterSpacing: "7px", color: "oklch(0.86 0.055 165)" }}
        >
          {beers.length} taps · poured fresh daily
        </div>
      </div>

      <div
        className="absolute left-1/2 w-px pointer-events-none"
        style={{
          top: 190,
          bottom: 52,
          backgroundImage:
            "linear-gradient(180deg, oklch(0.95 0.02 95 / 0.3) 55%, transparent 55%)",
          backgroundSize: "1px 14px",
        }}
      />

      <div className="relative grid grid-cols-2 gap-11 px-12 pt-8 pb-8">
        <div className="flex flex-col justify-center">
          {leftItems.map((beer, i) => (
            <div key={beer.id}>
              {i > 0 && <BeerDivider />}
              <BeerRow
                beer={beer}
                num={i + 1}
                soldOut={!!soldOut[beer.id]}
                onToggle={() => toggle(beer.id)}
              />
            </div>
          ))}
        </div>
        <div className="flex flex-col justify-center">
          {rightItems.map((beer, i) => (
            <div key={beer.id}>
              {i > 0 && <BeerDivider />}
              <BeerRow
                beer={beer}
                num={mid + i + 1}
                soldOut={!!soldOut[beer.id]}
                onToggle={() => toggle(beer.id)}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
    </div>
  );
}
