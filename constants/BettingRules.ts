// Rules and limits for the betting games.

// The two betting games
export type BettingGame = 'oddEven' | 'pickNumber';

// Money every new player starts with (and gets back on a refill or reset)
export const STARTING_BALANCE = 1000;

// How much profit a win pays for each $1 bet.
// Odd/Even is a 1 in 2 chance, so it pays 1:1. Pick a Number is 1 in 10, so it pays 9:1.
export const PAYOUT: Record<BettingGame, number> = {
  oddEven: 1,
  pickNumber: 9,
};

// Quick bet buttons under the bet box
export const QUICK_BETS = [10, 50, 100, 500];

// Longest player name allowed
export const MAX_NAME_LENGTH = 16;

// How many players the ranking board shows
export const LEADERBOARD_SIZE = 10;

// Adds commas to a whole number of dollars, e.g. 1250 -> "$1,250"
export function formatMoney(amount: number): string {
  const digits = Math.round(Math.abs(amount))
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `${amount < 0 ? '-' : ''}$${digits}`;
}

// Same as formatMoney but always shows the sign, e.g. "+$250", "-$50", "$0"
export function formatProfit(amount: number): string {
  if (amount > 0) return `+${formatMoney(amount)}`;
  return formatMoney(amount);
}
