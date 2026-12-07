import { useState } from 'react';
import { Pressable, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';

type TapButtonProps = Omit<PressableProps, 'style'> & {
  style?: StyleProp<ViewStyle>;
  pressedStyle?: StyleProp<ViewStyle>;
};

// NativeWind wraps Pressable and drops function-style props like
// `style={({ pressed }) => ...}`, which left buttons unstyled. This tracks the
// pressed state itself so we can pass a plain style array instead.
export default function TapButton({
  style,
  pressedStyle,
  onPressIn,
  onPressOut,
  ...rest
}: TapButtonProps) {
  const [pressed, setPressed] = useState(false);

  return (
    <Pressable
      {...rest}
      onPressIn={(e) => {
        setPressed(true);
        onPressIn?.(e);
      }}
      onPressOut={(e) => {
        setPressed(false);
        onPressOut?.(e);
      }}
      style={[style, pressed && pressedStyle]}
    />
  );
}
