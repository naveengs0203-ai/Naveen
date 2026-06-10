function NavBar() {
  return (
    <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-md z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-center gap-8">
        <a className="hover:text-gray-300" href="#design">
          Design
        </a>
        <a className="hover:text-gray-300" href="#camera">
          Câmera
        </a>
        <a className="hover:text-gray-300" href="#cores">
          Cores
        </a>
        <button className=" bg-blue-600 hover:bg-black border-2 border-transparent text-white px-3 py-2 rounded-4xl font-medium transition-all duration-300 hover:shadow-lg shadow-blue-500/50 cursor-pointer hover:border-white">
          Comprar
        </button>
      </div>
    </nav>
  );
}
export default NavBar;
