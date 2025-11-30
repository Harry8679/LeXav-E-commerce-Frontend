import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginUser } from "../api/auth";
import type { AxiosError } from "axios";
import { Input } from "../components/ui/Input";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

type LoginForm = z.infer<typeof schema>;

export default function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: LoginForm) => {
    try {
      await loginUser(data);
      alert("Bienvenue !");
    } catch (err) {
      const error = err as AxiosError<{ error: string }>;
      alert(error.response?.data?.error || "Erreur serveur");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 to-blue-200 px-4">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-6">Connexion</h1>

        <form onSubmit={handleSubmit(onSubmit)}>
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
              w-full bg-green-600 text-white py-2 rounded-lg text-lg font-semibold
              hover:bg-green-700 transition mt-4
            "
          >
            Se connecter
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-4">
          Pas encore inscrit ?{" "}
          <a href="/inscription" className="text-blue-600 font-medium hover:underline">
            Créer un compte
          </a>
        </p>
      </div>
    </div>
  );
}