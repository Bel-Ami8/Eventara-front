//Formulaire seul sans page
import { useForm } from 'react-hook-form'// useForm: gère l'état de chaque champ,les erreurs, la soumission du formulaire
import { zodResolver } from '@hookform/resolvers/zod'//odResolvers: connecte zod ç react-hooks-form, à chaque soummission passe les données à zod pour validation
import { connexionSchema } from '../validators/authScheamas'
import { useLogin } from '../hooks/useAuth'

function LoginForm(){
    const { login, isLoading } = useLogin();
    const {
        register,//fonction qui connete un input à reat-hook-form, elle retourne : name, ref,onChange, onBlur
        handleSubmit,//empêche le rechargement  de la page, déclanche la validation zod, si valide appelle onSubmit
        formState: { errors },//objet contenant les erreurs de validation
    } = useForm({
        mode: "onBlur",
        resolver: zodResolver(connexionSchema),//resolver dit à react-hook-form d'utiliser zod pour valider les données
        //valeur initiale des champs sans ça c'est undefined
        defaultValues: {
            email: '',
            password: '',
        }
    });
    const onSubmit = (data) =>{
        login(data);//on passe les données au hook useLogin
    };
    return (
        <form onSubmit={handleSubmit(onSubmit)} className='space-y-5'>
            {/* space-y-5: espace de 20px entre chaque élément enfant ,block: prends toute la largeur
            focus: sourlignement lorsqu'on est entrain d'écrire*/}
            {/* onSubmit...: handleSubmit intercepte la soumission, valide avec zod puis appelle onssubmit(data) si tout est bon */}
            <div className='space-y-1'>
                <label htmlFor="email" className='block text-sm font-medium text-gray-300'>Email</label>{/* htmlFor: lie le label à l'input, cliquer sur le label = focus sur l'input */}
                <input type="email" id="email" placeholder="belamis@ignis.cm"
                {...register('email')}
                className={`w-full px-4 py-3 rounded-xl bg-[#0D0D0D] text-white border transition-color
                duration-200 placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-[#E87722]
                ${errors.email? 'border-red-500' : 'border-[#2D2D2D] hover:boder-[#E87722]'}`}
                />
                {errors.email && (
                    <span className='text-red-400 text-xs mt-1 text-center gap-1'>{errors.email.message}</span>
                )}
            </div>
            <div className='space-y-1'>
                <label htmlFor="password" className='block text-sm font-medium text-gray-300'>Mot de passe</label>{/* htmlFor: lie le label à l'input, cliquer sur le label = focus sur l'input */}
                <input type="password" id="password" placeholder="votre mot de passe"
                {...register('password')}
                className={`w-full px-4 py-3 rounded-xl bg-[#0D0D0D] text-white border transition-color
                duration-200 placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-[#E87722]
                ${errors.password? 'border-red-500' : 'border-[#2D2D2D] hover:boder-[#E87722]'}`}
                />
                {errors.password && (
                    <span className='text-red-400 text-xs mt-1 text-center gap-1'>{errors.password.message}</span>
                )}
            </div>
            <button
               type="submit"
               disabled={isLoading}//désactive le bouton pendant l'appelle d'api, evite les doubles soumissions
               className={`w-full py-3 rounded-xl font-semibold text-white transition-all duration-200 ${isLoading ? 'bg-[#E87722]/50 cursor-not-allowed' : 'bg-[#E87722] hover:bg-[#C9A84C] active:scale-95'}`}
            >
                {isLoading? 'connexion...' : 'se connecter'}{/* pendant le chargement connexion sinon se connectter */}
            </button>
        </form>
    );
}

export default LoginForm;