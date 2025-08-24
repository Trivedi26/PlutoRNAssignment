import * as Haptics from "expo-haptics";
import { Tabs } from "expo-router";
import { Pressable } from "react-native";

export default function HapticTab(
  props: React.ComponentProps<typeof Tabs.Screen>
) {
  return (
    <Tabs.Screen
      {...props}
      options={{
        ...props.options,
        tabBarButton: (tabBarButtonProps) => (
          <Pressable
            {...tabBarButtonProps}
            onPress={(e) => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              tabBarButtonProps?.onPress?.(e);
            }}
          />
        ),
      }}
    />
  );
}
