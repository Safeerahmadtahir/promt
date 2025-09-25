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

const ProductsPage = () => (
  <>
    <Header />
    <main className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6">Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
    <Footer />
  </>
);

export default ProductsPage;
