"use server";
import axios from "axios";
import { api } from "@/lib/api";
// import { parseSetCookie } from "set-cookie-parser";
// import setCookieParser from "set-cookie-parser";
import { cookies } from "next/headers";

export const login = async (logindata: object) => {
  try {
    const res = await api.post("/auth/login", logindata);
    const data = await res.data;
    console.log(data);
    const cookieStore = await cookies();

    cookieStore.set("token", data.token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      path: "/",
    });
    //     const cookiesStore = await cookies();
    //     const cookiesData = setCookieParser(res.headers["set-cookie"]);
    //     console.log("cookie in login", res.headers["set-cookie"]);

    return data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      console.log("error: ", error.response?.data?.message);
    } else {
      console.log("Unknown error", error);
    }
  }
};

export const signup = async (signupdata: object) => {
  try {
    const res = await api.post("/auth/signup", signupdata);
    const data = await res.data;
    return data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      console.log("error: ", error.response?.data?.message);
    } else {
      console.log("Unknown error", error);
    }
  }
};

export const logout = async () => {
  try {
    const res = await api.post("/auth/logout");
    const cookieStore = await cookies();

    cookieStore.delete("token");
    console.log(res.data);
    return res.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      console.log("error: ", error.response?.data?.message);
    } else {
      console.log("Unknown error", error);
    }
  }
};
