import { createClient } from "contentful";

const spaceId = process.env.CONTENTFUL_SPACE_ID;
const accessToken = process.env.CONTENTFUL_ACCESS_TOKEN;

if (!spaceId || !accessToken) {
  throw new Error(
    "Missing CONTENTFUL_SPACE_ID or CONTENTFUL_ACCESS_TOKEN environment variables"
  );
}

export const contentfulClient = createClient({
  space: spaceId,
  accessToken,
  environment: process.env.CONTENTFUL_ENVIRONMENT || "master",
});

export type TappingBeer = {
  id: string;
  name: string;
  style: string;
  abv: number;
  price: number;
  priceLitre: number;
  imageUrl: string | null;
};

export async function getTappingByBranch(branch: string): Promise<TappingBeer[]> {
  const res = await contentfulClient.getEntries({
    content_type: "tapping",
    "fields.branch": branch,
    include: 2,
    limit: 1,
  });

  const tapping = res.items[0];
  if (!tapping) return [];

  const list = (tapping.fields.list ?? []) as Array<{
    fields: {
      name: string;
      style: string;
      abv: number;
      price: number;
      priceLitre: number;
      image?: { fields: { file: { url: string } } };
    };
    sys: { id: string };
  }>;

  return list.map((beer) => ({
    id: beer.sys.id,
    name: beer.fields.name,
    style: beer.fields.style,
    abv: beer.fields.abv,
    price: beer.fields.price,
    priceLitre: beer.fields.priceLitre,
    imageUrl: beer.fields.image ? `https:${beer.fields.image.fields.file.url}` : null,
  }));
}
