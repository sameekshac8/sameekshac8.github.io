// Everything on the opening page that you'll want to change, in one place.
// Set `song` to null to hide it.

export const quote = {
  // \n is a line break. No quotation marks needed: the page adds them.
  text: 'The woods are lovely, dark and deep,\nBut I have promises to keep,\nAnd miles to go before I sleep,\nAnd miles to go before I sleep.',
  source: 'Robert Frost, “Stopping by Woods on a Snowy Evening”',
};

export interface Song {
  title: string;
  artist: string;
  url?: string;     // a link to it on Spotify, YouTube, etc.
  note?: string;    // one line on why
}

export const song: Song | null = {
  title: 'Secondhand',
  artist: 'Don Toliver ft. Rema',
  url: 'https://open.spotify.com/track/4Z5KKoBGxpJo8YbDcGQXd5',
};

