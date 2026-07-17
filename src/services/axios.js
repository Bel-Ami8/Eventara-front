import axios from 'axios';
// on crée une seule instance axios pour tout le projet qu'on importera simplement
//de sorte que sil'url change on modifie un seul endroit

const api = axios.create({
    //on importe en lisant depuis le.env l'url de l'api, tous appels routes seront relatives à cette url
    baseURL:  import.meta.env.VITE_API_URL,
    //autorise l'envoie de  cookie dans  toutes lesrequêtes;indispensable pour que
    //le cookie refresh token soit automatiquement envoyé au serveur
    withCredentials: true,
    headers: {
        'Content-Type' : 'application/json',//on informe le serveur qu'on envois du json
    },
});

//CALLBACK INJECTE DEPUIS L'EXTERIEUR pour palier au propblème de l'import de authStore avec require qui n'est pas reconnu
let getToken = () => null;//fonction qui retourne le token actuel,par défaut null , pas de token
let onLogout = () => {};//fonction appelé quand le refresh échoue pour déconnecter l'utilisateur,par défaut ne fait rien
let setNewToken = () => {};//fonction pour mettre à jour le token après le refresh

//sera appelé une seule fois dans App au démarrage on lui passe
//useAuthStore.getState().accesstpken etc
export const setAuthHandlers = (tokenGetter, tokenSetter,logoutHandler) =>{
    getToken = tokenGetter;
    setNewToken = tokenSetter;
    onLogout = logoutHandler;
}

//INTERCEPTEUR DE REQUETES
//c'est un filtre automatique s'exécute avant chaque requête http, en  gros intercepte la requete reçu du serveur
//et exécutescertains taches utiles comme l'ajout du token avant de passer la requete au client  pour la suite
api.interceptors.request.use(
    (config) => {
        
        //getState: lire l'état zustand en dehors d'un composant,one  ne peut pas
        //utiliser le hook useAuthStore car on est dans un fichier js simple
        const token = getToken();
        if(token){
            //le serveur lit cet en-tete dans authenticate()
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

//INTERCEPTEUR DE REPONSE: son role est de renouveler letoken si expiré
//s'exécute automatiquement après chaque réponse
let isRefreshing = false;// évite plusieurs appel à /auth/refresh simultanément
let failedQueue = [];//file d'attente des requetes bloquées pendant le renouvellement du token

const processQueue = (error, token = null ) =>{
    //débloquer toutes les requêtes en attentes
    failedQueue.forEach((prom) =>{
        if(error){
            //si refresh échoue rejeter toutes les requêtes
            prom.reject(error);
        }else{
            //si refresh réussi relancer avec le nouveau token
            prom.resolve(token);
        }
    });
    failedQueue = [];
};

api.interceptors.response.use(
    (response) =>response,// reponse réussie
    async (error) => {
        //la requête origi,ale qui a échoué on en a besoin pour larejouer après le refresh
        const originalRequest = error.config;
        if(
            //condition pour tenter le refresh,_retry:pas déjà tenté pour cette requete,évite la boucle infinie
            error.response?.status === 401 &&
            error.response?.data?.code === 'TOKEN_EXPIRED' &&
            !originalRequest._retry
        ){
            if(isRefreshing){
                //un refresh est déjà en cours on met cette requête en attente
                return new Promise((resolve, reject) => {
                    failedQueue.push({resolve, reject});
                }).then((token) => {
                    originalRequest.headers.Authorization = `Bearer ${token}`;
                    return api(originalRequest);//retourner la requête avec lenouveau token
                });
            }
            originalRequest._retry = true;
            isRefreshing= true;
            try{
                //le  token est dans le cookie envoyé automatiquement grace ) withCredentials true
                const response = await api.post('/auth/refresh');
                const newToken = response.data.data.accessToken;
                setNewToken(newToken);
                processQueue(null, newToken);//débloquer les requetes en attentes
                originalRequest.headers.Authorization = `Bearer ${newToken}`;
                return api(originalRequest);
            }catch(refreshError){
                processQueue(refreshError, null);
                onLogout();
                return Promise.reject(refreshError);
            }finally{
                isRefreshing = false;
            }
        }
        return Promise.reject(error);//Toutes les autres erreurs passent normalement
    }
);

export default api;