"use client";

import { useState } from "react";

import { useRouter } from "next/navigation";
import { login } from "@/apis/auth";
import { PasswordInput } from "@/components/PasswordInput";
export default function LoginForm() {
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  // handle form data
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log("i am in handle change");
    console.log(e.target.value);
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  //   submit handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log(form);
    try {
      // basic validation
      if (!form.email || !form.password) {
        throw new Error("All fields are required");
      }

      const data = login(form);
      console.log("data", data);
      //  console.log("cookie", document.cookie);
      // redirect after success
      router.push("/");
    } catch (error) {
      //  console.log(error?.response?.data?.message);
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md space-y-5"
      >
        <h1 className="text-2xl font-bold text-center">Login</h1>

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
          placeholder="Enter password"
          value={form.password}
          name="password"
          onChange={handleChange}
        />

        <button
          type="submit"
          className="w-full cursor-pointer bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
        >
          Login
        </button>

        <p className="text-sm text-center">
          Create new account?{" "}
          <span
            onClick={() => router.push("/signup")}
            className="text-blue-600 cursor-pointer hover:underline"
          >
            Signup
          </span>
        </p>
      </form>
    </div>
  );
}
