import { StyleSheet, Text, View } from "react-native";
import { Todo } from "@/models/ToDo";

type Props = {
  todo: Todo;
};

export function TodoCard({ todo }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{todo.title}</Text>
      <Text style={styles.status}>
        {todo.completed ? "✅ Concluído" : "❌ Pendente"}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
  },
  status: {
    marginTop: 8,
    fontSize: 14,
  },
});