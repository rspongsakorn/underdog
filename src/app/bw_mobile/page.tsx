import type { Viewport } from "next";
import { getTappingByBranch } from "@/lib/contentful";
import BeerList from "./BeerList";

export const viewport: Viewport = {
  themeColor: "#1c2420",
};

export default async function BeerTapMobilePage() {
  const beers = await getTappingByBranch("Bangwa");

  return <BeerList beers={beers} />;
}
