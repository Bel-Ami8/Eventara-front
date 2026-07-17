import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoutes from './ProtectedRoutes';
import PublicRoutes from './PublicRoutes';

//pages auth
import LoginPage from  '../features/auth/pages/LoginPage'
import RegisterPage from '../features/auth/pages/RegisterPage'
import DashboardPage from '../features/auth/pages/DashboardPage'

function AppRouter(){
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />}/>
            <Route path="/login" element={
                <PublicRoutes>
                    <LoginPage />
                </PublicRoutes>
            }/>
            <Route path="/register" element={
                <PublicRoutes>
                    <RegisterPage />
                </PublicRoutes>
            }/>
            <Route path="/dashboard" element={
                <ProtectedRoutes>
                    <DashboardPage />
                </ProtectedRoutes>
            }/>
            <Route path="*" element={
                <div>
                    <h1>404</h1>
                    <p>Page introuvable</p>
                    <Navigate to="/dashboard" replace />
                </div>
            }/>
        </Routes>
    )
}

export default AppRouter;