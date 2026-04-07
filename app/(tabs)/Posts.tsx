import { useEffect, useState } from "react";
import { FlatList, Text, View } from "react-native";
import { Post } from "@/models/Post";
import { getPosts } from "@/services/postService";
import { PostCard } from "@/components/PostCard";

export default function PostsScreen() {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    getPosts().then(setPosts);
  }, []);

  return (
    <FlatList
      data={posts}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => <PostCard post={item} />}
    />
  );
}