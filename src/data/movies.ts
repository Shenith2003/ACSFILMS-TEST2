export interface Movie {
  id: number;
  title: string;
  year: number;
  rating: number;
  runtime: string;
  language: string;
  country: string;
  genre: string[];
  description: string;
  cast: string[];
  director: string;
  imdb: number;
  tmdb: number;
  rottenTomatoes: number;
  type: 'movie' | 'series';
  seasons?: number;
  episodes?: number;
  gradient: string;
  collection?: string;
}

const gradients = [
  'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
  'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
  'linear-gradient(135deg, #fccb90 0%, #d57eeb 100%)',
  'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)',
  'linear-gradient(135deg, #f5576c 0%, #ff6f91 100%)',
  'linear-gradient(135deg, #0c3483 0%, #a2b6df 100%)',
  'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
  'linear-gradient(135deg, #0093E9 0%, #80D0C7 100%)',
  'linear-gradient(135deg, #8EC5FC 0%, #E0C3FC 100%)',
  'linear-gradient(135deg, #D9AFD9 0%, #97D9E1 100%)',
  'linear-gradient(135deg, #FBAB7E 0%, #F7CE68 100%)',
  'linear-gradient(135deg, #85FFBD 0%, #FFFB7D 100%)',
  'linear-gradient(135deg, #FEE140 0%, #FA709A 100%)',
  'linear-gradient(135deg, #A9C9FF 0%, #FFBBEC 100%)',
  'linear-gradient(135deg, #21D4FD 0%, #B721FF 100%)',
  'linear-gradient(135deg, #08AEEA 0%, #2AF598 100%)',
];

export const movies: Movie[] = [
  {
    id: 1, title: 'Shadow Realm', year: 2024, rating: 8.5, runtime: '2h 15m',
    language: 'English', country: 'USA', genre: ['Action', 'Fantasy'],
    description: 'In a world where shadows hold ancient power, a reluctant hero must journey through the Shadow Realm to recover a stolen artifact that could plunge both worlds into eternal darkness. With unlikely allies and forbidden magic, the line between light and shadow blurs.',
    cast: ['Alexander Drake', 'Elena Vasquez', 'Marcus Chen', 'Sofia Laurent'],
    director: 'James Cameron', imdb: 8.5, tmdb: 8.7, rottenTomatoes: 92, type: 'movie',
    gradient: gradients[0], collection: 'Epic Adventures'
  },
  {
    id: 2, title: 'Neon Dynasty', year: 2024, rating: 9.1, runtime: '2h 30m',
    language: 'English', country: 'Japan', genre: ['Sci-Fi', 'Action'],
    description: 'In a neon-soaked Tokyo of 2089, a rogue AI threatens to rewrite reality itself. A disgraced hacker and a cybernetic detective must team up to prevent digital armageddon in a city where the line between human and machine has long been erased.',
    cast: ['Kenji Tanaka', 'Yuki Sato', 'Riku Hayashi', 'Mei Lin'],
    director: 'Denis Villeneuve', imdb: 9.1, tmdb: 9.0, rottenTomatoes: 96, type: 'movie',
    gradient: gradients[1], collection: 'Sci-Fi Spectacular'
  },
  {
    id: 3, title: 'The Last Ocean', year: 2023, rating: 7.8, runtime: '1h 58m',
    language: 'English', country: 'UK', genre: ['Drama', 'Adventure'],
    description: 'When the world\'s oceans begin to mysteriously recede, a marine biologist discovers an ancient signal from the deep that could either save humanity or doom it forever. A breathtaking tale of survival and sacrifice.',
    cast: ['Oliver Wright', 'Emma Stone', 'Raj Patel', 'Isabella Cruz'],
    director: 'Christopher Nolan', imdb: 7.8, tmdb: 8.1, rottenTomatoes: 85, type: 'movie',
    gradient: gradients[2], collection: 'Epic Adventures'
  },
  {
    id: 4, title: 'Midnight Bloom', year: 2024, rating: 8.2, runtime: '1h 52m',
    language: 'Korean', country: 'South Korea', genre: ['Drama', 'Romance'],
    description: 'A poignant love story between a blind florist and a struggling musician in the bustling streets of Seoul. As their worlds intertwine, they discover that love can bloom even in the darkest moments.',
    cast: ['Park Min-ho', 'Lee Soo-jin', 'Kim Tae-woo', 'Jung Hye-rin'],
    director: 'Park Chan-wook', imdb: 8.2, tmdb: 8.4, rottenTomatoes: 89, type: 'movie',
    gradient: gradients[3], collection: 'Asian Cinema'
  },
  {
    id: 5, title: 'Code Red', year: 2023, rating: 7.5, runtime: '2h 05m',
    language: 'English', country: 'USA', genre: ['Action', 'Thriller'],
    description: 'An elite special forces team is betrayed during a covert mission. Now stranded behind enemy lines, they must fight their way out while uncovering a conspiracy that reaches the highest levels of government.',
    cast: ['Chris Hemsworth', 'Idris Elba', 'Florence Pugh', 'John Boyega'],
    director: 'Michael Bay', imdb: 7.5, tmdb: 7.8, rottenTomatoes: 78, type: 'movie',
    gradient: gradients[4], collection: 'Action Packed'
  },
  {
    id: 6, title: 'Whispers in the Wind', year: 2022, rating: 8.9, runtime: '2h 20m',
    language: 'Sinhala', country: 'Sri Lanka', genre: ['Drama', 'Mystery'],
    description: 'In a remote Sri Lankan village, ancient secrets resurface when a young teacher discovers a hidden temple with mysterious powers. As she uncovers the truth, she must confront a force that has protected the village for centuries.',
    cast: ['Malini Fonseka', 'Jackson Anthony', 'Pooja Umashankar', 'Dharmapriya Dias'],
    director: 'Prasanna Vithanage', imdb: 8.9, tmdb: 8.6, rottenTomatoes: 94, type: 'movie',
    gradient: gradients[5], collection: 'Asian Cinema'
  },
  {
    id: 7, title: 'Galactic Horizon', year: 2024, rating: 8.7, runtime: '2h 45m',
    language: 'English', country: 'USA', genre: ['Sci-Fi', 'Adventure'],
    description: 'Humanity\'s first interstellar mission goes awry when the crew discovers they are not alone in the universe. Facing an alien civilization on the brink of war, they must choose between survival and doing what is right.',
    cast: ['Ryan Gosling', 'Lupita Nyong\'o', 'Oscar Isaac', 'Saoirse Ronan'],
    director: 'Ridley Scott', imdb: 8.7, tmdb: 8.9, rottenTomatoes: 93, type: 'movie',
    gradient: gradients[6], collection: 'Sci-Fi Spectacular'
  },
  {
    id: 8, title: 'Dil Se Dil Tak', year: 2023, rating: 8.0, runtime: '2h 35m',
    language: 'Hindi', country: 'India', genre: ['Romance', 'Drama'],
    description: 'Two strangers from opposing families find themselves drawn together by fate during the vibrant festival of Holi. As their love grows, they must navigate family expectations, societal pressure, and the courage to follow their hearts.',
    cast: ['Shah Rukh Khan', 'Deepika Padukone', 'Amitabh Bachchan', 'Alia Bhatt'],
    director: 'Sanjay Leela Bhansali', imdb: 8.0, tmdb: 8.3, rottenTomatoes: 87, type: 'movie',
    gradient: gradients[7], collection: 'Bollywood Best'
  },
  {
    id: 9, title: 'The Comedy Club', year: 2024, rating: 7.2, runtime: '1h 45m',
    language: 'English', country: 'USA', genre: ['Comedy'],
    description: 'When a washed-up comedian inherits a failing comedy club, he must rally a group of misfit performers to save it from demolition. Hilarious, heartwarming, and unexpectedly profound.',
    cast: ['Adam Sandler', 'Tiffany Haddish', 'Kevin Hart', 'Awkwafina'],
    director: 'Judd Apatow', imdb: 7.2, tmdb: 7.5, rottenTomatoes: 74, type: 'movie',
    gradient: gradients[8], collection: 'Feel Good'
  },
  {
    id: 10, title: 'Crimson Peak', year: 2022, rating: 8.3, runtime: '2h 10m',
    language: 'English', country: 'UK', genre: ['Horror', 'Mystery'],
    description: 'A young author retreats to a crumbling Victorian mansion, only to discover its walls hold terrifying secrets. As the house reveals its dark past, she must unravel the mystery before she becomes its next victim.',
    cast: ['Mia Wasikowska', 'Tom Hiddleston', 'Jessica Chastain', 'Charlie Hunnam'],
    director: 'Guillermo del Toro', imdb: 8.3, tmdb: 8.5, rottenTomatoes: 90, type: 'movie',
    gradient: gradients[9], collection: 'Dark Tales'
  },
  {
    id: 11, title: 'Rise of Empires', year: 2023, rating: 8.6, runtime: '2h 50m',
    language: 'English', country: 'USA', genre: ['Action', 'Drama', 'History'],
    description: 'An epic historical drama following the rise and fall of three great empires. From the battlefields of ancient Rome to the palaces of the Ming Dynasty, witness the ambition and sacrifice that shaped the world.',
    cast: ['Russell Crowe', 'Gong Li', 'Javier Bardem', 'Chiwetel Ejiofor'],
    director: 'Ridley Scott', imdb: 8.6, tmdb: 8.8, rottenTomatoes: 91, type: 'movie',
    gradient: gradients[10], collection: 'Epic Adventures'
  },
  {
    id: 12, title: 'Laugh Track', year: 2024, rating: 6.9, runtime: '1h 38m',
    language: 'English', country: 'USA', genre: ['Comedy', 'Romance'],
    description: 'A late-night comedy writer falls for a serious journalist who hates humor. Can their unlikely romance survive the clash between comedy and credibility? A charming rom-com with genuine laughs.',
    cast: ['Mindy Kaling', 'John Krasinski', 'Aubrey Plaza', 'Randall Park'],
    director: 'Nancy Meyers', imdb: 6.9, tmdb: 7.2, rottenTomatoes: 71, type: 'movie',
    gradient: gradients[11], collection: 'Feel Good'
  },
  {
    id: 13, title: 'Quantum Break', year: 2024, rating: 8.4, runtime: '2h 22m',
    language: 'English', country: 'Germany', genre: ['Sci-Fi', 'Thriller'],
    description: 'When a quantum physics experiment goes wrong, time itself begins to fracture. A team of scientists must race against collapsing timelines to restore reality before the universe unravels completely.',
    cast: ['Cate Blanchett', 'Benedict Cumberbatch', 'Sandra Bullock', 'Michael Fassbender'],
    director: 'Alex Garland', imdb: 8.4, tmdb: 8.6, rottenTomatoes: 90, type: 'movie',
    gradient: gradients[12], collection: 'Sci-Fi Spectacular'
  },
  {
    id: 14, title: 'Katharagama', year: 2023, rating: 8.1, runtime: '2h 15m',
    language: 'Sinhala', country: 'Sri Lanka', genre: ['Drama', 'Adventure'],
    description: 'A pilgrim\'s transformative journey to the sacred city of Katharagama intertwines with mystical encounters and self-discovery. A visually stunning meditation on faith, tradition, and the human spirit.',
    cast: ['Vijaya Kumaratunga', 'Nadeesha Hemamali', 'Jackson Anthony', 'Kaushalya Fernando'],
    director: 'Lester James Peries', imdb: 8.1, tmdb: 8.3, rottenTomatoes: 86, type: 'movie',
    gradient: gradients[13], collection: 'Asian Cinema'
  },
  {
    id: 15, title: 'Street Kings', year: 2022, rating: 7.6, runtime: '2h 00m',
    language: 'Hindi', country: 'India', genre: ['Action', 'Crime'],
    description: 'In the gritty underworld of Mumbai, a former street racer turned detective must take down a powerful crime syndicate that threatens to consume the city. High-octane action meets compelling drama.',
    cast: ['Hrithik Roshan', 'Priyanka Chopra', 'Nawazuddin Siddiqui', 'Vicky Kaushal'],
    director: 'Anurag Kashyap', imdb: 7.6, tmdb: 7.9, rottenTomatoes: 80, type: 'movie',
    gradient: gradients[14], collection: 'Bollywood Best'
  },
  {
    id: 16, title: 'Eternal Spring', year: 2024, rating: 8.8, runtime: '2h 18m',
    language: 'Korean', country: 'South Korea', genre: ['Drama', 'Fantasy'],
    description: 'A woman discovers she has the power to reverse time, but each use comes at a devastating cost. When her daughter falls ill, she must decide how far she\'ll go to change fate. A masterpiece of Korean cinema.',
    cast: ['Song Hye-kyo', 'Park Seo-joon', 'Bae Suzy', 'Lee Min-ho'],
    director: 'Bong Joon-ho', imdb: 8.8, tmdb: 9.1, rottenTomatoes: 95, type: 'movie',
    gradient: gradients[15], collection: 'Asian Cinema'
  },
  {
    id: 17, title: 'The Heist', year: 2023, rating: 7.9, runtime: '2h 08m',
    language: 'English', country: 'France', genre: ['Thriller', 'Crime'],
    description: 'A master thief assembles an unlikely team for the most audacious robbery in history — stealing a priceless artifact from the Louvre during a state dinner. But nothing is as it seems.',
    cast: ['Jean Reno', 'Marion Cotillard', 'Omar Sy', 'Léa Seydoux'],
    director: 'Guy Ritchie', imdb: 7.9, tmdb: 8.2, rottenTomatoes: 83, type: 'movie',
    gradient: gradients[16], collection: 'Action Packed'
  },
  {
    id: 18, title: 'Sunflower Fields', year: 2022, rating: 7.4, runtime: '1h 55m',
    language: 'English', country: 'Italy', genre: ['Romance', 'Drama'],
    description: 'An American painter travels to Tuscany and falls in love with a local vineyard owner. Together they navigate cultural differences, family traditions, and the beauty of finding home in unexpected places.',
    cast: ['Timothée Chalamet', 'Monica Bellucci', 'Sophia Loren', 'Dev Patel'],
    director: 'Luca Guadagnino', imdb: 7.4, tmdb: 7.7, rottenTomatoes: 79, type: 'movie',
    gradient: gradients[17], collection: 'Feel Good'
  },
  {
    id: 19, title: 'Dark Signal', year: 2024, rating: 8.0, runtime: '1h 50m',
    language: 'English', country: 'Canada', genre: ['Horror', 'Sci-Fi'],
    description: 'A radio astronomer picks up a signal from deep space that seems to be a warning. As she decodes the message, she realizes the signal is already changing the people around her — and it\'s coming for her next.',
    cast: ['Florence Pugh', 'Pedro Pascal', 'Anya Taylor-Joy', 'Keanu Reeves'],
    director: 'Jordan Peele', imdb: 8.0, tmdb: 8.3, rottenTomatoes: 88, type: 'movie',
    gradient: gradients[18], collection: 'Dark Tales'
  },
  {
    id: 20, title: 'Warriors of Dawn', year: 2023, rating: 8.1, runtime: '2h 25m',
    language: 'English', country: 'New Zealand', genre: ['Action', 'Fantasy'],
    description: 'In a mythical land where dawn never comes, a group of legendary warriors embarks on a quest to restore the sun. Facing ancient beasts and dark sorcery, their courage will be tested beyond imagination.',
    cast: ['Sam Worthington', 'Zoe Saldana', 'Dave Bautista', 'Liu Yifei'],
    director: 'Peter Jackson', imdb: 8.1, tmdb: 8.4, rottenTomatoes: 86, type: 'movie',
    gradient: gradients[19], collection: 'Epic Adventures'
  },
];

export const series: Movie[] = [
  {
    id: 101, title: 'Shadow Chronicles', year: 2024, rating: 9.0, runtime: '45m/ep',
    language: 'English', country: 'USA', genre: ['Action', 'Fantasy'],
    description: 'The epic saga continues in this sprawling TV series that picks up where the movie left off. Follow new heroes and villains as the battle for the Shadow Realm intensifies across multiple dimensions.',
    cast: ['Tom Hardy', 'Margot Robbie', 'Oscar Isaac', 'Zendaya'],
    director: 'Showrunner: David Benioff', imdb: 9.0, tmdb: 9.2, rottenTomatoes: 95, type: 'series',
    seasons: 3, episodes: 30, gradient: gradients[0], collection: 'Epic Adventures'
  },
  {
    id: 102, title: 'Seoul Nights', year: 2024, rating: 8.7, runtime: '60m/ep',
    language: 'Korean', country: 'South Korea', genre: ['Drama', 'Thriller'],
    description: 'A gripping K-drama about a prosecutor who discovers that the city\'s most powerful families are involved in a decades-old conspiracy. Each episode peels back another layer of deception.',
    cast: ['Song Kang-ho', 'Kim Tae-ri', 'Park Bo-gum', 'Han So-hee'],
    director: 'Showrunner: Kim Eun-sook', imdb: 8.7, tmdb: 8.9, rottenTomatoes: 92, type: 'series',
    seasons: 2, episodes: 24, gradient: gradients[1], collection: 'Asian Cinema'
  },
  {
    id: 103, title: 'The Circuit', year: 2023, rating: 8.3, runtime: '50m/ep',
    language: 'English', country: 'UK', genre: ['Sci-Fi', 'Drama'],
    description: 'In a near-future London where citizens are rated by an AI system, a group of outsiders discover they can hack the circuit. But changing the system comes with deadly consequences.',
    cast: ['John Boyega', 'Emma Watson', 'Daniel Kaluuya', 'Gemma Chan'],
    director: 'Showrunner: Charlie Brooker', imdb: 8.3, tmdb: 8.5, rottenTomatoes: 88, type: 'series',
    seasons: 2, episodes: 16, gradient: gradients[2], collection: 'Sci-Fi Spectacular'
  },
  {
    id: 104, title: 'Mumbai Diaries', year: 2024, rating: 8.5, runtime: '40m/ep',
    language: 'Hindi', country: 'India', genre: ['Drama', 'Romance'],
    description: 'Follow the interconnected lives of five young professionals navigating love, ambition, and tradition in modern Mumbai. A heartfelt series that captures the pulse of India\'s most vibrant city.',
    cast: ['Alia Bhatt', 'Ranveer Singh', 'Sobhita Dhulipala', 'Vikrant Massey'],
    director: 'Showrunner: Zoya Akhtar', imdb: 8.5, tmdb: 8.7, rottenTomatoes: 90, type: 'series',
    seasons: 3, episodes: 30, gradient: gradients[3], collection: 'Bollywood Best'
  },
  {
    id: 105, title: 'Dark Waters', year: 2023, rating: 8.8, runtime: '55m/ep',
    language: 'English', country: 'Australia', genre: ['Thriller', 'Mystery'],
    description: 'When a small coastal town\'s residents start disappearing, a marine biologist and a detective uncover an ancient evil lurking beneath the waves. Atmospheric, chilling, and utterly addictive.',
    cast: ['Cate Blanchett', 'Sam Neill', 'Margot Robbie', 'Joel Edgerton'],
    director: 'Showrunner: Jane Campion', imdb: 8.8, tmdb: 9.0, rottenTomatoes: 94, type: 'series',
    seasons: 2, episodes: 18, gradient: gradients[4], collection: 'Dark Tales'
  },
  {
    id: 106, title: 'Pihiraya', year: 2024, rating: 8.4, runtime: '45m/ep',
    language: 'Sinhala', country: 'Sri Lanka', genre: ['Drama', 'Mystery'],
    description: 'A gripping Sinhala drama about a family that returns to their ancestral home in the Sri Lankan highlands, only to discover that the house holds secrets that have been buried for generations.',
    cast: ['Jackson Anthony', 'Pooja Umashankar', 'Dharmapriya Dias', 'Kaushalya Fernando'],
    director: 'Showrunner: Prasanna Vithanage', imdb: 8.4, tmdb: 8.6, rottenTomatoes: 89, type: 'series',
    seasons: 2, episodes: 20, gradient: gradients[5], collection: 'Asian Cinema'
  },
  {
    id: 107, title: 'Orbit Station', year: 2024, rating: 8.6, runtime: '50m/ep',
    language: 'English', country: 'USA', genre: ['Sci-Fi', 'Thriller'],
    description: 'Life on a deep space station turns deadly when the crew discovers a stowaway alien organism. With communications down and trust eroding, survival becomes a matter of who — or what — you can trust.',
    cast: ['Pedro Pascal', 'Brie Larson', 'John David Washington', 'Lupita Nyong\'o'],
    director: 'Showrunner: Alex Garland', imdb: 8.6, tmdb: 8.8, rottenTomatoes: 91, type: 'series',
    seasons: 1, episodes: 10, gradient: gradients[6], collection: 'Sci-Fi Spectacular'
  },
  {
    id: 108, title: 'Gangnam Blue', year: 2023, rating: 8.2, runtime: '60m/ep',
    language: 'Korean', country: 'South Korea', genre: ['Crime', 'Drama'],
    description: 'In the glittering streets of Gangnam, a powerful family\'s empire begins to crumble from within. Betrayal, ambition, and revenge intertwine in this stylish Korean crime drama.',
    cast: ['Lee Min-ho', 'Jun Ji-hyun', 'Park Hae-soo', 'Kim Soo-hyun'],
    director: 'Showrunner: Park Hoon-jung', imdb: 8.2, tmdb: 8.4, rottenTomatoes: 87, type: 'series',
    seasons: 2, episodes: 24, gradient: gradients[7], collection: 'Asian Cinema'
  },
  {
    id: 109, title: 'The Laughing Man', year: 2024, rating: 7.8, runtime: '30m/ep',
    language: 'English', country: 'USA', genre: ['Comedy'],
    description: 'A dark comedy about a failed clown who accidentally becomes the leader of a revolution. Absurd, hilarious, and surprisingly moving, this series asks what happens when the joke goes too far.',
    cast: ['Bill Hader', 'Aubrey Plaza', 'Bo Burnham', 'Phoebe Waller-Bridge'],
    director: 'Showrunner: Bill Hader', imdb: 7.8, tmdb: 8.0, rottenTomatoes: 82, type: 'series',
    seasons: 2, episodes: 16, gradient: gradients[8], collection: 'Feel Good'
  },
  {
    id: 110, title: 'Haunting Hours', year: 2023, rating: 8.1, runtime: '45m/ep',
    language: 'English', country: 'Ireland', genre: ['Horror', 'Drama'],
    description: 'Each episode of this anthology series tells a different terrifying tale set in the same mysterious Irish village. From vengeful spirits to ancient curses, no one is safe after dark.',
    cast: ['Various', 'Cast', 'Per', 'Episode'],
    director: 'Showrunner: Mike Flanagan', imdb: 8.1, tmdb: 8.3, rottenTomatoes: 85, type: 'series',
    seasons: 3, episodes: 24, gradient: gradients[9], collection: 'Dark Tales'
  },
  {
    id: 111, title: 'Code Zero', year: 2024, rating: 8.9, runtime: '55m/ep',
    language: 'Hindi', country: 'India', genre: ['Action', 'Thriller'],
    description: 'India\'s top spy is activated for one final mission: prevent a nuclear attack on Mumbai. But when he discovers the plot originates from within his own agency, nowhere is safe.',
    cast: ['Hrithik Roshan', 'Tabu', 'Manoj Bajpayee', 'Disha Patani'],
    director: 'Showrunner: Neeraj Pandey', imdb: 8.9, tmdb: 9.1, rottenTomatoes: 93, type: 'series',
    seasons: 1, episodes: 8, gradient: gradients[10], collection: 'Bollywood Best'
  },
  {
    id: 112, title: 'The Good Place II', year: 2023, rating: 7.7, runtime: '25m/ep',
    language: 'English', country: 'USA', genre: ['Comedy', 'Fantasy'],
    description: 'A fresh take on the afterlife comedy, following a new group of recently deceased people navigating the increasingly bureaucratic world of the great beyond. Witty, warm, and wonderfully weird.',
    cast: ['Ayo Edebiri', 'Ben Platt', 'Catherine Cohen', 'Ronny Chieng'],
    director: 'Showrunner: Michael Schur', imdb: 7.7, tmdb: 8.0, rottenTomatoes: 81, type: 'series',
    seasons: 2, episodes: 20, gradient: gradients[11], collection: 'Feel Good'
  },
];

export const genres = ['Action', 'Comedy', 'Crime', 'Drama', 'Fantasy', 'History', 'Horror', 'Mystery', 'Romance', 'Sci-Fi', 'Thriller'];
export const languages = ['English', 'Sinhala', 'Hindi', 'Korean', 'French', 'Japanese', 'Italian'];
export const years = [2024, 2023, 2022, 2021, 2020];
export const collections = ['Epic Adventures', 'Sci-Fi Spectacular', 'Asian Cinema', 'Bollywood Best', 'Action Packed', 'Dark Tales', 'Feel Good'];

export const heroSlides = [
  { id: 1, title: 'Shadow Realm', tagline: 'Where darkness meets destiny', image: '/images/hero1.jpg', movieId: 1 },
  { id: 2, title: 'Neon Dynasty', tagline: 'The future is written in code', image: '/images/hero2.jpg', movieId: 2 },
  { id: 3, title: 'The Last Ocean', tagline: 'One signal. Two worlds. Infinite danger.', image: '/images/hero3.jpg', movieId: 3 },
];

export function searchMovies(query: string): Movie[] {
  const q = query.toLowerCase();
  return [...movies, ...series].filter(m =>
    m.title.toLowerCase().includes(q) ||
    m.genre.some(g => g.toLowerCase().includes(q)) ||
    m.language.toLowerCase().includes(q) ||
    m.director.toLowerCase().includes(q) ||
    m.cast.some(c => c.toLowerCase().includes(q))
  );
}

export function filterByGenre(genre: string): Movie[] {
  return [...movies, ...series].filter(m => m.genre.includes(genre));
}

export function filterByLanguage(language: string): Movie[] {
  return [...movies, ...series].filter(m => m.language === language);
}

export function filterByYear(year: number): Movie[] {
  return [...movies, ...series].filter(m => m.year === year);
}

export function filterByCollection(collection: string): Movie[] {
  return [...movies, ...series].filter(m => m.collection === collection);
}

export function getTrendingMovies(): Movie[] {
  return movies.filter(m => m.rating >= 8.0).sort((a, b) => b.rating - a.rating);
}

export function getTrendingSeries(): Movie[] {
  return series.filter(m => m.rating >= 8.0).sort((a, b) => b.rating - a.rating);
}

export function getById(id: number): Movie | undefined {
  return [...movies, ...series].find(m => m.id === id);
}
