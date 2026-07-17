//Formulaire seul sans page
import { useForm } from 'react-hook-form'// useForm: gère l'état de chaque champ,les erreurs, la soumission du formulaire
import { zodResolver } from '@hookform/resolvers/zod'//odResolvers: connecte zod ç react-hooks-form, à chaque soummission passe les données à zod pour validation
import { registerSchema } from '../validators/authScheamas'
import { useRegister } from '../hooks/useAuth'
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai'
import { useState } from 'react'

function InputField({id, label, type= 'text',placeholder, registration, error, optional= false}){
    return(
        <div className='space-y-1'>
            <label htmlFor={id} className='block text-sm font-mediumtext-gray-300 text-white'>
                {label}
                {optional && (
                    <span className='text-gray-500 text-xs ml-1'>(optional)</span>
                )}
            </label>
            <input type={type} id={id} placeholder={placeholder} {...registration}
            className={`w-full px-4 py-3 rounded-xl bg-[#0D0D0D] text-white border transition-colors duration-200
            placeholdeer:text-gray-600 focus:outline-non focus:ring-2 focus:ring-[#E87722] ${error ? 'border-red-500' : 'border-[#2D2D2D] hover:border-[#E87722]'}`}
            />
            {error && (
                <p className='text-red-400 text-xs'>
                    {error.message}
                </p>
            )}
        </div>
    )
}
function RegisterForm(){
    //on renomme register en registerUser pour éviter le conflit avec l'autre register de useform
    const { register: registerUser, isLoading } = useRegister();
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const {
        register,//fonction qui connete un input à reat-hook-form, elle retourne : name, ref,onChange, onBlur
        handleSubmit,//empêche le rechargement  de la page, déclanche la validation zod, si valide appelle onSubmit
        formState: { errors },//objet contenant les erreurs de validation
        //watch,//lire la valeur d'un champ en temps réel, utile pour afficher des indicateurs
    } = useForm({
        mode: "onBlur",// l'erreur n'apparait que lorsque l'utilisateur a quitté le champs
        resolver: zodResolver(registerSchema),//resolver dit à react-hook-form d'utiliser zod pour valider les données
        //valeur initiale des champs sans ça c'est undefined
        defaultValues: {
            firstName: '',
            lastName: '',
            email: '',
            phone: '',
            password: '',
            confirmPassword: '',
        },
    });
    const onSubmit = (data) =>{
        // eslint-disable-next-line no-unused-vars
        const { confirmPassword, ...submitData } = data;// on destructure pour retire confirmPassword, le serveur n'attend pas ça
        registerUser(submitData);
    };
    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            {/* onSubmit...: handleSubmit intercepte la soumission, valide avec zod puis appelle onssubmit(data) si tout est bon */}
            <div className=' grid grid-cols-2 gap-3'>
                <InputField
                  id="firstName"
                  label="prénom"
                  placeholder="Bel Ami"
                  registration={register('firstName')}
                  error={errors.firstName} 
                />
                <InputField
                  id="lastName"
                  label="nom"
                  placeholder="Bessala"
                  registration={register('lastName')}
                  error={errors.lastName} 
                />
                <InputField
                  type="email"
                  id="email"
                  label="Email"
                  placeholder="bel@ignis.cm"
                  registration={register('email')}
                  error={errors.email} 
                />
                <InputField
                  type="tel"
                  id="phone"
                  label="Téléphone"
                  placeholder="690000000"
                  registration={register('phone')}
                  error={errors.phone} 
                  optional={true}
                />
            </div>
            <div className='space-y-1'>
                <label htmlFor="password" className='block text-sm font-medium text-gray-300'>Mot de passe</label>{/* htmlFor: lie le label à l'input, cliquer sur le label = focus sur l'input */}
                <div className='relative'>
                    <input type="password" id="password" placeholder="votre mot de passe"
                    {...register('password')}
                    className={`w-full px-4 py-3 pr-12 rounded-xl bg-[#0D0D0D] text-white border transition-colors duration-200
                    placeholdeer:text-gray-600 focus:outline-non focus:ring-2 focus:ring-[#E87722] ${errors.password ? 'border-red-500' : 'border-[#2D2D2D] hover:border-[#E87722]'}`}
                    />

                    <button type='button' onClick={() => setShowPassword(!showPassword)} className='absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#E87722] tansitions-colors'>
                        {showPassword ? <AiOutlineEyeInvisible size={20}/> : <AiOutlineEye size={20}/>}
                    </button>
                </div>
                {errors.password && (
                    <p className='text-red-400 text-xs'>{errors.password.message}</p>
                )}
            </div>
            <div className='space-y-1'>
                <label htmlFor="confirmPassword" className='block text-sm font-medium text-gray-300'>confirmer le Mot de passe</label>{/* htmlFor: lie le label à l'input, cliquer sur le label = focus sur l'input */}
                <div className='relative'>
                    <input type="confirmPassword" id="confirPassword" placeholder="votre mot de passe"
                    {...register('confirmPassword')}
                    className={`w-full px-4 py-3 pr-12 rounded-xl bg-[#0D0D0D] text-white border transition-colors duration-200
                    placeholdeer:text-gray-600 focus:outline-non focus:ring-2 focus:ring-[#E87722] ${errors.confirmPassword ? 'border-red-500' : 'border-[#2D2D2D] hover:border-[#E87722]'}`}
                    />

                    <button type='button' onClick={() => setShowConfirmPassword(!showConfirmPassword)} className='absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#E87722] tansitions-colors'>
                        {showConfirmPassword ? <AiOutlineEyeInvisible size={20}/> : <AiOutlineEye size={20}/>}
                    </button>
                </div>
                {errors.confirmPassword && (
                    <p className='text-red-400 text-xs'>{errors.confirmPassword.message}</p>
                )}
            </div>
            <button
               type="submit"
               disabled={isLoading}//désactive le bouton pendant l'appelle d'api, evite les doubles soumissions
               className={`w-full py-3 rounded-xl font-semibold text-white mt-2 transition-all duration-200
                ${isLoading ? 'bg-[#E87722]/50 cursor-not-allowed' : 'bg-[#E87722] hover:bg-[#C9A84C] active:scale-95'}`}
            >
                {isLoading? (
                  <span className='flex items-center justify-center gap-2'>
                    <svg className='animate-spin h-4 w-4' viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" strock="currentColor" stockeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8n8 0 018-8v8z"/>
                    </svg>
                    'création du compte...'
                  </span>)  : ('créer un compte')}{/* pendant le chargement connexion sinon se connectter */}
            </button>
        </form>
    );
}

export default RegisterForm;