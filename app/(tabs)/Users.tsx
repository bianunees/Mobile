import { useEffect, useState } from "react";
import { FlatList } from "react-native";
import { User } from "@/models/User";
import { getUsers } from "@/services/userService";
import { UserCard } from "@/components/UserCard";

export default function UsersScreen() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    getUsers().then(setUsers);
  }, []);

  return (
    <FlatList
      data={users}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => <UserCard user={item} />}
    />
  );
}