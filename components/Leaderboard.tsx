import { StyleSheet, Text, View } from 'react-native';

import { formatProfit, LEADERBOARD_SIZE } from '@/constants/BettingRules';
import { Felt } from '@/constants/BettingTheme';
import { playerTotals, type Player } from '@/storage/bettingStorage';

type LeaderboardProps = {
  players: Player[]; // already sorted, most money won first
  currentPlayerId: string; // highlighted so you can find yourself
};

const MEDALS = ['🥇', '🥈', '🥉'];

// Top 10 players on this device, ranked by money won (most to least).
export default function Leaderboard({ players, currentPlayerId }: LeaderboardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.sectionLabel}>TOP {LEADERBOARD_SIZE} · MOST MONEY WON</Text>

      {players.length === 0 ? (
        <Text style={styles.empty}>No one has played yet. Roll to get on the board!</Text>
      ) : (
        players.map((player, i) => {
          const totals = playerTotals(player);
          const me = player.id === currentPlayerId;
          return (
            <View key={player.id} style={[styles.row, me && styles.meRow]}>
              <Text style={styles.rank}>{MEDALS[i] ?? `${i + 1}`}</Text>
              <View style={styles.info}>
                <Text style={[styles.name, me && styles.meText]} numberOfLines={1}>
                  {player.name}
                  {me ? ' (you)' : ''}
                </Text>
                <Text style={styles.record}>
                  {totals.wins}W · {totals.losses}L
                </Text>
              </View>
              <Text style={[styles.money, totals.net > 0 && styles.up, totals.net < 0 && styles.down]}>
                {formatProfit(totals.net)}
              </Text>
            </View>
          );
        })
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
  },
  sectionLabel: {
    color: Felt.muted,
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  empty: {
    color: Felt.mint,
    fontSize: 14,
    textAlign: 'center',
    paddingVertical: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 9,
    paddingHorizontal: 8,
    borderRadius: 12,
  },
  meRow: {
    backgroundColor: 'rgba(255, 213, 79, 0.12)',
  },
  rank: {
    width: 32,
    color: Felt.mint,
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  info: {
    flex: 1,
    marginLeft: 6,
  },
  name: {
    color: Felt.white,
    fontSize: 15,
    fontWeight: '600',
  },
  meText: {
    color: Felt.gold,
  },
  record: {
    color: Felt.muted,
    fontSize: 12,
  },
  money: {
    color: Felt.white,
    fontSize: 16,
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
