import { useAuthStore } from '../store/authStore';
import { useLogout } from '../hooks/useAuth';

function DashboardPage(){
    const user = useAuthStore((state)=> state.user);
    const { logout, isLoading } = useLogout();
    return (
        <div className='min-h-screen bg-[#FFFFFF] flex items-center justify-center'>
            <div className='bg-[#1A1A1A] rounded-2xl p-8 border border-[#2D2D2D] text-center max-w-sm w-full'>
                <h1 className='text-[#E87722] text-3xl font-bold mb-2'>EVENTARA</h1>
                <div className='w-16 h-16 rounded-full bg-[#E87722] felx items-center justify-center mx-auto mb-4'>
                    <span className='text-white text-2xl font-bold'>
                        {user?.firstName?.[0]?.toUpperCase()}
                        {/* première lettre du prénom en majuscule comme avatar par défaut */}
                    </span>
                </div>
                <h2 className='text-white text-xl font-semibold'>
                    {user?.firsName} {user?.lastName}
                </h2>
            {/* user?. : si user est null pas d'erreur */}
                <p className='text-[#C9A84C] text-sm mt-1 uppercase trackint-wider'>{ user?.role }</p>
                <p className='text-gray-400 text-sm mt-1'>{ user?.email }</p>
                <button onClick={()=> logout()} disabled={isLoading} className='mt-6 w-full py-3 rounded-xl border border-[#E87722] text-[#E87722] hover:text-white transition-all duration-200 font-medium'> {isLoading ? 'Déconnexion' : 'Se déconnecter'} </button>
            </div>
        </div>
    );
};

export default DashboardPage;