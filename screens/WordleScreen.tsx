import { useRouter } from "expo-router";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function CardScreen() {
  const router = useRouter();
  return (
    <SafeAreaView>
      <View className="flex items-center m-2 p-2">
        <Text>Wordle Screen Placeholder</Text>
      </View>
    </SafeAreaView>
  );
}
