import { z } from "zod";
export const SignFormSchema = z.object({
  name: z
    .string()
    .min(4, { message: "Name must atleast 4 character long" })
    .trim(),
  email: z.string().email({ message: "please enter a valid email" }).trim(),
  password: z
    .string()
    .min(8, { message: "passwords should be minimum 8 character" })
    .trim(),
});

export const LoginFormSchema = z.object({
  email: z.string().email({ message: "please enter a valid email" }).trim(),
  password: z
    .string()
    .min(8, { message: "passwords should be minimum 8 character" })
    .trim(),
});

// export {SignFormSchema,LoginFormSchema}
