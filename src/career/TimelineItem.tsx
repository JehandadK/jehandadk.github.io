import clsx from 'clsx';
import { m } from 'motion/react';
import Image from 'next/image';
import { useId, useState } from 'react';

import type { Job } from '@/data/career';

import { TiltCard } from './TiltCard';

type TimelineItemProps = {
  job: Job;
  /** Which side of the line the card sits on, on wide screens. */
  side: 'left' | 'right';
  defaultOpen?: boolean;
};

const TimelineItem = ({ job, side, defaultOpen }: TimelineItemProps) => {
  const [open, setOpen] = useState(Boolean(defaultOpen));
  const detailsId = useId();

  const summary = (
    <>
      <span className="flex h-14 w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-2 shadow-sm">
        <Image
          src={job.logo}
          alt=""
          width={80}
          height={56}
          className={clsx(
            'max-h-full w-auto object-contain',
            job.logoClassName,
          )}
        />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold text-gray-900 dark:text-white">
          {job.name}
        </span>
        <span className="block text-sm text-gray-700 dark:text-gray-300">
          {job.role}
        </span>
        <span className="block text-xs text-gray-600 dark:text-gray-400">
          {job.period}
        </span>
      </span>
    </>
  );

  return (
    <li className="relative pl-10 md:grid md:grid-cols-2 md:pl-0">
      <m.span
        aria-hidden="true"
        className="absolute left-4 top-10 size-3 rounded-full bg-[#4ecdc4] ring-4 ring-gray-100 dark:ring-gray-900 md:left-1/2"
        initial={{ scale: 0, x: '-50%' }}
        whileInView={{ scale: 1, x: '-50%' }}
        viewport={{ once: true, margin: '-20% 0px' }}
        transition={{ type: 'spring', stiffness: 300, damping: 14 }}
      />
      <m.div
        className={side === 'right' ? 'md:col-start-2 md:pl-10' : 'md:pr-10'}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <TiltCard>
          <h3>
            {job.story ? (
              <button
                type="button"
                aria-expanded={open}
                aria-controls={detailsId}
                onClick={() => setOpen((current) => !current)}
                className="flex w-full items-center gap-4 rounded-xl p-5 text-left"
              >
                {summary}
                <svg
                  className={clsx(
                    'size-5 shrink-0 text-gray-500 transition-transform duration-300 dark:text-gray-400',
                    open && 'rotate-180',
                  )}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
            ) : (
              <a
                href={job.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center gap-4 rounded-xl p-5"
              >
                {summary}
                <span
                  aria-hidden="true"
                  className="text-gray-500 dark:text-gray-400"
                >
                  ↗
                </span>
              </a>
            )}
          </h3>

          {job.story && (
            <div
              id={detailsId}
              className={clsx(
                'grid transition-all duration-300 ease-out',
                open
                  ? 'visible grid-rows-[1fr] opacity-100'
                  : 'invisible grid-rows-[0fr] opacity-0',
              )}
            >
              <div className="overflow-hidden">
                <div className="px-5 pb-5">
                  <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                    {job.story}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {job.highlights?.map((highlight) => (
                      <li
                        key={highlight}
                        className="rounded-full bg-gray-200 px-3 py-1 text-xs text-gray-700 dark:bg-gray-700 dark:text-gray-200"
                      >
                        {highlight}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={job.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
                  >
                    Visit {job.name} <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </div>
          )}
        </TiltCard>
      </m.div>
    </li>
  );
};

export { TimelineItem };
