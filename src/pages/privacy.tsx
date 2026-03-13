import Head from 'next/head';

const PrivacyPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <Head>
        <title>Privacy Policy | Karachi Bus Terminal</title>
        <meta name="description" content="Privacy policy for Karachi Bus Terminal" />
      </Head>
      
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-3xl font-bold text-center mb-8 text-blue-800">Privacy Policy</h1>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="prose max-w-none">
            <h2 className="text-xl font-semibold mb-4">Information We Collect</h2>
            <p className="mb-4">
              We collect information you provide directly to us, such as when you create an account, book a ticket, 
              or communicate with us. This may include your name, email address, phone number, payment information, 
              and travel preferences.
            </p>
            
            <h2 className="text-xl font-semibold mb-4 mt-6">How We Use Your Information</h2>
            <p className="mb-4">
              We use the information we collect to:
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Process and manage your bookings</li>
              <li>Communicate with you about your reservations</li>
              <li>Provide customer support</li>
              <li>Send you updates about our services</li>
              <li>Improve our website and services</li>
              <li>Comply with legal obligations</li>
            </ul>
            
            <h2 className="text-xl font-semibold mb-4 mt-6">Information Sharing</h2>
            <p className="mb-4">
              We do not sell, trade, or rent your personal information to others. We may share your information 
              with third parties only in the following circumstances:
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>With service providers who assist us in operating our business</li>
              <li>To comply with legal obligations</li>
              <li>To protect our rights and property</li>
              <li>In connection with a merger or acquisition</li>
            </ul>
            
            <h2 className="text-xl font-semibold mb-4 mt-6">Data Security</h2>
            <p className="mb-4">
              We implement appropriate security measures to protect your personal information against unauthorized 
              access, alteration, disclosure, or destruction. However, no method of transmission over the internet 
              is 100% secure, and we cannot guarantee absolute security.
            </p>
            
            <h2 className="text-xl font-semibold mb-4 mt-6">Your Rights</h2>
            <p className="mb-4">
              Depending on your location, you may have the right to:
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Access the personal information we hold about you</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of your information</li>
              <li>Object to processing of your information</li>
              <li>Data portability in certain circumstances</li>
            </ul>
            
            <h2 className="text-xl font-semibold mb-4 mt-6">Cookies</h2>
            <p className="mb-4">
              We use cookies and similar tracking technologies to enhance your experience on our website. You can 
              instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, 
              if you do not accept cookies, you may not be able to use some portions of our service.
            </p>
            
            <h2 className="text-xl font-semibold mb-4 mt-6">Children's Privacy</h2>
            <p className="mb-4">
              Our service does not address anyone under the age of 13. We do not knowingly collect personal 
              information from children under 13. If we become aware that we have collected personal information 
              from a child under 13, we will take steps to delete such information.
            </p>
            
            <h2 className="text-xl font-semibold mb-4 mt-6">Changes to This Policy</h2>
            <p className="mb-4">
              We may update our Privacy Policy from time to time. We will notify you of any changes by posting 
              the new Privacy Policy on this page. You are advised to review this Privacy Policy periodically 
              for any changes.
            </p>
            
            <h2 className="text-xl font-semibold mb-4 mt-6">Contact Us</h2>
            <p className="mb-4">
              If you have any questions about this Privacy Policy, please contact us at:
            </p>
            <p>info@karachibus.com</p>
            <p>+92 21 123456789</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPage;