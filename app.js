const SAVE_PREFIX = "evolution-era-player-v1:";
const ACTIVE_PLAYER_KEY = "evolution-era-active-player";
const PLAYER_LIST_KEY = "evolution-era-player-list";
const ACCOUNT_KEY = "evolution-era-accounts-v1";

const resources = ["wood", "stone", "iron", "gold", "kodi"];
const resourceLabels = {
  wood: "Wood",
  stone: "Stone",
  iron: "Iron",
  gold: "Gold",
  kodi: "Kodi",
};

const icons = {
  wood: "W",
  stone: "S",
  iron: "I",
  gold: "G",
  kodi: "K",
};

const crops = [
  { id: "potato", name: "Potato", tier: 1, level: 1, grow: 30, xp: 5, sell: 1, seed: 1, yield: 3 },
  { id: "chilli", name: "Chilli", tier: 1, level: 1, grow: 120, xp: 20, sell: 5, seed: 6, yield: 3 },
  { id: "tomato", name: "Tomato", tier: 1, level: 3, grow: 900, xp: 50, sell: 12, seed: 18, yield: 4 },
  { id: "brinjal", name: "Brinjal", tier: 1, level: 5, grow: 1800, xp: 80, sell: 20, seed: 30, yield: 4 },
  { id: "cabbage", name: "Cabbage", tier: 1, level: 7, grow: 3600, xp: 120, sell: 35, seed: 50, yield: 4 },
  { id: "wildCorn", name: "Wild Corn", tier: 2, level: 11, grow: 43200, xp: 800, sell: 200, seed: 260, yield: 3 },
  { id: "ancientBeans", name: "Ancient Beans", tier: 2, level: 12, grow: 57600, xp: 1100, sell: 280, seed: 360, yield: 3 },
  { id: "bigPumpkin", name: "Big Pumpkin", tier: 2, level: 14, grow: 72000, xp: 1400, sell: 360, seed: 460, yield: 3 },
  { id: "goldenCarrot", name: "Golden Carrot", tier: 2, level: 16, grow: 86400, xp: 1800, sell: 450, seed: 580, yield: 3 },
  { id: "ancientWheat", name: "Ancient Wheat", tier: 3, level: 21, grow: 172800, xp: 4500, sell: 1200, seed: 900, yield: 2 },
  { id: "primevalCotton", name: "Primeval Cotton", tier: 3, level: 22, grow: 216000, xp: 5800, sell: 1600, seed: 1200, yield: 2 },
  { id: "stoneMelon", name: "Stone Melon", tier: 3, level: 23, grow: 259200, xp: 7200, sell: 2000, seed: 1500, yield: 2 },
];

const recipes = [
  { id: "bakedPotato", name: "Baked Potato", building: "Stone Firepit", island: 6, time: 30, xp: 18, needs: { potato: 1 } },
  { id: "veggieWrap", name: "Veggie Wrap", building: "Stone Firepit", island: 6, time: 900, xp: 150, needs: { cabbage: 1, chilli: 5 } },
  { id: "spicedBrinjal", name: "Spiced Brinjal", building: "Stone Firepit", island: 6, time: 1200, xp: 180, needs: { brinjal: 2, chilli: 3 } },
  { id: "tomatoSoup", name: "Tomato Soup", building: "Clay Oven", island: 8, time: 1800, xp: 300, needs: { tomato: 3, chilli: 1 } },
  { id: "beanStew", name: "Bean Stew", building: "Clay Oven", island: 8, time: 3600, xp: 1200, needs: { ancientBeans: 3, chilli: 5 } },
  { id: "carrotGlaze", name: "Carrot Glaze", building: "Clay Oven", island: 8, time: 14400, xp: 4000, needs: { goldenCarrot: 1, potato: 50 } },
  { id: "ancientBread", name: "Ancient Bread", building: "Ancient Hearth", island: 11, time: 28800, xp: 6500, needs: { ancientWheat: 1, wildCorn: 10, potato: 20 } },
  { id: "melonNectar", name: "Melon Nectar", building: "Ancient Hearth", island: 11, time: 64800, xp: 8000, needs: { stoneMelon: 1, cabbage: 5, tomato: 5 } },
  { id: "evolutionFeast", name: "Evolution Feast", building: "Ancient Hearth", island: 11, time: 86400, xp: 9500, needs: { ancientWheat: 1, primevalCotton: 1, stoneMelon: 1, potato: 20, chilli: 5, tomato: 3, brinjal: 2, cabbage: 1 } },
];

const xpForNext = [0, 100, 138, 190, 262, 362, 500, 690, 952, 1314, 1814, 2503, 3454, 4767, 6578, 9078, 12528, 17288, 23857, 32922, 45432, 62696, 86520, 119398, 164769];

const islandDefs = [
  [1, 0, {}, "wood", null, "Home + 3 Plots"],
  [2, 0, {}, "wood", null, "2 Plots"],
  [3, 0, {}, "wood", null, "2 Plots"],
  [4, 0, {}, "wood", null, "2 Plots"],
  [5, 2, { wood: 50 }, "stone", "wood", "Blacksmith"],
  [6, 4, { wood: 80, stone: 30 }, "stone", "wood", "Stone Firepit"],
  [7, 6, { wood: 120, stone: 60 }, "stone", null, "Water Well"],
  [8, 8, { wood: 220, stone: 180 }, "stone", "wood", "Clay Oven"],
  [9, 10, { wood: 450, stone: 360 }, "iron", "stone", "Tribal Village"],
  [10, 11, { stone: 900, iron: 70 }, "iron", null, "Tool Bench"],
  [11, 12, { stone: 1600, iron: 140 }, "iron", "stone", "Ancient Hearth"],
  [12, 13, { stone: 2800, iron: 260 }, "iron", null, "Tier 3 Crops"],
  [13, 14, { stone: 4500, iron: 420 }, "iron", "stone", "Gud Node"],
  [14, 15, { iron: 700, stone: 6500 }, "iron", null, "Advanced Cooking"],
  [15, 16, { iron: 1100, stone: 9500 }, "iron", "stone", "Grand Storage"],
  [16, 17, { iron: 1700, stone: 14000 }, "iron", null, "Wanderer Tesh"],
  [17, 18, { iron: 2600, gold: 300 }, "gold", "iron", "Iron Forge"],
  [18, 19, { gold: 650, iron: 4200 }, "gold", null, "Iron Tools"],
  [19, 20, { gold: 1200, iron: 6800 }, "gold", "iron", "Evolution Feast"],
  [20, 21, { gold: 2200, iron: 10500 }, "gold", null, "Ancient Vault"],
  [21, 22, { gold: 4200, iron: 16500 }, "gold", "iron", "Legendary Tools"],
  [22, 23, { gold: 8000, iron: 26000 }, "gold", null, "Auction Prep"],
  [23, 24, { gold: 16000, iron: 42000 }, "gold", "iron", "Golden Ticket"],
  [24, 24, { gold: 32000, iron: 68000 }, "gold", null, "Era Complete"],
  [25, 25, { gold: 75000, iron: 120000 }, "gold", "iron", "Year 2 Portal"],
].map(([id, level, cost, primary, secondary, content]) => ({ id, level, cost, primary, secondary, content }));

const nodeData = {
  wood: { name: "Wood Tree", cooldown: 14400, min: 10, max: 20 },
  stone: { name: "Stone Rock", cooldown: 21600, min: 8, max: 15 },
  iron: { name: "Iron Vein", cooldown: 28800, min: 5, max: 10 },
  gold: { name: "Gold Node", cooldown: 43200, min: 2, max: 5 },
};

const npcs = [
  { id: "kova", name: "Granny Kova", every: 14400, minLevel: 1 },
  { id: "brul", name: "Chieftain Brul", every: 21600, minLevel: 9 },
  { id: "tesh", name: "Wanderer Tesh", every: 43200, minLevel: 16 },
];

const skills = [
  { id: "cropSense", pillar: "Farmer", name: "Crop Sense", level: 3, cost: 1, req: "500 Potato harvested", ok: () => (state.achievements.harvestedByCrop?.potato || 0) >= 500, effect: "+10% Tier 1 yield" },
  { id: "waterMastery", pillar: "Farmer", name: "Water Mastery", level: 8, cost: 2, req: "50 Cabbage harvested", ok: () => (state.achievements.harvestedByCrop?.cabbage || 0) >= 50, effect: "+1 crop per harvest" },
  { id: "harvestLord", pillar: "Farmer", name: "Harvest Lord", level: 15, cost: 3, req: "1,000 crops harvested", ok: () => state.achievements.harvested >= 1000, effect: "+25% all crop yield" },
  { id: "quickHands", pillar: "Chef", name: "Quick Hands", level: 4, cost: 1, req: "20 foods cooked", ok: () => state.achievements.cooked >= 20, effect: "-10% cooking time" },
  { id: "preservation", pillar: "Chef", name: "Preservation", level: 10, cost: 2, req: "100 foods eaten", ok: () => state.achievements.eaten >= 100, effect: "+5% food XP" },
  { id: "masterChef", pillar: "Chef", name: "Master Chef", level: 18, cost: 3, req: "5 Bean Stew cooked", ok: () => (state.achievements.cookedByRecipe?.beanStew || 0) >= 5, effect: "-25% cooking time" },
  { id: "forestEye", pillar: "Gatherer", name: "Forest Eye", level: 2, cost: 1, req: "200 Wood chopped", ok: () => (state.achievements.minedByResource?.wood || 0) >= 200, effect: "+15% wood yield" },
  { id: "stoneSense", pillar: "Gatherer", name: "Stone Sense", level: 7, cost: 2, req: "300 Stone mined", ok: () => (state.achievements.minedByResource?.stone || 0) >= 300, effect: "-15% island costs" },
  { id: "grandGatherer", pillar: "Gatherer", name: "Grand Gatherer", level: 14, cost: 3, req: "1,000 Stone mined", ok: () => (state.achievements.minedByResource?.stone || 0) >= 1000, effect: "+30% resource yield" },
  { id: "sturdyGrip", pillar: "Tool-Smith", name: "Sturdy Grip", level: 5, cost: 1, req: "Level 5 reached", ok: () => state.level >= 5, effect: "Tool durability bonus" },
  { id: "repairKit", pillar: "Tool-Smith", name: "Repair Kit", level: 11, cost: 2, req: "50 node uses", ok: () => state.achievements.nodeUses >= 50, effect: "Repair unlock" },
  { id: "legendaryCraft", pillar: "Tool-Smith", name: "Legendary Craft", level: 20, cost: 3, req: "10 Iron tools crafted", ok: () => state.achievements.toolsCrafted >= 10, effect: "Legendary chance" },
];

const qualityTiers = [
  { id: "fresh", name: "Fresh", chance: 0.2, bonus: 2 },
  { id: "prime", name: "Prime", chance: 0.08, bonus: 4 },
  { id: "ancient", name: "Ancient", chance: 0.02, bonus: 8 },
];

const questDefs = [
  { id: "plant3", title: "Plant 3 crops", detail: "Use seeds on any plots.", reward: { kodi: 30, seeds: { potato: 3 } }, ok: () => state.achievements.planted >= 3 },
  { id: "harvest1", title: "Harvest 1 crop", detail: "Wait for a crop to finish.", reward: { kodi: 40, seeds: { chilli: 2 } }, ok: () => state.achievements.harvested >= 1 },
  { id: "sell1", title: "Sell 1 crop", detail: "Use the Market sell button.", reward: { kodi: 50 }, ok: () => state.achievements.sold >= 1 },
  { id: "buySeed", title: "Buy 1 seed", detail: "Visit the Market and buy a seed.", reward: { kodi: 40 }, ok: () => state.achievements.seedsBought >= 1 },
  { id: "cook1", title: "Cook 1 food", detail: "Unlock the Firepit and cook.", reward: { kodi: 120 }, ok: () => state.achievements.cooked >= 1 },
];

const upgradeDefs = [
  { id: "seedSaver", name: "Seed Saver Hoe", cost: 500, detail: "10% chance to plant without consuming a seed." },
  { id: "fieldStorage", name: "Field Storage", cost: 1000, detail: "Starter Kodi sink for future inventory expansion." },
  { id: "chefKit", name: "Chef Kit", cost: 1500, detail: "Cooked foods give +10% XP." },
];

const weatherTypes = [
  { id: "clear", name: "Clear", grow: 1, yield: 0, note: "Normal growth." },
  { id: "rain", name: "Rain", grow: 0.85, yield: 1, note: "Crops grow faster and harvest +1." },
  { id: "dry", name: "Dry Heat", grow: 1.25, yield: -1, note: "Crops grow slower and harvest -1." },
  { id: "festival", name: "Tribal Fair", grow: 1, yield: 0, note: "Market demand pays more." },
];

const achievementDefs = [
  { id: "firstHarvest", title: "First Harvest", detail: "Harvest any crop.", ok: () => state.achievements.harvested >= 1 },
  { id: "busyFarmer", title: "Busy Farmer", detail: "Plant 50 crops.", ok: () => state.achievements.planted >= 50 },
  { id: "merchant", title: "Tribal Merchant", detail: "Sell 100 crops.", ok: () => state.achievements.sold >= 100 },
  { id: "islander", title: "Island Walker", detail: "Unlock 10 islands.", ok: () => state.unlockedIslands.length >= 10 },
  { id: "goldAge", title: "Gold Age", detail: "Reach Island 17.", ok: () => state.unlockedIslands.includes(17) },
  { id: "portal", title: "Era Breaker", detail: "Unlock Island 25.", ok: () => state.unlockedIslands.includes(25) },
];

const savedActivePlayer = localStorage.getItem(ACTIVE_PLAYER_KEY) || "";
let activePlayer = loadAccounts()[normalizeUsername(savedActivePlayer)] ? savedActivePlayer : "";
let state = activePlayer ? loadGame(activePlayer) : null;
let activeTab = "farm";
let selectedCrop = "potato";
let selectedRecipe = "bakedPotato";
let scale = 1;

function freshState() {
  const now = Date.now();
  return {
    createdAt: now,
    lastSeen: now,
    playerName: activePlayer,
    level: 1,
    xp: 0,
    skillPoints: 0,
    resources: { wood: 80, stone: 0, iron: 0, gold: 0, kodi: 150 },
    crops: { potato: 6, chilli: 3 },
    seeds: { potato: 8, chilli: 3 },
    food: {},
    quality: {},
    unlockedIslands: [1, 2, 3, 4],
    plots: makePlots([1, 2, 3, 4]),
    nodeTimers: {},
    cooking: null,
    npcOrders: {},
    skills: {},
    upgrades: {},
    claimedQuests: {},
    tutorialDismissed: false,
    daily: { lastLoginBonus: "", hiddenNodeDay: "" },
    offlineSummary: null,
    islandReveal: null,
    achievements: { planted: 0, harvested: 0, harvestedByCrop: {}, cooked: 0, cookedByRecipe: {}, eaten: 0, mined: 0, minedByResource: {}, nodeUses: 0, toolsCrafted: 0, sold: 0, seedsBought: 0, islandsUnlocked: 4 },
    log: ["The first four islands are awake."],
  };
}

function makePlots(ids) {
  const plots = [];
  ids.forEach((id) => {
    const count = id === 1 ? 3 : 2;
    for (let i = 0; i < count; i += 1) plots.push({ id: `${id}-${i + 1}`, island: id, crop: null, plantedAt: 0 });
  });
  return plots;
}

function playerKey(name) {
  return `${SAVE_PREFIX}${normalizeUsername(name)}`;
}

function normalizeUsername(name) {
  return name.trim().toLowerCase();
}

function validUsername(name) {
  return /^[a-zA-Z0-9_]{3,16}$/.test(name.trim());
}

function passwordHash(username, password) {
  const text = `${normalizeUsername(username)}:${password}`;
  let hash = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16);
}

function loadAccounts() {
  try {
    return JSON.parse(localStorage.getItem(ACCOUNT_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveAccounts(accounts) {
  localStorage.setItem(ACCOUNT_KEY, JSON.stringify(accounts));
}

function loadPlayers() {
  try {
    return JSON.parse(localStorage.getItem(PLAYER_LIST_KEY) || "[]");
  } catch {
    return [];
  }
}

function savePlayers(players) {
  localStorage.setItem(PLAYER_LIST_KEY, JSON.stringify([...new Set(players)].sort()));
}

function loadGame(name = activePlayer) {
  try {
    const raw = localStorage.getItem(playerKey(name));
    if (!raw) return freshState();
    const base = freshState();
    const saved = JSON.parse(raw);
    const merged = {
      ...base,
      ...saved,
      playerName: name,
      resources: { ...base.resources, ...saved.resources },
      crops: { ...base.crops, ...saved.crops },
      seeds: { ...base.seeds, ...saved.seeds },
      food: { ...base.food, ...saved.food },
      quality: { ...base.quality, ...saved.quality },
      skills: { ...base.skills, ...saved.skills },
      upgrades: { ...base.upgrades, ...saved.upgrades },
      claimedQuests: { ...base.claimedQuests, ...saved.claimedQuests },
      daily: { ...base.daily, ...saved.daily },
      achievements: { ...base.achievements, ...saved.achievements },
    };
    merged.offlineSummary = buildOfflineSummary(merged);
    return merged;
  } catch {
    return freshState();
  }
}

function saveGame() {
  if (!state || !activePlayer) return;
  state.lastSeen = Date.now();
  localStorage.setItem(playerKey(activePlayer), JSON.stringify(state));
}

function gameNow() {
  return Date.now();
}

function secondsLeft(target) {
  return Math.max(0, Math.ceil((target - gameNow()) / 1000));
}

function fmt(seconds) {
  if (seconds <= 0) return "Ready";
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h) return `${h}h ${m}m`;
  if (m) return `${m}m ${s}s`;
  return `${s}s`;
}

function dayKey() {
  return new Date().toISOString().slice(0, 10);
}

function seededIndex(seed, max) {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  return hash % max;
}

function dailyShopIds() {
  const unlocked = crops.filter((crop) => crop.level <= state.level).map((crop) => crop.id);
  const base = ["potato", "chilli"].filter((id) => unlocked.includes(id));
  const pool = unlocked.filter((id) => !base.includes(id));
  const pick = pool.length ? [pool[seededIndex(`${dayKey()}-${activePlayer}`, pool.length)]] : [];
  return [...new Set([...base, ...pick])];
}

function seedPrice(crop) {
  return Math.max(1, Math.floor(crop.seed * (dailyShopIds().includes(crop.id) ? 0.85 : 1)));
}

function todayWeather() {
  return weatherTypes[seededIndex(`${dayKey()}-weather`, weatherTypes.length)];
}

function demandCropId() {
  const unlocked = crops.filter((crop) => crop.level <= Math.max(1, state.level)).map((crop) => crop.id);
  return unlocked[seededIndex(`${dayKey()}-${activePlayer}-demand`, unlocked.length)];
}

function cropSellValue(crop) {
  const weather = todayWeather();
  let multiplier = crop.id === demandCropId() ? 1.5 : 1;
  if (weather.id === "festival") multiplier += 0.25;
  return Math.max(1, Math.floor(crop.sell * multiplier));
}

function cropGrowSeconds(crop) {
  return Math.max(5, Math.ceil(crop.grow * todayWeather().grow));
}

function tutorialText() {
  if (state.tutorialDismissed) return "";
  if (state.achievements.seedsBought < 1) return "Step 1: Market se seed kharido. Daily stock aur demand ko check karo.";
  if (state.achievements.planted < 1) return "Step 2: Crop dropdown se seed choose karo, phir plot par Plant dabao.";
  if (state.achievements.harvested < 1) return "Step 3: Timer complete hone par crop harvest karo.";
  if (state.achievements.sold < 1) return "Step 4: Market mein crop sell karo ya cooking ke liye save rakho.";
  if (state.unlockedIslands.length < 5) return "Step 5: Resources gather karo, level up karo, aur Island 5 reveal karo.";
  return "";
}

function buildOfflineSummary(saved) {
  const now = Date.now();
  const elapsed = Math.floor((now - (saved.lastSeen || now)) / 1000);
  if (elapsed < 60) return null;
  const readyCrops = saved.plots.filter((plot) => {
    if (!plot.crop) return false;
    const crop = crops.find((item) => item.id === plot.crop);
    return crop && (now - plot.plantedAt) / 1000 >= crop.grow;
  }).length;
  const readyNodes = Object.values(saved.nodeTimers || {}).filter((timer) => now >= timer).length;
  return { elapsed, readyCrops, readyNodes };
}

function dismissOfflineSummary() {
  state.offlineSummary = null;
  saveAndRender();
}

function dismissIslandReveal() {
  state.islandReveal = null;
  saveAndRender();
}

function addLog(text) {
  state.log.unshift(text);
  state.log = state.log.slice(0, 18);
}

function loginPlayer(name, password, mode = "login") {
  const clean = name.trim();
  const key = normalizeUsername(clean);
  const accounts = loadAccounts();
  clearLoginMessage();

  if (!validUsername(clean)) {
    showLoginMessage("Username 3-16 characters ka hona chahiye: letters, numbers, underscore.");
    return;
  }
  if (!password || password.length < 4) {
    showLoginMessage("Password kam se kam 4 characters ka rakho.");
    return;
  }

  if (mode === "create") {
    if (accounts[key]) {
      showLoginMessage("Yeh username already taken hai. Dusra username choose karo.");
      return;
    }
    accounts[key] = { username: clean, passwordHash: passwordHash(clean, password), createdAt: Date.now() };
    saveAccounts(accounts);
    savePlayers([...loadPlayers(), clean]);
  } else {
    if (!accounts[key]) {
      showLoginMessage("Account nahi mila. Pehle Create Account karo.");
      return;
    }
    if (accounts[key].passwordHash !== passwordHash(clean, password)) {
      showLoginMessage("Password galat hai.");
      return;
    }
  }

  activePlayer = accounts[key]?.username || clean;
  localStorage.setItem(ACTIVE_PLAYER_KEY, activePlayer);
  state = loadGame(activePlayer);
  applyDailyLogin();
  activeTab = "quests";
  saveAndRender();
}

function showLoginMessage(message) {
  const el = document.getElementById("loginMessage");
  if (el) el.textContent = message;
}

function clearLoginMessage() {
  showLoginMessage("");
}

function logoutPlayer() {
  saveGame();
  activePlayer = "";
  state = null;
  localStorage.removeItem(ACTIVE_PLAYER_KEY);
  render();
}

function applyDailyLogin() {
  const today = dayKey();
  if (state.daily.lastLoginBonus === today) return;
  state.daily.lastLoginBonus = today;
  state.resources.kodi += 100;
  state.seeds.potato = (state.seeds.potato || 0) + 2;
  addLog("Daily ritual: +100 Kodi and +2 Potato seeds.");
}

function countPlotsForIsland(id) {
  if (id === 1) return 3;
  if ([6, 8, 12, 19].includes(id)) return 3;
  return 2;
}

function cropById(id) {
  return crops.find((crop) => crop.id === id);
}

function recipeById(id) {
  return recipes.find((recipe) => recipe.id === id);
}

function hasCost(cost) {
  return Object.entries(discountedCost(cost)).every(([key, value]) => (state.resources[key] || 0) >= value);
}

function payCost(cost) {
  Object.entries(discountedCost(cost)).forEach(([key, value]) => {
    state.resources[key] = (state.resources[key] || 0) - value;
  });
}

function discountedCost(cost) {
  if (!hasSkill("stoneSense")) return cost;
  return Object.fromEntries(Object.entries(cost).map(([key, value]) => [key, Math.ceil(value * 0.85)]));
}

function hasSkill(id) {
  return Boolean(state.skills?.[id]);
}

function canUnlockIsland(island) {
  return !state.unlockedIslands.includes(island.id) && state.level >= island.level && hasCost(island.cost);
}

function ensureOrders() {
  const now = gameNow();
  npcs.forEach((npc) => {
    if (state.level < npc.minLevel) return;
    const existing = state.npcOrders[npc.id];
    if (existing && existing.expiresAt > now) return;
    state.npcOrders[npc.id] = buildOrder(npc, now);
  });
}

function buildOrder(npc, now) {
  const foodPool = recipes.filter((recipe) => recipe.island <= highestIsland() && recipe.xp <= Math.max(200, state.level * 500));
  const cropPool = crops.filter((crop) => crop.level <= state.level);
  const wantsFood = npc.id !== "brul" && foodPool.length;
  const item = wantsFood ? foodPool[Math.floor(Math.random() * foodPool.length)] : cropPool[Math.floor(Math.random() * cropPool.length)];
  const type = wantsFood ? "food" : "crops";
  const qty = wantsFood ? 1 : Math.max(2, Math.ceil(state.level / 2));
  return {
    npc: npc.id,
    type,
    item: item.id,
    qty,
    reward: 120 + state.level * 45 + (wantsFood ? 80 : 0),
    expiresAt: now + npc.every * 1000,
  };
}

function highestIsland() {
  return Math.max(...state.unlockedIslands);
}

function addXp(amount) {
  if (state.level >= 25) return;
  state.xp += amount;
  let leveled = false;
  while (state.level < 25 && state.xp >= xpForNext[state.level]) {
    state.xp -= xpForNext[state.level];
    state.level += 1;
    state.skillPoints += 1;
    state.resources.kodi += 200;
    leveled = true;
  }
  if (leveled) addLog(`Level ${state.level} reached. 200 Kodi added.`);
}

function plant(plotId) {
  const crop = cropById(selectedCrop);
  const empty = plotId ? state.plots.find((plot) => plot.id === plotId && !plot.crop) : state.plots.find((plot) => !plot.crop);
  if (!empty || !crop || crop.level > state.level || (state.seeds[crop.id] || 0) < 1) return;
  const savedSeed = state.upgrades.seedSaver && Math.random() < 0.1;
  if (!savedSeed) state.seeds[crop.id] -= 1;
  const growSeconds = cropGrowSeconds(crop);
  empty.crop = crop.id;
  empty.plantedAt = gameNow();
  empty.readyAt = gameNow() + growSeconds * 1000;
  empty.growSeconds = growSeconds;
  state.achievements.planted += 1;
  addLog(`${crop.name} seed planted on Island ${empty.island}${savedSeed ? " and Seed Saver saved 1 seed" : ""}.`);
  saveAndRender();
}

function harvest(plotId) {
  const plot = state.plots.find((item) => item.id === plotId);
  if (!plot || !plot.crop) return;
  const crop = cropById(plot.crop);
  const growSeconds = plot.growSeconds || crop.grow;
  const readyAt = plot.readyAt || plot.plantedAt + growSeconds * 1000;
  if (gameNow() < readyAt) return;
  const age = (gameNow() - plot.plantedAt) / 1000;
  const wilted = age > growSeconds * 2;
  let bonus = 1;
  if (hasSkill("cropSense") && crop.tier === 1) bonus += 0.1;
  if (hasSkill("harvestLord")) bonus += 0.25;
  let qty = Math.max(1, Math.floor(crop.yield * bonus * (wilted ? 0.5 : 1)));
  if (hasSkill("waterMastery")) qty += 1;
  qty = Math.max(1, qty + todayWeather().yield);
  state.crops[crop.id] = (state.crops[crop.id] || 0) + qty;
  const quality = rollQuality();
  if (quality) {
    const key = `${crop.id}:${quality.id}`;
    state.quality[key] = (state.quality[key] || 0) + 1;
  }
  state.achievements.harvested += qty;
  state.achievements.harvestedByCrop[crop.id] = (state.achievements.harvestedByCrop[crop.id] || 0) + qty;
  plot.crop = null;
  plot.plantedAt = 0;
  plot.readyAt = 0;
  plot.growSeconds = 0;
  addLog(`${crop.name} harvested: +${qty}${quality ? ` plus 1 ${quality.name} crop` : ""}${wilted ? " after wilt" : ""}.`);
  saveAndRender();
}

function rollQuality() {
  const roll = Math.random();
  let threshold = 0;
  for (const tier of qualityTiers) {
    threshold += tier.chance;
    if (roll < threshold) return tier;
  }
  return null;
}

function eatCrop(id) {
  const crop = cropById(id);
  if (!crop || (state.crops[id] || 0) < 1) return;
  state.crops[id] -= 1;
  state.achievements.eaten += 1;
  addXp(crop.xp);
  addLog(`${crop.name} eaten: +${crop.xp} XP.`);
  saveAndRender();
}

function sellCrop(id) {
  const crop = cropById(id);
  if (!crop || (state.crops[id] || 0) < 1) return;
  const value = cropSellValue(crop);
  state.crops[id] -= 1;
  state.resources.kodi += value;
  state.achievements.sold += 1;
  addLog(`${crop.name} sold: +${value} Kodi.`);
  saveAndRender();
}

function buySeed(id, qty = 1) {
  const crop = cropById(id);
  if (!crop || crop.level > state.level) return;
  const total = seedPrice(crop) * qty;
  if ((state.resources.kodi || 0) < total) return;
  state.resources.kodi -= total;
  state.seeds[id] = (state.seeds[id] || 0) + qty;
  state.achievements.seedsBought += qty;
  addLog(`${qty} ${crop.name} seed${qty > 1 ? "s" : ""} bought for ${total} Kodi.`);
  saveAndRender();
}

function sellAllCrop(id) {
  const crop = cropById(id);
  const qty = state.crops[id] || 0;
  if (!crop || qty < 1) return;
  const total = qty * cropSellValue(crop);
  state.crops[id] = 0;
  state.resources.kodi += total;
  state.achievements.sold += qty;
  addLog(`${qty} ${crop.name} sold: +${total} Kodi.`);
  saveAndRender();
}

function sellQualityCrop(key) {
  const qty = state.quality[key] || 0;
  if (qty < 1) return;
  const [cropId, qualityId] = key.split(":");
  const crop = cropById(cropId);
  const quality = qualityTiers.find((tier) => tier.id === qualityId);
  if (!crop || !quality) return;
  const value = cropSellValue(crop) + quality.bonus;
  state.quality[key] -= 1;
  state.resources.kodi += value;
  state.achievements.sold += 1;
  addLog(`${quality.name} ${crop.name} sold: +${value} Kodi.`);
  saveAndRender();
}

function startCooking() {
  const recipe = recipeById(selectedRecipe);
  if (!recipe || highestIsland() < recipe.island || state.cooking) return;
  if (!Object.entries(recipe.needs).every(([key, qty]) => (state.crops[key] || 0) >= qty)) return;
  Object.entries(recipe.needs).forEach(([key, qty]) => {
    state.crops[key] -= qty;
  });
  const speed = (hasSkill("masterChef") ? 0.75 : 1) * (hasSkill("quickHands") ? 0.9 : 1);
  state.cooking = { recipe: recipe.id, startedAt: gameNow(), doneAt: gameNow() + recipe.time * speed * 1000 };
  addLog(`${recipe.name} started in ${recipe.building}.`);
  saveAndRender();
}

function collectCooking() {
  if (!state.cooking || gameNow() < state.cooking.doneAt) return;
  const recipe = recipeById(state.cooking.recipe);
  state.food[recipe.id] = (state.food[recipe.id] || 0) + 1;
  state.achievements.cooked += 1;
  state.achievements.cookedByRecipe[recipe.id] = (state.achievements.cookedByRecipe[recipe.id] || 0) + 1;
  state.cooking = null;
  addLog(`${recipe.name} cooked.`);
  saveAndRender();
}

function eatFood(id) {
  const recipe = recipeById(id);
  if (!recipe || (state.food[id] || 0) < 1) return;
  state.food[id] -= 1;
  state.achievements.eaten += 1;
  const xp = Math.floor(recipe.xp * (hasSkill("preservation") ? 1.05 : 1) * (state.upgrades.chefKit ? 1.1 : 1));
  addXp(xp);
  addLog(`${recipe.name} eaten: +${xp} XP.`);
  saveAndRender();
}

function mine(islandId, kind) {
  const island = islandDefs.find((item) => item.id === islandId);
  if (!island || !state.unlockedIslands.includes(islandId)) return;
  const key = `${islandId}-${kind}`;
  if (secondsLeft(state.nodeTimers[key] || 0) > 0) return;
  const data = nodeData[kind];
  let amount = data.min + Math.floor(Math.random() * (data.max - data.min + 1));
  if (kind === "wood" && hasSkill("forestEye")) amount = Math.floor(amount * 1.15);
  if (hasSkill("grandGatherer")) amount = Math.floor(amount * 1.3);
  state.resources[kind] += amount;
  state.nodeTimers[key] = gameNow() + data.cooldown * 1000;
  state.achievements.mined += amount;
  state.achievements.nodeUses += 1;
  state.achievements.minedByResource[kind] = (state.achievements.minedByResource[kind] || 0) + amount;
  addLog(`${data.name}: +${amount} ${resourceLabels[kind]}.`);
  saveAndRender();
}

function unlockIsland(id) {
  const island = islandDefs.find((item) => item.id === id);
  if (!island || !canUnlockIsland(island)) return;
  payCost(island.cost);
  state.unlockedIslands.push(id);
  state.achievements.islandsUnlocked = state.unlockedIslands.length;
  for (let i = 0; i < countPlotsForIsland(id); i += 1) {
    state.plots.push({ id: `${id}-${i + 1}`, island: id, crop: null, plantedAt: 0 });
  }
  state.islandReveal = { id, content: island.content, primary: island.primary, secondary: island.secondary };
  addLog(`Island ${id} revealed: ${island.content}.`);
  saveAndRender();
}

function completeOrder(npcId) {
  const order = state.npcOrders[npcId];
  if (!order) return;
  const bag = order.type === "food" ? state.food : state.crops;
  if ((bag[order.item] || 0) < order.qty) return;
  bag[order.item] -= order.qty;
  state.resources.kodi += order.reward;
  delete state.npcOrders[npcId];
  addLog(`Delivery complete: +${order.reward} Kodi.`);
  saveAndRender();
}

function buyUpgrade(id) {
  const upgrade = upgradeDefs.find((item) => item.id === id);
  if (!upgrade || state.upgrades[id] || state.resources.kodi < upgrade.cost) return;
  state.resources.kodi -= upgrade.cost;
  state.upgrades[id] = true;
  addLog(`${upgrade.name} bought.`);
  saveAndRender();
}

function dismissTutorial() {
  state.tutorialDismissed = true;
  saveAndRender();
}

function exportSave() {
  const box = document.getElementById("saveBox");
  if (box) box.value = btoa(unescape(encodeURIComponent(JSON.stringify(state))));
}

function importSave() {
  const box = document.getElementById("saveBox");
  if (!box || !box.value.trim()) return;
  try {
    const imported = JSON.parse(decodeURIComponent(escape(atob(box.value.trim()))));
    state = { ...freshState(), ...imported, playerName: activePlayer };
    addLog("Save imported.");
    saveAndRender();
  } catch {
    box.value = "Invalid save code.";
  }
}

function claimQuest(id) {
  const quest = questDefs.find((item) => item.id === id);
  if (!quest || state.claimedQuests[id] || !quest.ok()) return;
  state.claimedQuests[id] = true;
  if (quest.reward.kodi) state.resources.kodi += quest.reward.kodi;
  Object.entries(quest.reward.seeds || {}).forEach(([seed, qty]) => {
    state.seeds[seed] = (state.seeds[seed] || 0) + qty;
  });
  addLog(`${quest.title} complete.`);
  saveAndRender();
}

function claimDailyHiddenNode() {
  const today = dayKey();
  if (state.daily.hiddenNodeDay === today) return;
  state.daily.hiddenNodeDay = today;
  const roll = Math.random();
  if (roll < 0.5) {
    state.resources.wood += 30;
    addLog("Hidden Node found: +30 Wood.");
  } else if (roll < 0.8) {
    const kodi = 100 + Math.floor(Math.random() * 401);
    state.resources.kodi += kodi;
    addLog(`Hidden Node found: +${kodi} Kodi.`);
  } else {
    state.resources.gold += 1;
    addLog("Hidden Node found: +1 early Gold.");
  }
  saveAndRender();
}

function unlockSkill(id) {
  const skill = skills.find((item) => item.id === id);
  if (!skill || !canUnlockSkill(skill)) return;
  state.skillPoints -= skill.cost;
  state.skills[id] = true;
  addLog(`${skill.name} unlocked.`);
  saveAndRender();
}

function canUnlockSkill(skill) {
  return !hasSkill(skill.id) && state.level >= skill.level && state.skillPoints >= skill.cost && skill.ok();
}

function resetGame() {
  if (!confirm("Reset this save?")) return;
  localStorage.removeItem(playerKey(activePlayer));
  state = freshState();
  saveAndRender();
}

function saveAndRender() {
  saveGame();
  render();
}

function shouldPauseAutoRender() {
  const active = document.activeElement;
  return active && ["SELECT", "OPTION"].includes(active.tagName);
}

function render() {
  if (!state) {
    renderLogin();
    return;
  }
  ensureOrders();
  const weather = todayWeather();
  const demandCrop = cropById(demandCropId());
  const coach = tutorialText();
  const app = document.getElementById("app");
  const nextXp = xpForNext[state.level] || 1;
  app.innerHTML = `
    <header class="topbar">
      <div class="brand">
        <h1>Evolution Era</h1>
        <span>Phase 1: Stone Age</span>
        <div class="level-line">${activePlayer} | Level ${state.level} | ${state.xp}/${nextXp} XP | ${state.skillPoints} SP</div>
        <div class="xpbar"><span style="width:${Math.min(100, (state.xp / nextXp) * 100)}%"></span></div>
      </div>
      <div class="stats-grid">
        ${resources.map((key) => `<div class="stat"><small>${resourceLabels[key]}</small><strong>${icons[key]} ${Math.floor(state.resources[key] || 0)}</strong></div>`).join("")}
        <div class="stat"><small>Islands</small><strong>${state.unlockedIslands.length}/25</strong></div>
        <div class="stat"><small>Clock</small><strong>Real</strong></div>
        <div class="stat"><small>Weather</small><strong>${weather.name}</strong></div>
        <div class="stat"><small>Demand</small><strong>${demandCrop.name}</strong></div>
      </div>
      <div class="controls">
        <button class="icon" title="Save" data-action="save">S</button>
        <button class="icon" title="Logout" data-action="logout">L</button>
        <button class="icon danger" title="Reset" data-action="reset">R</button>
      </div>
    </header>
    <main class="main">
      <section class="scene">
        <div class="scene-head">
          <div>
            <h2>Archipelago</h2>
            <div class="tiny">${state.plots.filter((plot) => !plot.crop).length} empty plots</div>
          </div>
          <div class="controls">
            <select class="field" id="cropSelect">${crops.map((crop) => `<option value="${crop.id}" ${crop.id === selectedCrop ? "selected" : ""} ${crop.level > state.level ? "disabled" : ""}>${crop.name} seed: ${state.seeds[crop.id] || 0}</option>`).join("")}</select>
            <button data-action="plant" ${state.plots.every((plot) => plot.crop) || (state.seeds[selectedCrop] || 0) < 1 ? "disabled" : ""}>Plant</button>
          </div>
        </div>
        ${coach ? `<div class="coach"><span>${coach}</span><button data-action="dismissTutorial">Hide</button></div>` : ""}
        <div class="island-grid">${islandDefs.map(renderIsland).join("")}</div>
      </section>
      <aside class="side">
        <section class="panel">
          <div class="tabs">
            ${["quests", "farm", "market", "cook", "orders", "skills", "profile", "log"].map((tab) => `<button class="tab ${activeTab === tab ? "active" : ""}" data-tab="${tab}">${tab[0].toUpperCase()}${tab.slice(1)}</button>`).join("")}
          </div>
          <div class="panel-body">${renderPanel()}</div>
        </section>
      </aside>
    </main>
    ${state.offlineSummary ? renderOfflineSummary() : ""}
    ${state.islandReveal ? renderIslandReveal() : ""}
  `;
  bindEvents();
}

function renderLogin() {
  const accounts = loadAccounts();
  const accountNames = Object.values(accounts).map((account) => account.username).sort();
  const app = document.getElementById("app");
  app.innerHTML = `
    <main class="login-screen">
      <section class="login-panel">
        <h1>Evolution Era</h1>
        <p>Use a unique username and password. Each account has a separate local save and returns exactly where it left.</p>
        <div class="controls login-controls">
          <input class="field" id="playerName" placeholder="Username" maxlength="16" autocomplete="username">
          <input class="field" id="playerPassword" placeholder="Password" type="password" maxlength="32" autocomplete="current-password">
          <button data-action="login">Login</button>
          <button data-action="createAccount">Create Account</button>
        </div>
        <div id="loginMessage" class="login-message"></div>
        ${accountNames.length ? `<div class="profile-list">${accountNames.map((name) => `<button data-action="pickAccount" data-name="${name}">${name}</button>`).join("")}</div>` : ""}
      </section>
    </main>
  `;
  bindEvents();
}

function renderOfflineSummary() {
  const item = state.offlineSummary;
  return `
    <div class="modal-backdrop">
      <section class="modal">
        <h2>Welcome Back</h2>
        <p>You were away for ${fmt(item.elapsed)}. ${item.readyCrops} crops and ${item.readyNodes} resource nodes are ready.</p>
        <button data-action="dismissOffline">Continue</button>
      </section>
    </div>
  `;
}

function renderIslandReveal() {
  const item = state.islandReveal;
  const nodes = [item.primary, item.secondary].filter(Boolean).map((kind) => resourceLabels[kind]).join(" + ");
  return `
    <div class="modal-backdrop">
      <section class="modal">
        <h2>Island ${item.id} Revealed</h2>
        <p>${item.content}. New node: ${nodes}.</p>
        <button data-action="dismissReveal">Explore</button>
      </section>
    </div>
  `;
}

function renderIsland(island) {
  const unlocked = state.unlockedIslands.includes(island.id);
  const can = canUnlockIsland(island);
  const plots = state.plots.filter((plot) => plot.island === island.id);
  const visibleCost = discountedCost(island.cost);
  const cost = Object.entries(visibleCost).map(([key, value]) => `${value} ${resourceLabels[key]}`).join(" + ") || "Free";
  if (!unlocked) {
    return `
      <article class="island locked ${can ? "can-unlock" : ""}">
        <div class="island-title"><span>Island ${island.id}</span><span>Fog</span></div>
        <div class="node"><span class="chip">L${island.level || 1}</span><span class="chip">${cost}</span></div>
        <p class="tiny">${can ? "Ready to reveal" : "Locked"}</p>
        <button data-action="unlock" data-island="${island.id}" ${can ? "" : "disabled"}>Reveal</button>
      </article>
    `;
  }
  const nodeButtons = [island.primary, island.secondary].filter(Boolean).map((kind) => {
    const timer = state.nodeTimers[`${island.id}-${kind}`] || 0;
    const left = secondsLeft(timer);
    return `<button class="chip" data-action="mine" data-island="${island.id}" data-kind="${kind}" ${left ? "disabled" : ""}>${icons[kind]} ${left ? fmt(left) : nodeData[kind].name}</button>`;
  }).join("");
  return `
    <article class="island">
      <div class="island-title"><span>Island ${island.id}</span><span>${island.content}</span></div>
      <div class="node">${nodeButtons}</div>
      <div class="plots">${plots.map(renderPlot).join("")}</div>
    </article>
  `;
}

function renderPlot(plot) {
  if (!plot.crop) return `<button class="plot empty" title="Plant selected crop here" data-action="plant" data-plot="${plot.id}" ${(state.seeds[selectedCrop] || 0) < 1 ? "disabled" : ""}>${(state.seeds[selectedCrop] || 0) < 1 ? "No seed" : "Plant"}</button>`;
  const crop = cropById(plot.crop);
  const growSeconds = plot.growSeconds || crop.grow;
  const readyAt = plot.readyAt || plot.plantedAt + growSeconds * 1000;
  const ready = gameNow() >= readyAt;
  const age = (gameNow() - plot.plantedAt) / 1000;
  const wilt = age > growSeconds * 2;
  return `<button class="plot ${ready ? "ready" : ""} ${wilt ? "wilt" : ""}" data-action="harvest" data-plot="${plot.id}" ${ready ? "" : "disabled"}>${crop.name}<br>${ready ? (wilt ? "Wilt" : "Pick") : fmt(secondsLeft(readyAt))}</button>`;
}

function renderPanel() {
  if (activeTab === "quests") {
    const today = dayKey();
    const dailyDone = state.daily.hiddenNodeDay === today;
    const weather = todayWeather();
    const demand = cropById(demandCropId());
    return `
      <div class="market-note">Daily login bonus is claimed automatically once per day. Starter quests teach the core loop.</div>
      <div class="row">
        <div><h3>Today's Weather: ${weather.name}</h3><p>${weather.note}</p></div>
        <span class="badge">Daily</span>
      </div>
      <div class="row">
        <div><h3>Market Demand: ${demand.name}</h3><p>This crop sells for 50% more today. Tribal Fair adds another bonus.</p></div>
        <span class="badge">Demand</span>
      </div>
      <div class="row">
        <div><h3>Daily Hidden Node</h3><p>Once per day: resources, Kodi, or rare early Gold.</p></div>
        <button data-action="dailyHidden" ${dailyDone ? "disabled" : ""}>${dailyDone ? "Claimed" : "Claim"}</button>
      </div>
      ${questDefs.map((quest) => {
        const claimed = state.claimedQuests[quest.id];
        const ready = quest.ok();
        return `<div class="row"><div><h3>${quest.title}</h3><p>${quest.detail} | Reward ${rewardText(quest.reward)}</p></div><button data-action="quest" data-id="${quest.id}" ${ready && !claimed ? "" : "disabled"}>${claimed ? "Claimed" : "Claim"}</button></div>`;
      }).join("")}
    `;
  }
  if (activeTab === "farm") {
    return crops.filter((crop) => crop.level <= Math.max(state.level, 1)).map((crop) => `
      <div class="row">
        <div><h3>${crop.name} <span class="badge">${state.crops[crop.id] || 0} crop</span> <span class="badge">${state.seeds[crop.id] || 0} seed</span></h3><p>${fmt(cropGrowSeconds(crop))} grow today | ${crop.xp} XP | sells for ${cropSellValue(crop)} Kodi</p></div>
        <div class="controls">
          <button data-action="eatCrop" data-id="${crop.id}" ${(state.crops[crop.id] || 0) < 1 ? "disabled" : ""}>Eat</button>
        </div>
      </div>
    `).join("");
  }
  if (activeTab === "market") {
    return `
      <div class="market-note">Daily shop rotates discounted seeds. Potato and Chilli stay stocked so players never get stuck.</div>
      <div class="row">
        <div><h3>Today's Seed Stock</h3><p>${dailyShopIds().map((id) => cropById(id).name).join(", ")}</p></div>
        <span class="badge">15% off</span>
      </div>
      ${crops.map((crop) => {
        const locked = crop.level > state.level;
        const stocked = dailyShopIds().includes(crop.id);
        const price = seedPrice(crop);
        const canBuyOne = !locked && stocked && (state.resources.kodi || 0) >= price;
        const canBuyFive = !locked && stocked && (state.resources.kodi || 0) >= price * 5;
        const canSell = (state.crops[crop.id] || 0) > 0;
        return `
          <div class="row">
            <div>
              <h3>${crop.name} <span class="badge">${state.seeds[crop.id] || 0} seed</span> <span class="badge">${state.crops[crop.id] || 0} crop</span></h3>
              <p>${locked ? `Unlocks at Level ${crop.level}` : stocked ? marketMath(crop) : "Not in today's seed stock"}</p>
            </div>
            <div class="controls">
              <button data-action="buySeed" data-id="${crop.id}" data-qty="1" ${canBuyOne ? "" : "disabled"}>Buy 1</button>
              <button data-action="buySeed" data-id="${crop.id}" data-qty="5" ${canBuyFive ? "" : "disabled"}>Buy 5</button>
              <button data-action="sellCrop" data-id="${crop.id}" ${canSell ? "" : "disabled"}>Sell 1</button>
              <button data-action="sellAllCrop" data-id="${crop.id}" ${canSell ? "" : "disabled"}>Sell All</button>
            </div>
          </div>
        `;
      }).join("")}
      ${renderQualityMarket()}
      <div class="market-note">Kodi sinks</div>
      ${upgradeDefs.map((upgrade) => `<div class="row"><div><h3>${upgrade.name}</h3><p>${upgrade.detail} | ${upgrade.cost} Kodi</p></div><button data-action="upgrade" data-id="${upgrade.id}" ${state.upgrades[upgrade.id] || state.resources.kodi < upgrade.cost ? "disabled" : ""}>${state.upgrades[upgrade.id] ? "Owned" : "Buy"}</button></div>`).join("")}
    `;
  }
  if (activeTab === "cook") {
    const current = state.cooking ? recipeById(state.cooking.recipe) : null;
    const kitchenName = highestIsland() >= 11 ? "Ancient Hearth" : highestIsland() >= 8 ? "Clay Oven" : highestIsland() >= 6 ? "Stone Firepit" : "Unlock Island 6";
    const selected = recipeById(selectedRecipe);
    const canUseKitchen = highestIsland() >= selected.island;
    const hasIngredients = Object.entries(selected.needs).every(([key, qty]) => (state.crops[key] || 0) >= qty);
    return `
      ${current ? `<div class="row"><div><h3>${current.name}</h3><p>${fmt(secondsLeft(state.cooking.doneAt))} | ${current.building}</p></div><button data-action="collectCooking" ${secondsLeft(state.cooking.doneAt) ? "disabled" : ""}>Collect</button></div>` : ""}
      <div class="row">
        <div>
          <h3>Kitchen</h3>
          <p>${kitchenName}</p>
        </div>
        <div class="controls">
          <select class="field" id="recipeSelect">${recipes.map((recipe) => `<option value="${recipe.id}" ${recipe.id === selectedRecipe ? "selected" : ""} ${highestIsland() < recipe.island ? "disabled" : ""}>${recipe.name}</option>`).join("")}</select>
          <button data-action="cook" ${state.cooking || !canUseKitchen || !hasIngredients ? "disabled" : ""}>Cook</button>
        </div>
      </div>
      ${recipes.map((recipe) => {
        const locked = highestIsland() < recipe.island;
        const missing = missingNeeds(recipe.needs);
        return `<div class="row"><div><h3>${recipe.name} <span class="badge">${state.food[recipe.id] || 0}</span></h3><p>${locked ? `Unlock Island ${recipe.island} | ` : ""}${needsText(recipe.needs)} | ${recipe.xp} XP${missing ? ` | Need ${missing}` : ""}</p></div><button data-action="eatFood" data-id="${recipe.id}" ${(state.food[recipe.id] || 0) < 1 ? "disabled" : ""}>Eat</button></div>`;
      }).join("")}
    `;
  }
  if (activeTab === "orders") {
    return npcs.map((npc) => {
      const order = state.npcOrders[npc.id];
      if (state.level < npc.minLevel) return `<div class="row"><div><h3>${npc.name}</h3><p>Unlocks at level ${npc.minLevel}</p></div><span class="badge">Locked</span></div>`;
      const item = order ? (order.type === "food" ? recipeById(order.item) : cropById(order.item)) : null;
      const bag = order?.type === "food" ? state.food : state.crops;
      const can = order && (bag[order.item] || 0) >= order.qty;
      return `<div class="row"><div><h3>${npc.name}</h3><p>${order.qty} ${item.name} | ${order.reward} Kodi | ${fmt(secondsLeft(order.expiresAt))}</p></div><button data-action="order" data-id="${npc.id}" ${can ? "" : "disabled"}>Deliver</button></div>`;
    }).join("");
  }
  if (activeTab === "skills") {
    return skills.map((skill) => {
      const unlocked = hasSkill(skill.id);
      const eligible = canUnlockSkill(skill);
      return `<div class="row"><div><h3>${skill.pillar}: ${skill.name} <span class="badge">${skill.cost} SP</span></h3><p>L${skill.level} | ${skill.req} | ${skill.effect}</p></div><button data-action="skill" data-id="${skill.id}" ${eligible ? "" : "disabled"}>${unlocked ? "Unlocked" : "Unlock"}</button></div>`;
    }).join("");
  }
  if (activeTab === "profile") {
    return `
      <div class="market-note">Profile, achievements, and save backup.</div>
      <div class="row"><div><h3>${activePlayer}</h3><p>Level ${state.level} | ${state.unlockedIslands.length}/25 islands | ${state.resources.kodi} Kodi</p></div><span class="badge">Player</span></div>
      <div class="row"><div><h3>Lifetime Stats</h3><p>${state.achievements.planted} planted | ${state.achievements.harvested} harvested | ${state.achievements.sold} sold | ${state.achievements.cooked} cooked | ${state.achievements.mined} resources gathered</p></div></div>
      <div class="market-note">Achievements</div>
      ${achievementDefs.map((achievement) => `<div class="row"><div><h3>${achievement.title}</h3><p>${achievement.detail}</p></div><span class="badge ${achievement.ok() ? "ok" : ""}">${achievement.ok() ? "Done" : "Open"}</span></div>`).join("")}
      <div class="market-note">Save Backup</div>
      <div class="row"><div><h3>Export / Import</h3><p>Use this code to backup this local prototype save.</p></div><div class="controls"><button data-action="exportSave">Export</button><button data-action="importSave">Import</button></div></div>
      <textarea id="saveBox" class="save-box" placeholder="Export code appears here. Paste code here to import."></textarea>
    `;
  }
  return `<div class="log">${state.log.map((item) => `<div>${item}</div>`).join("")}</div>`;
}

function needsText(needs) {
  return Object.entries(needs).map(([key, qty]) => `${qty} ${cropById(key).name}`).join(", ");
}

function marketMath(crop) {
  const gross = crop.yield * cropSellValue(crop);
  const price = seedPrice(crop);
  const profit = gross - price;
  return `Seed ${price} Kodi | Harvest ${crop.yield} crops | Sell value ${gross} Kodi | Profit +${profit}`;
}

function renderQualityMarket() {
  const entries = Object.entries(state.quality).filter(([, qty]) => qty > 0);
  if (!entries.length) return "";
  return `
    <div class="market-note">Quality crops</div>
    ${entries.map(([key, qty]) => {
      const [cropId, qualityId] = key.split(":");
      const crop = cropById(cropId);
      const quality = qualityTiers.find((tier) => tier.id === qualityId);
      const value = cropSellValue(crop) + quality.bonus;
      return `<div class="row"><div><h3>${quality.name} ${crop.name} <span class="badge">${qty}</span></h3><p>Sells for ${value} Kodi each.</p></div><button data-action="sellQuality" data-id="${key}">Sell 1</button></div>`;
    }).join("")}
  `;
}

function rewardText(reward) {
  const parts = [];
  if (reward.kodi) parts.push(`${reward.kodi} Kodi`);
  Object.entries(reward.seeds || {}).forEach(([id, qty]) => parts.push(`${qty} ${cropById(id).name} seeds`));
  return parts.join(" + ");
}

function missingNeeds(needs) {
  return Object.entries(needs)
    .filter(([key, qty]) => (state.crops[key] || 0) < qty)
    .map(([key, qty]) => `${qty - (state.crops[key] || 0)} ${cropById(key).name}`)
    .join(", ");
}

function bindEvents() {
  document.querySelectorAll("[data-action]").forEach((el) => {
    el.addEventListener("click", (event) => {
      const target = event.currentTarget;
      const action = target.dataset.action;
      if (action === "plant") plant(target.dataset.plot);
      if (action === "harvest") harvest(target.dataset.plot);
      if (action === "eatCrop") eatCrop(target.dataset.id);
      if (action === "sellCrop") sellCrop(target.dataset.id);
      if (action === "sellAllCrop") sellAllCrop(target.dataset.id);
      if (action === "sellQuality") sellQualityCrop(target.dataset.id);
      if (action === "buySeed") buySeed(target.dataset.id, Number(target.dataset.qty || 1));
      if (action === "upgrade") buyUpgrade(target.dataset.id);
      if (action === "quest") claimQuest(target.dataset.id);
      if (action === "dailyHidden") claimDailyHiddenNode();
      if (action === "dismissTutorial") dismissTutorial();
      if (action === "exportSave") exportSave();
      if (action === "importSave") importSave();
      if (action === "cook") startCooking();
      if (action === "collectCooking") collectCooking();
      if (action === "eatFood") eatFood(target.dataset.id);
      if (action === "mine") mine(Number(target.dataset.island), target.dataset.kind);
      if (action === "unlock") unlockIsland(Number(target.dataset.island));
      if (action === "order") completeOrder(target.dataset.id);
      if (action === "skill") unlockSkill(target.dataset.id);
      if (action === "save") saveAndRender();
      if (action === "logout") logoutPlayer();
      if (action === "reset") resetGame();
      if (action === "dismissOffline") dismissOfflineSummary();
      if (action === "dismissReveal") dismissIslandReveal();
      if (action === "login") loginPlayer(document.getElementById("playerName")?.value || "", document.getElementById("playerPassword")?.value || "", "login");
      if (action === "createAccount") loginPlayer(document.getElementById("playerName")?.value || "", document.getElementById("playerPassword")?.value || "", "create");
      if (action === "pickAccount") {
        const input = document.getElementById("playerName");
        if (input) input.value = target.dataset.name || "";
        const password = document.getElementById("playerPassword");
        if (password) password.focus();
      }
    });
  });
  document.querySelectorAll("[data-tab]").forEach((el) => {
    el.addEventListener("click", (event) => {
      activeTab = event.currentTarget.dataset.tab;
      render();
    });
  });
  const cropSelect = document.getElementById("cropSelect");
  if (cropSelect) cropSelect.addEventListener("change", (event) => { selectedCrop = event.target.value; });
  const recipeSelect = document.getElementById("recipeSelect");
  if (recipeSelect) recipeSelect.addEventListener("change", (event) => { selectedRecipe = event.target.value; });
  const playerInput = document.getElementById("playerName");
  if (playerInput) playerInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") document.getElementById("playerPassword")?.focus();
  });
  const passwordInput = document.getElementById("playerPassword");
  if (passwordInput) passwordInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") loginPlayer(document.getElementById("playerName")?.value || "", passwordInput.value, "login");
  });
}

setInterval(() => {
  if (!state) return;
  if (shouldPauseAutoRender()) {
    saveGame();
    return;
  }
  render();
  saveGame();
}, 1000);

render();
