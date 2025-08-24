import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Image,
  StyleSheet,
  Text,
  View,
} from "react-native";

const { width } = Dimensions.get("window");
const ITEM_WIDTH = width * 0.7;
const ITEM_SPACING = (width - ITEM_WIDTH) / 2;

const tracks = [
  {
    id: "1",
    cover: require("../../assets/images/song1.png"),
    title: "Song 1",
    artist: "Artist 1",
    bgColor: "#A1CEDC",
  },
  {
    id: "2",
    cover: require("../../assets/images/song2.png"),
    title: "Song 2",
    artist: "Artist 2",
    bgColor: "#F9C2FF",
  },
  {
    id: "3",
    cover: require("../../assets/images/song3.png"),
    title: "Song 3",
    artist: "Artist 3",
    bgColor: "#FFD700",
  },
];

export default function MusicCarouselScreen() {
  const scrollX = useRef(new Animated.Value(0)).current;
  const [bgColor, setBgColor] = useState(tracks[0].bgColor);

  useEffect(() => {
    const listener = scrollX.addListener(({ value }) => {
      const index = Math.round(value / ITEM_WIDTH);
      if (tracks[index] && tracks[index].bgColor !== bgColor) {
        setBgColor(tracks[index].bgColor);
      }
    });
    return () => scrollX.removeListener(listener);
  }, [bgColor]);

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <Animated.FlatList
        data={tracks}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={ITEM_WIDTH}
        decelerationRate="fast"
        bounces={false}
        contentContainerStyle={{ paddingHorizontal: ITEM_SPACING }}
        keyExtractor={(item) => item.id}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: true }
        )}
        renderItem={({ item, index }) => {
          const inputRange = [
            (index - 1) * ITEM_WIDTH,
            index * ITEM_WIDTH,
            (index + 1) * ITEM_WIDTH,
          ];
          const scale = scrollX.interpolate({
            inputRange,
            outputRange: [0.8, 1, 0.8],
            extrapolate: "clamp",
          });
          const opacity = scrollX.interpolate({
            inputRange,
            outputRange: [0.5, 1, 0.5],
            extrapolate: "clamp",
          });

          return (
            <Animated.View
              style={[styles.card, { transform: [{ scale }], opacity }]}
            >
              <Image source={item.cover} style={styles.image} />
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.artist}>{item.artist}</Text>
            </Animated.View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 50, paddingBottom: 40 },
  card: { width: ITEM_WIDTH, marginHorizontal: 10, alignItems: "center" },
  image: { width: "100%", height: 220, borderRadius: 16 },
  title: { fontSize: 18, fontWeight: "bold", marginTop: 10, color: "#000" },
  artist: { fontSize: 14, color: "#333" },
});
