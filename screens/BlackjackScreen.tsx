import {
  CardNumber,
  CardSuit,
  PlayingCard,
} from "@/components/blackjack/PlayingCard";
import Ionicons from "@react-native-vector-icons/ionicons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
interface Card {
  number: CardNumber;
  suit: CardSuit;
}

const SUITS: CardSuit[] = ["spades", "hearts", "diamonds", "clubs"];
const NUMBERS: CardNumber[] = [
  "A",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10",
  "J",
  "Q",
  "K",
];

function createShuffledDeck(): Card[] {
  const deck: Card[] = [];
  for (const suit of SUITS) {
    for (const number of NUMBERS) {
      deck.push({ number, suit });
    }
  }
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

function calculateHandTotal(hand: Card[]): number {
  let total = 0;
  let aces = 0;

  for (const card of hand) {
    if (card.number === "A") {
      total += 11;
      aces += 1;
    } else if (["K", "Q", "J"].includes(card.number)) {
      total += 10;
    } else {
      total += Number(card.number);
    }
  }

  while (total > 21 && aces > 0) {
    total -= 10;
    aces -= 1;
  }

  return total;
}

function FaceDownCard() {
  return (
    <View className="w-20 h-28 rounded-xl bg-zinc-950 border border-zinc-800 items-center justify-center">
      <Ionicons name="help" size={22} color="#71717a" />
    </View>
  );
}

type RoundStatus = "playing" | "win" | "lose" | "push";

export default function BlackjackScreen({ onBack }: { onBack?: () => void }) {
  const router = useRouter();
  const [deck, setDeck] = useState<Card[]>(() => createShuffledDeck());
  const [playerHand, setPlayerHand] = useState<Card[]>([]);
  const [dealerHand, setDealerHand] = useState<Card[]>([]);
  const [status, setStatus] = useState<RoundStatus>("playing");
  const [message, setMessage] = useState("Tap Deal to start a hand");
  const [hasStarted, setHasStarted] = useState(false);
  const [record, setRecord] = useState({ wins: 0, losses: 0, pushes: 0 });

  const startRound = () => {
    const freshDeck = createShuffledDeck();
    const pCards = [freshDeck.pop()!, freshDeck.pop()!];
    const dCards = [freshDeck.pop()!, freshDeck.pop()!];

    setDeck(freshDeck);
    setPlayerHand(pCards);
    setDealerHand(dCards);
    setHasStarted(true);

    const playerTotal = calculateHandTotal(pCards);
    const dealerTotal = calculateHandTotal(dCards);

    if (playerTotal === 21 && dealerTotal === 21) {
      setStatus("push");
      setMessage("Both hit 21 — Push");
      setRecord((r) => ({ ...r, pushes: r.pushes + 1 }));
    } else if (playerTotal === 21) {
      setStatus("win");
      setMessage("Blackjack — You win");
      setRecord((r) => ({ ...r, wins: r.wins + 1 }));
    } else {
      setStatus("playing");
      setMessage("Hit or Stand");
    }
  };

  const handleHit = () => {
    if (status !== "playing" || !hasStarted) return;

    const nextDeck = [...deck];
    const drawn = nextDeck.pop();
    if (!drawn) return;

    const nextPlayerHand = [...playerHand, drawn];
    const total = calculateHandTotal(nextPlayerHand);

    setDeck(nextDeck);
    setPlayerHand(nextPlayerHand);

    if (total > 21) {
      setStatus("lose");
      setMessage(`Bust (${total}) — Dealer wins`);
      setRecord((r) => ({ ...r, losses: r.losses + 1 }));
    } else if (total === 21) {
      finishDealerTurn(nextDeck, nextPlayerHand, dealerHand);
    }
  };

  const finishDealerTurn = (
    currentDeck: Card[],
    finalPlayerHand: Card[],
    startingDealerHand: Card[],
  ) => {
    const nextDeck = [...currentDeck];
    const nextDealerHand = [...startingDealerHand];

    while (calculateHandTotal(nextDealerHand) < 17 && nextDeck.length > 0) {
      nextDealerHand.push(nextDeck.pop()!);
    }

    const playerTotal = calculateHandTotal(finalPlayerHand);
    const dealerTotal = calculateHandTotal(nextDealerHand);

    setDeck(nextDeck);
    setDealerHand(nextDealerHand);

    if (dealerTotal > 21) {
      setStatus("win");
      setMessage(`Dealer busts (${dealerTotal}) — You win`);
      setRecord((r) => ({ ...r, wins: r.wins + 1 }));
    } else if (playerTotal > dealerTotal) {
      setStatus("win");
      setMessage(`You win ${playerTotal} to ${dealerTotal}`);
      setRecord((r) => ({ ...r, wins: r.wins + 1 }));
    } else if (dealerTotal > playerTotal) {
      setStatus("lose");
      setMessage(`Dealer wins ${dealerTotal} to ${playerTotal}`);
      setRecord((r) => ({ ...r, losses: r.losses + 1 }));
    } else {
      setStatus("push");
      setMessage(`Push at ${playerTotal}`);
      setRecord((r) => ({ ...r, pushes: r.pushes + 1 }));
    }
  };

  const handleStand = () => {
    if (status !== "playing" || !hasStarted) return;
    finishDealerTurn(deck, playerHand, dealerHand);
  };

  const playerTotal = calculateHandTotal(playerHand);
  const dealerVisibleTotal =
    status === "playing" && dealerHand.length > 0
      ? calculateHandTotal([dealerHand[0]])
      : calculateHandTotal(dealerHand);

  return (
    <SafeAreaView className="flex-1 bg-zinc-950">
      <ScrollView contentContainerClassName="p-4 pb-8">
        {onBack ? (
          <Pressable onPress={onBack} className="self-start mb-3">
            <Text className="text-zinc-400 text-sm">&lt; Back</Text>
          </Pressable>
        ) : null}

        <View className="flex-row items-center justify-between mb-4">
          <Pressable onPress={() => router.back()} hitSlop={12}>
            <Text className="text-2xl dark:text-white text-black">‹ Back</Text>
          </Pressable>
          <Text className="text-zinc-100 text-2xl font-bold">Blackjack</Text>
          <View className="bg-zinc-900 border border-zinc-800 rounded-full px-3 py-1">
            <Text className="text-zinc-300 text-xs font-semibold">
              W {record.wins} · L {record.losses} · P {record.pushes}
            </Text>
          </View>
        </View>

        {/* Dealer Hand */}
        <View className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 mb-4">
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-zinc-400 text-xs font-semibold tracking-widest">
              DEALER
            </Text>
            <Text className="text-zinc-200 text-lg font-bold">
              {hasStarted
                ? status === "playing"
                  ? `${dealerVisibleTotal} + ?`
                  : dealerVisibleTotal
                : "0"}
            </Text>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View className="flex-row gap-2.5 min-h-[112px] items-center">
              {dealerHand.map((card, index) =>
                index === 1 && status === "playing" ? (
                  <FaceDownCard key={`dealer-hidden-${index}`} />
                ) : (
                  <PlayingCard
                    key={`dealer-${card.number}-${card.suit}-${index}`}
                    number={card.number}
                    suit={card.suit}
                  />
                ),
              )}
            </View>
          </ScrollView>
        </View>

        {/* Player Hand */}
        <View className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 mb-4">
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-zinc-400 text-xs font-semibold tracking-widest">
              YOUR HAND
            </Text>
            <Text className="text-zinc-200 text-lg font-bold">
              {hasStarted ? playerTotal : "0"}
            </Text>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View className="flex-row gap-2.5 min-h-[112px] items-center">
              {playerHand.map((card, index) => (
                <PlayingCard
                  key={`player-${card.number}-${card.suit}-${index}`}
                  number={card.number}
                  suit={card.suit}
                />
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Status */}
        <View className="rounded-xl bg-zinc-900 border border-zinc-800 p-3.5 mb-4 items-center">
          <Text className="text-zinc-200 text-sm font-medium">{message}</Text>
        </View>

        {/* Controls */}
        {!hasStarted || status !== "playing" ? (
          <Pressable
            onPress={startRound}
            className="bg-zinc-100 rounded-xl py-4 items-center active:opacity-80"
          >
            <Text className="text-zinc-950 text-base font-bold">
              {hasStarted ? "Deal Next Hand" : "Deal Cards"}
            </Text>
          </Pressable>
        ) : (
          <View className="flex-row gap-3">
            <Pressable
              onPress={handleHit}
              className="flex-1 bg-zinc-100 rounded-xl py-4 items-center active:opacity-80"
            >
              <Text className="text-zinc-950 text-base font-bold">Hit</Text>
            </Pressable>

            <Pressable
              onPress={handleStand}
              className="flex-1 bg-zinc-900 border border-zinc-700 rounded-xl py-4 items-center active:opacity-80"
            >
              <Text className="text-zinc-100 text-base font-bold">Stand</Text>
            </Pressable>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
