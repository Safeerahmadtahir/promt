import Navbar from './navbar';

const Header = () => (
  <header className="bg-white shadow-md">
    <div className="max-w-6xl mx-auto px-4 py-4">
      <h1 className="text-2xl font-bold text-gray-800">MyShop</h1>
      <Navbar />
    </div>
  </header>
);

export default Header;
