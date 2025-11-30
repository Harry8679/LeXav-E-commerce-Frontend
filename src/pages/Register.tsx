import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerUser } from "../api/auth";
import type { AxiosError } from "axios";
import { Input } from "../components/ui/Input";

const schema = z.object({
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
});

type RegisterForm = z.infer<typeof schema>;

export default function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterForm>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: RegisterForm) => {
    try {
      await registerUser(data);
      alert("Compte créé !");
    } catch (err) {
      const error = err as AxiosError<{ error: string }>;
      alert(error.response?.data?.error || "Erreur serveur");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 to-blue-200 px-4">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-6">Créer un compte</h1>

        <form onSubmit={handleSubmit(onSubmit)}>
          <Input
            label="Prénom"
            placeholder="Votre prénom"
            error={errors.firstName?.message}
            {...register("firstName")}
          />

          <Input
            label="Nom"
            placeholder="Votre nom"
            error={errors.lastName?.message}
            {...register("lastName")}
          />

          <Input
            label="Email"
            placeholder="email@example.com"
            error={errors.email?.message}
            {...register("email")}
          />

          <Input
            label="Mot de passe"
            type="password"
            placeholder="••••••••"
            error={errors.password?.message}
            {...register("password")}
          />

          <button
            className="
              w-full bg-blue-600 text-white py-2 rounded-lg text-lg font-semibold
              hover:bg-blue-700 transition mt-4
            "
          >
            S'inscrire
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-4">
          Déjà un compte ?{" "}
          <a href="/connexion" className="text-blue-600 font-medium hover:underline">
            Se connecter
          </a>
        </p>
      </div>
    </div>
  );
}