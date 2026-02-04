import Link from 'next/link';
import { Plane, Package, Users, DollarSign } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Plane className="h-12 w-12 text-blue-600 mr-3" />
            <h1 className="text-4xl font-bold text-gray-900">TravelPay 2.0</h1>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Connect travelers with space in their luggage to people who need products delivered from abroad 2.0
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center mb-4">
              <Package className="h-8 w-8 text-green-600 mr-3" />
              <h2 className="text-2xl font-semibold text-gray-900">Need a Product?</h2>
            </div>
            <p className="text-gray-600 mb-6">
              Get products from abroad delivered by verified travelers. Pay a small service fee and get your items faster than traditional shipping.
            </p>
            <Link 
              href="/products" 
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors inline-block"
            >
              Browse Products
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center mb-4">
              <DollarSign className="h-8 w-8 text-blue-600 mr-3" />
              <h2 className="text-2xl font-semibold text-gray-900">Traveling Soon?</h2>
            </div>
            <p className="text-gray-600 mb-6">
              Earn money by bringing products in your luggage space. Get rewarded up to 10% of the product value for helping others.
            </p>
            <Link 
              href="/travelers" 
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors inline-block"
            >
              Become a Traveler
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h3 className="text-2xl font-semibold text-gray-900 mb-6 text-center">How It Works</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Package className="h-8 w-8 text-blue-600" />
              </div>
              <h4 className="text-lg font-semibold mb-2">1. Browse Products</h4>
              <p className="text-gray-600">Find products available from popular retailers like Amazon</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-green-600" />
              </div>
              <h4 className="text-lg font-semibold mb-2">2. Match with Travelers</h4>
              <p className="text-gray-600">Connect with verified travelers going to your destination</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <DollarSign className="h-8 w-8 text-purple-600" />
              </div>
              <h4 className="text-lg font-semibold mb-2">3. Pay & Receive</h4>
              <p className="text-gray-600">Secure payment and delivery at your destination</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
