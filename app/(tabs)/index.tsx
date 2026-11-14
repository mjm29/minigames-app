import FeaturedCarousel from "@/components/home/FeaturedCarousel";
import GameCard from "@/components/home/GameCard";
import "@/global.css";
import { useRouter } from "expo-router";
import { ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-slate-50 dark:bg-slate-950">
      {/* Top Carousel */}
      <View>
        <FeaturedCarousel />
      </View>
      {/* Main games list */}
      <ScrollView className="mt-8 px-4">
        <View className="flex-col flex-wrap justify-between w-full">
          <GameCard
            id="wordle"
            title="Wordle"
            image={require("@/assets/images/home-images/wordle-card.png")}
            subtitle="5 letters 6 tries"
            onPress={() => router.push("/game/wordle")}
          />
          <GameCard
            id="betting"
            title="Betting"
            image={require("@/assets/images/home-images/betting-banner.jpg")}
            subtitle="Feeling lucky?"
            onPress={() => router.push("/game/betting")}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
