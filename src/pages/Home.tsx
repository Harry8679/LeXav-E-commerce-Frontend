const Home = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 to-blue-700 text-white">

      {/* HEADER */}
      <header className="flex justify-between items-center px-8 py-6 bg-transparent">
        <h1 className="text-3xl font-bold tracking-wide">LeXav Sport</h1>
        <nav className="space-x-6 text-lg">
          <a href="#" className="hover:text-blue-300">Accueil</a>
          <a href="#" className="hover:text-blue-300">Produits</a>
          <a href="#" className="hover:text-blue-300">Contact</a>
          <a href="/connexion" className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold hover:bg-blue-300 transition">
            Se connecter
          </a>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section className="flex flex-col items-center text-center mt-20 px-4">
        <h2 className="text-5xl font-extrabold mb-4 leading-tight">
          Équipe-toi pour dépasser tes limites.
        </h2>
        <p className="text-lg text-blue-200 max-w-xl mb-8">
          Une sélection premium d’équipements sportifs pour la performance,
          le style et le confort. Dépasse-toi chaque jour.
        </p>
        <a
          href="#"
          className="bg-blue-500 hover:bg-blue-400 text-white px-6 py-3 rounded-xl font-bold text-lg shadow-xl"
        >
          Découvrir les nouveautés
        </a>
      </section>

      {/* CATEGORIES */}
      <section className="mt-24 px-8">
        <h3 className="text-3xl font-bold mb-8">Catégories populaires</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          <div className="bg-white text-slate-900 rounded-xl shadow-xl p-6 hover:scale-105 transition">
            <h4 className="text-xl font-bold mb-2">Football</h4>
            <p className="text-slate-600 mb-4">Maillots, crampons, équipements d'entraînement.</p>
            <button className="text-blue-600 font-semibold">Voir produits →</button>
          </div>

          <div className="bg-white text-slate-900 rounded-xl shadow-xl p-6 hover:scale-105 transition">
            <h4 className="text-xl font-bold mb-2">Basketball</h4>
            <p className="text-slate-600 mb-4">Ballons, chaussures, vêtements pro.</p>
            <button className="text-blue-600 font-semibold">Voir produits →</button>
          </div>

          <div className="bg-white text-slate-900 rounded-xl shadow-xl p-6 hover:scale-105 transition">
            <h4 className="text-xl font-bold mb-2">Fitness & Musculation</h4>
            <p className="text-slate-600 mb-4">Tenues, accessoires, matériel complet.</p>
            <button className="text-blue-600 font-semibold">Voir produits →</button>
          </div>

        </div>
      </section>

      {/* PRODUCTS PREVIEW */}
      <section className="mt-24 px-8 pb-20">
        <h3 className="text-3xl font-bold mb-8">Nouveautés</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          <div className="bg-white text-slate-900 rounded-xl shadow-xl p-4 hover:scale-105 transition">
            <div className="h-40 bg-blue-200 rounded-lg mb-4"></div>
            <h4 className="font-bold text-lg">Chaussures Pro Running</h4>
            <p className="text-slate-600 text-sm">Ultra légères • Performance</p>
          </div>

          <div className="bg-white text-slate-900 rounded-xl shadow-xl p-4 hover:scale-105 transition">
            <div className="h-40 bg-blue-200 rounded-lg mb-4"></div>
            <h4 className="font-bold text-lg">Maillot Élite Basketball</h4>
            <p className="text-slate-600 text-sm">Respirant • Confort optimal</p>
          </div>

          <div className="bg-white text-slate-900 rounded-xl shadow-xl p-4 hover:scale-105 transition">
            <div className="h-40 bg-blue-200 rounded-lg mb-4"></div>
            <h4 className="font-bold text-lg">Gants de musculation</h4>
            <p className="text-slate-600 text-sm">Grip supérieur • Anti-transpiration</p>
          </div>

          <div className="bg-white text-slate-900 rounded-xl shadow-xl p-4 hover:scale-105 transition">
            <div className="h-40 bg-blue-200 rounded-lg mb-4"></div>
            <h4 className="font-bold text-lg">Short d'entraînement pro</h4>
            <p className="text-slate-600 text-sm">Flexible • Haute résistance</p>
          </div>

        </div>
      </section>
    </div>
  );
}

export default Home;