import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="border-b border-slate-200 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        <NavLink to="/" className="flex items-center">
          <img
            alt="MongoDB"
            className="h-10 w-auto"
            src="https://d3cy9zhslanhfa.cloudfront.net/media/3800C044-6298-4575-A05D5C6B7623EE37/4B45D0EC-3482-4759-82DA37D8EA07D229/webimage-8A27671A-8A53-45DC-89D7BF8537F15A0D.png"
          />
          <span className="text-2xl font-semibold tracking-tight text-slate-900">MongoDB</span>
        </NavLink>

        <NavLink
          className="inline-flex items-center rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50"
          to="/create"
        >
          Create Employee
        </NavLink>
      </div>
    </nav>
  );
}