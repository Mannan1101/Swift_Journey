import Head from 'next/head';
import { useState } from 'react';
import { useRouter } from 'next/router';

const BookingPage = () => {
  const router = useRouter();

  // Get route information from query params if available
  const initialFrom = typeof router.query.from === 'string' ? router.query.from : 'Karachi';
  const initialTo = typeof router.query.to === 'string' ? router.query.to : '';

  const [formData, setFormData] = useState({
    from: initialFrom,
    to: initialTo,
    date: '',
    passengers: 1,
    passengerDetails: [{ name: '', cnic: '', contact: '' }]
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Available cities for the dropdown
  const cities = [
    'Lahore', 'Larkana', 'Islamabad', 'Faisalabad',
    'Quetta', 'Peshawar', 'Multan', 'Gwadar',
    'Hyderabad', 'Murree'
  ];

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;

    if (name.startsWith('passenger')) {
      // Handle passenger details changes
      const [field, indexStr] = name.split('_');
      const index = parseInt(indexStr);

      const newPassengerDetails = [...formData.passengerDetails];
      newPassengerDetails[index] = {
        ...newPassengerDetails[index],
        [field]: value
      };

      setFormData({
        ...formData,
        passengerDetails: newPassengerDetails
      });
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };

  // Add a new passenger
  const addPassenger = () => {
    if (formData.passengerDetails.length < 6) {
      setFormData({
        ...formData,
        passengers: formData.passengers + 1,
        passengerDetails: [
          ...formData.passengerDetails,
          { name: '', cnic: '', contact: '' }
        ]
      });
    }
  };

  // Remove a passenger
  const removePassenger = (index: number) => {
    if (formData.passengerDetails.length > 1) {
      const newPassengerDetails = [...formData.passengerDetails];
      newPassengerDetails.splice(index, 1);

      setFormData({
        ...formData,
        passengers: formData.passengers - 1,
        passengerDetails: newPassengerDetails
      });
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.from.trim()) {
      newErrors.from = 'Departure city is required';
    }

    if (!formData.to.trim()) {
      newErrors.to = 'Destination city is required';
    }

    if (!formData.date) {
      newErrors.date = 'Travel date is required';
    } else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0); // Reset time part

      if (selectedDate < today) {
        newErrors.date = 'Travel date cannot be in the past';
      }
    }

    if (formData.passengers < 1 || formData.passengers > 6) {
      newErrors.passengers = 'Number of passengers must be between 1 and 6';
    }

    // Validate passenger details
    formData.passengerDetails.forEach((passenger, index) => {
      if (!passenger.name.trim()) {
        newErrors[`passenger_name_${index}`] = 'Passenger name is required';
      }

      if (!passenger.cnic.trim()) {
        newErrors[`passenger_cnic_${index}`] = 'CNIC/ID is required';
      } else if (!/^\d{5}-?\d{7}-?\d$/.test(passenger.cnic.replace(/-/g, ''))) {
        newErrors[`passenger_cnic_${index}`] = 'Invalid CNIC/ID format (e.g., 12345-1234567-1)';
      }

      if (!passenger.contact.trim()) {
        newErrors[`passenger_contact_${index}`] = 'Contact number is required';
      } else if (!/^(\+92|0)[0-9]{10}$/.test(passenger.contact)) {
        newErrors[`passenger_contact_${index}`] = 'Invalid contact number format';
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Calculate estimated fare based on route
  const calculateFare = () => {
    const baseFares: Record<string, number> = {
      'Lahore': 2500,
      'Larkana': 1200,
      'Islamabad': 2200,
      'Faisalabad': 2000,
      'Quetta': 1800,
      'Peshawar': 2800,
      'Multan': 1600,
      'Gwadar': 1900,
      'Hyderabad': 400,
      'Murree': 3000
    };

    const destination = formData.to.toLowerCase();
    let baseFare = 0;

    for (const [city, fare] of Object.entries(baseFares)) {
      if (city.toLowerCase() === destination) {
        baseFare = fare;
        break;
      }
    }

    return baseFare * formData.passengers;
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      // In a real application, you would send this data to your backend
      console.log('Booking submitted:', formData);
      setIsSubmitted(true);

      // Redirect to confirmation page after a delay
      setTimeout(() => {
        router.push({
          pathname: '/confirmation',
          query: {
            from: formData.from,
            to: formData.to,
            date: formData.date,
            passengers: formData.passengers,
            fare: calculateFare()
          }
        });
      }, 1500);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <Head>
        <title>Book Your Bus Ticket | Karachi Bus Terminal</title>
        <meta name="description" content="Book bus tickets to various cities across Pakistan" />
      </Head>

      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-3xl font-bold text-center mb-8 text-blue-800">Book Your Bus Ticket</h1>

        {isSubmitted ? (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6 text-center">
            Processing your booking...
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label htmlFor="from" className="block text-gray-700 font-medium mb-2">From</label>
              <input
                type="text"
                id="from"
                name="from"
                value={formData.from}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                  errors.from ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-blue-200'
                }`}
                readOnly
              />
              {errors.from && <p className="text-red-500 text-sm mt-1">{errors.from}</p>}
            </div>

            <div>
              <label htmlFor="to" className="block text-gray-700 font-medium mb-2">To</label>
              <select
                id="to"
                name="to"
                value={formData.to}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                  errors.to ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-blue-200'
                }`}
              >
                <option value="">Select Destination</option>
                {cities.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
              {errors.to && <p className="text-red-500 text-sm mt-1">{errors.to}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label htmlFor="date" className="block text-gray-700 font-medium mb-2">Travel Date</label>
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                min={new Date().toISOString().split('T')[0]}
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                  errors.date ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-blue-200'
                }`}
              />
              {errors.date && <p className="text-red-500 text-sm mt-1">{errors.date}</p>}
            </div>

            <div>
              <label htmlFor="passengers" className="block text-gray-700 font-medium mb-2">Number of Passengers</label>
              <select
                id="passengers"
                name="passengers"
                value={formData.passengers}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200"
              >
                {[...Array(6)].map((_, i) => (
                  <option key={i+1} value={i+1}>{i+1} {i+1 === 1 ? 'Passenger' : 'Passengers'}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Passenger Details</h2>

            {formData.passengerDetails.map((passenger, index) => (
              <div key={index} className="mb-6 p-4 border border-gray-200 rounded-lg">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-medium">Passenger {index + 1}</h3>
                  {formData.passengerDetails.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removePassenger(index)}
                      className="text-red-500 hover:text-red-700"
                    >
                      Remove
                    </button>
                  )}
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Full Name</label>
                    <input
                      type="text"
                      name={`name_${index}`}
                      value={passenger.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                        errors[`passenger_name_${index}`]
                          ? 'border-red-500 focus:ring-red-200'
                          : 'border-gray-300 focus:ring-blue-200'
                      }`}
                      placeholder="Enter full name"
                    />
                    {errors[`passenger_name_${index}`] && (
                      <p className="text-red-500 text-sm mt-1">{errors[`passenger_name_${index}`]}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">CNIC/ID Number</label>
                    <input
                      type="text"
                      name={`cnic_${index}`}
                      value={passenger.cnic}
                      onChange={handleChange}
                      className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                        errors[`passenger_cnic_${index}`]
                          ? 'border-red-500 focus:ring-red-200'
                          : 'border-gray-300 focus:ring-blue-200'
                      }`}
                      placeholder="e.g., 12345-1234567-1"
                    />
                    {errors[`passenger_cnic_${index}`] && (
                      <p className="text-red-500 text-sm mt-1">{errors[`passenger_cnic_${index}`]}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Contact Number</label>
                    <input
                      type="tel"
                      name={`contact_${index}`}
                      value={passenger.contact}
                      onChange={handleChange}
                      className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                        errors[`passenger_contact_${index}`]
                          ? 'border-red-500 focus:ring-red-200'
                          : 'border-gray-300 focus:ring-blue-200'
                      }`}
                      placeholder="e.g., +923001234567 or 03001234567"
                    />
                    {errors[`passenger_contact_${index}`] && (
                      <p className="text-red-500 text-sm mt-1">{errors[`passenger_contact_${index}`]}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {formData.passengerDetails.length < 6 && (
              <button
                type="button"
                onClick={addPassenger}
                className="flex items-center text-blue-600 hover:text-blue-800"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
                </svg>
                Add Another Passenger
              </button>
            )}
          </div>

          <div className="bg-blue-50 p-4 rounded-lg mb-6">
            <h3 className="font-semibold text-lg mb-2">Booking Summary</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-gray-600">Route:</p>
                <p className="font-medium">{formData.from} → {formData.to}</p>
              </div>
              <div>
                <p className="text-gray-600">Date:</p>
                <p className="font-medium">{formData.date ? new Date(formData.date).toLocaleDateString() : 'Not selected'}</p>
              </div>
              <div>
                <p className="text-gray-600">Passengers:</p>
                <p className="font-medium">{formData.passengers}</p>
              </div>
              <div>
                <p className="text-gray-600">Estimated Fare:</p>
                <p className="font-medium">PKR {calculateFare().toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="terms"
              name="terms"
              required
              className="mr-2 h-5 w-5 text-blue-600"
            />
            <label htmlFor="terms" className="text-gray-700">
              I agree to the <a href="/terms" className="text-blue-600 hover:underline">Terms and Conditions</a>
            </label>
          </div>

          <button
            type="submit"
            className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300"
          >
            Proceed to Payment
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookingPage;