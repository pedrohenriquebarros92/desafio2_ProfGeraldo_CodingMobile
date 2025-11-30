// Tela inicial usando Paper. Possui botão que navega para os detalhes DetailsScreen.
import React, { useEffect, useState } from "react";
import { View, FlatList } from "react-native";
import { Card, Text } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RouteProp } from "@react-navigation/native";

// TIPAGEM DAS ROTAS
type RootStackParamList = {   //Professor, o fato do Expo Go ignorar erros no TypeScript, e o VS Code não, me fez tentar tirar todos os erros do TS mesmo com ele funcionando.
  Home: undefined; 
  Details: {
    title: string;
    body: string;
  };
};

// Tipagem do navigation
type HomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Home"
>;

// Tipagem do item da API
type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

export default function HomeScreen() {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const [posts, setPosts] = useState<Post[]>([]);

  //A Parte da API
  async function load() {
   const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts"
);
    const data: Post[] = await res.json();
    setPosts(data);
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <FlatList
        data={posts}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <Card
            style={{ marginBottom: 12 }}
            onPress={() =>
              navigation.navigate("Details", {
                title: item.title,
                body: item.body,
              })
            }
          >
            <Card.Title title={item.title} />
            <Card.Content>
              <Text numberOfLines={2}>{item.body}</Text>
            </Card.Content>
          </Card>
        )}
      />
    </View>
  );
}
