"use client";
import { useState } from "react";

export default function Signup() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [msg, setMsg] = useState("");

    async function submit(e) {
        e.preventDefault();
        const res = await fetch("/api/auth/signup", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });
        const data = await res.json();
        setMsg(data.message || data.error);
    }

    return (
        <div style={{ padding: 40 }}>
            <h2>Signup</h2>
            <form onSubmit={submit}>
                <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
                <br /><br />
                <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
                <br /><br />
                <button>Create account</button>
            </form>
            <p>{msg}</p>
        </div>
    );
}