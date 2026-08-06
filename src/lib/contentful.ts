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
