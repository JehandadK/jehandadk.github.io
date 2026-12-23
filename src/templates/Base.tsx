import { Background } from '@/background/Background';
import { careerData } from '@/data/career';
import { heroData } from '@/data/hero';
import { Meta } from '@/layout/Meta';
import { Career } from '@/templates/Career';
import { Hero } from '@/templates/Hero';
import { AppConfig } from '@/utils/AppConfig';

const Base = () => (
  <div className="text-gray-600 antialiased">
    <Meta
      title={AppConfig.title}
      description={AppConfig.description}
      canonical={`${AppConfig.url}/`}
    />
    <Background />
    <main className="relative z-10">
      <Hero
        name={heroData.name}
        roles={heroData.roles}
        scrollTargetId={heroData.scrollTargetId}
      />
      <Career id={heroData.scrollTargetId} jobs={careerData} />
    </main>
  </div>
);

export { Base };
