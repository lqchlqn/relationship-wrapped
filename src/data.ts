// All the content lives here. Edit this file; the slides read from it.
// Numbers marked TODO are placeholders until the real data is in.

export const data = {
  herName: 'Annie',
  yourName: 'Me', // TODO
  year: 2026,

  // +11:00 is AEDT (Sydney/Melbourne in December). Use +10:00 for Brisbane.
  officialSince: '2025-12-01T11:00:00+11:00',

  topDinnerSpot: {
    name: 'Golden Lotus',
    visits: 14, // TODO
    // Drop a file into public/photos/ and put its filename here, e.g. 'golden-lotus.jpg'
    photo: undefined as string | undefined,
    tagline: 'Top 1% of Golden Lotus regulars, probably.',
  },

  newPlacesTried: 23, // TODO

  topRestaurants: [
    // TODO: real top five
    { name: 'Golden Lotus', detail: '14 visits' },
    { name: 'Place #2', detail: '9 visits' },
    { name: 'Place #3', detail: '7 visits' },
    { name: 'Place #4', detail: '5 visits' },
    { name: 'Place #5', detail: '4 visits' },
  ],

  finale: {
    message:
      'TODO: write something here. This is the last slide, so make it count. ❤️',
    signOff: 'Love, Me',
  },
}

// Resolves a filename in public/photos/ to a URL that works on GitHub Pages
export const photo = (filename: string) =>
  `${import.meta.env.BASE_URL}photos/${filename}`
