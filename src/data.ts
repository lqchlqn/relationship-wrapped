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
    photo: 'golden-lotus.jpg' as string | undefined,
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

  topShow: {
    name: 'The Office',
    season: 7,
    episode: 18,
    totalSeasons: 9,
    episodesInSeason: 25, // only sets how full the current season's bar is
    punchline: 'No watching ahead without me.',
  },

  relationshipType: {
    emoji: '🌙',
    name: 'The Midnight Darlings',
    description: 'Up far too late, hopelessly soppy, and always on a roblox slop game.',
  },

  // The Christmas letter on the last slide. Use backticks so you can press Enter for new lines.
  christmasCard: {
    message: `I think it goes without saying that this year has been quite the rollercoaster. Between my thesis,  work, tutoring, all the while either doing some combination of itching, coughing, or breaking some part of my body, I've been living the high cortisol life for the past year. And at a lot of points (especially during the scabies era) I felt like throwing in the towel. It was just becoming too much.

But there was one big reason I think I was able to get through it all - that being you. I've never felt as supported, assured and confident in my work as I have with you. Day in and day out, regardless of how shit a mood I'm in, or what's gone wrong that day, you're always there with a smile and a warm embrace to lift my spirits. Time and time again I find myself wondering what I could've done to deserve such a person that's always in my corner, no matter the circumstances. And it was what I needed to give me that bit of extra push to get through the obstacles, and to end up on the other side.

As I look back on this year, I realise that truly, everything I've achieved has been through your undying love.

So, in case I haven't said it enough already - thank you my darling. Thank you for always being the one to pick me up when I'm down, and to keep pushing me forward. I look forward to seeing what else I can achieve with you by my side. I love you.`,
    signOff: 'Love, Lachlan',
  },
}

// Resolves a filename in public/photos/ to a URL that works on GitHub Pages
export const photo = (filename: string) =>
  `${import.meta.env.BASE_URL}photos/${filename}`
