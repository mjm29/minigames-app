import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import TapButton from '@/components/TapButton';
import { formatProfit, type BettingGame } from '@/constants/BettingRules';
import { Felt } from '@/constants/BettingTheme';
import { playerTotals, type GameStats, type Player } from '@/storage/bettingStorage';

type ScoreboardProps = {
  player: Player;
  loaded: boolean;
  activeGame: BettingGame; // the game on screen gets highlighted
  onReset: () => void;
};

const ROWS: { game: BettingGame; label: string }[] = [
  { game: 'oddEven', label: 'Odd / Even' },
  { game: 'pickNumber', label: 'Pick a Number' },
];

// Win percentage as text, e.g. "67%" (or "–" before any games are played)
function winRate(wins: number, losses: number): string {
  const played = wins + losses;
  return played === 0 ? '–' : `${Math.round((wins / played) * 100)}%`;
}

// Gold for money won, light red for money lost
function profitStyle(amount: number) {
  if (amount > 0) return styles.up;
  if (amount < 0) return styles.down;
  return null;
}

// One game's line of stats, e.g. "3W · 2L · 60% · 🔥2 · best 4"
function statsLine(stats: GameStats): string {
  const parts = [`${stats.wins}W`, `${stats.losses}L`, winRate(stats.wins, stats.losses)];
  if (stats.streak > 0) parts.push(`🔥${stats.streak}`);
  parts.push(`best ${stats.bestStreak}`);
  return parts.join(' · ');
}

// The current player's scoreboard: money won and wins/losses for each game.
export default function Scoreboard({ player, loaded, activeGame, onReset }: ScoreboardProps) {
  // Reset needs two taps so scores aren't wiped by accident
  const [confirming, setConfirming] = useState(false);

  // Cancel the reset if the second tap doesn't come within 3 seconds
  useEffect(() => {
    if (!confirming) return;
    const timer = setTimeout(() => setConfirming(false), 3000);
    return () => clearTimeout(timer);
  }, [confirming]);

  const totals = playerTotals(player);
  const hasScores = totals.wins + totals.losses > 0;

  const handleReset = () => {
    if (!confirming) {
      setConfirming(true);
      return;
    }
    onReset();
    setConfirming(false);
  };

  return (
    <View style={styles.card}>
      {/* Title and reset button */}
      <View style={styles.headerRow}>
        <Text style={styles.sectionLabel}>SCOREBOARD</Text>
        {hasScores && (
          <TapButton
            onPress={handleReset}
            hitSlop={8}
            style={[styles.resetButton, confirming && styles.resetConfirm]}
            pressedStyle={styles.resetPressed}>
            <Text style={[styles.resetText, confirming && styles.resetTextConfirm]}>
              {confirming ? 'Tap again to reset' : 'Reset'}
            </Text>
          </TapButton>
        )}
      </View>

      {!loaded ? (
        <Text style={styles.loading}>Loading scores…</Text>
      ) : (
        <>
          {/* Total money won across both games */}
          <View style={styles.totalBox}>
            <Text style={styles.totalLabel}>Money won</Text>
            <Text style={[styles.totalMoney, profitStyle(totals.net)]}>{formatProfit(totals.net)}</Text>
            <Text style={styles.totalStats}>
              {totals.wins}W · {totals.losses}L · {winRate(totals.wins, totals.losses)} win rate
            </Text>
          </View>

          {/* One row per game */}
          {ROWS.map(({ game, label }) => {
            const stats = player.games[game];
            const active = game === activeGame;
            return (
              <View key={game} style={[styles.gameRow, active && styles.activeRow]}>
                <View style={styles.gameInfo}>
                  <Text style={[styles.gameName, active && styles.activeText]}>{label}</Text>
                  <Text style={styles.gameStats}>{statsLine(stats)}</Text>
                </View>
                <Text style={[styles.gameMoney, profitStyle(stats.net)]}>{formatProfit(stats.net)}</Text>
              </View>
            );
          })}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: Felt.card,
    borderColor: Felt.cardBorder,
    borderWidth: 1,
    borderRadius: 20,
    padding: 16,
    marginBottom: 14,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
    minHeight: 28,
  },
  sectionLabel: {
    color: Felt.muted,
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1.5,
  },
  resetButton: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: Felt.cardBorder,
  },
  resetConfirm: {
    backgroundColor: Felt.gold,
    borderColor: Felt.gold,
  },
  resetPressed: {
    opacity: 0.8,
  },
  resetText: {
    color: Felt.mint,
    fontSize: 12,
    fontWeight: '600',
  },
  resetTextConfirm: {
    color: Felt.ink,
    fontWeight: 'bold',
  },
  loading: {
    color: Felt.muted,
    fontSize: 14,
    textAlign: 'center',
    paddingVertical: 12,
  },
  totalBox: {
    alignItems: 'center',
    paddingBottom: 12,
    marginBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: Felt.cardBorder,
  },
  totalLabel: {
    color: Felt.mint,
    fontSize: 13,
  },
  totalMoney: {
    color: Felt.white,
    fontSize: 32,
    fontWeight: 'bold',
    fontVariant: ['tabular-nums'],
  },
  totalStats: {
    color: Felt.muted,
    fontSize: 13,
    marginTop: 2,
  },
  gameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 12,
    marginTop: 4,
  },
  activeRow: {
    backgroundColor: 'rgba(255, 213, 79, 0.12)',
  },
  gameInfo: {
    flex: 1,
  },
  gameName: {
    color: Felt.white,
    fontSize: 15,
    fontWeight: '600',
  },
  activeText: {
    color: Felt.gold,
  },
  gameStats: {
    color: Felt.muted,
    fontSize: 12,
    marginTop: 2,
  },
  gameMoney: {
    color: Felt.white,
    fontSize: 17,
    fontWeight: 'bold',
    fontVariant: ['tabular-nums'],
    marginLeft: 8,
  },
  up: {
    color: Felt.gold,
  },
  down: {
    color: '#FFAB91',
  },
});
