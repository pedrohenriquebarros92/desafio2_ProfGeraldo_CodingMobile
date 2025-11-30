// Tela simples para mostrar navegação entre telas.

import React from "react";
import { View } from "react-native";
import { Text, Card } from "react-native-paper";
import { useRoute, RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../navigation/AppNavigator";

// Aqui tipamos a rota corretamente
type DetailsRouteProp = RouteProp<RootStackParamList, "Details">;

export default function DetailsScreen() {
  // Aqui passamos o tipo para o useRoute()
  const route = useRoute<DetailsRouteProp>();

  const { title, body } = route.params;

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: "center" }}>
      <Card>
        <Card.Title title={title} />
        <Card.Content>
          <Text style={{ marginTop: 10 }}>{body}</Text>
        </Card.Content>
      </Card>
    </View>
  );
}
