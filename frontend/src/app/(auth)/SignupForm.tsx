// "use client";

// export const SignupForm = () => {
//   return (
//     <section className="w-full h-screen flex flex-col">
//       <form action="">
//         <div>
//           <label htmlFor="name">name</label>
//           <input type="text" id="name" name="name" placeholder="enter name" />
//         </div>
//         <div>
//           <label htmlFor="email">email</label>
//           <input type="text" id="email" name="email" placeholder="enter name" />
//         </div>
//         <div>
//           <label htmlFor="password">password</label>
//           <input
//             type="password"
//             id="password"
//             name="password"
//             placeholder="enter name"
//           />
//         </div>
//         <input className="px-6 py-2 border " type="signup" />
//       </form>
//     </section>
//   );
// };

"use client";
import { signup } from "@/apis/auth";

import { useState } from "react";

import { useRouter } from "next/navigation";
import { PasswordInput } from "@/components/PasswordInput";

export default function SignupForm() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  // handle form data
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  //   submit handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // basic validation
      if (!form.name || !form.email || !form.password) {
        throw new Error("All fields are required");
      }
      // console.log(form);
      const data = await signup(form);
      console.log(data);

      // redirect after success
      router.push("/login");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md space-y-5"
      >
        <h1 className="text-2xl font-bold text-center">Create Account</h1>

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        /> */}
        <PasswordInput
          value={form.password}
          name="password"
          placeholder="Enter password"
          onChange={handleChange}
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
        >
          Create Account
        </button>

        <p className="text-sm text-center">
          Already have an account?{" "}
          <span
            onClick={() => router.push("/login")}
            className="text-blue-600 cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
}
