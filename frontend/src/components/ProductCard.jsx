import { ShoppingBag } from 'lucide-react';

const ProductCard = ({ product, onAddToCart, loading }) => {
  return (
    <div className="card group">
      <div className="relative h-48 sm:h-56 overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          loading="lazy"
        />
        
        {product.stock < 10 && (
          <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            Only {product.stock} left!
          </div>
        )}
        
        <div className="absolute top-2 left-2 bg-orange-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
          {product.category}
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-bold text-lg text-gray-800 mb-2 line-clamp-1">
          {product.name}
        </h3>
        
        <p className="text-sm text-gray-600 mb-4 line-clamp-2 h-10">
          {product.description}
        </p>

        <div className="flex justify-between items-center">
          <div>
            <span className="text-2xl font-bold text-orange-600">
              ${product.price.toFixed(2)}
            </span>
            {product.stock > 0 && (
              <p className="text-xs text-gray-500 mt-1">
                {product.stock} in stock
              </p>
            )}
          </div>
          
          <button
            onClick={() => onAddToCart(product.id)}
            disabled={loading || product.stock === 0}
            className="btn-primary flex items-center gap-2 text-sm px-4 py-2"
          >
            <ShoppingBag size={16} />
            <span className="hidden sm:inline">Add</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;