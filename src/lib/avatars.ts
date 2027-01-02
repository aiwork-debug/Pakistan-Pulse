/*
 * Profile photos, keyed by username or research-profile slug. Files live in
 * public/demo/avatars/. Anyone not listed gets their initials.
 *
 * Note from the WaningDay handover: record each photo's source, creator, licence and credit,
 * never present an AI-generated portrait as an authentic photograph, and never imply that a
 * research-profile subject wrote or endorsed WaningDay content.
 */
const PHOTOS: Record<string, string> = {
  // Portraits supplied by WaningDay (PDF A, 29 December 2026), in public/demo/portraits/.
  // Only Shahbaz Gill's is licensed (CC BY 3.0); the rest still need permission recorded.
  "shahbaz-gill": "/demo/portraits/shahbaz-gill.jpg",
  "imran-riaz-khan": "/demo/portraits/imran-riaz-khan.jpg",
  "moeed-pirzada": "/demo/portraits/moeed-pirzada.jpg",
  "sabir-shakir": "/demo/portraits/sabir-shakir.jpg",
  "wajahat-saeed-khan": "/demo/portraits/wajahat-saeed-khan.jpg",
  "arshad-sharif": "/demo/portraits/arshad-sharif.jpg",
  // Files kept for profiles not yet added (they need claim-by-claim checks first).
  "mirza-shehzad-akbar": "/demo/avatars/mirza-shehzad-akbar.png",
  "qasim-khan-soori": "/demo/avatars/qasim-khan-soori.png",
};

export function avatarPhotoFor(username: string): string | null {
  return PHOTOS[username] ?? null;
}

/** Credit lines for openly licensed portraits, shown on the full profile card. */
const PHOTO_CREDITS: Record<string, string> = {
  "shahbaz-gill": "Photo: Lahore News HD / Wikimedia Commons, CC BY 3.0 (cropped)",
};

export function avatarCreditFor(username: string): string | null {
  return PHOTO_CREDITS[username] ?? null;
}
