import { QueryClient } from '@tanstack/react-query';
//QueryClient: est le cerveau de react query,il gère le cache de toutes les données
//recupérées depuis le serveur, une seule instance pour toute l'application

const queryClient = new QueryClient({
    defaultOptions: {
        //options appliquées à toutes les useQuery() de l'app
        queries: {
            //durée en ms pendant laquelle les données sont considérées fraiches 5 min
            //pendant ce temps pas de nouvel appel api
            staleTime: 1000 * 60 * 5,
            retry: 1,// si une requete échoue réessais une fois avant d'afficher l'erreur
            refetchOnWindowFocus: false,//Ne pas refetch quand l'utilisateur revient sur l'onglet de navigateur
        },
        //option appliquée à toutes les useMutation(), POST, PUT, PATCH, DELETE
        mutations: {
            retry: 0,//Ne jamais réessayer automatiquement une mutation, par exemple relancer seul une inscription
        },
    },
});

export default queryClient;