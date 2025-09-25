import Link from 'next/link';

const Navbar = () => (
  <nav className="mt-2 flex space-x-4">
    <Link href="/home" className="text-gray-700 hover:text-blue-600">Home</Link>
    <Link href="/products" className="text-gray-700 hover:text-blue-600">Products</Link>
    <Link href="/cart" className="text-gray-700 hover:text-blue-600">Cart</Link>
    <Link href="/about" className="text-gray-700 hover:text-blue-600">About</Link>
    <Link href="/contact" className="text-gray-700 hover:text-blue-600">Contact</Link>
  </nav>
);

export default Navbar;
