import Head from 'next/head';

const TermsPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <Head>
        <title>Terms & Conditions | Karachi Bus Terminal</title>
        <meta name="description" content="Terms and conditions for Karachi Bus Terminal services" />
      </Head>
      
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-3xl font-bold text-center mb-8 text-blue-800">Terms & Conditions</h1>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="prose max-w-none">
            <h2 className="text-xl font-semibold mb-4">Acceptance of Terms</h2>
            <p className="mb-4">
              By using the Karachi Bus Terminal website and services, you acknowledge that you have read, understood, 
              and agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, 
              you may not access the service.
            </p>
            
            <h2 className="text-xl font-semibold mb-4 mt-6">Booking and Payment</h2>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>All bookings are subject to availability and confirmation</li>
              <li>Payment must be made in full at the time of booking</li>
              <li>We accept payments through credit cards, debit cards, and bank transfers</li>
              <li>Prices are subject to change without prior notice</li>
              <li>Taxes and fees are included in the displayed price</li>
            </ul>
            
            <h2 className="text-xl font-semibold mb-4 mt-6">Cancellation Policy</h2>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Cancellations made 24 hours before departure: Full refund minus processing fee</li>
              <li>Cancellations made 12-24 hours before departure: 50% refund</li>
              <li>Cancellations made less than 12 hours before departure: No refund</li>
              <li>No-shows will not receive any refund</li>
            </ul>
            
            <h2 className="text-xl font-semibold mb-4 mt-6">Travel Conditions</h2>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Passengers must arrive at the terminal at least 30 minutes before departure</li>
              <li>Valid identification is required for boarding</li>
              <li>Luggage weight must not exceed 20kg per passenger</li>
              <li>Food and drinks are allowed but should be consumed responsibly</li>
              <li>Smoking is strictly prohibited inside the buses</li>
            </ul>
            
            <h2 className="text-xl font-semibold mb-4 mt-6">Limitation of Liability</h2>
            <p className="mb-4">
              Karachi Bus Terminal shall not be liable for any indirect, incidental, special, or consequential damages 
              arising out of or in connection with the use of our services. Our liability is limited to the amount 
              paid for the ticket.
            </p>
            
            <h2 className="text-xl font-semibold mb-4 mt-6">Changes to Terms</h2>
            <p className="mb-4">
              We reserve the right to modify these terms at any time. Changes will be effective immediately upon 
              posting to the website. Continued use of the service after changes constitutes acceptance of the 
              revised terms.
            </p>
            
            <h2 className="text-xl font-semibold mb-4 mt-6">Contact Information</h2>
            <p className="mb-4">
              If you have any questions about these Terms and Conditions, please contact us at:
            </p>
            <p>info@karachibus.com</p>
            <p>+92 21 123456789</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsPage;