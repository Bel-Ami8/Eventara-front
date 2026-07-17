import { Navigate } from "react-router-dom";
import { useAuthStore } from "../features/auth/store/authStore";

function ProtectedRoutes({ children }){
    //childre: la page à afficher si connecté
    const isAuthenticated = useAuthStore((state)=> state.isAuthenticated);
    if(!isAuthenticated){
        //on redirige vers login, replace:sans lui l'utilisateur peut cliquer sur retour pour revinir sur
        //la page protégé, avec lui ça l'amène bien plus loin
        return <Navigate to="/login" replace />
    }
    return children;
}

export default ProtectedRoutes;