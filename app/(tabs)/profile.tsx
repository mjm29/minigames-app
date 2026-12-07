import { AchievementsCard } from "@/components/profile/AchievementsCard";
import ProfileHeader from "@/components/profile/ProfileHeader";
import { SafeAreaView } from "react-native-safe-area-context";

export default function TabTwoScreen() {
  return (
    <SafeAreaView className="flex flex-col gap-8 items-center m-2 p-2">
      <ProfileHeader username="Player 1" avatar="diamond" />
      <AchievementsCard />
    </SafeAreaView>
  );
}
