import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const [errors, setErrors] = useState({ username: "", password: "" });

    const validate = () => {
        const e = { username: "", password: "" };

        if (username.trim().length < 3) e.username = "Username min. 3 znaky";
        if (password.trim().length < 5) e.password = "Password min. 5 znaků";

        setErrors(e);
        return !e.username && !e.password;
    };

    const onSubmit = (ev) => {
        ev.preventDefault();
        if (!validate()) return;

        localStorage.setItem(
            "user",
            JSON.stringify({ username: username.trim(), loggedIn: true })
        );

        navigate("/dashboard");
    };

    return (
        <div className="min-h-screen bg-zinc-950 text-zinc-100 flex items-center justify-center p-4">
            <form
                onSubmit={onSubmit}
                className="w-full max-w-sm rounded border border-zinc-800 bg-zinc-900 p-4"
            >
                <h1 className="text-xl font-semibold">Login</h1>
                <p className="text-sm text-zinc-400 mt-1">
                    Přihlas se do Meme Admin Panelu
                </p>

                <div className="mt-4">
                    <label className="text-sm text-zinc-300">Username</label>
                    <input
                        className="mt-1 w-full rounded bg-zinc-950 border border-zinc-800 px-3 py-2 outline-none focus:border-zinc-600"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="např. pepa"
                    />
                    {errors.username && (
                        <div className="mt-1 text-sm text-red-400">{errors.username}</div>
                    )}
                </div>

                <div className="mt-3">
                    <label className="text-sm text-zinc-300">Password</label>
                    <input
                        type="password"
                        className="mt-1 w-full rounded bg-zinc-950 border border-zinc-800 px-3 py-2 outline-none focus:border-zinc-600"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="min 5 znaků"
                    />
                    {errors.password && (
                        <div className="mt-1 text-sm text-red-400">{errors.password}</div>
                    )}
                </div>

                <button
                    type="submit"
                    className="mt-4 w-full rounded bg-zinc-100 px-3 py-2 text-zinc-950 font-medium hover:bg-white"
                >
                    Přihlásit se
                </button>
            </form>
        </div>
    );
}
