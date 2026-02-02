import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Task } from "../types/task";

type Props = {
  task: Task;
  onPress?: () => void;
};

export default function TaskRow({ task, onPress }: Props) {
  return (
    <Pressable onPress={onPress}>
      <View style={styles.row}>
        <Text style={[styles.text, task.done && styles.doneText]}>
          {task.title}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    paddingVertical: 14,
  },
  text: {
    fontSize: 20,
  },
  doneText: {
    textDecorationLine: "line-through",
    opacity: 0.5,
    color: "red",
  },
});
