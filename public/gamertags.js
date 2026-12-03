// Shared procedural gamertag pool (ported from home-page.html)
const tagAdjectives = [
  'Swift', 'Lunar', 'Crispy', 'Frost', 'Turbo', 'Velvet', 'Silent', 'Neon',
  'Rogue', 'Cosmic', 'Shadow', 'Hyper', 'Iron', 'Solar', 'Crimson', 'Cobalt',
  'Static', 'Phantom', 'Glitch', 'Pixel', 'Apex', 'Nova', 'Zero', 'Obsidian',
  'Electric', 'Savage', 'Arctic', 'Blaze', 'Stealth', 'Omega', 'Vortex', 'Echo',
  'Prism', 'Gilded', 'Bionic', 'Quantum', 'Cyber', 'Hollow', 'Feral', 'Nitro'
];

const tagNouns = [
  'Badger', 'Viper', 'Toast', 'Panda', 'Walrus', 'Falcon', 'Cactus', 'Wombat',
  'Turnip', 'Otter', 'Lynx', 'Raptor', 'Phoenix', 'Coyote', 'Mantis', 'Jackal',
  'Specter', 'Knight', 'Nomad', 'Drifter', 'Striker', 'Cobra', 'Wolf', 'Raven',
  'Titan', 'Spark', 'Pulse', 'Byte', 'Cipher', 'Dagger', 'Comet', 'Horizon',
  'Maverick', 'Bandit', 'Golem', 'Hawk', 'Shark', 'Bison', 'Gecko', 'Sentinel'
];

function generateUniqueGamertagPool(totalNeeded = 150) {
  const used = new Set();
  const pool = [];

  while (pool.length < totalNeeded) {
    const adj = tagAdjectives[Math.floor(Math.random() * tagAdjectives.length)];
    const noun = tagNouns[Math.floor(Math.random() * tagNouns.length)];
    const num = String(Math.floor(Math.random() * 90) + 10);
    const tag = `${adj}${noun}${num}`;

    if (!used.has(tag)) {
      used.add(tag);
      pool.push(tag);
    }
  }
  return pool;
}

function getSharedGamertagPool(minCount = 150) {
  try {
    const cached = JSON.parse(sessionStorage.getItem('plazaGamertagPool') || 'null');
    if (Array.isArray(cached) && cached.length >= minCount) {
      return cached;
    }
  } catch (e) {}

  const freshPool = generateUniqueGamertagPool(minCount);
  try {
    sessionStorage.setItem('plazaGamertagPool', JSON.stringify(freshPool));
  } catch (e) {}
  return freshPool;
}
