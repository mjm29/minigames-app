import PushedButton from "@/components/PushedButton";
import { View } from "@/components/Themed";

type SwitchProps = {
  onSwitch: (value: boolean) => void;
  isSwitch: boolean;
};

export default function Switch({ onSwitch, isSwitch }: SwitchProps) {
  return (
    <View
      style={{
        flexDirection: "row",
        backgroundColor: "#002D25",
        width: "90%",
        gap: 12,
        justifyContent: "center",
        alignItems: "center",
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
        padding: 8,
        paddingBottom: 0,
        borderWidth: 1,
        borderColor: "#E6B84A",
      }}
    >
      <PushedButton
        title="Even/Odd"
        beforeColor={isSwitch ? "#002D25" : "#50C878"}
        afterColor="#003A40"
        activeColor="#50C878"
        isActive={!isSwitch}
        borderColor="#E6B84A"
        onPress={() => onSwitch(false)}
        style={{
          flex: 1,
          borderBottomLeftRadius: 0,
          borderBottomRightRadius: 0,
          borderBottomWidth: 0,
        }}
      />

      <PushedButton
        title="Pick a number"
        subtitle="(1-6)"
        beforeColor={isSwitch ? "#50C878" : "#002D25"}
        afterColor="#003A40"
        activeColor="#50C878"
        isActive={isSwitch}
        borderColor="#E6B84A"
        onPress={() => onSwitch(true)}
        style={{
          flex: 1,
          borderBottomLeftRadius: 0,
          borderBottomRightRadius: 0,
          borderBottomWidth: 0,
        }}
      />
    </View>
  );
}
