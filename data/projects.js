const projects = [
  {
    slug: 'vote',
    title: 'Vote',
    tagline: 'Opinion-based question generator',
    color: '#5454ff',
    year: '2019',
    platform: 'Android',
    team: 'With Aditya',
    intro:
      'Vote turns opinions into a deck of cards. Pick the topics you care about, answer a question, and see how the choices split.',
    features: [
      ['Topics you choose', 'You select interests when you join, and the app builds your deck from questions filed under those topics.'],
      ['Swipe through questions', 'Questions sit in a stack of cards you can fling in any direction, using my fork of the CardStackView library.'],
      ['Answers become charts', 'Choosing an option fades out the choices and draws an animated pie chart in their place.'],
    ],
    stack: ['Java', 'Firebase Auth', 'Realtime Database', 'CardStackView', 'MPAndroidChart'],
    repo: 'https://github.com/sujyoth/Vote',
  },
  {
    slug: 'bookworm',
    title: 'Bookworm',
    tagline: 'Local book-sharing app',
    color: '#ffba42',
    ink: '#00143b',
    year: '2020–21',
    platform: 'Android',
    team: 'With adil8539',
    intro:
      'Bookworm helps readers swap books with people nearby. List what is on your shelf, find who has the book you want, and message them.',
    features: [
      ['Readers within 5 km', 'Location queries with GeoFire look for people close enough to meet, and match them to the book you searched for.'],
      ['Scan to add a book', 'A barcode scanner and the Google Books API save you from typing in details.'],
      ['Chat to arrange a swap', 'Built-in messaging takes you from finding a book to agreeing on where to exchange it.'],
    ],
    stack: ['Java', 'Firebase', 'GeoFire', 'Google Books API', 'Google Maps', 'ZBar'],
    repo: 'https://github.com/sujyoth/BookWorm',
  },
  {
    slug: 'lyricvis',
    title: 'Lyricvis',
    tagline: 'Song suggestion and lyrics fetching app',
    color: '#ff636b',
    year: '2019',
    platform: 'React Native',
    team: 'With adil8539',
    intro:
      'Lyricvis connects to Spotify and puts the words to your music one tap away, starting with whatever is playing right now.',
    features: [
      ['Starts with your music', 'The home screen shows your current song, recently played tracks and new releases from Spotify.'],
      ['Lyrics in one tap', 'The app searches Genius, matches the artist, and pulls the lyrics into a clean reading view.'],
      ['Search anything', 'Results update as you type, so any song on Spotify is a quick search away.'],
    ],
    stack: ['JavaScript', 'React Native', 'Expo', 'Spotify API', 'Genius API'],
    repo: 'https://github.com/sujyoth/react_lyrics',
  },
  {
    slug: 'rover',
    title: 'Rover',
    tagline: 'Surveillance car based on Raspberry Pi',
    color: '#00143b',
    year: '2019',
    platform: 'Android + Raspberry Pi',
    intro:
      'Rover is a camera on wheels. This Android app drives the car, aims its camera and shows the live video on one screen.',
    features: [
      ['Hold to drive', 'Press an arrow to move and let go to stop. Each action is a single-letter command sent over Bluetooth.'],
      ['A camera you can aim', 'A second set of controls tilts and pans the camera separately from the car.'],
      ['Live view', 'The video stream from the Raspberry Pi plays right above the controls.'],
    ],
    stack: ['Java', 'Android', 'Bluetooth', 'Raspberry Pi'],
    repo: 'https://github.com/sujyoth/SurveillanceCar',
  },
];

export default projects;
