import { registerRootComponent } from 'expo';

import App from './App';

//Professor, preciso memorizar que o package.json, no expo, não usa index.ts no "main" e sim AppEntry.js, que é do expo. Eu tô neurótico com isso O.O
registerRootComponent(App);
