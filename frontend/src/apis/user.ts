"use server";

export const getUserData = async () => {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users", {
      cache: "no-store", // always fresh
    });

    const data = await res.json();
    console.log("userDAta", data);

    if (!res.ok) throw new Error("Failed to fetch article");

    return data;
  } catch (error) {
    console.log(error);
  }
};
