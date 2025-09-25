import Header from '@/app/components/header';
import Footer from '@/app/components/footer';
import ProductCard from '@/app/components/productcart';
import { Product } from '@/app/types';

const products: Product[] = [
  { id: 1, title: 'Product 1', description: 'Best product', price: 49, image: '/1.jpg' },
  { id: 2, title: 'Product 2', description: 'Amazing product', price: 79, image: '/2.jpg' },
  { id: 3, title: 'Product 3', description: 'Quality product', price: 99, image: '/3.jpg' },
  { id: 4, title: 'Product 4', description: 'Another product', price: 59, image: '/4.jpg' },
];

const HomePage = () => (
  <>
    <Header />
    <main className="max-w-6xl mx-auto px-4 py-12">
      <section className="text-center mb-12">
        <img src="/e.jpg" alt="Hero image" className="w-full h-120 object-cover mb-4 rounded-lg" />
        <h1 className="text-4xl font-bold mb-4">Welcome to MyShop</h1>
        <p className="text-gray-600 mb-6">Your one-stop shop for amazing products!</p>
        <a href="/product" className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition">
          Shop Now
        </a>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-6">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
    <Footer />
  </>
);

export default HomePage;
