const Product = ({ title, thumbnail, price, rating, description }) => {
  return (
    <div className="max-w-sm rounded-xl overflow-hidden bg-white border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col">
      {/* Product Image */}
      <div className="relative h-56 w-full bg-gray-100 overflow-hidden">
        <img
          src={thumbnail}
          alt={title}
          className="h-full w-full object-cover object-center hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Product Details */}
      <div className="p-5 flex flex-col flex-grow">
        {/* Title & Rating */}
        <div className="flex justify-between items-start gap-2 mb-2">
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">
            {title}
          </h3>
          <span className="flex items-center gap-1 bg-amber-50 text-amber-700 text-xs font-medium px-2 py-1 rounded-full shrink-0">
            ★ {rating}
          </span>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-600 line-clamp-2 mb-4 flex-grow">
          {description}
        </p>

        {/* Price & Action */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100 mt-auto">
          <span className="text-xl font-bold text-gray-900">${price}</span>
          <button className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors duration-200 cursor-pointer">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default Product;
