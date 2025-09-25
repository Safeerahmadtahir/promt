import { Product } from '@/app/types';
import Link from 'next/link';
import Button from './button';

interface Props {
  product: Product;
}

const ProductCard = ({ product }: Props) => (
  <div className="border rounded-lg shadow p-4 flex flex-col">
    <img src={product.image} alt={product.title} className="h-48 w-full object-cover rounded-md mb-4" />
    <h2 className="font-semibold text-lg mb-2">{product.title}</h2>
    <p className="text-gray-500 mb-2">${product.price}</p>
    <Link href={`/product/${product.id}`}>
      <Button>View Details</Button>
    </Link>
  </div>
);

export default ProductCard;
