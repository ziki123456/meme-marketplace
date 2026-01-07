import { Link } from "react-router-dom";

export default function NotFound() {
    return (
        <div>
            <h1 className="text-2xl font-semibold">404</h1>
            <div className="mt-2 text-zinc-400">Stránka neexistuje.</div>
            <Link className="mt-4 inline-block hover:underline" to="/dashboard">
                Zpět na dashboard
            </Link>
        </div>
    );
}
