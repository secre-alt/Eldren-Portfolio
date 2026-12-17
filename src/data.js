export const base = import.meta.env.BASE_URL
export const image = (name) => base + 'img/' + name
export const messenger = 'https://m.me/rencruxx'
export const email = 'rhendel145@gmail.com'
export const github = 'https://github.com/secre-alt'
export const instagram = 'https://www.instagram.com/secre_official/'
export const linkedin = 'https://www.linkedin.com/in/eldren-dela-cruz-8a0858335/'
export const resume = base + 'Eldren-Dela-Cruz-Resume.pdf'
export const projects = [
  {
    id: 'dtc-ems',
    name: 'DTC EMS',
    tech: 'Laravel, PHP, MariaDB, JavaScript',
    repo: 'centralized_enrollment_for_DTC',
  },
  {
    id: 'hipos',
    name: 'HIPOS',
    tech: 'JavaScript, PWA',
    repo: 'HIPOS',
    demo: 'https://hipos-tau.vercel.app',
  },
  {
    id: 'fund-tracker',
    name: 'School Sinking Fund Tracker',
    tech: 'Vue.js, Tailwind CSS',
    repo: 'School-Sinking-Fund-Tracker',
    demo: 'https://school-sinking-fund-tracker.vercel.app',
  },
  {
    id: 'fontforge-x',
    name: 'FontForge X',
    tech: 'React, SVG, Node.js',
    demo: 'https://fontforge-x.vercel.app',
  },
]
export const designs = [
  [
    'danao-trail-riders',
    'Danao Trail Riders',
    'Motocross',
    'I used lime accents on black and kept the back clear for a large white rider number.',
  ],
  [
    'class-a-squadron-dark',
    'Class A Squadron',
    'Esports',
    'I carried the red graphics across a black and a white jersey so both versions read as one team.',
  ],
  [
    'ccs-ember',
    'CCS Ember',
    'Departmental',
    'The oversized CCS lettering wraps around the side of the shirt, leaving room for the crest on the chest.',
  ],
  [
    'dtc-ssg',
    'DTC Student Government',
    'Campus',
    'Gold piping follows the collar and sleeves. The back leaves room for each officer’s surname and position.',
  ],
  [
    'class-a-squadron-light',
    'Class A Squadron · Light',
    'Esports',
    'A white base with red and black accents for the light version of the kit.',
  ],
  [
    'ccs-circuit',
    'CCS Circuit',
    'Departmental',
    'Circuit traces connect the orange shoulder treatment with the green trim.',
  ],
  [
    'ccs-navy',
    'CCS Navy',
    'Departmental',
    'A navy and gold option with a quieter front and a stand collar.',
  ],
  [
    'ccs-navy-type',
    'CCS Navy Type',
    'Departmental',
    'A second navy option gives the gold lettering more space on the side.',
  ],
  [
    'ccs-gold',
    'CCS Gold',
    'Departmental',
    'Warm gold panels on a charcoal base for the College of Computer Studies.',
  ],
  [
    'dtc-jaguars',
    'DTC Jaguars',
    'Esports',
    'Blue and gold team kit with a large jaguar graphic on the front.',
  ],
  [
    'mahayahay-ballers',
    'Mahayahay Ballers',
    'Sports',
    'Sky blue and white with a dark player name and number on the back.',
  ],
].map(([id, name, category, caption]) => ({
  id,
  name,
  category,
  caption,
  src: image(id + '.webp'),
}))

export const houses = [
  [
    'crimson-lions',
    'Crimson Lions',
    'BSCrim',
    'Gryffindor',
    'Maroon and gold with a lion crest and matching gold trim.',
  ],
  [
    'emerald-serpents',
    'Emerald Serpents',
    'BSTM',
    'Slytherin',
    'A coiled serpent sits inside a silver shield on deep green.',
  ],
  [
    'blue-falcons',
    'Blue Falcons',
    'BSIS',
    'Ravenclaw',
    'White slashes cross a navy jersey behind the blue bird crest.',
  ],
  [
    'golden-badgers',
    'Golden Badgers',
    'BTVTED',
    'Hufflepuff',
    'A badger crest on the front reappears in gold beneath the number on the back.',
  ],
].map(([id, name, program, house, detail]) => ({
  id,
  name,
  category: 'House jerseys',
  label: program + ' · ' + house,
  caption: program + ' · ' + house + '. ' + detail,
  alt: name + ' number 24 jersey, front and back. ' + detail,
  src: image(id + '.webp'),
}))

export const logos = [
  [
    'arts-merch-mono',
    'Art’s & Merch',
    'Black on white',
    'An angular black monogram above the Art’s & Merch wordmark.',
  ],
  [
    'arts-merch-coral',
    'Art’s & Merch',
    'Coral on navy',
    'The same monogram and lettering in coral against a dark navy background.',
  ],
  [
    'neon-skull',
    'Esports emblem',
    'Neon green on black',
    'A dripping green skull above a block-letter esports wordmark.',
  ],
  [
    'panglao-fitness',
    'Panglao Fitness Gym',
    'Black and white',
    'A circular badge with a weightlifter, a barbell and the motto “Reach your potential.”',
  ],
].map(([id, name, label, caption]) => ({
  id,
  name,
  label,
  caption,
  alt: caption,
  src: image(id + '.png'),
  thumb: image('thumbs/' + id + '.webp'),
}))

export const portraits = [
  ['crows', 'Among Crows', 1118, 'A hand frames one eye as dark birds cross a mint-green sky.'],
  [
    'half-mask',
    'Half Mask',
    1229,
    'A striped mask splits the portrait down the middle, with one eye in red and one in gold.',
  ],
  ['neon-elf', 'Neon Elf', 1362, 'Cyan light traces the figure’s silver hair and pink jacket.'],
  ['red-sun', 'Red Sun', 1139, 'A striped sunset behind a white-haired figure in a grinning mask.'],
  [
    'rim-light',
    'Rim Light',
    1233,
    'A thin cyan outline picks out the face and shoulders against a dark jersey.',
  ],
  [
    'ember-eyes',
    'Ember Eyes',
    1138,
    'Two streaks of warm light frame a face with glowing red eyes.',
  ],
  [
    'blue-track',
    'Sky Blue',
    1229,
    'A blue track jacket and a pale background echo the character’s eyes.',
  ],
  [
    'rose',
    'Rose',
    1064,
    'A red-haired character in a dark, one-shoulder top against a plain background.',
  ],
  [
    'silver-visor',
    'Silver Visor',
    1532,
    'A silver fringe and tinted glasses frame a pair of yellow-green eyes.',
  ],
].map(([id, name, width, caption]) => ({
  id,
  name,
  width,
  height: 1536,
  caption,
  alt: caption,
  src: image(id + '.webp'),
}))

export const tracks = ['Deep Orbit', 'Earthlight', 'Quiet Terminal'].map((name) => ({
  name,
  src: base + 'music/' + name.toLowerCase().replace(' ', '-') + '.mp3',
}))
