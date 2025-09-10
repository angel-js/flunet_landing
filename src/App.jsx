export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-800">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-4 shadow bg-white">
        <h1 className="text-2xl font-bold text-blue-600">Flunet</h1>
        <ul className="flex gap-6 text-gray-600 font-medium">
          <li className="hover:text-blue-600 cursor-pointer">Inicio</li>
          <li className="hover:text-blue-600 cursor-pointer">Servicios</li>
          <li className="hover:text-blue-600 cursor-pointer">Contacto</li>
        </ul>
      </nav>

      {/* Hero Section */}
      <header className="flex flex-col items-center justify-center flex-1 text-center px-6 mt-12">
        <h2 className="text-5xl md:text-6xl font-extrabold text-blue-700 mb-6">
          Automatiza tus flujos con Flunet
        </h2>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mb-8">
          Simplifica procesos, mejora la productividad y lleva la eficiencia de tu negocio al siguiente nivel.
        </p>
        <button className="px-8 py-3 bg-blue-600 text-white rounded-2xl shadow hover:bg-blue-700 transition">
          Comienza ahora
        </button>
      </header>

      {/* Footer */}
      <footer className="bg-white py-4 text-center text-gray-500 text-sm mt-auto">
        © {new Date().getFullYear()} Flunet. Todos los derechos reservados.
      </footer>
    </div>
  );
}
