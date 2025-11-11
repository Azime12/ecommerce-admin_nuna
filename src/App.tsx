import { useEffect, useState } from 'react';
import { api } from './lib/api';
import type { Product } from './types';

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const testAPI = async () => {
      try {
        setLoading(true);
        
        console.log('Testing API: Getting products...');
        const productsData = await api.products.getAll();
        setProducts(productsData);
        console.log('Products loaded:', productsData.length);
        
        console.log('Testing API: Login...');
        try {
          const authData = await api.auth.login('johnd', 'm38rmF$');
          console.log('Login successful:', authData);
        } catch (loginError) {
          console.log('Login test failed:', loginError);
        }
        
        console.log('Testing API: Get single product...');
        const singleProduct = await api.products.getById(1);
        console.log('Single product:', singleProduct.title);
        
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
        console.error('API test failed:', err);
      } finally {
        setLoading(false);
      }
    };

    testAPI();
  }, []);

  const testCreateProduct = async () => {
    try {
      console.log('Testing product creation...');
      const newProduct = await api.products.create({
        title: 'Test Product ' + Date.now(),
        price: 29.99,
        description: 'Test product from admin',
        category: 'electronics',
        image: 'https://via.placeholder.com/300x300/007bff/ffffff?text=Test+Product'
      });
      console.log('Product created:', newProduct);
      alert(`Product "${newProduct.title}" created!`);
    } catch (err) {
      console.error('Failed to create product:', err);
      alert('Failed to create product.');
    }
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-600">Loading...</h2>
          <p className="text-gray-500">Testing API connections...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          <h2 className="font-bold">API Error</h2>
          <p>{error}</p>
          <p className="text-sm mt-2">Check console and internet connection.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-blue-600 bg-blue-100 p-4 rounded-lg mb-6">
        🎉 Admin Portal - API Test Successful!
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
          <h2 className="font-bold text-lg">✅ API Working</h2>
          <p>Fake Store API connected successfully.</p>
        </div>
        
        <div className="bg-white border border-gray-200 px-4 py-3 rounded shadow-sm">
          <h2 className="font-bold text-lg">📊 Products Loaded</h2>
          <p>{products.length} products</p>
        </div>
      </div>

      <button 
        onClick={testCreateProduct}
        className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 font-semibold shadow-md"
      >
        Test Create Product
      </button>

      <div className="mt-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Sample Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.slice(0, 6).map(product => (
            <div key={product.id} className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
              <img 
                src={product.image} 
                alt={product.title}
                className="w-full h-48 object-cover rounded mb-3"
              />
              <h3 className="font-semibold text-gray-800">{product.title}</h3>
              <p className="text-green-600 font-bold">${product.price}</p>
              <p className="text-gray-600 text-sm">{product.category}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;