import { useRef, useState } from "react";
import {
  Animated,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import ConfettiCannon from "react-native-confetti-cannon";

export default function TodoScreen() {
  const [task, setTask] = useState("");
  type Todo = { id: string; text: string; completed: boolean };
  const [todos, setTodos] = useState<Todo[]>([]);
  const animations = useRef({}).current;
  const strikeAnimations = useRef({}).current;
  const confettiRefs = useRef({}).current;

  const addTodo = () => {
    if (!task.trim()) return;
    const id = Date.now().toString();
    setTodos([...todos, { id, text: task, completed: false }]);
    animations[id] = new Animated.Value(1);
    strikeAnimations[id] = new Animated.Value(0);
    setTask("");
  };

  const toggleComplete = (id) => {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return;

    const completed = !todo.completed;
    setTodos(todos.map((t) => (t.id === id ? { ...t, completed } : t)));

    Animated.sequence([
      Animated.spring(animations[id], { toValue: 1.1, useNativeDriver: true }),
      Animated.spring(animations[id], { toValue: 1, useNativeDriver: true }),
    ]).start();

    Animated.timing(strikeAnimations[id], {
      toValue: completed ? 1 : 0,
      duration: 400,
      useNativeDriver: false,
    }).start();

    if (completed && confettiRefs[id]) confettiRefs[id].start();
  };

  const renderItem = ({ item }) => {
    const scale = animations[item.id] || new Animated.Value(1);
    const strike = strikeAnimations[item.id] || new Animated.Value(0);
    const strikeWidth = strike.interpolate({
      inputRange: [0, 1],
      outputRange: ["0%", "100%"],
    });

    return (
      <Animated.View style={[styles.todoItem, { transform: [{ scale }] }]}>
        <TouchableOpacity
          style={styles.checkbox}
          onPress={() => toggleComplete(item.id)}
        >
          <View
            style={[
              styles.innerCheckbox,
              { backgroundColor: item.completed ? "#4CAF50" : "transparent" },
            ]}
          />
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text
            style={[
              styles.todoText,
              { color: item.completed ? "#aaa" : "#fff" },
            ]}
          >
            {item.text}
          </Text>
          <Animated.View
            style={[styles.strikeThrough, { width: strikeWidth }]}
          />
        </View>
        {item.completed && (
          <ConfettiCannon
            count={30}
            origin={{ x: 20, y: 0 }}
            autoStart={false}
            ref={(ref) => (confettiRefs[item.id] = ref)}
            fadeOut
          />
        )}
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Animated To-Do List ✅</Text>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Add a task..."
          placeholderTextColor="#aaa"
          value={task}
          onChangeText={setTask}
        />
        <TouchableOpacity style={styles.addBtn} onPress={addTodo}>
          <Text style={styles.addBtnText}>➕</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingTop: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 20,
    textAlign: "center",
  },
  inputRow: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
  input: {
    flex: 1,
    backgroundColor: "#222",
    color: "#fff",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    fontSize: 16,
  },
  addBtn: {
    marginLeft: 10,
    backgroundColor: "#4CAF50",
    padding: 12,
    borderRadius: 8,
  },
  addBtnText: { fontSize: 20, color: "#fff" },
  todoItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#333",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: "#fff",
    borderRadius: 4,
    marginRight: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  innerCheckbox: { width: 16, height: 16, borderRadius: 2 },
  todoText: { fontSize: 16 },
  strikeThrough: {
    height: 2,
    backgroundColor: "#fff",
    position: "absolute",
    top: "50%",
    left: 0,
  },
});
