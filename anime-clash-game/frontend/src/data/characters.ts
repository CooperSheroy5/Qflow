import { CharacterCard, CharacterRarity } from '@/types/game';

// Popular anime characters database
export const animeCharacters: CharacterCard[] = [
  // Naruto Series
  {
    id: 'naruto-uzumaki',
    name: 'Naruto Uzumaki',
    series: 'Naruto',
    rarity: 'legendary',
    cost: 4,
    health: 1200,
    damage: 150,
    speed: 1.2,
    range: 1.5,
    specialAbility: {
      id: 'rasengan',
      name: 'Rasengan',
      description: 'Deals massive damage to target and nearby enemies',
      cooldown: 8,
      damage: 300,
      effect: {
        type: 'damage',
        value: 300,
        target: 'area',
        radius: 2
      },
      animation: 'rasengan'
    },
    description: 'The Seventh Hokage with incredible ninja skills and the power of the Nine-Tails',
    imageUrl: '/characters/naruto.png',
    level: 1,
    experience: 0,
    maxExperience: 100
  },
  {
    id: 'sasuke-uchiha',
    name: 'Sasuke Uchiha',
    series: 'Naruto',
    rarity: 'legendary',
    cost: 4,
    health: 1100,
    damage: 160,
    speed: 1.3,
    range: 2,
    specialAbility: {
      id: 'chidori',
      name: 'Chidori',
      description: 'Lightning-fast attack that pierces through enemies',
      cooldown: 7,
      damage: 250,
      effect: {
        type: 'damage',
        value: 250,
        target: 'enemy'
      },
      animation: 'chidori'
    },
    description: 'The Last Uchiha with powerful Sharingan abilities',
    imageUrl: '/characters/sasuke.png',
    level: 1,
    experience: 0,
    maxExperience: 100
  },
  {
    id: 'kakashi-hatake',
    name: 'Kakashi Hatake',
    series: 'Naruto',
    rarity: 'epic',
    cost: 3,
    health: 900,
    damage: 120,
    speed: 1.1,
    range: 2.5,
    specialAbility: {
      id: 'sharingan',
      name: 'Sharingan',
      description: 'Increases damage and speed for 5 seconds',
      cooldown: 10,
      effect: {
        type: 'buff',
        value: 50,
        duration: 5,
        target: 'self'
      },
      animation: 'sharingan'
    },
    description: 'The Copy Ninja with a thousand jutsu',
    imageUrl: '/characters/kakashi.png',
    level: 1,
    experience: 0,
    maxExperience: 100
  },

  // One Piece Series
  {
    id: 'monkey-d-luffy',
    name: 'Monkey D. Luffy',
    series: 'One Piece',
    rarity: 'legendary',
    cost: 5,
    health: 1400,
    damage: 180,
    speed: 1.0,
    range: 1.2,
    specialAbility: {
      id: 'gear-second',
      name: 'Gear Second',
      description: 'Massively increases speed and attack power',
      cooldown: 12,
      effect: {
        type: 'buff',
        value: 100,
        duration: 8,
        target: 'self'
      },
      animation: 'gear-second'
    },
    description: 'The future Pirate King with rubber powers',
    imageUrl: '/characters/luffy.png',
    level: 1,
    experience: 0,
    maxExperience: 100
  },
  {
    id: 'roronoa-zoro',
    name: 'Roronoa Zoro',
    series: 'One Piece',
    rarity: 'epic',
    cost: 3,
    health: 1000,
    damage: 140,
    speed: 1.1,
    range: 1.8,
    specialAbility: {
      id: 'three-sword-style',
      name: 'Three Sword Style',
      description: 'Triple attack that hits multiple enemies',
      cooldown: 6,
      damage: 200,
      effect: {
        type: 'damage',
        value: 200,
        target: 'area',
        radius: 1.5
      },
      animation: 'three-sword-style'
    },
    description: 'The swordsman who will become the world\'s greatest',
    imageUrl: '/characters/zoro.png',
    level: 1,
    experience: 0,
    maxExperience: 100
  },
  {
    id: 'sanji-vinsmoke',
    name: 'Sanji Vinsmoke',
    series: 'One Piece',
    rarity: 'epic',
    cost: 3,
    health: 950,
    damage: 130,
    speed: 1.4,
    range: 1.5,
    specialAbility: {
      id: 'diable-jambe',
      name: 'Diable Jambe',
      description: 'Fire-imbued kicks that burn enemies',
      cooldown: 7,
      damage: 180,
      effect: {
        type: 'damage',
        value: 180,
        target: 'enemy'
      },
      animation: 'diable-jambe'
    },
    description: 'The cook who fights with his legs',
    imageUrl: '/characters/sanji.png',
    level: 1,
    experience: 0,
    maxExperience: 100
  },

  // Dragon Ball Series
  {
    id: 'goku',
    name: 'Goku',
    series: 'Dragon Ball',
    rarity: 'mythic',
    cost: 6,
    health: 1600,
    damage: 200,
    speed: 1.5,
    range: 2,
    specialAbility: {
      id: 'kamehameha',
      name: 'Kamehameha',
      description: 'Devastating energy wave that destroys everything in its path',
      cooldown: 15,
      damage: 500,
      effect: {
        type: 'damage',
        value: 500,
        target: 'area',
        radius: 3
      },
      animation: 'kamehameha'
    },
    description: 'The Saiyan warrior who protects Earth',
    imageUrl: '/characters/goku.png',
    level: 1,
    experience: 0,
    maxExperience: 100
  },
  {
    id: 'vegeta',
    name: 'Vegeta',
    series: 'Dragon Ball',
    rarity: 'legendary',
    cost: 5,
    health: 1300,
    damage: 170,
    speed: 1.3,
    range: 1.8,
    specialAbility: {
      id: 'final-flash',
      name: 'Final Flash',
      description: 'Powerful energy attack with massive range',
      cooldown: 10,
      damage: 350,
      effect: {
        type: 'damage',
        value: 350,
        target: 'area',
        radius: 2.5
      },
      animation: 'final-flash'
    },
    description: 'The Prince of Saiyans with immense pride and power',
    imageUrl: '/characters/vegeta.png',
    level: 1,
    experience: 0,
    maxExperience: 100
  },

  // Attack on Titan Series
  {
    id: 'eren-yeager',
    name: 'Eren Yeager',
    series: 'Attack on Titan',
    rarity: 'epic',
    cost: 4,
    health: 1100,
    damage: 140,
    speed: 1.2,
    range: 1.5,
    specialAbility: {
      id: 'titan-transform',
      name: 'Titan Transform',
      description: 'Transforms into Attack Titan, gaining massive health and damage',
      cooldown: 20,
      effect: {
        type: 'buff',
        value: 200,
        duration: 15,
        target: 'self'
      },
      animation: 'titan-transform'
    },
    description: 'The boy who seeks freedom from the Titans',
    imageUrl: '/characters/eren.png',
    level: 1,
    experience: 0,
    maxExperience: 100
  },
  {
    id: 'mikasa-ackerman',
    name: 'Mikasa Ackerman',
    series: 'Attack on Titan',
    rarity: 'rare',
    cost: 2,
    health: 800,
    damage: 100,
    speed: 1.6,
    range: 1.2,
    specialAbility: {
      id: 'ackerman-powers',
      name: 'Ackerman Powers',
      description: 'Temporarily gains superhuman speed and strength',
      cooldown: 8,
      effect: {
        type: 'buff',
        value: 75,
        duration: 6,
        target: 'self'
      },
      animation: 'ackerman-powers'
    },
    description: 'The strongest soldier with Ackerman bloodline',
    imageUrl: '/characters/mikasa.png',
    level: 1,
    experience: 0,
    maxExperience: 100
  },

  // Demon Slayer Series
  {
    id: 'tanjiro-kamado',
    name: 'Tanjiro Kamado',
    series: 'Demon Slayer',
    rarity: 'epic',
    cost: 3,
    health: 900,
    damage: 120,
    speed: 1.3,
    range: 1.8,
    specialAbility: {
      id: 'water-breathing',
      name: 'Water Breathing',
      description: 'Water-based sword technique that heals allies',
      cooldown: 9,
      damage: 150,
      heal: 100,
      effect: {
        type: 'heal',
        value: 100,
        target: 'area',
        radius: 2
      },
      animation: 'water-breathing'
    },
    description: 'The kind-hearted demon slayer with water breathing',
    imageUrl: '/characters/tanjiro.png',
    level: 1,
    experience: 0,
    maxExperience: 100
  },
  {
    id: 'nezuko-kamado',
    name: 'Nezuko Kamado',
    series: 'Demon Slayer',
    rarity: 'rare',
    cost: 2,
    health: 700,
    damage: 90,
    speed: 1.4,
    range: 1.3,
    specialAbility: {
      id: 'demon-blood',
      name: 'Demon Blood',
      description: 'Regenerates health over time and increases damage',
      cooldown: 12,
      effect: {
        type: 'buff',
        value: 50,
        duration: 10,
        target: 'self'
      },
      animation: 'demon-blood'
    },
    description: 'The demon girl who fights for her family',
    imageUrl: '/characters/nezuko.png',
    level: 1,
    experience: 0,
    maxExperience: 100
  },

  // My Hero Academia Series
  {
    id: 'izuku-midoriya',
    name: 'Izuku Midoriya',
    series: 'My Hero Academia',
    rarity: 'legendary',
    cost: 4,
    health: 1000,
    damage: 160,
    speed: 1.1,
    range: 1.5,
    specialAbility: {
      id: 'one-for-all',
      name: 'One For All',
      description: 'Unleashes the power of One For All, dealing massive damage',
      cooldown: 12,
      damage: 400,
      effect: {
        type: 'damage',
        value: 400,
        target: 'area',
        radius: 2
      },
      animation: 'one-for-all'
    },
    description: 'The aspiring hero with the power of One For All',
    imageUrl: '/characters/deku.png',
    level: 1,
    experience: 0,
    maxExperience: 100
  },
  {
    id: 'katsuki-bakugo',
    name: 'Katsuki Bakugo',
    series: 'My Hero Academia',
    rarity: 'epic',
    cost: 3,
    health: 950,
    damage: 140,
    speed: 1.2,
    range: 2,
    specialAbility: {
      id: 'explosion',
      name: 'Explosion',
      description: 'Creates a massive explosion that damages all enemies',
      cooldown: 8,
      damage: 200,
      effect: {
        type: 'damage',
        value: 200,
        target: 'area',
        radius: 2.5
      },
      animation: 'explosion'
    },
    description: 'The explosive hero with nitroglycerin sweat',
    imageUrl: '/characters/bakugo.png',
    level: 1,
    experience: 0,
    maxExperience: 100
  },

  // Common characters for early game
  {
    id: 'ninja-scout',
    name: 'Ninja Scout',
    series: 'Generic',
    rarity: 'common',
    cost: 1,
    health: 500,
    damage: 60,
    speed: 1.5,
    range: 1.2,
    specialAbility: {
      id: 'stealth',
      name: 'Stealth',
      description: 'Becomes invisible for 3 seconds',
      cooldown: 10,
      effect: {
        type: 'buff',
        value: 0,
        duration: 3,
        target: 'self'
      },
      animation: 'stealth'
    },
    description: 'A basic ninja scout with stealth abilities',
    imageUrl: '/characters/ninja-scout.png',
    level: 1,
    experience: 0,
    maxExperience: 100
  },
  {
    id: 'samurai-warrior',
    name: 'Samurai Warrior',
    series: 'Generic',
    rarity: 'common',
    cost: 2,
    health: 700,
    damage: 80,
    speed: 1.0,
    range: 1.5,
    specialAbility: {
      id: 'bushido',
      name: 'Bushido',
      description: 'Increases damage and defense for 5 seconds',
      cooldown: 8,
      effect: {
        type: 'buff',
        value: 40,
        duration: 5,
        target: 'self'
      },
      animation: 'bushido'
    },
    description: 'A disciplined samurai following the way of the warrior',
    imageUrl: '/characters/samurai-warrior.png',
    level: 1,
    experience: 0,
    maxExperience: 100
  }
];

// Helper functions
export const getCharacterById = (id: string): CharacterCard | undefined => {
  return animeCharacters.find(char => char.id === id);
};

export const getCharactersBySeries = (series: string): CharacterCard[] => {
  return animeCharacters.filter(char => char.series === series);
};

export const getCharactersByRarity = (rarity: CharacterRarity): CharacterCard[] => {
  return animeCharacters.filter(char => char.rarity === rarity);
};

export const getRandomCharacter = (): CharacterCard => {
  const randomIndex = Math.floor(Math.random() * animeCharacters.length);
  return animeCharacters[randomIndex];
};

export const getRandomCharacters = (count: number): CharacterCard[] => {
  const shuffled = [...animeCharacters].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};