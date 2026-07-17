//fait exactement la même chose que service dans lebackend ici  appelle autApi(repository) et gère la logique ,les erreur et mets à jours le store
import { useMutation, useQuery } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAuthStore } from '../store/authStore'
import { registerUser, connectUser, logoutUser, logoutAll, getMe } from '../api/authApi'

//HOOK INSCRIPTION

export function useRegister(){
    const navigate = useNavigate();//pour naviguer entre les pages
    const setAuth = useAuthStore((state) => state.setAuth);//on lit uniquement le setAuth  depuis le store
    const mutation = useMutation({
        //la fonction à appeller quand on déclenche la mutation
        mutationFn: registerUser,
        onSuccess: (response) => {
            //appelé si mutationFn réussi,response, ce que registerUser a retourné
            const { user, accessToken } = response.data;
            //on met à jour le store depuis zustand,user et accesstoken sont doncmaintenant 
            //disponible partout dans l'application
            setAuth( user, accessToken );
            toast.success(`bienvenue ${user.firstName}`);
            navigate('/dashboard');//redirection vers le  dashboard après inscription
        },
        onError: (error) =>{
            //on essaie de lire le message d'erreur du serveur
            //error.response: la réponse htttp du serveur
            //.data: le body de la réponse, .message: notre message dans sendSuccess/sendError
            const message = error.response?.data?.message || 'une erreur est survenu réessayez';
            toast.error(message);
        },
    });
    return {
        register: mutation.mutate,// fonction à appeller dans le formulaire
        isLoading: mutation.isPending, //ispending: true pendant que la requête est en cours
        error: mutation.error,
    };
}

//HOOK CONNEXION
export function useLogin(){
    const navigate = useNavigate();
    const setAuth = useAuthStore((state) => state.setAuth);

    const mutation = useMutation({
        mutationFn: connectUser,
        onSuccess: (response) =>{
            const { user, accessToken } = response.data;
            setAuth(user, accessToken);
            toast.success(`bienvenue ${user.firstName}`);
            navigate('/dashboard');
        },
        onError: (error) => {
            const message = error.response?.data?.message || 'identifiants invalides';
            toast.error(message);
        },
    });
    return {
        login:mutation.mutate,
        isLoading: mutation.isPending,
        error: mutation.error,
    };
}

//HOOK DECONNEXION
export function useLogout(){
    const navigate = useNavigate();
    const logout = useAuthStore((state) => state.logout);

    const mutation = useMutation({
        mutationFn: logoutUser,
        onSuccess: () =>{
            logout();//vider  le store zustand,  persist vide le local storage
            toast.success('vous êtes déconnecté.');
            navigate('/login');
        },
        onError: () =>{
            logout();//meme si l'appel api échoue on déconnecte quant même l'utilisateur localement ilne doit pas rester bloquer
            navigate('/login');
        },
    });
    return {
        logout: mutation.mutate,
        isLoading: mutation.isPending,
    };
}

//HOOK DECONNEXION DE TOUS LES APPAREILS

export function useLogoutAll(){
    const navigate = useNavigate();
    const logout = useAuthStore((state) => state.logout);

    const mutation = useMutation({
        mutationFn: logoutAll,
        onSuccess: () =>{
            logout();
            toast.success('Déconnecté de tous les appareils');
            navigate('/login');
        },
        onError: () =>{
            logout();
            navigate('/login');
        },
    });
    return {
        logoutAll: mutation.mutate,
        isLoading: mutation.isPending,
    };
}

//HOOK PROFIL UTILISATEUR

export function  useGetMe(){
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
    const setUser = useAuthStore((state) => state.setUser);

    const query = useQuery({
        queryKey: ['me'],//identifiant unique de cette requête dans le cache
        queryFn: async () =>{
            const response = await getMe();//appelle get /auth/me
            setUser(response.data);//met à jour le store avec les données fraiches au cas où le profils user aurait changé
            return response.data; //useQuery stocke cette valeur dans son cache
        },
        enabled: isAuthenticated,// la requête ne se lance que si true, si l'utilisateur n'est pas connecté, pas d'appel api inutile
        staleTime: 1000 * 60 * 5,// 5 minutes sans refresh
    });
    return {
        user: query.data,
        isLoading: query.isLoading,
        error: query.error,
        refetch: query.refetch,//pour forcer un rechargement,utile après modification du profil
    }
}