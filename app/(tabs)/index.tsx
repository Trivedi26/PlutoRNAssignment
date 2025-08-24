import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

export default function HomeScreen() {
  const [tasksCount, setTasksCount] = useState(5);
  const [songsCount, setSongsCount] = useState(3);

  const orbitAnim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.loop(
      Animated.timing(orbitAnim, {
        toValue: 1,
        duration: 4000,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  const rotate = orbitAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const animatedTasks = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(animatedTasks, {
      toValue: tasksCount,
      duration: 1000,
      useNativeDriver: false,
    }).start();
  }, [tasksCount]);

  const animatedSongs = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(animatedSongs, {
      toValue: songsCount,
      duration: 1000,
      useNativeDriver: false,
    }).start();
  }, [songsCount]);

  return (
    <View style={styles.container}>
      <View style={styles.orbitContainer}>
        <Animated.View
          style={[
            styles.planet,
            { transform: [{ rotate: rotate }, { translateX: 60 }] },
          ]}
        />
        <Text style={styles.welcomeText}>Welcome to PLUTO ASSIGNMENT</Text>
      </View>

      <View style={styles.cards}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Tasks</Text>
          <Animated.Text style={styles.cardCount}>
            {animatedTasks.interpolate({
              inputRange: [0, tasksCount],
              outputRange: ["0", tasksCount.toString()],
            })}
          </Animated.Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Songs</Text>
          <Animated.Text style={styles.cardCount}>
            {animatedSongs.interpolate({
              inputRange: [0, songsCount],
              outputRange: ["0", songsCount.toString()],
            })}
          </Animated.Text>
        </View>
      </View>

      <View style={styles.buttons}>
        <Pressable style={styles.btn}>
          <Text style={styles.btnText}>Go to Explore</Text>
        </Pressable>
        <Pressable style={styles.btn}>
          <Text style={styles.btnText}>Go to Music</Text>
        </Pressable>
        <Pressable style={styles.btn}>
          <Text style={styles.btnText}>Go to To-Do</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1E36",
    alignItems: "center",
    paddingTop: 60,
  },
  orbitContainer: {
    alignItems: "center",
    marginBottom: 40,
    height: 150,
    justifyContent: "center",
  },
  planet: {
    width: 20,
    height: 20,
    backgroundColor: "#FFD700",
    borderRadius: 10,
    position: "absolute",
  },
  welcomeText: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
  },
  cards: {
    flexDirection: "row",
    marginBottom: 50,
  },
  card: {
    backgroundColor: "#1B3B5B",
    padding: 20,
    borderRadius: 16,
    marginHorizontal: 10,
    alignItems: "center",
    width: width * 0.35,
  },
  cardTitle: {
    color: "#ccc",
    fontSize: 14,
    marginBottom: 8,
  },
  cardCount: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
  },
  buttons: {
    width: "100%",
    alignItems: "center",
  },
  btn: {
    backgroundColor: "#2F95DC",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
    marginVertical: 6,
  },
  btnText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
