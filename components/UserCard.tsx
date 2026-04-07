import { StyleSheet, Text, View } from "react-native";
import { User } from "@/models/User";

type Props = {
  user: User;
};

export function UserCard({ user }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{user.name}</Text>
      <Text>@{user.username}</Text>
      <Text>{user.email}</Text>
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
  name: {
    fontSize: 18,
    fontWeight: "bold",
  },
});