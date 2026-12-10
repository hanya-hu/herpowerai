import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CalendarIcon, ExternalLinkIcon } from 'lucide-react';

const LUMA_CALENDAR_EMBED_URL = 'https://lu.ma/embed/calendar/cal-7NibxUYGW25ckMs/events';
const LUMA_CALENDAR_PAGE_URL = 'https://lu.ma/cal-7NibxUYGW25ckMs';

export const Events = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        {/* Header with Background Image */}
        <div
          className="relative bg-cover bg-center rounded-lg overflow-hidden"
          style={{ backgroundImage: 'url(/media/hero-banner.jpg)' }}
        >
          <div className="absolute inset-0 bg-black/45"></div>
          <div className="relative text-center space-y-4 py-16 px-4">
            <h1 className="text-4xl font-bold text-white drop-shadow-lg">
              Community Events
            </h1>
            <p className="text-xl text-white max-w-3xl mx-auto leading-relaxed drop-shadow-md">
              Join our upcoming workshops, fireside chats, and community meetups on Luma.
            </p>
            <div className="pt-2">
              <Button
                asChild
                className="bg-purple-600 hover:bg-purple-700 text-white"
              >
                <a href={LUMA_CALENDAR_PAGE_URL} target="_blank" rel="noopener noreferrer">
                  <CalendarIcon className="h-4 w-4 mr-2" />
                  Open Luma Event Page
                  <ExternalLinkIcon className="h-4 w-4 ml-2" />
                </a>
              </Button>
            </div>
          </div>
        </div>

        {/* Luma Calendar Embed */}
        <Card>
          <CardHeader>
            <CardTitle>Upcoming &amp; Past Events</CardTitle>
            <CardDescription>
              Live schedule synced directly from our Luma calendar
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="w-full overflow-hidden rounded-lg border">
              <iframe
                src={LUMA_CALENDAR_EMBED_URL}
                title="HerPower AI Luma Events Calendar"
                width="100%"
                height="680"
                frameBorder="0"
                style={{ border: '1px solid #bfcbda88', borderRadius: '4px' }}
                allowFullScreen
                aria-hidden="false"
                tabIndex={0}
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Events;
