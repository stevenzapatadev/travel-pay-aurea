import { Package, Plane, DollarSign, Star, Calendar, MapPin } from 'lucide-react';

const mockUserData = {
  name: 'John Doe',
  type: 'both',
  rating: 4.8,
  completedTransactions: 15,
  totalEarnings: 458.90,
  activeRequests: 3,
  upcomingTrips: 2
};

const activeDeliveryRequests = [
  {
    id: 1,
    product: 'iPhone 15 Pro',
    traveler: 'Sarah Johnson',
    from: 'New York',
    to: 'London',
    status: 'accepted',
    departureDate: '2024-03-15',
    reward: 99.90
  },
  {
    id: 2,
    product: 'Nike Air Jordans',
    traveler: 'Miguel Rodriguez',
    from: 'Miami',
    to: 'Barcelona',
    status: 'in_transit',
    departureDate: '2024-03-20',
    reward: 18.00
  }
];

const upcomingTrips = [
  {
    id: 1,
    from: 'Los Angeles',
    to: 'Tokyo',
    date: '2024-04-05',
    requests: 2,
    potentialEarnings: 156.80
  },
  {
    id: 2,
    from: 'San Francisco',
    to: 'London',
    date: '2024-04-18',
    requests: 1,
    potentialEarnings: 89.90
  }
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2" aria-label="Welcome back aria label">Welcome back: {mockUserData.name}!</h1>
          <p className="text-gray-600">Here&apos;s what&apos;s happening with your TravelPay account</p>
        </header>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Earningss</p>
                <p className="text-2xl font-bold text-green-600">${mockUserData.totalEarnings}</p>
              </div>
              <DollarSign className="h-8 w-8 text-green-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Rating</p>
                <div className="flex items-center">
                  <p className="text-2xl font-bold text-gray-900 mr-1">{mockUserData.rating}</p>
                  <Star className="h-5 w-5 text-yellow-400 fill-current" />
                </div>
              </div>
              <Star className="h-8 w-8 text-yellow-400" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Active Requests</p>
                <p className="text-2xl font-bold text-blue-600">{mockUserData.activeRequests}</p>
              </div>
              <Package className="h-8 w-8 text-blue-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Upcoming Trips</p>
                <p className="text-2xl font-bold text-purple-600">{mockUserData.upcomingTrips}</p>
              </div>
              <Plane className="h-8 w-8 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Active Delivery Requestss</h2>
            <div className="space-y-4">
              {activeDeliveryRequests.map((request) => (
                <div key={request.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-gray-900">{request.product}</h3>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      request.status === 'accepted' ? 'bg-yellow-100 text-yellow-800' :
                      request.status === 'in_transit' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {request.status.replace('_', ' ').toUpperCase()}
                    </span>
                  </div>
                  <div className="space-y-1 text-sm text-gray-600">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {request.from} → {request.to}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      Departure: {new Date(request.departureDate).toLocaleDateString()}
                    </div>
                    <div className="flex items-center">
                      <DollarSign className="h-4 w-4 mr-1" />
                      Reward: ${request.reward}
                    </div>
                  </div>
                  <div className="mt-3 flex space-x-2">
                    <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm">
                      View Detailss
                    </button>
                    <button className="flex-1 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                      Message Travelers
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Upcoming Trips</h2>
            <div className="space-y-4">
              {upcomingTrips.map((trip) => (
                <div key={trip.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-gray-900">{trip.from} → {trip.to}</h3>
                    <span className="text-sm text-green-600 font-semibold">
                      +${trip.potentialEarnings}
                    </span>
                  </div>
                  <div className="space-y-1 text-sm text-gray-600 mb-3">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {new Date(trip.date).toLocaleDateString()}
                    </div>
                    <div className="flex items-center">
                      <Package className="h-4 w-4 mr-1" />
                      {trip.requests} delivery request{trip.requests !== 1 ? 's' : ''}
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors text-sm">
                      Manage Trip
                    </button>
                    <button className="flex-1 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                      View Requests
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <button className="flex items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors">
              <div className="text-center">
                <Package className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                <span className="text-sm font-medium text-gray-600">Request Product</span>
              </div>
            </button>
            
            <button className="flex items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors">
              <div className="text-center">
                <Plane className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                <span className="text-sm font-medium text-gray-600">Add Trip</span>
              </div>
            </button>

            <button className="flex items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-colors">
              <div className="text-center">
                <Star className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                <span className="text-sm font-medium text-gray-600">Leave Review</span>
              </div>
            </button>

            <button className="flex items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-yellow-500 hover:bg-yellow-50 transition-colors">
              <div className="text-center">
                <DollarSign className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                <span className="text-sm font-medium text-gray-600">Withdraw Earnings</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
