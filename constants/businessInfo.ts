export const GOOGLE_BUSINESS_PROFILE_URL =
  "https://share.google/Flxe34FqJxHYky6pX";

export const BUSINESS_ADDRESS = {
  streetAddress:
    "Olulana Street, by Mojoda Central Mosque, off Adamo Bus-Stop",
  addressLocality: "Ikorodu",
  addressRegion: "Lagos",
  postalCode: "104101",
  addressCountry: "NG",
} as const;

export const BUSINESS_ADDRESS_LABEL =
  `${BUSINESS_ADDRESS.streetAddress}, ${BUSINESS_ADDRESS.addressLocality}, ${BUSINESS_ADDRESS.addressRegion} ${BUSINESS_ADDRESS.postalCode}`;
