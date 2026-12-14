import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import App from './App'
import { savePlayerData } from './services/player-data'
import { store } from './store'

store.subscribe(() => {
  const playerData = store.getState().playerData;
  savePlayerData(playerData);
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)
