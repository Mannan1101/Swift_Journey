import Head from 'next/head';
import Link from 'next/link';

// Define route types
type Route = {
  id: number;
  from: string;
  to: string;
  duration: string;
  fare: string;
};

const Home = () => {
  // Popular routes data
  const popularRoutes: Route[] = [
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
    <div className="min-h-screen flex flex-col">
      <Head>
        <title>Karachi Bus Terminal - Travel Safely Across Pakistan</title>
        <meta name="description" content="Book bus tickets to various cities across Pakistan" />
      </Head>

      {/* Header Image Section */}
      <section className="relative">
        <div className="h-96 overflow-hidden">
          <img
            src="/images/pak.jfif"
            alt="Pakistan Landscape"
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent h-32"></div>
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-center text-yellow-200">
          <h1 className="text-4xl md:text-6xl font-bold">Travel Safely Across Pakistan</h1>
          <p className="text-xl mt-2">Book your bus tickets online and explore the beautiful cities of Pakistan</p>
          <Link href="/booking" className="mt-4 inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full text-lg transition duration-300 transform hover:scale-105">
            Book Your Ticket Now
          </Link>
        </div>
      </section>

      {/* Popular Routes Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Popular Routes</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {popularRoutes.map((route) => (
              <div key={route.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="h-40 bg-gray-200 flex items-center justify-center">
                  <img
                    src={(() => {
                      // Map route IDs to available image files
                      switch (route.id) {
                        case 1: return '/images/bus1.webp';
                        case 2: return '/images/bus2.jpg';
                        case 3: return '/images/bus3.jfif';
                        case 4: return '/images/bus5.jpg'; // Using bus5 for route 4 since bus4 doesn't exist
                        case 5: return '/images/bus5.jpg';
                        case 6: return '/images/bus6.avif';
                        case 7: return '/images/bus7.jfif';
                        case 8: return '/images/bus8.jfif';
                        case 9: return '/images/bus9.jfif';
                        case 10: return '/images/bus10.jfif';
                        default: return '/images/bus1.webp';
                      }
                    })()}
                    alt={`${route.from} to ${route.to}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = '/images/bus1.webp'; // fallback image
                    }}
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg">{route.from} → {route.to}</h3>
                  <div className="flex justify-between mt-2 text-sm text-gray-600">
                    <span>Duration: {route.duration}</span>
                    <span>Fare: {route.fare}</span>
                  </div>
                  <Link
                    href={`/booking?from=${route.from}&to=${route.to}`}
                    className="block mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white text-center py-2 rounded transition duration-300"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Safe & Secure</h3>
              <p className="text-gray-600">We prioritize your safety with well-maintained buses and experienced drivers.</p>
            </div>

            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">On-Time Service</h3>
              <p className="text-gray-600">Reliable schedules and punctual departures to ensure you reach on time.</p>
            </div>

            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14v6m-3-3h6M6 10h2a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v2a2 2 0 002 2zm10 0h2a2 2 0 002-2V6a2 2 0 00-2-2h-2a2 2 0 00-2 2v2a2 2 0 002 2zM6 20h2a2 2 0 002-2v-2a2 2 0 00-2-2H6a2 2 0 00-2 2v2a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Comfortable Seating</h3>
              <p className="text-gray-600">Spacious and comfortable seating arrangements for a pleasant journey.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
