// "use client";

// import { getUserData } from "@/apis/user";
// import { useEffect, useState } from "react";

// export const Postpage = () => {
//   const [userData, setUserData] = useState([]);
//   console.log("userDAta", userData);

//   useEffect(() => {
//     const fetchUserData = async () => {
//       const res = await getUserData(); // ✅ await
//       setUserData(res); // ✅ store data
//     };
//     fetchUserData();
//   }, []);

//   return (
//     <div>
//       {/* {userData.map((user) => (
//         <p key={user.id}>{user.name}</p>
//       ))} */}
//       userData
//     </div>
//   );
// };

"use client";

import { getUserData } from "@/apis/user";
import { useEffect, useState } from "react";

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
}

export const UserData = () => {
  const [userData, setUserData] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      const res = await getUserData(); // ✅ await
      setUserData(res); // ✅ store data
      setLoading(false);
    };

    fetchUserData();
  }, []);

  if (loading) {
    return <p className="p-6 text-lg">Loading users...</p>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Users Table</h1>

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-300 rounded-lg overflow-hidden">
          <thead>
            <tr className="bg-gray-200 text-left">
              <th className="p-3 border">ID</th>
              <th className="p-3 border">Name</th>
              <th className="p-3 border">Username</th>
              <th className="p-3 border">Email</th>
              <th className="p-3 border">Phone</th>
            </tr>
          </thead>

          <tbody>
            {userData.map((user) => (
              <tr key={user.id} className="hover:bg-gray-100 transition">
                <td className="p-3 border">{user.id}</td>
                <td className="p-3 border">{user.name}</td>
                <td className="p-3 border">{user.username}</td>
                <td className="p-3 border">{user.email}</td>
                <td className="p-3 border">{user.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
