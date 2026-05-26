export default function Hero() {
  return (
    <section className="h-screen flex items-center justify-center bg-gradient-to-b from-black to-gray-900 text-center px-6">
      <div>
        <h1 className="text-6xl md:text-7xl font-bold text-white mb-6">
          Hi, I'm Sukhvindar
        </h1>

        <p className="text-gray-400 text-xl max-w-2xl mx-auto">
          Frontend Developer • CSE Student • Programmer
        </p>

        <button className="mt-8 px-8 py-3 bg-white text-black rounded-full font-semibold hover:scale-105 transition">
          View Projects
        </button>
      </div>
    </section>
  );
}