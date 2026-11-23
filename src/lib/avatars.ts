/*
 * Profile photos, keyed by username or research-profile slug. Files live in
 * public/demo/avatars/. Anyone not listed gets their initials.
 *
 * Note from the WaningDay handover: record each photo's source, creator, licence and credit,
 * never present an AI-generated portrait as an authentic photograph, and never imply that a
 * research-profile subject wrote or endorsed WaningDay content.
 */
const PHOTOS: Record<string, string> = {
  "imran-riaz-khan": "/demo/avatars/imran-riaz-khan.png",
  "moeed-pirzada": "/demo/avatars/moeed-pirzada.png",
  "sabir-shakir": "/demo/avatars/sabir-shakir.png",
  "shahbaz-gill": "/demo/avatars/shehbaz-gill.png",
  "wajahat-saeed-khan": "/demo/avatars/wajahat-saeed-khan.png",
  // Files kept for profiles not yet added (they need claim-by-claim checks first).
  "mirza-shehzad-akbar": "/demo/avatars/mirza-shehzad-akbar.png",
  "qasim-khan-soori": "/demo/avatars/qasim-khan-soori.png",
};

export function avatarPhotoFor(username: string): string | null {
  return PHOTOS[username] ?? null;
}
