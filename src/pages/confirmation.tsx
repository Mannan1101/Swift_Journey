import Head from 'next/head';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

const ConfirmationPage = () => {
  const router = useRouter();
  const [ticketData, setTicketData] = useState<any>(null);
  
  useEffect(() => {
    // Extract query parameters
    const { from, to, date, passengers, fare } = router.query;
    
    if (from && to && date && passengers && fare) {
      setTicketData({
        from,
        to,
        date: new Date(date as string).toLocaleDateString(),
        passengers: parseInt(passengers as string),
        fare: parseInt(fare as string),
        bookingId: `BK${Math.floor(100000 + Math.random() * 900000)}`, // Generate random booking ID
        departureTime: '08:00 AM',
        arrivalTime: '02:00 PM',
        busType: 'AC Sleeper',
        seatNumbers: Array.from({ length: parseInt(passengers as string) }, (_, i) => i + 1)
      });
    }
  }, [router.query]);
  
  const handleDownloadTicket = () => {
    alert('In a real application, this would download a PDF ticket.');
    // In a real application, you would generate and download a PDF ticket here
  };
  
  const handleNewBooking = () => {
    router.push('/booking');
  };
  
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <Head>
        <title>Booking Confirmation | Karachi Bus Terminal</title>
        <meta name="description" content="Your bus ticket booking confirmation" />
      </Head>
      
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-3xl font-bold text-center mb-8 text-blue-800">Booking Confirmation</h1>
        
        {ticketData ? (
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="bg-blue-800 text-white p-6 text-center">
              <h2 className="text-2xl font-bold">Booking Confirmed!</h2>
              <p className="mt-2">Your ticket has been booked successfully</p>
            </div>
            
            <div className="p-6">
              <div className="flex justify-between items-center mb-6 pb-6 border-b">
                <div>
                  <h3 className="text-lg font-semibold">Booking ID: {ticketData.bookingId}</h3>
                  <p className="text-gray-600">Date: {new Date().toLocaleDateString()}</p>
                </div>
                <button 
                  onClick={handleDownloadTicket}
                  className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded flex items-center"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                  Download Ticket
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4">Journey Details</h3>
                  <div className="space-y-3">
                    <div className="flex">
                      <div className="w-1/3 text-gray-600">Route:</div>
                      <div className="w-2/3 font-medium">{ticketData.from} → {ticketData.to}</div>
                    </div>
                    <div className="flex">
                      <div className="w-1/3 text-gray-600">Date:</div>
                      <div className="w-2/3 font-medium">{ticketData.date}</div>
                    </div>
                    <div className="flex">
                      <div className="w-1/3 text-gray-600">Departure Time:</div>
                      <div className="w-2/3 font-medium">{ticketData.departureTime}</div>
                    </div>
                    <div className="flex">
                      <div className="w-1/3 text-gray-600">Arrival Time:</div>
                      <div className="w-2/3 font-medium">{ticketData.arrivalTime}</div>
                    </div>
                    <div className="flex">
                      <div className="w-1/3 text-gray-600">Bus Type:</div>
                      <div className="w-2/3 font-medium">{ticketData.busType}</div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold mb-4">Passenger Details</h3>
                  <div className="space-y-3">
                    <div className="flex">
                      <div className="w-1/3 text-gray-600">Number of Tickets:</div>
                      <div className="w-2/3 font-medium">{ticketData.passengers}</div>
                    </div>
                    <div className="flex">
                      <div className="w-1/3 text-gray-600">Seat Numbers:</div>
                      <div className="w-2/3 font-medium">{ticketData.seatNumbers.join(', ')}</div>
                    </div>
                    <div className="flex">
                      <div className="w-1/3 text-gray-600">Total Fare:</div>
                      <div className="w-2/3 font-medium">PKR {ticketData.fare.toLocaleString()}</div>
                    </div>
                    <div className="flex">
                      <div className="w-1/3 text-gray-600">Status:</div>
                      <div className="w-2/3 font-medium text-green-600">Confirmed</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-yellow-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-yellow-700">
                      <strong>Important:</strong> Please arrive at the terminal at least 30 minutes before departure time. 
                      Carry a valid ID for verification.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={handleNewBooking}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition duration-300"
                >
                  Book Another Ticket
                </button>
                <button
                  onClick={() => window.print()}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-3 px-6 rounded-lg transition duration-300"
                >
                  Print Ticket
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mb-4"></div>
            <p className="text-gray-600">Loading your booking details...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ConfirmationPage;