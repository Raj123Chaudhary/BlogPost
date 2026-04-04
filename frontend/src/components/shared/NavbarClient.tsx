"use client";

import { logout } from "@/apis/auth";
import Link from "next/link";
import { useRouter } from "next/navigation";

export const NavbarClient = ({ token }: { token: boolean }) => {
  const router = useRouter();
  const handleLogout = () => {
    console.log("i am in handle logout");
    try {
      const res = logout();
      router.push("/");
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <nav className="flex py-2 text-lg border-b  items-center justify-between px-11">
      <h1 className="text-3xl font-bold text-red-500">Blogs</h1>
      <div className="flex gap-4">
        <Link href={"/"}>
          {" "}
          <div>Home</div>
        </Link>
        <Link href={"/post"}>
          {" "}
          <div>Post</div>
        </Link>
        <Link href={"/user"}>
          {" "}
          <div>User</div>
        </Link>
        <Link href={"/blog"}>
          {" "}
          <div>Blog</div>
        </Link>
      </div>
      {token ? (
        <button onClick={handleLogout}>Logout</button>
      ) : (
        <div className="flex gap-4">
          <Link href={"/login"}>
            {" "}
            <button className="cursor-pointer">Login</button>
          </Link>

          <Link href={"/signup"}>
            {" "}
            <button className="cursor-pointer">Signup</button>
          </Link>
        </div>
      )}
    </nav>
  );
};
