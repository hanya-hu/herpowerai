import { useState, ReactNode } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { FooterSection } from '@/components/custom/FooterSection';
import { MenuIcon, XIcon, HomeIcon, CalendarIcon, HeartIcon, MailIcon } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const navigationItems = [
    { id: 'home', label: 'Home', icon: HomeIcon, path: '/' },
    { id: 'events', label: 'Events', icon: CalendarIcon, path: '/events' },
    { id: 'about', label: 'About', icon: HeartIcon, path: '/about' }
  ];

  const isCurrentPath = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            <div className="flex items-center flex-shrink-0">
              <div className="cursor-pointer" onClick={() => navigate('/')}>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent whitespace-nowrap">
                  HerPower AI
                </h1>
              </div>
            </div>

            <nav className="hidden md:flex space-x-8 flex-1 justify-center">
              {navigationItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => navigate(item.path)}
                  className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isCurrentPath(item.path)
                      ? 'text-purple-600 bg-purple-50'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="hidden md:flex items-center space-x-3">
              <Button asChild className="bg-purple-600 hover:bg-purple-700 text-white">
                <a href="mailto:info@herpower.ai">
                  <MailIcon className="h-4 w-4 mr-2" />
                  Contact Us
                </a>
              </Button>
            </div>

            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowMobileMenu(!showMobileMenu)}
                aria-label="Toggle menu"
              >
                {showMobileMenu ? <XIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
              </Button>
            </div>
          </div>
        </div>

        {showMobileMenu && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigationItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    navigate(item.path);
                    setShowMobileMenu(false);
                  }}
                  className={`flex items-center w-full px-3 py-2 rounded-md text-base font-medium transition-colors ${
                    isCurrentPath(item.path)
                      ? 'text-purple-600 bg-purple-50'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="border-t border-gray-200 pt-3 px-3">
                <Button asChild className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                  <a href="mailto:info@herpower.ai" onClick={() => setShowMobileMenu(false)}>
                    <MailIcon className="h-4 w-4 mr-2" />
                    Contact Us
                  </a>
                </Button>
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <FooterSection />
    </div>
  );
};
