import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerUser } from "../api/auth";
import type { AxiosError } from "axios";

const schema = z.object({
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6)
});

type RegisterForm = z.infer<typeof schema>;

export default function Register() {
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterForm>({
    resolver: zodResolver(schema)
  });

  const onSubmit = async (data: RegisterForm) => {
    try {
      const res = await registerUser(data);
      console.log("Registered:", res);
      alert("Inscription réussie !");
    } catch (err) {
        const error = err as AxiosError<{ error: string }>;
        alert(error.response?.data?.error || "Erreur serveur");
    }
  };

  return (
    <div className="max-w-md mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Inscription</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input className="border p-2 w-full" placeholder="Prénom" {...register("firstName")} />
        <p className="text-red-500">{errors.firstName?.message}</p>

        <input className="border p-2 w-full" placeholder="Nom" {...register("lastName")} />
        <p className="text-red-500">{errors.lastName?.message}</p>

        <input className="border p-2 w-full" placeholder="Email" {...register("email")} />
        <p className="text-red-500">{errors.email?.message}</p>

        <input type="password" className="border p-2 w-full" placeholder="Mot de passe" {...register("password")} />
        <p className="text-red-500">{errors.password?.message}</p>

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          S'inscrire
        </button>
      </form>
    </div>
  );
}