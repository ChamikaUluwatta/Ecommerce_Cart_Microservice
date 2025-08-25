import React, { useState, useEffect } from "react";

interface ProductVariant {
  node: {
    price: {
      amount: string;
      currencyCode: string;
    };
  };
}

interface Product {
  node: {
    id: string;
    title: string;
    description: string;
    featuredImage: {
      id: string;
      url: string;
    };
    variants: {
      edges: ProductVariant[];
    };
  };
}

const Home: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(
          "https://mock.shop/api?query={products(first:%2020){edges%20{node%20{id%20title%20description%20featuredImage%20{id%20url}%20variants(first:%203){edges%20{node%20{price%20{amount%20currencyCode}}}}}}}}"
        );

        if (!response.ok) {
          throw new Error("Network response was not ok");
        }

        const data = await response.json();
        setProducts(data.data.products.edges);
        setLoading(false);
      } catch (err: any) {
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
            key={product.node.id}
          >
            <div className="relative flex justify-center items-center group">
              {product.node.featuredImage && (
                <img
                  src={product.node.featuredImage.url}
                  alt={product.node.title}
                  className="w-full h-56 object-scale-down group-hover:blur-sm"
                />
              )}
              <button className="hidden font-sans lg:block absolute py-2.5 px-5 me-2 mb-2 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100 group-hover:opacity-100 opacity-0 transition-opacity duration-1000">
                Add to Cart
              </button>
            </div>
            <div className="p-4">
              <h2 className="text-lg font-semibold mb-2">
                {product.node.title}
              </h2>
              <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                {product.node.description}
              </p>
              {product.node.variants.edges.length > 0 && (
                <p className="text-lg font-bold text-indigo-600">
                  {product.node.variants.edges[0].node.price.amount}{" "}
                  {product.node.variants.edges[0].node.price.currencyCode}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
