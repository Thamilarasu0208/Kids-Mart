
const categories = [
  { name: 'Toys', emoji: '🧸', color: 'bg-pink-100' },
  { name: 'Snacks', emoji: '🍪', color: 'bg-yellow-100' },
  { name: 'Dresses', emoji: '👗', color: 'bg-purple-100' },
  { name: 'Shoes', emoji: '👟', color: 'bg-blue-100' },
  { name: 'Books', emoji: '📚', color: 'bg-green-100' },
  { name: 'School Accessories', emoji: '🎒', color: 'bg-orange-100' },
  { name: 'Educational Toys', emoji: '🧩', color: 'bg-indigo-100' },
];

function Categories() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-extrabold text-gray-800">
          Shop by Category
        </h2>
        <p className="text-gray-500 mt-2">
          Find something special for your little ones!
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-5">
        {categories.map((category) => (
          <div
            key={category.name}
            className={`${category.color} rounded-2xl p-6 text-center hover:shadow-lg hover:-translate-y-1 transition cursor-pointer`}
          >
            <div className="text-5xl mb-4">
              {category.emoji}
            </div>

            <h3 className="font-bold text-gray-700 text-sm">
              {category.name}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;
