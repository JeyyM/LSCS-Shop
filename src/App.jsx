import { useEffect, useState } from "react";
import "./App.css"
import "boxicons/css/boxicons.min.css";
import CategoryButton from "./components/CategoryButton";
import RatingButton from "./components/RatingButton";
import ProductCard from "./components/ProductCard";

function App() {
  // Product data and loading states
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Category states
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categoriesError, setCategoriesError] = useState(null);
  const [activeCategory, setActiveCategory] = useState("");
  const [categories, setCategories] = useState([]);
  
  // Filter states
  const [activeRating, setActiveRating] = useState(null);
  const [activeSort, setActiveSort] = useState("");
  const [priceSort, setPriceSort] = useState("Low to High");
  
  // Search states (input vs applied)
  const [searchText, setSearchText] = useState("");
  const [appliedSearchText, setAppliedSearch] = useState("");

  // Price range states (input vs applied)
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [appliedMin, setAppliedMin] = useState("");
  const [appliedMax, setAppliedMax] = useState("");

  // USED AI, forgot how to use APIs, so I asked for help and as a refresh for try, catch, finally
  // Fetch products and categories on component mount
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // Reset loading and error states
        setLoading(true);
        setCategoriesLoading(true);
        setError(null);
        setCategoriesError(null);
        
        const res = await fetch("https://fakestoreapi.com/products");
        
        if (!res.ok) {
          throw new Error("Failed to fetch products");
        }
        
        const data = await res.json();
        setProducts(data);

        // Extract unique categories from products
        const uniqueCategories = [...new Set(data.map(product => product.category))];
        setCategories([...uniqueCategories]);
        setCategoriesLoading(false);
      } catch (err) {
        // Set error messages for both products and categories
        setError("Failed to retrieve data. Please refresh the page or try again later.");
        setCategoriesError("Failed to load categories.");
      } finally {
        setLoading(false);
        setCategoriesLoading(false);
      }
    };
    fetchProducts();
  }, []);

  console.log(products)

  // Clear all filters and reset to default
  const clearAllFilters = () => {
    setActiveCategory("");
    setActiveRating(null);
    setMinPrice("");
    setMaxPrice("");
    setAppliedMin("");
    setAppliedMax("");
    setSearchText("");
    setAppliedSearch("");
    setActiveSort("");
    setPriceSort("Low to High");
  };

  // Apply price range
  const applyPrice = () => {
    setAppliedMin(minPrice);
    setAppliedMax(maxPrice);
  };

  // Apply search filter
  const applySearch = () => {
    setAppliedSearch(searchText);
  };

  // Filter and sort products based on active filters
  const processFilters = () => {
    let filtered = [...products];

    if (appliedSearchText.trim() !== "") {
        filtered = filtered.filter(product => 
        product.title.toLowerCase().includes(appliedSearchText.toLowerCase())
        );
    }

    if (activeCategory) {
      filtered = filtered.filter(product => product.category === activeCategory);
    }

    if (appliedMin !== "") {
      filtered = filtered.filter(product => product.price >= parseFloat(appliedMin));
    }
    if (appliedMax !== "") {
      filtered = filtered.filter(product => product.price <= parseFloat(appliedMax));
    }

    if (activeRating) {
      filtered = filtered.filter(product => product.rating.rate >= activeRating);
    }

    // Sorting
    if (activeSort === "rating") {
      filtered.sort((a, b) => b.rating.rate - a.rating.rate);
    } else if (activeSort === "topSelling") {
      filtered.sort((a, b) => b.rating.count - a.rating.count);
    } else if (priceSort === "Low to High") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (priceSort === "High to Low") {
      filtered.sort((a, b) => b.price - a.price);
    }

    return filtered;
  };

  const filteredProducts = processFilters();

  return (
    <div className="w-full">
      {/* Navbar */}
      <div className="bg-gradient-to-b from-orange-700 to-orange-500 
                      w-full flex justify-center p-10">
        <div className="flex w-[80%] items-center justify-between">
          <a href="/" className="flex gap-2 items-center text-white">
            <img src="/shopee.png" className="w-[5rem] h-[5rem]" />
            <h2 className="text-[3rem]">Shopee</h2>
          </a>
          
          <div className="flex h-[5rem] bg-white p-2 px-3 rounded-md w-[70%]">
            <input 
              className="w-full drop-shadow-md" 
              placeholder="Search"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && applySearch()}
            />
            <button 
              className="flex items-center justify-center bg-orange-600 
                         text-white py-3 px-8 rounded-md"
              onClick={applySearch}
            >
              <i className="text-[2rem] bx bx-search"></i>
            </button>
          </div>
          
          <button className="text-white p-2 rounded-md">
            <i className="text-[4rem] bx bx-cart"></i>
          </button>
        </div>
      </div>

      <div className="flex gap-5 w-full py-5 px-[10%] my-[3rem] overflow-hidden">
        {/* Sidebar */}
        <div className="bg-white rounded-md flex flex-col p-5 gap-3 w-[25rem] flex-shrink-0 drop-shadow-md">
          <button
            className="flex items-center gap-5 font-bold"
            onClick={() => setActiveCategory("")}>
            <i className="text-[2rem] bx bx-category"></i>
            All Categories
          </button>

          <hr className="border-gray-400 my-2"></hr>

          {/* USED AI, used it to put the loading state and spinner */}
          {categoriesLoading ? (
            <div className="flex justify-center py-4">
              <h3>Loading categories...</h3>
            </div>
          ) : categoriesError ? (
            <div className="text-red-500 p-3 bg-red-50 rounded">
              {categoriesError}
            </div>
          ) : (
            categories.map(category => (
              <CategoryButton
                key={category}
                category={category}
                active={activeCategory === category}
                onClick={setActiveCategory}
              />
            ))
          )}

          <hr className="border-gray-400 my-2"></hr>

          <div className="mt-4">
            <h3 className="font-bold mb-3">Price Range</h3>
            <div className="flex gap-2 mb-3">
              <input
                type="number"
                placeholder="₱ MIN"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="text-[1.5rem] w-full p-2 border border-2 
                           border-gray-400 rounded text-sm"
              />
              <span className="flex items-center text-gray-400">—</span>
              <input
                type="number"
                placeholder="₱ MAX"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="text-[1.5rem] w-full p-2 border border-2 
                           border-gray-400 rounded text-sm"
              />
            </div>
            <button 
              className="w-full bg-orange-600 text-white py-2 rounded
                         hover:bg-orange-700 my-2 transition-all duration-300 ease-in-out"
              onClick={applyPrice}
            >
              APPLY
            </button>
          </div>

          <hr className="border-gray-400 my-2"></hr>

          <div>
            <h3 className="font-bold mb-3">Rating</h3>
            <div className="flex flex-col gap-2">
              {[5, 4, 3, 2, 1].map(rating => (
                <RatingButton
                  key={rating}
                  starCount={rating}
                  active={activeRating === rating}
                  onClick={setActiveRating}
                />
              ))}
            </div>
          </div>

          <hr className="border-gray-400 my-2"></hr>

          <button 
            className="w-full bg-orange-600 text-white py-2 rounded
                       hover:bg-orange-700 my-2 transition-all duration-300 ease-in-out"
            onClick={clearAllFilters}
          >
            CLEAR ALL
          </button>
        </div>

        {/* Main products */}
        <div className="flex flex-col gap-5 flex-1 min-w-0 px-10 py-5">
          <div className="flex gap-5 items-center">
            <h2>Sort By</h2>

            <button 
              className={`flex items-center justify-center py-3 px-8 rounded-md transition-all duration-300 ease-in-out ${
                activeSort === "rating" 
                  ? "bg-orange-600 text-white" 
                  : "bg-white border border-gray-400 hover:border-orange-400"
              }`}
              onClick={() => setActiveSort(activeSort === "rating" ? "" : "rating")}
            >
              Rating
            </button>

            <button 
              className={`flex items-center justify-center py-3 px-8 rounded-md transition-all duration-300 ease-in-out ${
                          activeSort === "topSelling" 
                        ? "bg-orange-600 text-white" 
                        : "bg-white border border-gray-400 hover:border-orange-400"
              }`}
              onClick={() => setActiveSort(activeSort === "topSelling" ? "" : "topSelling")}
            >
              Top Selling
            </button>

            <select 
              className="bg-white border border-gray-400 py-3 px-8 rounded-md min-w-[150px]"
              value={priceSort}
              onChange={(e) => setPriceSort(e.target.value)}
            >
              <option value="Low to High">Price: Low to High</option>
              <option value="High to Low">Price: High to Low</option>
            </select>
          </div>

          <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 min-h-[400px]">
            {loading ? (
              <div className="col-span-full flex flex-col justify-center items-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mb-4"></div>
                <h1>Loading products...</h1>
              </div>
            ) : error ? (
              <div className="col-span-full flex justify-center items-center py-20">
                <div className="text-center bg-red-50 p-8 rounded-lg border border-red-200">
                  <i className="bx bx-error text-7xl text-red-500 mb-4"></i>
                  <div className="text-red-600 font-bold mb-2">Oops! Something went wrong</div>
                  <div className="text-red-500 mb-4">{error}</div>
                </div>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="col-span-full flex justify-center items-center py-20">
                <div className="text-center">
                  <i className="bx bx-search text-6xl mb-4"></i>
                  <div className="mb-2">No products found</div>
                  <div className="">Try adjusting your filters or search terms</div>
                </div>
              </div>
            ) : (
              filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App
