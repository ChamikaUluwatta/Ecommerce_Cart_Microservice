import React, { useState, useEffect } from "react";

interface ProductImage {
  id: number;
  url: string;
}

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock_quantity: number;
  category: string;
  images: ProductImage[];
  created_at: string;
  updated_at: string;
};


const Home: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(
          "http://localhost:3000/products"
        );

        if (!response.ok) {
          throw new Error("Network response was not ok");
        }

        const data = await response.json();
        console.log("API Response:", data);
        
        // Handle the response format from the API
        if (data && data.products) {
          setProducts(data.products);
        } else if (Array.isArray(data)) {
          setProducts(data);
        } else {
          throw new Error("Unexpected data format");
        }
        
        setLoading(false);
      } catch (err: any) {
        console.error("Fetch error:", err);
        setError(err.message);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading)
    return (
      <div className="flex items-center justify-center p-10 text-xl font-semibold">
        Loading...
      </div>
    );
  if (error)
    return (
      <div className="flex items-center justify-center p-10 text-red-600">
        Error: {error}
      </div>
    );

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-center">Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            className="p-2 bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
            key={product.id}
          >
            <div className="relative flex justify-center items-center group">
              {product.images && product.images.length > 0 ? (
                <img
                  src={product.images[0].url}
                  alt={product.name}
                  className="w-full h-56 object-scale-down group-hover:blur-sm"
                />
              ) : (
                <div className="w-full h-56 flex items-center justify-center bg-gray-100 text-gray-400">
                  No image available
                </div>
              )}
              <button className="hidden font-sans lg:block absolute py-2.5 px-5 me-2 mb-2 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100 group-hover:opacity-100 opacity-0 transition-opacity duration-1000">
                Add to Cart
              </button>
            </div>
            <div className="p-4">
              <h2 className="text-lg font-semibold mb-1">
                {product.name}
              </h2>
              {product.category && (
                <span className="inline-block bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded mb-2">
                  {product.category}
                </span>
              )}
              <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                {product.description}
              </p>
              <p className="text-lg font-bold text-indigo-600">
                ${product.price.toFixed(2)}
              </p>
              <p className="text-sm text-gray-500">
                In Stock: {product.stock_quantity}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
