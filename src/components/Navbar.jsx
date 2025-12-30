import logo from "/logo.png";

const Navbar = () => {
  return (
    <div>
      <nav className="flex items-center justify-start gap-2 px-2 md:px-10 py-4 bg-indigo-500 fixed top-0 w-full shadow-md font-medium text-white text-2xl">
        <a href="/"><img src={logo} alt="logo" className="w-12"/></a>
        
        <ul className="flex items-center justify-between gap-3 md:gap-6">
        <a href="/"><li>TextUtils</li></a>
          {/* <li>Home</li> */}
          {/* <li>About</li> */}
        </ul>
      </nav>
    </div>
  );
};

export default Navbar;
