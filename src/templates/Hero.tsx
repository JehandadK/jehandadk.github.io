import { HeroIntro } from '@/hero/HeroIntro';
import { Section } from '@/layout/Section';
import { NavbarTwoColumns } from '@/navigation/NavbarTwoColumns';
import { SocialNav } from '@/navigation/SocialNav';

type HeroProps = {
  name: string;
  roles: string[];
  scrollTargetId: string;
};

const Hero = ({ name, roles, scrollTargetId }: HeroProps) => (
  <div className="flex min-h-screen flex-col">
    <Section yPadding="py-6">
      <NavbarTwoColumns>
        <SocialNav />
      </NavbarTwoColumns>
    </Section>

    <Section yPadding="flex-grow flex items-center justify-center">
      <HeroIntro name={name} roles={roles} />
    </Section>

    <div className="hero-fade flex justify-center pb-8">
      <a
        href={`#${scrollTargetId}`}
        aria-label="Scroll to career"
        className="animate-bounce rounded-full p-2 text-gray-600 transition-colors duration-200 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200"
      >
        <svg
          className="size-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </a>
    </div>
  </div>
);

export { Hero };
