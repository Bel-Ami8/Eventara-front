import { useEffect } from 'react'
import { useAuthStore } from './features/auth/store/authStore'
import { setAuthHandlers } from './services/axios'
import AppRouter from './routes/AppRouter'
import './App.css'

//App.jsx a un seul role,connecter axios et authStore au démarrage,afficher les routes

function App() {
  useEffect(() => {
    //[] pour l'exécuter une seule fois au démarrage
    setAuthHandlers(
      () =>useAuthStore.getState().accessToken,//tokenGetter,axios l'appelle pour lire le token,getState lit le store en dehors d'un  composant
      (newToken) => useAuthStore.getState().setAccessToken(newToken),//mettre à jour le token;appelle tokenSetter
      () => useAuthStore.getState().logout(),//logoutHandlers , axios l'axios l'appelle si le refresh token échoue
    );
  }, []);

  return <AppRouter /> // contient toutes les routes de l'application,c'est lui décide  quellepage  afficher en  fonction de la page actuelle
  
}

export default App
