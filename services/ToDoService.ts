import axios from "axios";
import { Todo } from "@/models/ToDo";

const TODOS_URL = "https://jsonplaceholder.typicode.com/todos";

export async function getTodos(): Promise<Todo[]> {
  const response = await axios.get<Todo[]>(TODOS_URL);
  return response.data;
}