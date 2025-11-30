// Ele integra: - React Navigation, React Native Paper, Tema personalizado e o Navegador de telas

import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { PaperProvider } from "react-native-paper";

import AppNavigator from "./src/navigation/AppNavigator";
import { theme } from "./src/theme/theme";

export default function App() {
  return (
    // Provedor do React Native Paper aplicando o tema
    <PaperProvider theme={theme}>
      
      {/* Container que controla toda a navegação */}
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>

    </PaperProvider>
  );
}

