export default function Hero() {
  return (
    <section
      className="h-screen bg-cover bg-center flex items-center justify-center text-white relative"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      <div className="relative z-10 text-center px-6">
        <h1 className="text-5xl md:text-6xl font-bold mb-4">
          Discover Your Next Adventure
        </h1>
        <p className="max-w-2xl mx-auto mb-6 text-lg">
          From tropical beaches to snowy mountains, we’ve got the perfect trip
          for you.
        </p>
        <button className="bg-yellow-500 px-6 py-3 rounded-lg font-semibold text-lg hover:bg-yellow-600">
          Get Started
        </button>
      </div>
    </section>
  );
}
