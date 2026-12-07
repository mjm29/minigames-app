import Ionicons from "@react-native-vector-icons/ionicons";
import { Text, View } from "react-native";

const DEFAULT_ACHIEVEMENTS = [
  {
    id: "first-steps",
    title: "First Steps",
    desc: "Visit your player profile",
    unlocked: true,
  },
  {
    id: "lucky-streak",
    title: "Lucky Streak",
    desc: "Reach a streak of 5 in odd or even",
    unlocked: false,
  },
  {
    id: "twenty-one",
    title: "Twenty-One",
    desc: "Win a hand of Blackjack",
    unlocked: false,
  },
  {
    id: "evergreen",
    title: "Evergreen",
    desc: "Solve wordle with only green letters",
    unlocked: false,
  },
];

export function AchievementsCard({ achievements = DEFAULT_ACHIEVEMENTS }) {
  const unlockedCount = achievements.filter((item) => item.unlocked).length;

  return (
    <View className="w-full self-stretch bg-zinc-400 border border-slate-50 rounded-[18px] p-4">
      <View className="flex-row items-center justify-between mb-3">
        <View className="flex-row items-center gap-2">
          <Ionicons name="trophy" color="gold" size={22} />
          <Text className="text-black text-xl font-bold tracking-widest">
            ACHIEVEMENTS
          </Text>
        </View>
        <Text className="text-black text-xs font-extrabold">
          {unlockedCount}/{achievements.length}
        </Text>
      </View>

      <View className="gap-2.5">
        {achievements.map((item) => (
          <View
            key={item.id}
            className={`w-full ${
              item.unlocked ? "bg-emerald-300/50" : "bg-zinc-200"
            } border rounded-[14px] p-3 flex-row items-center justify-between gap-2.5 ${
              item.unlocked ? "border-emerald-500" : "border-zinc-500"
            }`}
          >
            <View className="flex-1">
              <Text className="text-black text-sm font-bold">{item.title}</Text>
              <Text className="text-zinc-700 text-xs mt-0.5">{item.desc}</Text>
            </View>

            <View
              className={`px-2.5 py-1 rounded-full ${
                item.unlocked ? "bg-amber-400" : "bg-zinc-700"
              }`}
            >
              <Text
                className={`text-[11px] font-extrabold ${
                  item.unlocked ? "text-black" : "text-[darkseagreen]"
                }`}
              >
                {item.unlocked ? "UNLOCKED" : "LOCKED"}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}
