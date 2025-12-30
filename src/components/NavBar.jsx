import { Menu, X } from "lucide-react";
import Link from "./Link";
import { useState } from "react";

const navData = [
  {
    id: 1,
    name: "Home",
    path_url: "/",
  },
  {
    id: 2,
    name: "Profile",
    path_url: "/user/profile",
  },
  {
    id: 3,
    name: "Messages",
    path_url: "/inbox",
  },
  {
    id: 4,
    name: "Settings",
    path_url: "/settings",
  },
  {
    id: 5,
    name: "Logout",
    path_url: "/auth/logout",
  },
];
const NavBar = () => {
  const [open, setOpen] = useState(false);
  const links = navData.map((route) => (
    <Link key={route.id} route={route}></Link>
  ));
  return (
    <nav className="bg-cyan-900 p-4 flex md:justify-center ">
      <span className="flex cursor-pointer" onClick={() => setOpen(!open)}>
        {open ? (
          <X className="md:hidden"></X>
        ) : (
          <Menu className="md:hidden"> </Menu>
        )}
        <ul
          className={`absolute duration-500 bg-emerald-300 text-black md:hidden
            ${open ? "top-10" : " -top-40"}
            `}
        >
          {links}
        </ul>
      </span>
      <ul className="md:flex justify-center hidden gap-4">{links}</ul>
    </nav>
  );
};

export default NavBar;
