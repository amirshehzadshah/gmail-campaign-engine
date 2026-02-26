"use client";

export default function LoginPage() {
  return (
    <div style={{ padding: 40 }}>
      <h1>Login</h1>
      <button
        onClick={() => (window.location.href = "/api/auth/login")}
      >
        Login with Google
      </button>
    </div>
  );
}
