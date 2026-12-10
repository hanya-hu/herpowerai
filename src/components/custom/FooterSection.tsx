import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { FacebookIcon, TwitterIcon, LinkedinIcon, InstagramIcon, YoutubeIcon } from 'lucide-react';
import socialLinksData from '@/data/socialLinks.json';
import announcementsData from '@/data/announcements.json';
import legalData from '@/data/legal.json';
import contactsData from '@/data/contacts.json';

interface Announcement {
  id: string;
  title: string;
  content: string;
  createdAt: string;
}

interface SocialLink {
  id: string;
  platform: string;
  url: string;
  icon: string;
  order: number;
  status: string;
}

interface ContactInfo {
  id: string;
  location: string;
  phone: string;
  email: string;
  order: number;
  status: string;
}

type LegalType = 'terms' | 'privacy' | 'cookies';

const socialLinks = (socialLinksData as SocialLink[])
  .filter((s) => !s.status || s.status === 'active')
  .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

const announcements = announcementsData as Announcement[];
const legalContent = legalData as Record<LegalType, string>;
const contacts = (contactsData as ContactInfo[])
  .filter((c) => !c.status || c.status === 'active')
  .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

const getIconComponent = (iconName: string) => {
  const name = iconName.toLowerCase();
  switch (name) {
    case 'facebook':
      return <FacebookIcon className="h-4 w-4" />;
    case 'twitter':
    case 'x':
    case 'x.com':
      return <TwitterIcon className="h-4 w-4" />;
    case 'linkedin':
      return <LinkedinIcon className="h-4 w-4" />;
    case 'instagram':
      return <InstagramIcon className="h-4 w-4" />;
    case 'youtube':
      return <YoutubeIcon className="h-4 w-4" />;
    case 'pinterest':
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
        </svg>
      );
    default:
      return null;
  }
};

export const FooterSection = () => {
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null);
  const [viewingLegal, setViewingLegal] = useState<LegalType | null>(null);
  const currentYear = new Date().getFullYear();

  const legalTitles: Record<LegalType, string> = {
    terms: 'Terms of Service',
    privacy: 'Privacy Policy',
    cookies: 'Cookie Policy'
  };

  return (
    <>
      <footer className="bg-gradient-to-r from-purple-900 to-pink-900 text-white w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Connect with us */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Connect with Us</h3>
              <div className="flex flex-col space-y-2">
                {socialLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-pink-300 transition-colors flex items-center gap-2"
                  >
                    {getIconComponent(link.icon)}
                    {link.platform}
                  </a>
                ))}
              </div>
            </div>

            {/* Announcements */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Announcements</h3>
              <div className="space-y-3">
                {announcements.slice(0, 3).map((announcement) => (
                  <div key={announcement.id} className="text-sm">
                    <div className="font-medium">{announcement.title}</div>
                    <div className="text-white/80 text-xs line-clamp-1">{announcement.content}</div>
                    <button
                      onClick={() => setSelectedAnnouncement(announcement)}
                      className="text-pink-300 hover:text-pink-200 text-xs mt-1 underline"
                    >
                      more
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Legal */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Legal</h3>
              <div className="flex flex-col space-y-2 text-sm">
                <button onClick={() => setViewingLegal('terms')} className="hover:text-pink-300 transition-colors text-left">
                  Terms of Service
                </button>
                <button onClick={() => setViewingLegal('privacy')} className="hover:text-pink-300 transition-colors text-left">
                  Privacy Policy
                </button>
                <button onClick={() => setViewingLegal('cookies')} className="hover:text-pink-300 transition-colors text-left">
                  Cookie Policy
                </button>
              </div>
            </div>

            {/* Contact Us */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Contact Us</h3>
              <div className="space-y-3 text-sm">
                {contacts.map((contact) => (
                  <div key={contact.id}>
                    <div className="font-medium">{contact.location}</div>
                    <div className="text-white/80">{contact.phone}</div>
                    <a href={`mailto:${contact.email}`} className="text-white/80 hover:text-pink-300 underline">
                      {contact.email}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-white/20 mt-8 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">H</span>
                </div>
                <span className="text-xl font-bold">HerPowerAI</span>
              </div>
              <div className="text-sm text-white/80">
                © {currentYear} HerPowerAI. All rights reserved.
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Announcement Detail Modal */}
      <Dialog open={!!selectedAnnouncement} onOpenChange={(open) => !open && setSelectedAnnouncement(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{selectedAnnouncement?.title}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-gray-700 whitespace-pre-wrap">{selectedAnnouncement?.content}</p>
            <div className="text-xs text-gray-500">
              Posted on {selectedAnnouncement?.createdAt ? new Date(selectedAnnouncement.createdAt).toLocaleDateString() : ''}
            </div>
            <div className="flex justify-end">
              <Button onClick={() => setSelectedAnnouncement(null)}>Close</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Legal View Modal */}
      <Dialog open={!!viewingLegal} onOpenChange={(open) => !open && setViewingLegal(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{viewingLegal ? legalTitles[viewingLegal] : ''}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-sm text-gray-700 whitespace-pre-wrap">
              {viewingLegal ? legalContent[viewingLegal] : ''}
            </p>
            <div className="flex justify-end">
              <Button onClick={() => setViewingLegal(null)}>Close</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
