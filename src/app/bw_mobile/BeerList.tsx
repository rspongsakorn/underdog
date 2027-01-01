import { Caveat, Oswald, Inter } from "next/font/google";
import type { TappingBeer } from "@/lib/contentful";

const caveat = Caveat({ subsets: ["latin"], weight: ["600", "700"] });
const oswald = Oswald({ subsets: ["latin"], weight: ["700"] });
const inter = Inter({ subsets: ["latin"], weight: ["500", "600"] });

const ORANGE_GRADIENT = "linear-gradient(180deg, oklch(0.82 0.155 70), oklch(0.73 0.165 58))";
const PROMO_ORANGE = "oklch(0.82 0.155 70)";
const LABEL_ORANGE = "oklch(0.75 0.15 55)";
const MINT = "oklch(0.86 0.055 165)";
const DARK_INK = "oklch(0.22 0.035 58)";

function BeerIcon({ name, imageUrl }: { name: string; imageUrl: string | null }) {
  return (
    <div
      role="img"
      aria-label={name}
      className="flex-shrink-0 self-center w-[30%] md:w-[55%] md:max-w-[200px] aspect-square rounded-full flex items-center justify-center text-5xl bg-cover bg-center"
      style={{
        ...(imageUrl
          ? { backgroundImage: `url('${imageUrl}')` }
          : { background: "radial-gradient(circle at 35% 30%, oklch(0.55 0.13 60), oklch(0.32 0.08 60))" }),
        boxShadow: "0 0 0 2px oklch(0.95 0.03 95 / 0.35), 0 0 0 5px oklch(0.95 0.03 95 / 0.1)",
      }}
    >
      {!imageUrl && "🍺"}
    </div>
  );
}

function PromoTag() {
  return (
    <span
      className={`${caveat.className} inline-block font-bold leading-none whitespace-nowrap px-2.5 pt-0.5 pb-1 rounded-sm text-lg`}
      style={{
        transform: "rotate(-4deg)",
        color: DARK_INK,
        background: ORANGE_GRADIENT,
        boxShadow: "0 6px 14px -8px oklch(0 0 0 / 0.8)",
      }}
    >
      Promotion!
    </span>
  );
}

function Price({ label, price, promo }: { label: string; price: number; promo: boolean }) {
  return (
    <div className="flex items-baseline gap-2 md:flex-col md:items-center md:gap-1">
      <span
        className={`${inter.className} font-medium uppercase text-xs tracking-[2px]`}
        style={{ color: LABEL_ORANGE }}
      >
        {label}
      </span>
      <span
        className={`${inter.className} font-semibold leading-none md:leading-9 ${promo ? "text-2xl md:text-3xl" : "text-xl md:text-2xl"}`}
        style={{ color: promo ? PROMO_ORANGE : "oklch(0.98 0.015 95)" }}
      >
        {price}
        <span className="font-medium ml-0.5 text-[0.75em]">฿</span>
      </span>
    </div>
  );
}

function BeerCard({ beer, num }: { beer: TappingBeer; num: number }) {
  return (
    <li
      className="relative flex gap-4 rounded-xl p-4 md:flex-col md:items-center md:text-center md:gap-4 md:px-6 md:pt-8 md:pb-6"
      style={{
        background: "oklch(1 0 0 / 0.035)",
        border: "1px dashed oklch(0.95 0.02 95 / 0.2)",
      }}
    >
      <span
        className={`${caveat.className} hidden md:block absolute top-3 left-5 font-semibold text-2xl`}
        style={{ color: "oklch(0.88 0.05 95 / 0.72)" }}
      >
        {num}.
      </span>
      {beer.isPromotion && (
        <span className="hidden md:block absolute top-4 right-4">
          <PromoTag />
        </span>
      )}
      <BeerIcon name={beer.name} imageUrl={beer.imageUrl} />
      <div className="flex-1 min-w-0 md:w-full md:flex md:flex-col md:items-center">
        <h2
          className={`${caveat.className} font-bold text-3xl md:text-4xl leading-[1.1] break-words`}
          style={{ color: "oklch(0.97 0.012 95)" }}
        >
          <span
            className="font-semibold text-xl mr-2 md:hidden"
            style={{ color: "oklch(0.88 0.05 95 / 0.72)" }}
          >
            {num}.
          </span>
          {beer.name}
          {beer.isPromotion && (
            <span className="ml-2 align-middle md:hidden">
              <PromoTag />
            </span>
          )}
        </h2>
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 mt-1 md:mb-4 md:justify-center">
          <span
            className={`${inter.className} font-medium uppercase text-xs tracking-[2.5px]`}
            style={{ color: MINT }}
          >
            {beer.style}
          </span>
          <span className="flex items-center gap-2.5 whitespace-nowrap">
            <span
              aria-hidden
              className="w-1 h-1 rounded-full flex-shrink-0"
              style={{ background: "oklch(0.8 0.05 95 / 0.5)" }}
            />
            <span
              className={`${caveat.className} font-semibold text-xl`}
              style={{ color: "oklch(0.92 0.08 92)" }}
            >
              {beer.abv}% abv
            </span>
          </span>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-1.5 mt-3 md:mt-auto md:pt-4 md:w-full md:justify-center md:gap-x-12 md:border-t md:border-dashed md:border-[oklch(0.95_0.02_95/0.2)]">
          <Price label="330 ml" price={beer.price} promo={beer.isPromotion} />
          {beer.priceLitre != null && (
            <Price label="1 liter" price={beer.priceLitre} promo={beer.isPromotion} />
          )}
        </div>
      </div>
    </li>
  );
}

export default function BeerList({ beers }: { beers: TappingBeer[] }) {
  return (
    <main
      className="flex-1 min-h-screen px-4 pt-8 pb-12 md:px-8 md:pt-12"
      style={{
        background:
          "radial-gradient(ellipse 120% 80% at 50% 0%, oklch(0.29 0.018 162), oklch(0.185 0.013 160) 80%) fixed",
        backgroundColor: "oklch(0.185 0.013 160)",
      }}
    >
      <header className="flex flex-col items-center gap-3 mb-8 md:mb-10">
        <div
          className="relative px-6 py-3 md:px-12 md:py-4 rounded-sm -rotate-[0.5deg]"
          style={{ background: ORANGE_GRADIENT, boxShadow: "0 14px 30px -18px oklch(0 0 0 / 0.8)" }}
        >
          <div
            className="absolute inset-[4px] rounded-sm pointer-events-none"
            style={{ border: "1px solid oklch(0.25 0.05 55 / 0.35)" }}
          />
          <h1
            className={`${oswald.className} font-bold uppercase leading-none text-2xl tracking-[4px] md:text-4xl md:tracking-[6px] text-center`}
            style={{ color: DARK_INK }}
          >
            Craft Beer on Tap
          </h1>
        </div>
        <p
          className={`${inter.className} font-medium uppercase text-[11px] tracking-[4px] md:text-xs md:tracking-[6px] text-center`}
          style={{ color: MINT }}
        >
          {beers.length} taps · poured fresh daily
        </p>
      </header>

      {beers.length === 0 ? (
        <p className={`${caveat.className} text-center text-2xl`} style={{ color: MINT }}>
          No beers on tap right now.
        </p>
      ) : (
        <ol className="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
          {beers.map((beer, i) => (
            <BeerCard key={beer.id} beer={beer} num={i + 1} />
          ))}
        </ol>
      )}
    </main>
  );
}
