import { Text } from "@/components/Themed";
import { Pressable, StyleProp, ViewStyle } from "react-native";

//handles button styling after being pushed

type PushedButtonProps = {
  title: string;
  subtitle?: string;
  style?: StyleProp<ViewStyle>;
  beforeColor?: string;

  //changes button color while its being pressed
  afterColor?: string;
  borderColor?: string;
  onPress?: () => void;

  //keeps the button selected after the press
  isActive?: boolean;
  //changes the buttons color after active
  activeColor?: string;
};

export default function PushedButton({
  title,
  subtitle,
  style,
  beforeColor = "#002D25",
  afterColor = "#003A40",
  borderColor = "#E6B84A",
  onPress,
  isActive = false,
  activeColor = "#003A40",
}: PushedButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        {
          justifyContent: "center",
          borderRadius: 10,
          alignItems: "center",
          borderWidth: 1,
          padding: 7,
          backgroundColor: pressed
            ? afterColor
            : isActive
              ? activeColor
              : beforeColor,
          borderColor: borderColor,
        },
        style,
      ]}
    >
      <Text style={{ color: "white" }}>{title}</Text>
      {subtitle && <Text style={{ color: "white" }}>{subtitle}</Text>}
    </Pressable>
  );
}

//nested ternary operator logic:
// If the button is currently being pressed, use afterColor.
// Otherwise, if the button is active, use activeColor.
// If neither condition is true, use beforeColor.

//used AI for help with hover because next.js and react do it differently
