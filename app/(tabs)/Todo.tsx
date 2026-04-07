import { useEffect, useState } from "react";
import { FlatList } from "react-native";
import { Todo } from "@/models/ToDo";
import { getTodos } from "@/services/ToDoService";
import { TodoCard } from "@/components/TodoCard";

export default function TodosScreen() {
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    getTodos().then(setTodos);
  }, []);

  return (
    <FlatList
      data={todos}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => <TodoCard todo={item} />}
    />
  );
}