import { Card, CardContent } from '@/components/ui/card';
import { ExternalLinkIcon } from 'lucide-react';
import teamProfilesData from '@/data/teamProfiles.json';

interface TeamProfileItem {
  id: string;
  name: string;
  position: string;
  bio?: string;
  photoUrl: string;
  personalUrl?: string;
  sections: string[];
  order?: number;
  status?: string;
}

const profiles = (teamProfilesData as TeamProfileItem[])
  .filter((p) => !p.status || p.status === 'active')
  .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

const ProfileCard = ({ profile, showBio }: { profile: TeamProfileItem; showBio: boolean }) => (
  <Card className="overflow-hidden hover:shadow-lg transition-shadow">
    <CardContent className="p-0">
      <div className="flex flex-col">
        <img
          src={profile.photoUrl}
          alt={profile.name}
          className="w-full aspect-square object-cover"
        />
        <div className="p-6 text-center space-y-2">
          {profile.personalUrl ? (
            <a
              href={profile.personalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xl font-bold text-purple-600 hover:text-purple-700 flex items-center justify-center gap-1"
            >
              {profile.name}
              <ExternalLinkIcon className="h-4 w-4" />
            </a>
          ) : (
            <h3 className="text-xl font-bold text-gray-900">{profile.name}</h3>
          )}
          <p className="text-sm font-medium text-gray-600">{profile.position}</p>
          {showBio && profile.bio && (
            <p className="text-sm text-gray-500 mt-2">{profile.bio}</p>
          )}
        </div>
      </div>
    </CardContent>
  </Card>
);

const About = () => {
  const getProfilesBySection = (section: 'team' | 'advisor' | 'leader') =>
    profiles.filter((p) => p.sections.includes(section));

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header with Background Image */}
        <div
          className="relative bg-cover bg-center rounded-lg overflow-hidden"
          style={{ backgroundImage: 'url(/media/hero-banner.jpg)' }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="relative text-center space-y-4 py-16 px-4">
            <h1 className="text-4xl font-bold text-white drop-shadow-lg">
              About Us
            </h1>
            <p className="text-xl text-white max-w-3xl mx-auto leading-relaxed drop-shadow-md">
              Meet the amazing people behind HerPower AI.
            </p>
          </div>
        </div>
      </div>

      {/* Meet the Team Section */}
      <section className="py-16 bg-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Meet the Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {getProfilesBySection('team').map((profile) => (
              <ProfileCard key={profile.id} profile={profile} showBio={true} />
            ))}
          </div>
        </div>
      </section>

      {/* Advisory Council Section */}
      <section className="py-16 bg-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Advisory Council</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {getProfilesBySection('advisor').map((profile) => (
              <ProfileCard key={profile.id} profile={profile} showBio={false} />
            ))}
          </div>
        </div>
      </section>

      {/* Community Leaders Section */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Community Leaders</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {getProfilesBySection('leader').map((profile) => (
              <ProfileCard key={profile.id} profile={profile} showBio={false} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
