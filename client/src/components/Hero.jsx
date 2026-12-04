
function Hero() {
  return (
    <section className="bg-gradient-to-r from-pink-100 via-yellow-50 to-purple-100 py-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        {/* Hero Text */}
        <div>
          <span className="bg-pink-200 text-pink-700 px-4 py-2 rounded-full text-sm font-semibold">
            Welcome to Kids-Mart
          </span>

          <h1 className="text-5xl font-extrabold text-gray-800 mt-6 leading-tight">
            Little Dreams,
            <span className="text-pink-500"> Big Happiness!</span>
          </h1>

          <p className="text-gray-600 mt-5 text-lg">
            Discover amazing toys, books, dresses and educational products
            for your little ones.
          </p>

          <button className="mt-8 bg-pink-500 text-white px-8 py-3 rounded-full font-bold hover:bg-pink-600 transition">
            Shop Now →
          </button>
        </div>

        {/* Hero Image */}
        <div className="flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1599623560574-39d485900c95?w=700"
            alt="Colorful toys for children"
            className="rounded-3xl shadow-xl w-full max-w-md h-80 object-cover"
          />
        </div>

      </div>
    </section>
  );
}

export default Hero;
