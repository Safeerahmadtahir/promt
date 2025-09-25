import Header from '@/app/components/header';
import Footer from '@/app/components/footer';
import Button from '@/app/components/button';
import { CartItem } from '@/app/types';

const cartItems: CartItem[] = [
  { id: 1, title: 'Product 1', description: '', price: 49, image: '/product1.jpg', quantity: 2 },
  { id: 2, title: 'Product 2', description: '', price: 79, image: '/2.jpg', quantity: 1 },
  { id: 3, title: 'Product 3', description: '', price: 99, image: '/3.jpg', quantity: 1 },
  { id: 4, title: 'Product 4', description: '', price: 59, image: '/4.jpg', quantity: 1 },
];

const CartPage = () => {
  const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <>
      <Header />
      <main className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-6">Cart</h1>
        {cartItems.map((item) => (
          <div key={item.id} className="flex items-center justify-between mb-4 p-4 border rounded-lg">
            <img src={item.image} alt={item.title} className="h-20 w-20 object-cover rounded-md" />
            <div className="flex-1 ml-4">
              <h2 className="font-semibold">{item.title}</h2>
              <p>${item.price}</p>
            </div>
            <input
              type="number"
              value={item.quantity}
              className="w-16 border rounded p-1 text-center"
              readOnly
            />
          </div>
        ))}
        <div className="mt-6 text-right">
          <p className="text-xl font-bold mb-4">Total: ${total}</p>
          <Button>Checkout</Button>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default CartPage;
