import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginUser } from "../api/auth";
import type { AxiosError } from "axios";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

type LoginForm = z.infer<typeof schema>;

export default function Login() {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>({
    resolver: zodResolver(schema)
  });

  const onSubmit = async (data: LoginForm) => {
    try {
      const res = await loginUser(data);
      console.log("Logged:", res);
      alert("Connexion réussie !");
    } catch (err) {
      const error = err as AxiosError<{ error: string }>;
      alert(error.response?.data?.error || "Erreur serveur");
    }
  };

  return (
    <div className="max-w-md mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Connexion</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input className="border p-2 w-full" placeholder="Email" {...register("email")} />
        <p className="text-red-500">{errors.email?.message}</p>

        <input type="password" className="border p-2 w-full" placeholder="Mot de passe" {...register("password")} />
        <p className="text-red-500">{errors.password?.message}</p>

        <button className="bg-green-600 text-white px-4 py-2 rounded">
          Se connecter
        </button>
      </form>
    </div>
  );
}