import Head from 'next/head';
import { useState } from 'react';

const TouristGuidePage = () => {
  const [activeCity, setActiveCity] = useState('Lahore');
  
  // City data with descriptions and attractions
  const cityData = {
    'Lahore': {
      description: 'Lahore is Pakistan\'s cultural heartland, known as the "City of Gardens". It\'s famous for its Mughal-era monuments, food scene, and cultural heritage.',
      attractions: [
        'Badshahi Mosque',
        'Lahore Fort',
        'Shalimar Gardens',
        'Wazir Khan Mosque',
        'Lahore Museum'
      ],
      tips: [
        'Visit during spring to enjoy blooming gardens',
        'Try local street food at Food Street',
        'Best time to visit is October to March',
        'Dress modestly when visiting religious sites'
      ],
      mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.1040315452!2d74.2888463143408!3d31.55461798140249!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919047bf0a4f2e9%3A0x20ea87273d9e4002!2sLahore%2C%20Pakistan!5e0!3m2!1sen!2sus!4v1612345678901!5m2!1sen!2sus'
    },
    'Larkana': {
      description: 'Larkana is a historical city in Sindh province, known as the birthplace of former Prime Minister Zulfikar Ali Bhutto and home to ancient archaeological sites.',
      attractions: [
        'Mohenjo-daro Archaeological Site',
        'Bhit Shah',
        'Larkana City',
        'Chaukhandi Tombs',
        'Hiran Minar'
      ],
      tips: [
        'Visit Mohenjo-daro early morning to avoid heat',
        'Carry water and sun protection',
        'Best time to visit is November to March',
        'Respect archaeological site rules'
      ],
      mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.1040315452!2d68.2475583143408!3d27.55461798140249!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x394c7c0b6b6b6b6b%3A0x6b6b6b6b6b6b6b6b!2sLarkana%2C%20Pakistan!5e0!3m2!1sen!2sus!4v1612345678901!5m2!1sen!2sus'
    },
    'Islamabad': {
      description: 'Islamabad is Pakistan\'s capital city, known for its modern architecture, wide boulevards, and beautiful parks. It\'s one of the most planned cities in the world.',
      attractions: [
        'Faisal Mosque',
        'Pakistan Monument',
        'Daman-e-Koh',
        'Margalla Hills National Park',
        'Lok Virsa Museum'
      ],
      tips: [
        'Visit in spring to see blooming flowers',
        'Rent a car for easy movement around the city',
        'Best time to visit is October to April',
        'Dress formally when visiting government buildings'
      ],
      mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.1040315452!2d73.0439453143408!3d33.72147498140249!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbfd2b0000001%3A0xf3a97ccba4522c1!2sIslamabad%2C%20Pakistan!5e0!3m2!1sen!2sus!4v1612345678901!5m2!1sen!2sus'
    },
    'Faisalabad': {
      description: 'Faisalabad is Pakistan\'s third-largest city and a major industrial hub. Known as the "Manchester of Pakistan" due to its textile industry.',
      attractions: [
        'Clock Tower',
        'Jinnah Garden',
        'Ayub National Park',
        'Chenab Club',
        'Al-Falah University'
      ],
      tips: [
        'Visit during cooler months from October to March',
        'Try local street food near Clock Tower',
        'Avoid summer months due to extreme heat',
        'Plan for a day trip to nearby areas'
      ],
      mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.1040315452!2d73.0717953143408!3d31.41666198140249!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x392243f0431586db%3A0x288662b933e1246b!2sFaisalabad%2C%20Pakistan!5e0!3m2!1sen!2sus!4v1612345678901!5m2!1sen!2sus'
    },
    'Quetta': {
      description: 'Quetta is the provincial capital of Balochistan, known as the "Fruit Garden of Pakistan" due to its numerous fruit orchards and pleasant climate.',
      attractions: [
        'Hazarganji Chiltan National Park',
        'Ziarat Residency',
        'Quetta Cantonment',
        'Satpara Lake',
        'Urak Valley'
      ],
      tips: [
        'Visit in spring to enjoy fruit blossoms',
        'Best time to visit is March to May and September to November',
        'Try local fruits and dry fruits',
        'Dress warmly in winter months'
      ],
      mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.1040315452!2d67.0011083143408!3d30.17981898140249!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3f0c525a0d06d5e9%3A0x30191900850545f!2sQuetta%2C%20Pakistan!5e0!3m2!1sen!2sus!4v1612345678901!5m2!1sen!2sus'
    },
    'Peshawar': {
      description: 'Peshawar is the capital of Khyber Pakhtunkhwa, known for its rich history, bazaars, and as a gateway to Central Asia.',
      attractions: [
        'Peshawar Museum',
        'Bacha Khan Market',
        'Gor Khatri',
        'Qissa Khwani Bazaar',
        'Namak Mandi'
      ],
      tips: [
        'Visit the bazaars early in the morning',
        'Try traditional Pathan cuisine',
        'Best time to visit is October to March',
        'Respect local customs and traditions'
      ],
      mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.1040315452!2d71.5249213143408!3d34.01570198140249!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38d91a0a0a0a0a0a%3A0xa0a0a0a0a0a0a0a0!2sPeshawar%2C%20Pakistan!5e0!3m2!1sen!2sus!4v1612345678901!5m2!1sen!2sus'
    },
    'Multan': {
      description: 'Multan is known as the "City of Saints" due to its many shrines of Sufi saints. It\'s also famous for its pottery and distinctive architecture.',
      attractions: [
        'Multan Fort',
        'Shrine of Bahauddin Zakariya',
        'Shrine of Shah Rukn-e-Alam',
        'Multan Museum',
        'Hussain Agahi Bazaar'
      ],
      tips: [
        'Visit shrines during cooler hours',
        'Try local Multani cuisine',
        'Best time to visit is October to March',
        'Purchase traditional Multani pottery as souvenirs'
      ],
      mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.1040315452!2d71.4752213143408!3d30.15745198140249!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x393b50a785831fdf%3A0x143358c60e6e568c!2sMultan%2C%20Pakistan!5e0!3m2!1sen!2sus!4v1612345678901!5m2!1sen!2sus'
    },
    'Gwadar': {
      description: 'Gwadar is a coastal city in Balochistan and a strategic deep-sea port. It\'s known for its pristine beaches and fishing industry.',
      attractions: [
        'Gwadar Beach',
        'Hanna Lake',
        'Kund Malir Beach',
        'Pasni Fish Harbour',
        'Ormara Beach'
      ],
      tips: [
        'Visit during cooler months from October to March',
        'Try fresh seafood',
        'Best time for beach activities is November to April',
        'Respect local fishing communities'
      ],
      mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.1040315452!2d66.1217183143408!3d25.12402198140249!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x393aa8e12e4315dd%3A0x400c6438cf1b010!2sGwadar%2C%20Pakistan!5e0!3m2!1sen!2sus!4v1612345678901!5m2!1sen!2sus'
    },
    'Hyderabad': {
      description: 'Hyderabad is the second-largest city in Sindh province, known for its historical significance and as a center of culture and education.',
      attractions: [
        'Pakkhi Fort',
        'Hyderabad Museum',
        'Sindh University',
        'Chachro Park',
        'Tombs of Talpur Mirs'
      ],
      tips: [
        'Visit during cooler months',
        'Explore local markets for handicrafts',
        'Best time to visit is October to March',
        'Try Hyderabadi biryani'
      ],
      mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.1040315452!2d68.3667213143408!3d25.39224198140249!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x394c585f04000001%3A0x14f135cb3a7f0e0!2sHyderabad%2C%20Pakistan!5e0!3m2!1sen!2sus!4v1612345678901!5m2!1sen!2sus'
    },
    'Murree': {
      description: 'Murree is a hill station in Punjab, known for its cool climate, colonial architecture, and scenic beauty. It\'s a popular summer destination.',
      attractions: [
        'Pindi Point',
        'Lalazar',
        'Kashmir Point',
        'Ratti Gali Lake',
        'Ayubia National Park'
      ],
      tips: [
        'Visit during summer months to escape heat',
        'Pack warm clothes even in summer',
        'Best time to visit is May to September',
        'Book accommodation in advance during peak season'
      ],
      mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.1040315452!2d73.3740213143408!3d33.90924198140249!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfc3d3d3d3d3d3%3A0xd3d3d3d3d3d3d3d3!2sMurree%2C%20Pakistan!5e0!3m2!1sen!2sus!4v1612345678901!5m2!1sen!2sus'
    }
  };

  const cities = Object.keys(cityData);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <Head>
        <title>Tourist Guide | Karachi Bus Terminal</title>
        <meta name="description" content="Discover tourist destinations accessible from Karachi" />
      </Head>
      
      <div className="container mx-auto px-4 max-w-6xl">
        <h1 className="text-3xl font-bold text-center mb-8 text-blue-800">Tourist Guide</h1>
        
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Select a Destination</h2>
          <div className="flex flex-wrap gap-2">
            {cities.map(city => (
              <button
                key={city}
                onClick={() => setActiveCity(city)}
                className={`px-4 py-2 rounded-full ${
                  activeCity === city
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-blue-600 border border-blue-600 hover:bg-blue-50'
                }`}
              >
                {city}
              </button>
            ))}
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/2 p-6">
              <h2 className="text-2xl font-bold mb-4">{activeCity}</h2>
              <p className="text-gray-700 mb-6">{cityData[activeCity as keyof typeof cityData].description}</p>
              
              <div className="mb-6">
                <h3 className="text-xl font-semibold mb-3">Top Attractions</h3>
                <ul className="list-disc pl-5 space-y-2">
                  {cityData[activeCity as keyof typeof cityData].attractions.map((attraction, index) => (
                    <li key={index} className="text-gray-700">{attraction}</li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold mb-3">Travel Tips</h3>
                <ul className="list-disc pl-5 space-y-2">
                  {cityData[activeCity as keyof typeof cityData].tips.map((tip, index) => (
                    <li key={index} className="text-gray-700">{tip}</li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div className="md:w-1/2">
              <iframe
                src={cityData[activeCity as keyof typeof cityData].mapUrl}
                width="100%"
                height="100%"
                style={{ minHeight: '400px' }}
                frameBorder="0"
                allowFullScreen
                aria-hidden="false"
                tabIndex={0}
                title={`${activeCity} Location Map`}
              ></iframe>
            </div>
          </div>
          
          <div className="p-6 bg-blue-50 border-t">
            <h3 className="text-lg font-semibold mb-3">Plan Your Trip</h3>
            <p className="text-gray-700 mb-4">
              Ready to visit {activeCity}? Book your bus ticket now and enjoy a comfortable journey with Karachi Bus Terminal.
            </p>
            <a 
              href={`/booking?to=${activeCity}`}
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded transition duration-300"
            >
              Book Ticket to {activeCity}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TouristGuidePage;