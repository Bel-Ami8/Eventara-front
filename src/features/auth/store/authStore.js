import { create } from 'zustand';//crée un store zustand
import { persist } from 'zustand/middleware';// sans persist rafraichir lapage = déconexion,il sauvegarge automatiquement dans le localstorage

export const useAuthStore = create(
    persist(
        (set) => ({
            //DONNEES
            user: null,//utilisateur connecté,par défaut null, personne n'est connecté
            accessToken: null,
            isAuthenticated: false,// false n'est pas connecté,utilisé pour  protéger les routes
            //ACTIONS
            //appelé lors de l'inscription ou connexion réussi, met à jour automatiquement les données en une fois
            setAuth: (user, accessToken) => set({
                user,
                accessToken,
                isAuthenticated: true,
            }),
            //met à jour uniquement le token sans toucher au user, est appelé uniquement lors durefresh
            setAccessToken: (accessToken) => set({accessToken}),
            setUser: (user) => set({user}),//appelé si l'utilisateur modifie son profil,sans  toucher au token
            //appelé lorsde la déconnexion remet tout à null
            logout: () => set({
                user: null,
                accessToken: null,
                isAuthenticated: false,
            }),
        }),
        {
            name: 'eventara-auth',//clé utilisé dans localstorage, les données sont stocké sous  forme de cette clé
            //on sauvegarde uniquement les données, les fonctions ne peuvent pas etre sérialisée en JSON
            partialize: (state) => ({
                user: state.user,
                accessToken: state.accessToken,
                isAuthenticated: state.isAuthenticated,
            })
        }
    )
)