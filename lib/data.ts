export type Book = {
  id: string
  title: string
  author: string
  cover: string
  genre: string
  price: number
  rating: number
  blurb: string
  formats: string[]
  bestseller?: boolean
}

export type Author = {
  id: string
  name: string
  photo: string
  country: string
  genre: string
  bio: string
  works: number
  featured?: boolean
}

export type Podcast = {
  id: string
  title: string
  show: string
  host: string
  cover: string
  duration: string
  // A real, royalty-free audio source so the player actually works.
  audio: string
  description: string
  episode: number
}

export type RadioStation = {
  id: string
  name: string
  tagline: string
  listeners: number
  genre: string
  audio: string
  nowPlaying: string
}

export type Article = {
  id: string
  title: string
  category: string
  author: string
  date: string
  readTime: string
  excerpt: string
  lead?: boolean
}

export type LiveStream = {
  id: string
  creator: string
  handle: string
  title: string
  thumbnail: string
  viewers: number
  category: string
  tiktokUrl: string
}

export const books: Book[] = [
  {
    id: 'b1',
    title: 'Educated',
    author: 'Tara Westover',
    cover: '/images/book-1.png',
    genre: 'Memoir',
    price: 18,
    rating: 4.9,
    blurb:
      'A memoir about a young woman who leaves her survivalist family to pursue education, winning her way into Brigham Young University and eventually Cambridge University.',
    formats: ['Hardcover', 'eBook', 'Audiobook'],
    bestseller: true,
  },
  {
    id: 'b2',
    title: 'Lessons in Chemistry',
    author: 'Bonnie Garmus',
    cover: '/images/book-2.png',
    genre: 'Historical Fiction',
    price: 17,
    rating: 4.7,
    blurb:
      'Set in 1960s California, a groundbreaking female chemist fights for recognition and opportunity in a male-dominated industry while hosting a revolutionary cooking show.',
    formats: ['Hardcover', 'eBook', 'Audiobook'],
    bestseller: true,
  },
  {
    id: 'b3',
    title: 'Tomorrow, and Tomorrow, and Tomorrow',
    author: 'Gabrielle Zevin',
    cover: '/images/book-3.png',
    genre: 'Literary Fiction',
    price: 19,
    rating: 4.8,
    blurb:
      'A sweeping novel of friendship, creativity, and ambition following two best friends who create video games and build a life-changing company together.',
    formats: ['Hardcover', 'eBook', 'Audiobook'],
  },
  {
    id: 'b4',
    title: 'Educated',
    author: 'Tara Westover',
    cover: '/images/book-1.png',
    genre: 'Memoir',
    price: 12,
    rating: 4.9,
    blurb:
      'Paperback edition of the New York Times bestselling memoir about education, family, and self-discovery.',
    formats: ['Paperback', 'eBook'],
  },
  {
    id: 'b5',
    title: 'Lessons in Chemistry',
    author: 'Bonnie Garmus',
    cover: '/images/book-2.png',
    genre: 'Historical Fiction',
    price: 11,
    rating: 4.7,
    blurb:
      'Paperback edition. Discover the incredible true story of a woman scientist breaking barriers in a restricted world.',
    formats: ['Paperback', 'Audiobook'],
  },
  {
    id: 'b6',
    title: 'Tomorrow, and Tomorrow, and Tomorrow',
    author: 'Gabrielle Zevin',
    cover: '/images/book-3.png',
    genre: 'Literary Fiction',
    price: 15,
    rating: 4.8,
    blurb:
      'Paperback edition. An epic novel about the art of making games and the art of making a life.',
    formats: ['Paperback', 'Audiobook'],
  },
]

export const authors: Author[] = [
  {
    id: 'a1',
    name: 'Tara Westover',
    photo: '/images/author-1.png',
    country: 'Boise, Idaho, USA',
    genre: 'Memoir & Non-Fiction',
    bio: 'Award-winning author of the New York Times bestseller "Educated." Her memoir about breaking free from a survivalist family to pursue education has touched millions worldwide.',
    works: 3,
    featured: true,
  },
  {
    id: 'a2',
    name: 'Bonnie Garmus',
    photo: '/images/author-2.png',
    country: 'Portland, Oregon, USA',
    genre: 'Historical Fiction',
    bio: 'Bestselling author of "Lessons in Chemistry." Garmus crafts compelling stories of remarkable women overcoming barriers in male-dominated worlds.',
    works: 2,
    featured: true,
  },
  {
    id: 'a3',
    name: 'Gabrielle Zevin',
    photo: '/images/author-1.png',
    country: 'New York, USA',
    genre: 'Literary Fiction',
    bio: 'Acclaimed author of multiple bestsellers including "The Storied Life of A.J. Fikry" and "Tomorrow, and Tomorrow, and Tomorrow." Known for deeply human, character-driven narratives.',
    works: 8,
  },
  {
    id: 'a4',
    name: 'Celeste Ng',
    photo: '/images/author-2.png',
    country: 'Brooklyn, New York, USA',
    genre: 'Literary Fiction',
    bio: 'Author of bestselling novels exploring family dynamics and suburban tension. Her works have been adapted for television and continue to resonate with readers worldwide.',
    works: 3,
  },
]

export const podcasts: Podcast[] = [
  {
    id: 'p1',
    title: 'On Maps and Memory',
    show: 'The Authorial Hour',
    host: 'with Imani Adeyemi',
    cover: '/images/podcast-1.png',
    duration: '48 min',
    audio:
      'https://commondatastorage.googleapis.com/codeskulptor-demos/DDR_assets/Kangaroo_MusiQue_-_The_Neverwritten_Role_Playing_Game.mp3',
    description:
      'Novelist Imani Adeyemi on cartography, grief, and the stories that maps refuse to tell.',
    episode: 142,
  },
  {
    id: 'p2',
    title: 'Quiet Revolutions',
    show: 'Ideas in the Margins',
    host: 'with Dr. Henrik Sundqvist',
    cover: '/images/podcast-1.png',
    duration: '36 min',
    audio:
      'https://commondatastorage.googleapis.com/codeskulptor-assets/Epoq-Lepidoptera.ogg',
    description:
      'How tiny, unrecorded movements changed the world — a conversation on history from below.',
    episode: 88,
  },
  {
    id: 'p3',
    title: 'The Poem That Found Me',
    show: 'Wild Tongues Radio',
    host: 'with Lucia Marín',
    cover: '/images/podcast-1.png',
    duration: '29 min',
    audio:
      'https://commondatastorage.googleapis.com/codeskulptor-demos/DDR_assets/Sevish_-__nbsp_.mp3',
    description:
      'Poet Lucia Marín reads new work and talks about writing between two languages.',
    episode: 17,
  },
]

export const stations: RadioStation[] = [
  {
    id: 'r1',
    name: 'Authorial Live',
    tagline: 'Readings, interviews & literary talk, 24/7',
    listeners: 12483,
    genre: 'Literary Talk',
    audio: 'https://commondatastorage.googleapis.com/codeskulptor-assets/Epoq-Lepidoptera.ogg',
    nowPlaying: 'The Authorial Hour — On Maps and Memory',
  },
  {
    id: 'r2',
    name: 'Night Pages',
    tagline: 'Bedtime stories & slow fiction for late hours',
    listeners: 5210,
    genre: 'Audiobooks',
    audio:
      'https://commondatastorage.googleapis.com/codeskulptor-demos/DDR_assets/Sevish_-__nbsp_.mp3',
    nowPlaying: 'Chapter 4 — The Cartographer of Silence',
  },
  {
    id: 'r3',
    name: 'World Verse',
    tagline: 'Poetry and spoken word from every continent',
    listeners: 3877,
    genre: 'Poetry',
    audio:
      'https://commondatastorage.googleapis.com/codeskulptor-demos/DDR_assets/Kangaroo_MusiQue_-_The_Neverwritten_Role_Playing_Game.mp3',
    nowPlaying: 'Live from the Mexico City Poetry Festival',
  },
]

export const articles: Article[] = [
  {
    id: 'n1',
    title: 'The Quiet Boom in Translated Fiction Is Reshaping World Literature',
    category: 'Publishing',
    author: 'Editorial Desk',
    date: 'June 16, 2026',
    readTime: '8 min read',
    excerpt:
      'Sales of translated novels have doubled in five years. We map the imprints, translators, and readers driving a global appetite for borderless storytelling.',
    lead: true,
  },
  {
    id: 'n2',
    title: 'Imani Adeyemi Longlisted for the International Booker',
    category: 'Awards',
    author: 'Naomi Cole',
    date: 'June 15, 2026',
    readTime: '4 min read',
    excerpt:
      '“The Cartographer of Silence” joins twelve titles from nine countries on this year’s longlist.',
  },
  {
    id: 'n3',
    title: 'Inside the Studios Where Audiobooks Are Becoming Cinema',
    category: 'Audio',
    author: 'Marcus Reed',
    date: 'June 14, 2026',
    readTime: '6 min read',
    excerpt:
      'Full casts, scored soundtracks, spatial audio — the audiobook is quietly turning into a new art form.',
  },
  {
    id: 'n4',
    title: 'How TikTok Live Became the New Author Tour',
    category: 'Culture',
    author: 'Priya Anand',
    date: 'June 13, 2026',
    readTime: '5 min read',
    excerpt:
      'Writers are skipping the bookstore circuit and reading to millions from their living rooms.',
  },
  {
    id: 'n5',
    title: 'Independent Bookshops Report Their Best Year in a Decade',
    category: 'Business',
    author: 'Editorial Desk',
    date: 'June 12, 2026',
    readTime: '7 min read',
    excerpt:
      'Community events, curated shelves, and loyal readers are powering an unexpected renaissance.',
  },
]

export const liveStreams: LiveStream[] = [
  {
    id: 'l1',
    creator: 'Imani Adeyemi',
    handle: '@imani.writes',
    title: 'Live reading: Chapter One of my new novel',
    thumbnail: '/images/live-1.png',
    viewers: 18342,
    category: 'Author Reading',
    tiktokUrl: 'https://www.tiktok.com/@tiktok',
  },
  {
    id: 'l2',
    creator: 'Lucia Marín',
    handle: '@luciapoems',
    title: 'Poetry hour — bring a poem to share',
    thumbnail: '/images/live-1.png',
    viewers: 7211,
    category: 'Poetry',
    tiktokUrl: 'https://www.tiktok.com/@tiktok',
  },
  {
    id: 'l3',
    creator: 'Authorial Book Club',
    handle: '@authorial',
    title: 'Live Q&A with this month’s featured author',
    thumbnail: '/images/live-1.png',
    viewers: 24190,
    category: 'Book Club',
    tiktokUrl: 'https://www.tiktok.com/@tiktok',
  },
  {
    id: 'l4',
    creator: 'Theo Nakamura',
    handle: '@theowrites',
    title: 'Writing sprint: 1,000 words with me',
    thumbnail: '/images/live-1.png',
    viewers: 4502,
    category: 'Writing Sprint',
    tiktokUrl: 'https://www.tiktok.com/@tiktok',
  },
]

export const navLinks = [
  { href: '/books', label: 'Books' },
  { href: '/podcasts', label: 'Podcasts' },
  { href: '/radio', label: 'Live Radio' },
  { href: '/news', label: 'The Paper' },
  { href: '/authors', label: 'Authors' },
  { href: '/live', label: 'Live' },
]
