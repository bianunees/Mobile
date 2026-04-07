import { Tabs } from "expo-router";

export default function Layout() {
  return (
    <Tabs>
      <Tabs.Screen name="posts" options={{ title: "Posts" }} />
      <Tabs.Screen name="todos" options={{ title: "ToDo" }} />
      <Tabs.Screen name="users" options={{ title: "Users" }} />
    </Tabs>
  );
}