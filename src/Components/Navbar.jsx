import { NavLink } from "react-router-dom";

 function Navbar() {
  return (
    <nav className="flex justify-between items-center p-4 px-10 bg-gray-800 text-white">
      <h1 className="text-2xl font-bold">Pioneers</h1>
      <div className="space-x-6">
        <NavLink  to="/"
        className={({ isActive }) =>isActive ? "text-blue-400 font-semibold" : "hover:text-gray-300 font-semibold"}
        >
        
        Company</NavLink>
        <NavLink to="/products"
        className={({ isActive }) =>isActive ? "text-blue-400 font-semibold" : "hover:text-gray-300 font-semibold"}
        >
        Products</NavLink>
        <NavLink to="/team"
        className={({ isActive }) =>isActive ? "text-blue-400 font-semibold" : "hover:text-gray-300 font-semibold"}
        >
        Team</NavLink>
      </div>
    </nav>
  );
}
export default Navbar;
