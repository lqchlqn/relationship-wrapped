// All the content lives here. Edit this file; the slides read from it.
// Numbers marked TODO are placeholders until the real data is in.

export const data = {
  herName: 'Annaliese',
  yourName: 'Lachlan', // TODO
  year: 2026,

  // +11:00 is AEDT (Sydney/Melbourne in December). Use +10:00 for Brisbane.
  officialSince: '2025-12-01T11:00:00+11:00',

  topDinnerSpot: {
    name: 'Golden Lotus',
    visits: 14, // TODO
    // Drop a file into public/photos/ and put its filename here, e.g. 'golden-lotus.jpg'
    photo: undefined as string | undefined,
    tagline: 'Top 1% of Golden Lotus patrons, probably.',
  },

  newPlacesTried: 15, // TODO

  topRestaurants: [
    // TODO: real top five
    { name: 'Golden Lotus', detail: '14 visits' },
    { name: 'Sushi', detail: '7 visits' },
    { name: 'McDonalds', detail: '5 visits' },
    { name: 'Guzman y Gomez', detail: '5 visits' },
    { name: 'Enzos', detail: '4 visits' },
  ],

  finale: {
    message:
      'TODO: write something here.',
    signOff: 'Love, Me',
  },
}

// Resolves a filename in public/photos/ to a URL that works on GitHub Pages
export const photo = (filename: string) =>
  `${import.meta.env.BASE_URL}photos/${filename}`
