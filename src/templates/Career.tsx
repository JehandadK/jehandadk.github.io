import { m, useScroll, useSpring } from 'motion/react';
import { useRef } from 'react';

import { TimelineItem } from '@/career/TimelineItem';
import type { Job } from '@/data/career';
import { Section } from '@/layout/Section';

type CareerProps = {
  id: string;
  jobs: Job[];
};

const Career = ({ id, jobs }: CareerProps) => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 70%', 'end 70%'],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  const firstWithStory = jobs.findIndex((job) => job.story);

  return (
    <section id={id}>
      <Section yPadding="py-16">
        <div className="mb-16 text-center">
          <h2 className="mb-6 text-4xl font-bold text-gray-900 dark:text-white md:text-5xl">
            Companies I&apos;ve Worked With
          </h2>
          <p className="mx-auto max-w-3xl text-xl text-gray-600 dark:text-gray-300">
            A journey through my career spanning startups, enterprises, and
            everything in between
          </p>
        </div>

        <div ref={timelineRef} className="relative">
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-4 w-0.5 -translate-x-1/2 bg-gray-300 dark:bg-gray-700 md:left-1/2"
          >
            <m.div
              style={{ scaleY: lineScale }}
              className="size-full origin-top bg-gradient-to-b from-[#ff6b6b] via-[#4ecdc4] to-[#dda0dd]"
            />
          </div>
          <ol className="space-y-8 md:space-y-6">
            {jobs.map((job, index) => (
              <TimelineItem
                key={job.name}
                job={job}
                side={index % 2 === 0 ? 'left' : 'right'}
                defaultOpen={index === firstWithStory}
              />
            ))}
          </ol>
        </div>

        <div
          aria-hidden="true"
          className="relative mt-12 h-32 text-4xl opacity-30"
        >
          <span className="absolute left-10 top-10 animate-bounce">💻</span>
          <span className="animate-spin-slow absolute left-1/2 top-8 -ml-8 text-6xl">
            ⚙️
          </span>
          <span className="absolute right-10 top-10 animate-bounce [animation-delay:0.5s]">
            🚀
          </span>
        </div>
      </Section>
    </section>
  );
};

export { Career };
