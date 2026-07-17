import { z } from 'zod'

//SCHEMA INSCRIPTION

export const registerSchema = z.object({
    firstName: z.string().min(3,'le prénom doit avoir au moins 3 caractères').max(25).trim(),
    lastName: z.string().min(3,'le nom doit avoir au moins 3 caractères').max(25).trim(),
    email: z.string().email('adresse email invalide').toLowerCase(),
    phone: z.string().regex(/^6[2-9][0-9]{7}$/, 'format invalide, pas Camerounais').optional().or(z.literal('')),//or.(z.literal) accepte aussi une chaine vide,pour que input vide envois cela en non undefine
    password: z.string().min(8,'le mot de passe doit avoir au moins 8 caractères')
    .max(128,'le mot de passe doit avoir au plus 128 caractères'),
    confirmPassword: z.string().min(1,'veillez confirmer votre mot de passe')
}).refine(
    (data) => data.password === data.confirmPassword,//validation entier personnalisé sur l'object,refine reçoit tout et retourne true sitoutes lesdonnées du formulaire sont valide
    {
        message: 'les mots de passe ne correspondent pas',
        path: ['confirmPassword'],//pour dire sur quel champ afficher l'erreur
    }
);

//SCHEMA DE CONNEXION

export const connexionSchema = z.object({
    email: z.string().min(1,'l\'email est obligatoire').email('addresse email invalide').toLowerCase(),
    password: z.string().min(1, 'le mot de passe est obligatoire'),
});

//TYPES TYPESCRIPT-LIKE
//infer permet d'extraire les typeTypescript d'un schema
//ces exports seront utiles si on migre sur typescript
//export const RegisterFormData = z.infer(registerSchema);
//export const ConnexionFormData = z.infer(connexionSchema);