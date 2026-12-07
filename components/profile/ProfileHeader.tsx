import Ionicons, {
  IoniconsIconName,
} from "@react-native-vector-icons/ionicons";
import { Text, View } from "react-native";

interface ProfileHeaderProps {
  username: string;
  avatar: IoniconsIconName;
  screenTime?: string;
}

const ProfileHeader = ({
  username,
  avatar,
  screenTime,
}: ProfileHeaderProps) => {
  return (
    <View className="flex-row items-center gap-4 rounded-2xl border border-white/15 bg-slate-900/65 p-5 dark:border-zinc-700 dark:bg-zinc-800">
      <View className="h-12 w-12 items-center justify-center rounded-full bg-white/10 dark:bg-zinc-700/70">
        <Ionicons name={avatar} size={28} color="white" />
      </View>

      <View className="min-w-0 flex-1">
        <Text
          numberOfLines={1}
          className="text-2xl font-bold text-white dark:text-white"
        >
          {username}
        </Text>
        {screenTime ? (
          <Text
            numberOfLines={1}
            className="mt-0.5 text-xs font-medium text-white/70 dark:text-zinc-300"
          >
            {screenTime}
          </Text>
        ) : null}
      </View>
    </View>
  );
};

export default ProfileHeader;
