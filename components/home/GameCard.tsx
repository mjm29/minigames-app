import {
  Image,
  ImageSourcePropType,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface GameCardProps {
  id: string;
  title: string;
  subtitle: string;
  image: ImageSourcePropType;
  isCompact?: boolean; //render square icons if true
  onPress: () => void;
}

export default function GameCard({
  id,
  title,
  image,
  isCompact,
  onPress,
}: GameCardProps) {
  if (isCompact) {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.8}
        className="w-20 h-20 mb-3 rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 relative"
      >
        <Image
          source={image}
          resizeMode="cover"
          className="absolute inset-0 w-full h-full"
        />
      </TouchableOpacity>
    );
  }
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      className="w-full h-[140px] rounded-2xl mb-4 bg-white border border-gray-700 overflow-hidden relative"
    >
      {/* bg image for the game card */}
      <Image
        source={image}
        resizeMode="cover"
        className="absolute inset-0 w-full h-full"
      />

      {/* filter over the card for text readability*/}
      <View className="absolute inset-0 bg-zinc-700/50" />

      {/* card details */}
      <View className="flex-1 justify-between p-4 relative z-10">
        <Text className="text-white text-2xl tracking-tight font-bold">
          {title}
        </Text>
        <Text className="absolute right-3 bottom-3 text-cyan-600 text-xs font-bold bg-black/60 p-2.5 rounded-full">
          PLAY NOW →
        </Text>
      </View>
    </TouchableOpacity>
  );
}
