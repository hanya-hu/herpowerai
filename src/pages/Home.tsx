import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StarIcon, ChevronLeftIcon, ChevronRightIcon, CalendarIcon, UsersIcon } from 'lucide-react';
import { PartnersScroll } from '@/components/PartnersScroll';
import testimonialsData from '@/data/testimonials.json';

interface Testimonial {
  id: string;
  customerName: string;
  testimonial: string;
  rating: number;
  photo?: string;
}

const testimonials = testimonialsData as Testimonial[];

export const Home = () => {
  const navigate = useNavigate();
  const [testimonialsScrollPosition, setTestimonialsScrollPosition] = useState(0);

  const scrollTestimonials = (direction: 'left' | 'right') => {
    const container = document.getElementById('testimonials-scroll');
    if (!container) return;
    const scrollAmount = 320;
    const newPosition = direction === 'left'
      ? Math.max(0, testimonialsScrollPosition - scrollAmount)
      : Math.min(container.scrollWidth - container.clientWidth, testimonialsScrollPosition + scrollAmount);
    container.scrollTo({ left: newPosition, behavior: 'smooth' });
    setTestimonialsScrollPosition(newPosition);
  };

  return (
    <div>
      {/* Hero Section with Full-Width Background Video */}
      <section className="relative w-screen h-screen overflow-hidden" style={{ marginLeft: 'calc(-50vw + 50%)', width: '100vw' }}>
        <div className="absolute inset-0 w-full h-full">
          <video
            className="absolute top-1/2 left-1/2 w-full h-full object-cover transform -translate-x-1/2 -translate-y-1/2"
            autoPlay
            muted
            loop
            playsInline
            style={{
              pointerEvents: 'none',
              border: 'none',
              outline: 'none'
            }}
          >
            <source src="/media/hero-nyc-women.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Video fallback background */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-600 to-purple-800 -z-10"></div>

        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/35 z-10"></div>

        {/* Overlay Content */}
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <div className="text-center space-y-6 px-4 max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg">
              Empower Your Journey
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed drop-shadow-md">
              Join a global community connecting women entrepreneurs, creators, and professionals with AI literacy, events, and leadership support.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Button
                size="lg"
                onClick={() => navigate('/events')}
                className="bg-purple-600 hover:bg-purple-700 text-white"
              >
                <CalendarIcon className="h-4 w-4 mr-2" />
                Upcoming Events
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate('/about')}
                className="bg-white/90 hover:bg-white text-gray-900 border-0"
              >
                <UsersIcon className="h-4 w-4 mr-2" />
                Meet the Team
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Banner - Full Width Rolling Testimonials */}
      <section className="w-screen bg-gradient-to-r from-purple-100 to-pink-100 py-12" style={{ marginLeft: 'calc(-50vw + 50%)', width: '100vw' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-gray-900 text-center flex-1">Community Testimonials</h2>
            <div className="flex gap-2">
              <button
                onClick={() => scrollTestimonials('left')}
                className="p-2 rounded-full bg-white shadow-md hover:bg-gray-50 transition-colors"
                disabled={testimonialsScrollPosition === 0}
                aria-label="Scroll testimonials left"
              >
                <ChevronLeftIcon className="h-5 w-5 text-gray-600" />
              </button>
              <button
                onClick={() => scrollTestimonials('right')}
                className="p-2 rounded-full bg-white shadow-md hover:bg-gray-50 transition-colors"
                aria-label="Scroll testimonials right"
              >
                <ChevronRightIcon className="h-5 w-5 text-gray-600" />
              </button>
            </div>
          </div>

          <div
            id="testimonials-scroll"
            className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth justify-start md:justify-center"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {testimonials.map((testimonial) => (
              <Card
                key={testimonial.id}
                className="flex-shrink-0 w-80 bg-white"
              >
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    {testimonial.photo ? (
                      <img
                        src={testimonial.photo}
                        alt={testimonial.customerName}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
                        <span className="text-purple-600 font-bold text-lg">
                          {testimonial.customerName.charAt(0)}
                        </span>
                      </div>
                    )}
                    <div>
                      <CardTitle className="text-base">{testimonial.customerName}</CardTitle>
                      <div className="flex gap-1 mt-1">
                        {Array.from({ length: testimonial.rating }).map((_, i) => (
                          <StarIcon key={i} className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                        ))}
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm italic">"{testimonial.testimonial}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Partnerships Banner - Scrolling Partner Logos */}
      <section className="w-screen bg-gradient-to-r from-gray-50 to-gray-100 py-12" style={{ marginLeft: 'calc(-50vw + 50%)', width: '100vw' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Our Partners</h2>
          <PartnersScroll />
        </div>
      </section>

      {/* Features Banner */}
      <section className="w-screen bg-white py-16" style={{ marginLeft: 'calc(-50vw + 50%)', width: '100vw' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-purple-100 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Workshops &amp; AI Literacy</h3>
              <p className="text-gray-600">
                Join live workshops, fireside chats, and community events to build practical AI skills.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-pink-100 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Networking</h3>
              <p className="text-gray-600">
                Join a vibrant community of women innovators, mentors, and industry leaders.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-purple-100 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Opportunities</h3>
              <p className="text-gray-600">
                Discover collaborations, projects, and career paths in the AI ecosystem.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-pink-100 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Support</h3>
              <p className="text-gray-600">
                Get guidance, encouragement, and tools to grow your ideas into reality.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
