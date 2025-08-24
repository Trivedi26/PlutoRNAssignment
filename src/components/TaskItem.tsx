import React from "react";
import { StyleSheet, Text, View } from "react-native";

type TaskItemProps = {
  task: string;
};

const TaskItem = ({ task }: TaskItemProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>• {task}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  text: {
    fontSize: 16,
  },
});

export default TaskItem;
