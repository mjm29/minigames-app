import FeaturedCarousel from "@/components/home/FeaturedCarousel";
import GameCard from "@/components/home/GameCard";
import { GameIconSwitch } from "@/components/home/GameIconSwitch"; // adjust path if located elsewhere
import { GameLayoutContext } from "@/context/GameLayoutContext";
import "@/global.css";
import { useRouter } from "expo-router";
import { useContext } from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const router = useRouter();
  const { compact } = useContext(GameLayoutContext);

  return (
    <SafeAreaView className="flex-1 bg-slate-50 dark:bg-slate-950">
      {/* Top Carousel */}
      <View>
        <FeaturedCarousel />
      </View>

      {/* Main games list */}
      <ScrollView className="mt-8 px-4">
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-slate-900 dark:text-white text-base font-extrabold tracking-wide">
            Games
          </Text>
          <GameIconSwitch />
        </View>

        <View
          className={
            compact ? "flex-row flex-wrap gap-3 w-full" : "flex-col w-full"
          }
        >
          <GameCard
            id="wordle"
            title="Wordle"
            image={require("@/assets/images/home-images/wordle-card.png")}
            subtitle="5 letters 6 tries"
            isCompact={compact}
            onPress={() => router.push("/game/wordle")}
          />
          <GameCard
            id="betting"
            title="Betting"
            image={require("@/assets/images/home-images/betting-banner.jpg")}
            subtitle="Feeling lucky?"
            isCompact={compact}
            onPress={() => router.push("/game/betting")}
          />
          <GameCard
            id="blackjack"
            title="Blackjack"
            image={require("@/assets/images/home-images/blackjack-card-image.jpg")}
            subtitle="Hit or Stand"
            isCompact={compact}
            onPress={() => router.push("/game/blackjack")}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
