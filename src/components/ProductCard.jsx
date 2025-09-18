const ProductCard = ({ product }) => {

  // USED AI, Was doing stars in a less efficient way. This just puts the number of filled stars
  const setStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const stars = [];
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<i key={i} className="bx bxs-star text-orange-300"></i>);
    }
    
    if (hasHalfStar) {
      stars.push(<i key="half" className="bx bxs-star-half text-orange-300"></i>);
    }
    
    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<i key={`empty-${i}`} className="bx bx-star text-gray-300"></i>);
    }
    
    return stars;
  };

  return (
    <div className="bg-white rounded-lg border overflow-hidden border-gray-400 
                    flex flex-col hover:border-orange-600 cursor-pointer shadow-sm">
      <div className="h-48 flex items-center justify-center p-4">
        <img src={product.image} alt={product.title} className="max-h-full max-w-full object-contain" />
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
      {/* USED AI, for text clamping */}
        <h3 className="mb-2 line-clamp-2 min-h-[2.5rem]">
          {product.title}
        </h3>
        
        <div className="flex items-center gap-2 mb-2">
          <div className="flex text-[1.5rem]">
            {setStars(product.rating.rate)}
          </div>

          <h6 className="text-md">
            {product.rating.rate}
          </h6>
        </div>
        
        <div className="flex items-center justify-between mt-auto">
          <span className="font-bold text-orange-600">
            ₱{product.price}
          </span>
          <span className="text-md">
            {product.rating.count}+ sold
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;