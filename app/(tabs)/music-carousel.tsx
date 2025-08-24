// app/music-carousel.tsx
import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");
const ITEM_WIDTH = width * 0.7;
const SPACER_WIDTH = (width - ITEM_WIDTH) / 2;

const albums = [
  {
    id: "1",
    title: "Dreamy Indie Rock",
    description:
      "Slow, dreamy indie rock with reverb vocals, retro keys, and phased guitars",
    image: "https://picsum.photos/600/600?random=1",
    color: "#A3D8F4",
  },
  {
    id: "2",
    title: "Chill Lo-Fi Beats",
    description:
      "Relaxing lo-fi beats with warm vinyl crackle, smooth bass, and soft piano",
    image: "https://picsum.photos/600/600?random=2",
    color: "#FAD6A5",
  },
  {
    id: "3",
    title: "Synthwave Vibes",
    description:
      "Retro 80s-inspired synthwave with driving basslines and neon melodies",
    image: "https://picsum.photos/600/600?random=3",
    color: "#E2A9E5",
  },
  {
    id: "4",
    title: "Acoustic Calm",
    description:
      "Gentle acoustic guitar, soft vocals, and intimate coffeehouse vibes",
    image: "https://picsum.photos/600/600?random=4",
    color: "#B4E197",
  },
];

export default function MusicCarousel() {
  const scrollX = useRef(new Animated.Value(0)).current;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const flatListRef = useRef<FlatList>(null);

  // Auto play effect
  useEffect(() => {
    let interval: number | null = null;
    if (isPlaying) {
      interval = setInterval(() => {
        let nextIndex = (currentIndex + 1) % albums.length;
        flatListRef.current?.scrollToIndex({
          index: nextIndex,
          animated: true,
        });
        setCurrentIndex(nextIndex);
      }, 4000);
    }
    return () => {
      if (interval !== null) clearInterval(interval);
    };
  }, [isPlaying, currentIndex]);

  const handlePrev = () => {
    let prevIndex = currentIndex === 0 ? albums.length - 1 : currentIndex - 1;
    flatListRef.current?.scrollToIndex({ index: prevIndex, animated: true });
    setCurrentIndex(prevIndex);
  };

  const handleNext = () => {
    let nextIndex = (currentIndex + 1) % albums.length;
    flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
    setCurrentIndex(nextIndex);
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: albums[currentIndex].color },
      ]}
    >
      <Animated.FlatList
        ref={flatListRef}
        data={[{ id: "left-spacer" }, ...albums, { id: "right-spacer" }]}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={ITEM_WIDTH}
        decelerationRate="fast"
        bounces={false}
        onMomentumScrollEnd={(ev) => {
          const newIndex = Math.round(
            ev.nativeEvent.contentOffset.x / ITEM_WIDTH
          );
          setCurrentIndex(newIndex - 1); // adjusting for spacer
        }}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: true }
        )}
        renderItem={({ item, index }) => {
          if (!item.image) {
            return <View style={{ width: SPACER_WIDTH }} />;
          }

          const inputRange = [
            (index - 2) * ITEM_WIDTH,
            (index - 1) * ITEM_WIDTH,
            index * ITEM_WIDTH,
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

          const rotate = scrollX.interpolate({
            inputRange,
            outputRange: ["15deg", "0deg", "-15deg"],
            extrapolate: "clamp",
          });

          return (
            <View style={{ width: ITEM_WIDTH }}>
              <Animated.View
                style={[
                  styles.albumContainer,
                  { transform: [{ scale }, { rotateY: rotate }], opacity },
                ]}
              >
                <Image source={{ uri: item.image }} style={styles.albumImage} />
              </Animated.View>
            </View>
          );
        }}
      />

      {/* Controls */}
      <View style={styles.controls}>
        <TouchableOpacity onPress={handlePrev}>
          <Ionicons name="play-skip-back" size={36} color="black" />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setIsPlaying(!isPlaying)}
          style={styles.playButton}
        >
          <Ionicons
            name={isPlaying ? "pause-circle" : "play-circle"}
            size={60}
            color="black"
          />
        </TouchableOpacity>

        <TouchableOpacity onPress={handleNext}>
          <Ionicons name="play-skip-forward" size={36} color="black" />
        </TouchableOpacity>
      </View>

      {/* Description */}
      <Text style={styles.description}>{albums[currentIndex].description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 30,
  },
  albumContainer: {
    borderRadius: 20,
    overflow: "hidden",
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  albumImage: {
    width: "100%",
    height: 350,
    resizeMode: "cover",
    borderRadius: 20,
  },
  controls: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "60%",
    alignItems: "center",
    marginTop: 30,
  },
  playButton: {
    marginHorizontal: 20,
  },
  description: {
    marginTop: 20,
    textAlign: "center",
    fontSize: 16,
    paddingHorizontal: 20,
    fontStyle: "italic",
  },
});
