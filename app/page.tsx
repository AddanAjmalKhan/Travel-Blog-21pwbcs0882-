'use client'

import { useState, useEffect } from 'react'
import { ChevronDown, MapPin, Utensils, Mountain, Users, Mail, Phone, Send } from 'lucide-react'

export default function PakistanTravelBlog() {
  const [activeSection, setActiveSection] = useState('home')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'northern', 'punjab', 'sindh', 'balochistan', 'kpk', 'about', 'contact']
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const regions = [
    {
      id: 'northern',
      name: 'Northern Areas',
      background: '/pakistan-northern-mountains.png',
      intro: 'The Northern Areas of Pakistan are home to some of the world\'s highest peaks and most breathtaking landscapes, offering unparalleled natural beauty and adventure.',
      destinations: [
        {
          name: 'Hunza Valley',
          description: 'A paradise of towering peaks, ancient forts, and hospitable people with stunning views of Rakaposhi.',
          culture: 'Known for the longevity of its people and unique Wakhi culture.',
          food: 'Famous for apricots, mulberries, and traditional Hunza bread.'
        },
        {
          name: 'Skardu',
          description: 'Gateway to K2 and home to pristine lakes, dramatic landscapes, and Baltistan culture.',
          culture: 'Rich Balti heritage with ancient Buddhist influences.',
          food: 'Traditional Balti cuisine including mamtu (dumplings) and butter tea.'
        },
        {
          name: 'Fairy Meadows',
          description: 'A magical alpine meadow offering spectacular views of Nanga Parbat, the "Killer Mountain".',
          culture: 'Sacred to local communities with ancient trekking traditions.',
          food: 'Mountain tea and locally sourced organic vegetables.'
        }
      ]
    },
    {
      id: 'punjab',
      name: 'Punjab',
      background: '/punjab-mughal-heritage.png',
      intro: 'Punjab, the land of five rivers, is Pakistan\'s cultural heartland, rich in history, vibrant traditions, and architectural marvels from the Mughal era.',
      destinations: [
        {
          name: 'Lahore',
          description: 'The cultural capital with magnificent Mughal architecture, bustling bazaars, and rich literary heritage.',
          culture: 'Center of Punjabi culture, poetry, and traditional arts.',
          food: 'Famous for Lahori cuisine including nihari, haleem, and kulfi.'
        },
        {
          name: 'Multan',
          description: 'The city of saints and Sufis, known for its beautiful shrines and ancient history.',
          culture: 'Spiritual center with centuries-old Sufi traditions.',
          food: 'Renowned for sohan (sweet confection) and traditional Multani cuisine.'
        }
      ]
    },
    {
      id: 'sindh',
      name: 'Sindh',
      background: '/sindh-desert-indus-valley.png',
      intro: 'Sindh, the cradle of the Indus Valley Civilization, offers a unique blend of ancient history, desert landscapes, and vibrant cultural traditions.',
      destinations: [
        {
          name: 'Karachi',
          description: 'Pakistan\'s largest city and economic hub, offering beaches, colonial architecture, and diverse culture.',
          culture: 'Cosmopolitan melting pot with influences from across the subcontinent.',
          food: 'Street food paradise with biryani, karahi, and fresh seafood.'
        },
        {
          name: 'Mohenjo-daro',
          description: 'Ancient Indus Valley city showcasing one of the world\'s earliest urban civilizations.',
          culture: 'Archaeological wonder with 4,500-year-old planned city remains.',
          food: 'Traditional Sindhi cuisine including sindhi biryani and saag.'
        },
        {
          name: 'Thatta',
          description: 'Historic city with stunning Mughal architecture and the famous Shah Jahan Mosque.',
          culture: 'Rich Islamic heritage with beautiful tile work and craftsmanship.',
          food: 'Traditional Sindhi sweets and local fish preparations.'
        }
      ]
    },
    {
      id: 'balochistan',
      name: 'Balochistan',
      background: '/balochistan-desert-architecture.png',
      intro: 'Balochistan, Pakistan\'s largest province, captivates with its vast deserts, rugged mountains, and rich tribal culture spanning ancient trade routes.',
      destinations: [
        {
          name: 'Quetta',
          description: 'The fruit garden of Pakistan, surrounded by mountains and known for its pleasant climate.',
          culture: 'Center of Baloch and Pashtun cultures with traditional tribal customs.',
          food: 'Famous for fresh fruits, sajji (roasted lamb), and Balochi pulao.'
        },
        {
          name: 'Gwadar',
          description: 'Coastal city with pristine beaches, dramatic cliffs, and strategic importance as a port.',
          culture: 'Maritime heritage with influences from Arab and Persian traders.',
          food: 'Fresh seafood, especially lobster, crab, and traditional fish curry.'
        }
      ]
    },
    {
      id: 'kpk',
      name: 'Khyber Pakhtunkhwa',
      background: '/kpk-mountains-architecture.png',
      intro: 'Khyber Pakhtunkhwa, the land of the Pashtuns, offers dramatic mountain scenery, ancient Buddhist heritage, and the legendary Khyber Pass.',
      destinations: [
        {
          name: 'Peshawar',
          description: 'One of the oldest cities in the world, gateway to Central Asia with rich history and culture.',
          culture: 'Ancient Gandhara civilization meets Pashtun traditions.',
          food: 'Famous for chapli kebab, peshawari naan, and green tea.'
        },
        {
          name: 'Swat Valley',
          description: 'The Switzerland of Pakistan, known for its lush green valleys, rivers, and Buddhist heritage.',
          culture: 'Former Buddhist kingdom with archaeological sites and local crafts.',
          food: 'Traditional Pashtun cuisine and fresh trout from mountain streams.'
        },
        {
          name: 'Chitral',
          description: 'Remote mountain valley home to the unique Kalash culture and stunning Hindu Kush peaks.',
          culture: 'Ancient Kalash traditions and festivals in isolated mountain communities.',
          food: 'Local dairy products, dried fruits, and traditional mountain cuisine.'
        }
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <h1 className="text-xl sm:text-2xl font-bold text-green-700">Pakistan Travel</h1>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden lg:block">
              <div className="ml-10 flex items-baseline space-x-4">
                {[
                  { id: 'home', name: 'Home' },
                  { id: 'northern', name: 'Northern Areas' },
                  { id: 'punjab', name: 'Punjab' },
                  { id: 'sindh', name: 'Sindh' },
                  { id: 'balochistan', name: 'Balochistan' },
                  { id: 'kpk', name: 'Khyber Pakhtunkhwa' },
                  { id: 'about', name: 'About' },
                  { id: 'contact', name: 'Contact' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      activeSection === item.id
                        ? 'bg-green-100 text-green-700'
                        : 'text-gray-700 hover:text-green-700 hover:bg-green-50'
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Mobile menu button */}
            <div className="lg:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-green-700 hover:bg-green-50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-green-500"
              >
                <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
          
          {/* Mobile Navigation Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden">
              <div className="px-2 pt-2 pb-3 space-y-1 bg-white/95 backdrop-blur-md border-t border-gray-200">
                {[
                  { id: 'home', name: 'Home' },
                  { id: 'northern', name: 'Northern Areas' },
                  { id: 'punjab', name: 'Punjab' },
                  { id: 'sindh', name: 'Sindh' },
                  { id: 'balochistan', name: 'Balochistan' },
                  { id: 'kpk', name: 'Khyber Pakhtunkhwa' },
                  { id: 'about', name: 'About' },
                  { id: 'contact', name: 'Contact' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      scrollToSection(item.id)
                      setMobileMenuOpen(false)
                    }}
                    className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors ${
                      activeSection === item.id
                        ? 'bg-green-100 text-green-700'
                        : 'text-gray-700 hover:text-green-700 hover:bg-green-50'
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative h-screen flex items-center justify-center text-white"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('/pakistan-hero-mountains.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: window.innerWidth > 768 ? 'fixed' : 'scroll'
        }}
      >
        <div className="text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 animate-slide-up leading-tight">
            Discover Pakistan
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl mb-6 sm:mb-8 animate-slide-up animation-delay-200 px-4">
            Your ultimate travel guide to Pakistan's beauty, food, and culture
          </p>
          <button
            onClick={() => scrollToSection('northern')}
            className="inline-flex items-center px-6 sm:px-8 py-3 bg-green-600 hover:bg-green-700 rounded-full text-base sm:text-lg font-semibold transition-all duration-300 transform hover:scale-105 animate-slide-up animation-delay-400"
          >
            Start Exploring
            <ChevronDown className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
          </button>
        </div>
      </section>

      {/* Region Sections */}
      {regions.map((region, index) => (
        <section
          key={region.id}
          id={region.id}
          className="relative min-h-screen py-16 sm:py-20"
          style={{
            backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.9)), url('${region.background}')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: window.innerWidth > 768 ? 'fixed' : 'scroll'
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 sm:mb-16 animate-on-scroll">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4 sm:mb-6 px-4">
                {region.name}
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
                {region.intro}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {region.destinations.map((destination, destIndex) => (
                <div
                  key={destIndex}
                  className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 animate-on-scroll mx-4 sm:mx-0"
                  style={{ animationDelay: `${destIndex * 200}ms` }}
                >
                  <div className="flex items-center mb-3 sm:mb-4">
                    <MapPin className="h-5 w-5 sm:h-6 sm:w-6 text-green-600 mr-2 flex-shrink-0" />
                    <h3 className="text-lg sm:text-xl font-bold text-gray-800">{destination.name}</h3>
                  </div>
                  
                  <p className="text-gray-600 mb-3 sm:mb-4 leading-relaxed text-sm sm:text-base">
                    {destination.description}
                  </p>
                  
                  <div className="space-y-2 sm:space-y-3">
                    <div className="flex items-start">
                      <Users className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                      <p className="text-xs sm:text-sm text-gray-600">{destination.culture}</p>
                    </div>
                    
                    <div className="flex items-start">
                      <Utensils className="h-4 w-4 sm:h-5 sm:w-5 text-orange-600 mr-2 mt-0.5 flex-shrink-0" />
                      <p className="text-xs sm:text-sm text-gray-600">{destination.food}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* About Section */}
      <section
        id="about"
        className="relative py-16 sm:py-20 bg-gradient-to-br from-green-50 to-blue-50"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-on-scroll">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-6 sm:mb-8 px-4">
              About Our Mission
            </h2>
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 sm:p-8 shadow-lg mx-4 sm:mx-0">
              <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed mb-4 sm:mb-6">
                Our travel blog is dedicated to showcasing the incredible diversity and beauty of Pakistan. 
                From the towering peaks of the Karakoram to the ancient cities of the Indus Valley, we aim to 
                inspire both locals and international visitors to explore this remarkable country.
              </p>
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                We believe Pakistan offers some of the world's most authentic travel experiences, combining 
                breathtaking natural beauty, rich cultural heritage, warm hospitality, and incredible cuisine. 
                Join us in discovering the hidden gems and well-known treasures of this beautiful nation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="relative py-16 sm:py-20"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('/pakistan-sunset-landscape.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: window.innerWidth > 768 ? 'fixed' : 'scroll'
        }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12 animate-on-scroll">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6 px-4">
              Get In Touch
            </h2>
            <p className="text-lg sm:text-xl text-gray-200 px-4">
              Have questions about traveling in Pakistan? We'd love to help!
            </p>
          </div>

          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 sm:p-8 shadow-xl animate-on-scroll mx-4 sm:mx-0">
            <form className="space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm sm:text-base"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm sm:text-base"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all resize-none text-sm sm:text-base"
                  placeholder="Tell us about your travel plans or ask any questions..."
                ></textarea>
              </div>
              
              <div className="text-center">
                <button
                  type="submit"
                  className="inline-flex items-center px-6 sm:px-8 py-2 sm:py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 text-sm sm:text-base"
                >
                  Send Message
                  <Send className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6 sm:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400 text-sm sm:text-base">
            © 2024 Pakistan Travel Blog. Discover the beauty of Pakistan.
          </p>
        </div>
      </footer>
    </div>
  )
}
