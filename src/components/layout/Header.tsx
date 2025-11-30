const Header = () => {
  return (
    <header className="flex justify-between items-center px-8 py-6">
      <h1 className="text-3xl font-bold tracking-wide">LeXav Sport</h1>

      <nav className="space-x-6 text-lg">
        <a href="/" className="hover:text-blue-300">Accueil</a>
        <a href="/produits" className="hover:text-blue-300">Produits</a>
        <a href="/contact" className="hover:text-blue-300">Contact</a>

        <a
          href="/connexion"
          className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold hover:bg-blue-300 transition"
        >
          Se connecter
        </a>
      </nav>
    </header>
  );
};

export default Header;