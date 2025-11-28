import z from "zod";

const schema = z.object({
    firstName: z.string().min(2)

});