import { Package, Star, MapPin, Filter, Search } from 'lucide-react';
import { popularProducts } from '@/data/mockData';

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Available Products</h1>
          <p className="text-gray-600">Popular items that travelers can bring from abroad</p>
        </header>

        <div className="mb-6 bg-white rounded-lg shadow-sm p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search products..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option aria-label="testing aria-label">All Categories</option>
              <option aria-label="testing aria-label do not translate" className="notranslate-aria-label">Electronics</option>
              <option>Fashion</option>
              <option>Gaming</option>
              <option>Home & Garden</option>
            </select>
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>All Origins</option>
              <option>USA</option>
              <option>Japan</option>
              <option>UK</option>
              <option>Canada</option>
            </select>
            <button className="flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {popularProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-48 bg-gray-200 flex items-center justify-center">
                <Package className="h-16 w-16 text-gray-400" />
              </div>
              
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">
                    {product.name}
                  </h3>
                  <span className="text-lg font-bold text-green-600">
                    ${product.price}
                  </span>
                </div>
                
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {product.description}
                </p>
                
                <div className="flex items-center mb-3">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-600 ml-1">
                      {product.rating}
                    </span>
                  </div>
                  <div className="flex items-center ml-4">
                    <MapPin className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-600 ml-1">
                      {product.origin}
                    </span>
                  </div>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Weight:</span>
                    <span className="text-gray-900">{product.weight}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Traveler reward:</span>
                    <span className="text-green-600 font-semibold">${product.reward}</span>
                  </div>
                </div>
                
                <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                  Request Delivery
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">How Product Delivery Works</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">For Customers:</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Browse available products from trusted retailers</li>
                <li>• Request delivery through our platform</li>
                <li>• Pay product cost + small service fee</li>
                <li>• Get matched with verified travelers</li>
                <li>• Receive your product at destination</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">For Travelers:</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Earn up to 10% of product value</li>
                <li>• Purchase products during your trip</li>
                <li>• Deliver to customers at destination</li>
                <li>• Get reimbursed + reward payment</li>
                <li>• Build your traveler reputation</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}