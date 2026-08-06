import { getTappingByBranch } from "@/lib/contentful";
import BeerBoard from "./BeerBoard";

export default async function BeerTapMonitorPage() {
  const beers = await getTappingByBranch("Bangwa");

  return <BeerBoard beers={beers} />;
}
