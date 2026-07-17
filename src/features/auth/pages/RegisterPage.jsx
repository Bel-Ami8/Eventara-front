import { Link } from 'react-router-dom'//il ne recharge pas la page contrairement à a href, il met à jour l'url et cincerve l'état de l'application
import RegisterForm from '../components/registerForm'

function RegisterPage(){
    return (
        <div className='min-h-screen bg-[#FFFFFF] flex items-center justify-center px-4 py-8'>
            <div className='w-full max-w-md'>
                <div className='text-center mb-8'>
                    <h1 className='text-4xl font-bold text-[#E87722] tracking-wider'>Eventara</h1>
                    <p className='text-[#C9A84C] mt-2 text-sm tracking-widest uppercase'>Billetterie Digitale</p>
                </div>
                <div className='bg-[#1A1A1A] rounded-2xl p-8 shadow-2xl border border-[#2D2D2D]'>
                    <h2 className='text-white text-2xl font-semibold mb-1 text-center'>Créer un compte</h2>
                    <p className='text-gray-400 text-sm mb-6 text-center'>Rejoignez la communauté Eventara</p>
                    <RegisterForm />
                </div>
                <div>
                {/* {' '} espace en jsx, sans ça le texte et le lien seraient collés */}
                    <p className='text-center text-gray-500 mt-6 text-sm'>déjà un compte? {' '} 
                        <Link to="/login" className='text-[#E87722] hover:text-[#C9A84C] font-medium transition-colors duration-200'>Se connecter</Link>
                    </p>
                </div>
                <p className='text-center text-[#2D2D2D] mt-8 text-xs'>
                    IGNIS Digital studio @2025
                </p>
            </div>
        </div>
    );
}

export default RegisterPage;