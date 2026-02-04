import { Plane, MapPin, Calendar, DollarSign, Star, User } from 'lucide-react';

const mockTravelers = [
  {
    id: 1,
    name: 'Sarah Johnson',
    rating: 4.9,
    completedTrips: 25,
    from: 'New York, USA',
    to: 'London, UK',
    departureDate: '2024-03-15',
    availableSpace: '5 kg',
    specialties: ['Electronics', 'Fashion'],
    pricePerKg: 15
  },
  {
    id: 2,
    name: 'Miguel Rodriguez',
    rating: 4.7,
    completedTrips: 18,
    from: 'Miami, USA',
    to: 'Barcelona, Spain',
    departureDate: '2024-03-20',
    availableSpace: '3 kg',
    specialties: ['Beauty Products', 'Books'],
    pricePerKg: 12
  },
  {
    id: 3,
    name: 'Yuki Tanaka',
    rating: 5.0,
    completedTrips: 32,
    from: 'Tokyo, Japan',
    to: 'San Francisco, USA',
    departureDate: '2024-03-25',
    availableSpace: '4 kg',
    specialties: ['Electronics', 'Anime Merchandise'],
    pricePerKg: 18
  },
  {
    id: 3,
    name: 'Steven Zapata',
    rating: 5.0,
    completedTrips: 32,
    from: 'Medellin, Colombia',
    to: 'San Francisco, USA',
    departureDate: '2024-03-25',
    availableSpace: '4 kg',
    specialties: ['Electronics', 'Anime Merchandise'],
    pricePerKg: 18
  }
];

export default function TravelersPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Find Travelers</h1>
          <p className="text-gray-600">Connect with verified travelers who can bring your products</p>
        </header>

        <div className="mb-8 bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Search Travelers</h2>
          <div className="grid md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">From</label>
              <select className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Select origin</option>
                <option>New York, USA</option>
                <option>Miami, USA</option>
                <option>Tokyo, Japan</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">To</label>
              <select className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Select destination</option>
                <option>London, UK</option>
                <option>Barcelona, Spain</option>
                <option>San Francisco, USA</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Departure Date</label>
              <input 
                type="date" 
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex items-end">
              <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                Search
              </button>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
          {mockTravelers.map((traveler) => (
            <div key={traveler.id} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                  <User className="h-6 w-6 text-gray-400" />
                </div>
                <div>
              <div className="translatable-text text-blue-800 text-lg" id="smartling-translate">New Traveler <span className="text-lg font-semibold text-gray-900 notranslate">{traveler.name}</span><span id="test"> Available</span></div>            </div>                 
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-600 ml-1">Rating {traveler.rating}<span className="notranslate">{traveler.name})</span><span> Completed trips: {traveler.completedTrips}</span>
                    </span>
                  </div>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 text-gray-400 mr-2" />
                  <span className="text-sm text-gray-600">
                    {traveler.from} → {traveler.to}
                  </span>
                </div>
                {/* <sl:translate> */}
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                  <span className="text-sm text-gray-600">
                    Departs: {new Date(traveler.departureDate).toLocaleDateString()}
                  </span>
                </div>
                {/* </sl:translate> */}
                <div className="flex items-center">
                  <Plane className="h-4 w-4 text-gray-400 mr-2" />
                  <span className="text-sm text-gray-600">
                    Available space: {traveler.availableSpace}
                  </span>
                </div>
                <div className="flex items-center">
                  <DollarSign className="h-4 w-4 text-gray-400 mr-2" />
                  <span className="text-sm text-gray-600">
                    ${traveler.pricePerKg}/kg service fee
                  </span>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Specializes in:</h4>
                <div className="flex flex-wrap gap-1">
                  {traveler.specialties.map((specialty, index) => (
                    <span 
                      key={index}
                      className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex space-x-2">
                <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                  Contact
                </button>
                <button className="flex-1 border border-blue-600 text-blue-600 py-2 px-4 rounded-lg hover:bg-blue-50 transition-colors">
                  View Profile
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Become a Traveler</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold mb-3">Why Join as a Traveler?</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Earn money while you travel</li>
                <li>• Up to 10% commission on product value</li>
                <li>• Flexible - choose what to carry</li>
                <li>• Build your reputation and earn more</li>
                <li>• Help people get products they need</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3">How It Works:</h3>
              <ol className="space-y-2 text-gray-600">
                <li>1. Register and verify your identity</li>
                <li>2. Post your travel plans</li>
                <li>3. Accept delivery requests</li>
                <li>4. Purchase and pack items</li>
                <li>5. Deliver and get paid</li>
              </ol>
            </div>
          </div>
          <div className="mt-6 text-center">
            <button className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors text-lg font-semibold">
              Start Earning as a Traveler
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
