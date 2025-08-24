import { Tabs } from "expo-router";
import { Platform } from "react-native";

import HapticTab from "../../src/components/HapticTab";
import TabBarBackground from "../../src/components/ui/TabBarBackground";

import Colors from "../../constants/Colors";
import { useColorScheme } from "../../src/hooks/useColorScheme";

import IconSymbol from "../../src/components/ui/IconSymbol";
export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarBackground: TabBarBackground,
        tabBarStyle: Platform.select({
          ios: {
            position: "absolute",
          },
          default: {},
        }),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="paper-plane" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: "Explore",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="paper-plane" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
