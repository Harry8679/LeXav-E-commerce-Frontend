import z, { email } from "zod";

const schema = z.object({
    firstName: z.string().min(2),
    lastName: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(6)
});

type RegisterForm = z.infer<typeof schema>;