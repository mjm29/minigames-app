import {
  LEADERBOARD_SIZE,
  MAX_NAME_LENGTH,
  PAYOUT,
  STARTING_BALANCE,
  type BettingGame,
} from '@/constants/BettingRules';
import { getItem, setItem } from '@/storage/localStore';

// Score for one game
export type GameStats = {
  wins: number;
  losses: number;
  streak: number; // wins in a row right now (back to 0 after a loss)
  bestStreak: number; // most wins in a row ever
  net: number; // money won minus money lost in this game
};

// One person playing on this device
export type Player = {
  id: string; // lowercase name, so "Bao" and "bao" are the same player
  name: string;
  balance: number;
  bestBalance: number; // 🏆 most money they've ever had at once (their "max score")
  games: Record<BettingGame, GameStats>;
};

// Everything the betting games save to local storage
export type BettingSave = {
  currentPlayerId: string;
  players: Record<string, Player>;
};

// Key the save is stored under. Bump the version if the shape above changes.
const SAVE_KEY = 'betting.save.v2';

const DEFAULT_NAME = 'Player';

const emptyStats = (): GameStats => ({ wins: 0, losses: 0, streak: 0, bestStreak: 0, net: 0 });

// Trim spaces and cut the name to the max length
export function cleanName(name: string): string {
  return name.trim().replace(/\s+/g, ' ').slice(0, MAX_NAME_LENGTH);
}

export function playerId(name: string): string {
  return cleanName(name).toLowerCase();
}

function newPlayer(name: string): Player {
  return {
    id: playerId(name),
    name: cleanName(name),
    balance: STARTING_BALANCE,
    bestBalance: STARTING_BALANCE,
    games: { oddEven: emptyStats(), pickNumber: emptyStats() },
  };
}

export function emptySave(): BettingSave {
  const player = newPlayer(DEFAULT_NAME);
  return { currentPlayerId: player.id, players: { [player.id]: player } };
}

// ---------- Loading and saving ----------

// Saved data could be old or broken, so check every value and fall back to safe defaults
const count = (n: unknown) => (typeof n === 'number' && Number.isFinite(n) && n >= 0 ? Math.floor(n) : 0);
const money = (n: unknown) => (typeof n === 'number' && Number.isFinite(n) ? Math.round(n) : 0);

function toStats(value: unknown): GameStats {
  const saved = (value ?? {}) as Partial<Record<keyof GameStats, unknown>>;
  return {
    wins: count(saved.wins),
    losses: count(saved.losses),
    streak: count(saved.streak),
    bestStreak: count(saved.bestStreak),
    net: money(saved.net),
  };
}

function toPlayer(value: unknown): Player | null {
  const saved = (value ?? {}) as {
    name?: unknown;
    balance?: unknown;
    bestBalance?: unknown;
    games?: Partial<Record<BettingGame, unknown>>;
  };
  if (typeof saved.name !== 'string' || !cleanName(saved.name)) return null;
  const player = newPlayer(saved.name);
  player.balance = count(saved.balance);
  player.bestBalance = Math.max(count(saved.bestBalance), player.balance, STARTING_BALANCE);
  player.games = { oddEven: toStats(saved.games?.oddEven), pickNumber: toStats(saved.games?.pickNumber) };
  return player;
}

// Load all players. Returns a fresh save if nothing is saved or the data is broken.
export async function loadSave(): Promise<BettingSave> {
  try {
    const raw = await getItem(SAVE_KEY);
    if (!raw) return emptySave();
    const parsed = JSON.parse(raw) as { currentPlayerId?: unknown; players?: Record<string, unknown> };

    const players: Record<string, Player> = {};
    for (const value of Object.values(parsed.players ?? {})) {
      const player = toPlayer(value);
      if (player) players[player.id] = player;
    }

    const currentId = typeof parsed.currentPlayerId === 'string' ? parsed.currentPlayerId : '';
    if (!players[currentId]) return switchPlayer({ currentPlayerId: '', players }, DEFAULT_NAME);
    return { currentPlayerId: currentId, players };
  } catch (e) {
    console.warn('Could not load betting save', e);
    return emptySave();
  }
}

export async function writeSave(save: BettingSave): Promise<void> {
  try {
    await setItem(SAVE_KEY, JSON.stringify(save));
  } catch (e) {
    console.warn('Could not save betting data', e);
  }
}

// ---------- Changes (each returns a new save, never edits the old one) ----------

function updatePlayer(save: BettingSave, id: string, change: (player: Player) => Player): BettingSave {
  const player = save.players[id];
  if (!player) return save;
  return { ...save, players: { ...save.players, [id]: change(player) } };
}

// Settle one round: take the bet, pay out if they won, and update the score.
// Ignores bets that are not a whole number from 1 up to the player's balance.
export function applyBet(
  save: BettingSave,
  id: string,
  game: BettingGame,
  bet: number,
  won: boolean
): BettingSave {
  return updatePlayer(save, id, (player) => {
    if (!Number.isInteger(bet) || bet < 1 || bet > player.balance) return player;
    const profit = won ? bet * PAYOUT[game] : -bet;
    const stats = player.games[game];
    const streak = won ? stats.streak + 1 : 0;
    const balance = player.balance + profit;
    return {
      ...player,
      balance,
      bestBalance: Math.max(player.bestBalance, balance),
      games: {
        ...player.games,
        [game]: {
          wins: stats.wins + (won ? 1 : 0),
          losses: stats.losses + (won ? 0 : 1),
          streak,
          bestStreak: Math.max(stats.bestStreak, streak),
          net: stats.net + profit,
        },
      },
    };
  });
}

// Give a broke player their starting money back (their winnings record stays the same)
export function refillBalance(save: BettingSave, id: string): BettingSave {
  return updatePlayer(save, id, (player) => ({ ...player, balance: STARTING_BALANCE }));
}

// Cash out: end this round and start a new one with the starting money.
// Money won/lost and the best balance are kept, so cashing out can't hide losses on the ranking board.
export function cashOut(save: BettingSave, id: string): BettingSave {
  return refillBalance(save, id);
}

// Wipe a player's scores and money back to the start
export function resetPlayer(save: BettingSave, id: string): BettingSave {
  return updatePlayer(save, id, (player) => newPlayer(player.name));
}

// Switch to the player with this name, creating them if they don't exist yet
export function switchPlayer(save: BettingSave, name: string): BettingSave {
  const id = playerId(name);
  if (!id) return save;
  const players = save.players[id] ? save.players : { ...save.players, [id]: newPlayer(name) };
  return { currentPlayerId: id, players };
}

// ---------- Reading ----------

// A player's totals across both games
export function playerTotals(player: Player) {
  const { oddEven, pickNumber } = player.games;
  return {
    wins: oddEven.wins + pickNumber.wins,
    losses: oddEven.losses + pickNumber.losses,
    net: oddEven.net + pickNumber.net,
  };
}

// Players who have played at least once, ranked by money won (most to least), top 10
export function rankPlayers(save: BettingSave): Player[] {
  return Object.values(save.players)
    .map((player) => ({ player, totals: playerTotals(player) }))
    .filter(({ totals }) => totals.wins + totals.losses > 0)
    .sort(
      (a, b) =>
        b.totals.net - a.totals.net ||
        b.totals.wins - a.totals.wins ||
        a.player.name.localeCompare(b.player.name)
    )
    .slice(0, LEADERBOARD_SIZE)
    .map(({ player }) => player);
}
