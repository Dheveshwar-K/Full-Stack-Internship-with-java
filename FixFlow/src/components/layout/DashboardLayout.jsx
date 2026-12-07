import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import UserDetails from "./UserDetails";
import UserForm from "./UserForm";

export default function DashboardLayout({ children }) {
  const [users, setUsers] = useState([]);

  const addUser = (user) => {
    setUsers((currentUsers) => [...currentUsers, user]);
  };

  useEffect(() => {
    document.title = `User count ${users.length}`;
  }, [users.length]);

  return (
    <div className="min-w-0 flex-1">
      <Navbar />
      <main className="space-y-8 p-5">
        {children}
        <section className="rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-xl font-semibold">Add student</h2>
          <UserForm addOn={addUser} />
          <p className="mt-4">Users count: {users.length}</p>
          <div className="mt-4 space-y-3">
            {users.map((user, index) => (
              <UserDetails key={`${user.email}-${index}`} {...user} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
