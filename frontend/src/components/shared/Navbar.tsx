import { cookies } from "next/headers";
import { NavbarClient } from "./NavbarClient";

export const Navbar = async () => {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  //if token is not present the optional chaining make to token value undefined
  return (
    <div className="bg-blue-400">
      <NavbarClient token={!!token} />
    </div>
    //here we want the token to not be undefined so use !! (double not operator)
    //convert string to boolean
  );
};
