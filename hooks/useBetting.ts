import { useCallback, useEffect, useMemo, useState } from 'react';

import type { BettingGame } from '@/constants/BettingRules';
import {
  applyBet,
  cashOut,
  emptySave,
  loadSave,
  rankPlayers,
  refillBalance,
  resetPlayer,
  switchPlayer,
  writeSave,
  type BettingSave,
} from '@/storage/bettingStorage';

// Keeps players, money and scores in state and saves them to local storage on every change.
export function useBetting() {
  const [save, setSave] = useState<BettingSave>(emptySave);
  // false until the save has been read from storage (no betting until then)
  const [loaded, setLoaded] = useState(false);

  // Load the save once when the screen opens
  useEffect(() => {
    let cancelled = false;
    loadSave().then((saved) => {
      if (cancelled) return;
      setSave(saved);
      setLoaded(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Save after every change (but not before loading, or we'd overwrite the saved data)
  useEffect(() => {
    if (loaded) writeSave(save);
  }, [save, loaded]);

  const player = save.players[save.currentPlayerId];
  const leaderboard = useMemo(() => rankPlayers(save), [save]);

  // Settle a round for a player (pass the id from when the roll started)
  const settleBet = useCallback((id: string, game: BettingGame, bet: number, won: boolean) => {
    setSave((prev) => applyBet(prev, id, game, bet, won));
  }, []);

  const refill = useCallback(() => {
    setSave((prev) => refillBalance(prev, prev.currentPlayerId));
  }, []);

  // Ends the round and returns how much the player walked away with
  const cashOutCurrentPlayer = useCallback(() => {
    const amount = player.balance;
    setSave((prev) => cashOut(prev, prev.currentPlayerId));
    return amount;
  }, [player.balance]);

  const resetCurrentPlayer = useCallback(() => {
    setSave((prev) => resetPlayer(prev, prev.currentPlayerId));
  }, []);

  const changePlayer = useCallback((name: string) => {
    setSave((prev) => switchPlayer(prev, name));
  }, []);

  return {
    loaded,
    player,
    leaderboard,
    settleBet,
    refill,
    cashOut: cashOutCurrentPlayer,
    resetCurrentPlayer,
    changePlayer,
  };
}
