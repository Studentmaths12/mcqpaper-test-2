import React, { useState } from "react";
import { useAuth } from "../../firebase/auth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { signIn, signInWithGoogle } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await signIn(email, password);
    nav("/");
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={onSubmit}>
        <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
        <input value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" type="password" />
        <button type="submit">Sign in</button>
      </form>
      <button onClick={() => signInWithGoogle()}>Sign in with Google</button>
    </div>
  );
}