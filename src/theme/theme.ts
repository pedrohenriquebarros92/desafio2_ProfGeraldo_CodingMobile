//define o tema (cores, tipografia, etc.) usado pelo React Native Paper.

import { MD3LightTheme } from "react-native-paper";

//tema claro padrão do Paper
export const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: "#6200ee",
    secondary: "#03dac6",
    background: "#ffffff",
    surface: "#ffffff",
    text: "#000000",
  },
};
