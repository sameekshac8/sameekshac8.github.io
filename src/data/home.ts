// Everything on the opening page that you'll want to change, in one place.
// Set `song` to null to hide it.

export const quote = {
  // \n is a line break
  text: 'And how can man die better\nThan facing fearful odds,\nFor the ashes of his fathers,\nAnd the temples of his Gods?',
  source: 'Thomas Babington Macaulay, “Horatius”',
};

export interface Song {
  title: string;
  artist: string;
  url?: string;     // a link to it on Spotify, YouTube, etc.
  note?: string;    // one line on why
}

export const song: Song | null = {
  title: 'Champagne Coast (piano)',
  artist: 'Valentino Coleman',
  url: 'https://open.spotify.com/track/1Ysj4X2y81kk74q0OMU98Q',
};

