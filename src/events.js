export const EVENTS = Object.freeze([
  ['Quick Maths', '🧮', 'minor', 15],
  ['Dragon Egg', '🐲', 'minor', 90],
  ['2x Rewards', '2️⃣', 'minor', 240],
  ['Care Package', '📦', 'minor', 30],
  ['KOTL', '🪜', 'minor', 180],
  ['KOTH', '👑', 'minor', 240],
  ['Auction', '💵', 'minor', 30],
  ['Giant Cake', '🍰', 'minor', 120],
  ['All bounty', '🪙', 'minor', 15],
  ['Squads', '🏳️', 'major', 480],
  ['Beast', '🐻', 'major', 480],
  ['Pizza', '🍕', 'major', 480],
  ['Rage Pit', '🥔', 'major', 420],
  ['Spire', '🏯', 'major', 480],
  ['Robbery', '💸', 'major', 420],
  ['Blockhead', '🧱', 'major', 480],
  ['Raffle', '🎟️', 'major', 480],
  ['Team Deathmatch', '🆚', 'major', 480],
].map(([name, emoji, type, durationSeconds]) => ({ name, emoji, type, durationSeconds })));

export const byName = new Map(EVENTS.map((event) => [event.name, event]));

export function currentEvent(schedule, now = Date.now()) {
  for (let index = schedule.length - 1; index >= 0; index--) {
    const event = schedule[index];
    if (event.timestamp > now) continue;
    const duration = (byName.get(event.event)?.durationSeconds ?? 0) * 1000;
    return duration && now < event.timestamp + duration ? event : null;
  }
  return null;
}
