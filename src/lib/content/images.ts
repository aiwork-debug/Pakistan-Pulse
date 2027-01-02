/*
 * Licensed article images supplied by WaningDay (folder "PDF Images / WaningDay - PDF A",
 * details sheet image-details.xlsx, 29 December 2026). Files are web-sized copies in
 * public/demo/covers/ and public/demo/inside/. Full source links are in public/demo/CREDITS.md.
 *
 * Every image here is Creative Commons or public domain and needs its credit line shown
 * wherever it appears (CC BY / CC BY-SA require attribution).
 */

export type ArticleImage = {
  /** Path under public/demo/, without the .jpg extension. */
  file: string;
  alt: string;
  caption: string;
  credit: string;
};

export type ArticleImages = { cover: ArticleImage; inside?: ArticleImage };

export const ARTICLE_IMAGES: Record<string, ArticleImages> = {
  "WD-A001": {
    cover: {
      file: "covers/article-01-parliament-house-cover",
      alt: "White Parliament House building in Islamabad with a flag on the roof, trees in front",
      caption: "Parliament House in Islamabad, photographed in September 2014.",
      credit: "Photo: Mhtoori / Wikimedia Commons, CC BY-SA 4.0 (cropped)",
    },
    inside: {
      file: "inside/article-01-supreme-court-inside",
      alt: "Supreme Court of Pakistan building in Islamabad",
      caption: "The Supreme Court of Pakistan in Islamabad, photographed in November 2018.",
      credit: "Photo: Mhtoori / Wikimedia Commons, CC BY-SA 4.0 (resized)",
    },
  },
  "WD-A002": {
    cover: {
      file: "covers/article-02-us-capitol-cover",
      alt: "White domed US Capitol building under a cloudy sky",
      caption: "The US Capitol in Washington, D.C., photographed in October 2017.",
      credit: "Photo: Balon Greyjoy / Wikimedia Commons, CC0",
    },
    inside: {
      file: "inside/article-02-voting-booths-inside",
      alt: "Folding voting booths printed with the US flag and the word Vote on a table",
      caption: "Voting booths at a polling place in Grand Rapids, Minnesota, on Election Day 2023.",
      credit: "Photo: Lorie Shaull / Wikimedia Commons, CC BY 2.0 (resized)",
    },
  },
  "WD-A003": {
    cover: {
      file: "covers/article-03-market-prices-cover",
      alt: "Shoppers seen from behind at a market stall with crates of fruit, vegetables and handwritten price signs",
      caption: "Customers choosing fruit and vegetables at an outdoor market stall.",
      credit: "Photo: Shixart1985 / Wikimedia Commons, CC BY 2.0 (resized)",
    },
    inside: {
      file: "inside/article-03-fruit-section-inside",
      alt: "Fruit displayed in a grocery store produce section",
      caption: "The fruit section of a grocery store in September 2022.",
      credit: "Photo: Alabama Extension / Wikimedia Commons, CC0",
    },
  },
  "WD-A004": {
    cover: {
      file: "covers/article-04-container-port-cover",
      alt: "Red cranes standing over stacks of coloured shipping containers beside the water",
      caption: "Cranes and shipping containers at the Port of Halifax, Nova Scotia, in September 2024.",
      credit: "Photo: Quintin Soloviev / Wikimedia Commons, CC BY 4.0 (resized)",
    },
    inside: {
      file: "inside/article-04-port-of-miami-inside",
      alt: "Container port seen from the air, with ships and cranes beside the water",
      caption: "Aerial view of the container port in Miami.",
      credit: "Photo: James R. Tourtellotte / Wikimedia Commons, Public domain",
    },
  },
  "WD-A005": {
    cover: {
      file: "covers/article-05-school-books-cover",
      alt: "Row of colourful books on a metal library cart",
      caption: "Books on a library cart.",
      credit: "Photo: Chris Schiemann / Wikimedia Commons, CC0",
    },
    inside: {
      file: "inside/article-05-library-shelves-inside",
      alt: "Books lined up on library shelves",
      caption: "Bookshelves in a college library, 2008.",
      credit: "Photo: CCAC North Library / Wikimedia Commons, CC BY 2.0 (resized)",
    },
  },
  "WD-A006": {
    cover: {
      file: "covers/article-06-next-computer-cover",
      alt: "Black cube-shaped NeXT computer with a monitor, keyboard and mouse on a table",
      caption: "A NeXT Cube computer on display, photographed in 2014.",
      credit: "Photo: Kai Wegner / Wikimedia Commons, CC BY 2.0 (resized)",
    },
    inside: {
      file: "inside/article-06-nextcube-inside",
      alt: "Black NeXTcube computer with monitor, keyboard and speaker",
      caption: "A NeXTcube from 1990 at Stanford University, photographed in 2015.",
      credit: "Photo: Daniel Hartwig / Wikimedia Commons, CC BY 2.0 (resized)",
    },
  },
  "WD-A007": {
    cover: {
      file: "covers/article-07-drought-soil-cover",
      alt: "Brown dried mud covered in a network of deep cracks",
      caption: "Dry, cracked mud photographed in January 2017.",
      credit: "Photo: Andrew Cattoir / Lake Mead National Recreation Area / Wikimedia Commons, Public domain",
    },
    inside: {
      file: "inside/article-07-drought-effects-inside",
      alt: "Dry earth broken into deep cracks",
      caption: "Parched earth, typical of a drought.",
      credit: "Photo: Atmospheric Research, CSIRO / Wikimedia Commons, CC BY 3.0 (resized)",
    },
  },
  "WD-A008": {
    cover: {
      file: "covers/article-08-city-aerial-cover",
      alt: "Snow-covered city seen from the air, with a large historic hotel in the centre and towers behind",
      caption: "Aerial view of Quebec City, Canada, in January 2019.",
      credit: "Photo: Quintin Soloviev / Wikimedia Commons, CC BY 4.0 (resized)",
    },
    inside: {
      file: "inside/article-08-housing-estate-1938-inside",
      alt: "Black and white aerial photo of a planned housing estate being built",
      caption: "The Kingstanding Housing Estate, England, under construction in 1938.",
      credit: "Photo: Unknown author / Wikimedia Commons, Public domain",
    },
  },
  "WD-A009": {
    cover: {
      file: "covers/article-09-panathenaic-stadium-cover",
      alt: "Marble seating curving around the track of the Panathenaic Stadium under a blue sky",
      caption:
        "The Panathenaic Stadium in Athens, venue of the 1896 Olympic Games, photographed in June 2024.",
      credit: "Photo: Jakub Hałun / Wikimedia Commons, CC BY 4.0 (resized)",
    },
    inside: {
      file: "inside/article-09-1896-medal-inside",
      alt: "First-place medal from the 1896 Olympic Games",
      caption: "A first-place medal from the 1896 Athens Olympic Games.",
      credit: "Photo: Yoho2001 / Wikimedia Commons, Public domain",
    },
  },
  "WD-A010": {
    cover: {
      file: "covers/article-10-magnifying-glass-cover",
      alt: "Hands holding a magnifying glass over a green postage stamp",
      caption: "A magnifying glass held over a 1946 German postage stamp.",
      credit: "Photo: Heptagon / Wikimedia Commons, Public domain",
    },
    inside: {
      file: "inside/article-10-handwritten-letter-inside",
      alt: "Open pages covered in 19th-century handwriting",
      caption: "A handwritten letter from August 1841.",
      credit: "Photo: Frances Appleton Longfellow / Wikimedia Commons, Public domain",
    },
  },
};
