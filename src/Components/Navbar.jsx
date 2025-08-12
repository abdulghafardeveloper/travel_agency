export default function Navbar() {
  return (
    <nav className="bg-white shadow-md fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-yellow-500">TravelMate</h1>
        <ul className="hidden md:flex space-x-8 font-medium text-gray-700">
          <li className="hover:text-yellow-500 cursor-pointer">Home</li>
          <li className="hover:text-yellow-500 cursor-pointer">Destinations</li>
          <li className="hover:text-yellow-500 cursor-pointer">About</li>
          <li className="hover:text-yellow-500 cursor-pointer">Contact</li>
        </ul>
        <button className="bg-yellow-500 text-white px-5 py-2 rounded-lg hover:bg-yellow-600">
          Book Now
        </button>
      </div>
    </nav>
  );
}
