//ceci est l'équivalent du repository,donc ne décide rien,son seul travail est d'appeler l'api http et retourner les données
import api from '../../../services/axios'

//INSCRIPTION
export const registerUser = async(data) =>{
    //zod a déjà validé lesdonnées avant cet appel
    const response = await api.post('/auth/register', data);
    return response.data;// on retourne response.dat parceque rsponse contient aussi les headers, status etc or lehook n'a que besoin de data
};

//CONNEXION askyrecrutement@flyasky.com

export const connectUser = async(data) =>{
    const response = await api.post('/auth/login', data );
    //data contient email et password
    return response.data;
};

//DECONNEXION

export const logoutUser = async() =>{
    const response = await api.post('/auth/logout');
    return response.data;
};

//DECONNEXION DE TOUS LES APPAREILS

export const logoutAll = async()=> {
    const response = await api.post('/auth/logout-all');
    return response.data;
};

//PROFILS DE L'UTILISATEUR CONNECTE

export const getMe = async()=>{
    const response = await api.get('/auth/me');
    return response.data;
};

//RENOUVELLEMENT DU TOKEN

export const refreshToken = async()=>{
    const response = await api.post('/auth/refresh');
    return response.data;
};