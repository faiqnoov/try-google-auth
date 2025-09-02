import { useAuthState } from "react-firebase-hooks/auth";
import { auth, logout } from "../lib/firebase";

export default function Dashboard() {
  const [user] = useAuthState(auth);
  return (
    <main style={{ padding: 24 }}>
      <h1>Dashboard</h1>
      <p>Hello, {user?.displayName}</p>
      <img src={user?.photoURL || ""} alt="" style={{ width: 40, height: 40, borderRadius: 999 }} />
      <div><button onClick={logout}>Sign out</button></div>
    </main>
  );
}
