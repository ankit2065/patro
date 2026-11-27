import { NavLink, Link } from "react-router";
import {
  Home,
  CalendarDays,
  Calendar,
  Info,
} from "lucide-react";

const links = [
  { to: "/", label: "Home", icon: Home },
  { to: "/converter", label: "Date Converter", icon: CalendarDays },
  { to: "/patro", label: "Nepali Patro", icon: Calendar },
  { to: "/about", label: "About", icon: Info },
  { to: "/festivals", label: "Festivals", icon: Info},
];

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 h-20  w-full   border-gray-200 bg-[#09231F] ">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between  ">

        <Link to="/" className="flex shrink-0 items-center">
          <img
            src="new.png"
            alt="Nepali Patro"
            className="h-60 w-auto max-w-[280px] object-contain"
          />
        </Link>

        <div className="flex items-center gap-2">
          {links.map((link) => {
            const Icon = link.icon;

            return (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `group flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? "bg-blue-600 text-white shadow-sm shadow-blue"
                      : "text-white hover:bg-blue-50 hover:text-blue-600"
                  }`
                }
              >
                <Icon
                  size={19}
                  strokeWidth={2}
                  className="transition-transform duration-300 group-hover:scale-110"
                />
                <span>{link.label}</span>
              </NavLink>
            );
          })}
        </div>

      </div>
    </nav>
  );
};

export default Navbar;