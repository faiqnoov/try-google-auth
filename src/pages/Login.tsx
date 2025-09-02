import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../lib/firebase";
import { loginWithGoogle } from "../lib/firebase";

export default function Login() {
  const [user] = useAuthState(auth);
  if (user) return <p>Already signed in as {user.displayName}</p>;
  return (
    <main style={{ padding: 24 }}>
      <h1>Login</h1>
      <button onClick={loginWithGoogle}>Continue with Google</button>
    </main>
  );
}
