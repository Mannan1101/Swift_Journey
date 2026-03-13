import Head from 'next/head';
import Link from 'next/link';

const RoutesPage = () => {
  // All available routes
  const routes = [
    { id: 1, from: 'Karachi', to: 'Lahore', duration: '18h', fare: 'PKR 2,500' },
    { id: 2, from: 'Karachi', to: 'Larkana', duration: '9h', fare: 'PKR 1,200' },
    { id: 3, from: 'Karachi', to: 'Islamabad', duration: '16h', fare: 'PKR 2,200' },
    { id: 4, from: 'Karachi', to: 'Faisalabad', duration: '17h', fare: 'PKR 2,000' },
    { id: 5, from: 'Karachi', to: 'Quetta', duration: '14h', fare: 'PKR 1,800' },
    { id: 6, from: 'Karachi', to: 'Peshawar', duration: '20h', fare: 'PKR 2,800' },
    { id: 7, from: 'Karachi', to: 'Multan', duration: '12h', fare: 'PKR 1,600' },
    { id: 8, from: 'Karachi', to: 'Gwadar', duration: '15h', fare: 'PKR 1,900' },
    { id: 9, from: 'Karachi', to: 'Hyderabad', duration: '2h', fare: 'PKR 400' },
    { id: 10, from: 'Karachi', to: 'Murree', duration: '22h', fare: 'PKR 3,000' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <Head>
        <title>All Routes | Karachi Bus Terminal</title>
        <meta name="description" content="View all available bus routes from Karachi" />
      </Head>
      
      <div className="container mx-auto px-4 max-w-6xl">
        <h1 className="text-3xl font-bold text-center mb-8 text-blue-800">Available Routes</h1>
        
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Route</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Duration</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fare</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {routes.map((route) => (
                <tr key={route.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{route.from} → {route.to}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500">{route.duration}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500">{route.fare}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <Link 
                      href={`/booking?from=${route.from}&to=${route.to}`}
                      className="text-blue-600 hover:text-blue-900 font-medium"
                    >
                      Book Now
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="mt-12 bg-blue-50 p-6 rounded-lg">
          <h2 className="text-2xl font-bold mb-4 text-center">Why Choose Our Services?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Reliable Service</h3>
              <p className="text-gray-600">On-time departures and arrivals with experienced drivers</p>
            </div>
            <div className="text-center p-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Comfortable Journey</h3>
              <p className="text-gray-600">Spacious seating and air-conditioned buses for your comfort</p>
            </div>
            <div className="text-center p-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Safe Travel</h3>
              <p className="text-gray-600">Well-maintained buses with safety protocols</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoutesPage;