import Ionicons from "@react-native-vector-icons/ionicons";
import { Text, View } from "react-native";

export type CardSuit = "spades" | "hearts" | "diamonds" | "clubs";
export type CardNumber =
  | "A"
  | "2"
  | "3"
  | "4"
  | "5"
  | "6"
  | "7"
  | "8"
  | "9"
  | "10"
  | "J"
  | "Q"
  | "K";

interface PlayingCardProps {
  number: CardNumber;
  suit: CardSuit;
}

const SUIT_META: Record<
  CardSuit,
  { useHeartIcon?: boolean; glyph?: string; color: string; isRed: boolean }
> = {
  spades: { glyph: "♠", color: "#18181b", isRed: false },
  clubs: { glyph: "♣", color: "#18181b", isRed: false },
  hearts: { useHeartIcon: true, color: "#dc2626", isRed: true },
  diamonds: { glyph: "♦", color: "#dc2626", isRed: true },
};

export function PlayingCard({ number, suit }: PlayingCardProps) {
  const meta = SUIT_META[suit];

  return (
    <View className="w-20 h-28 rounded-xl bg-white border border-zinc-300 p-2 items-center justify-center gap-1.5">
      <Text
        className={`text-2xl font-bold leading-none ${
          meta.isRed ? "text-red-600" : "text-zinc-900"
        }`}
      >
        {number}
      </Text>

      {meta.useHeartIcon ? (
        <Ionicons name="heart" size={26} color={meta.color} />
      ) : (
        <Text
          style={{ fontSize: 26, lineHeight: 30, color: meta.color }}
          className="font-bold"
        >
          {meta.glyph}
        </Text>
      )}
    </View>
  );
}
