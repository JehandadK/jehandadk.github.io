import type { CSSProperties } from 'react';

import { RoleTicker } from './RoleTicker';

type HeroIntroProps = {
  name: string;
  roles: string[];
};

const HeroIntro = ({ name, roles }: HeroIntroProps) => {
  let letterIndex = 0;

  return (
    <header className="text-center">
      <h1 className="font-heading text-5xl font-black leading-tight tracking-tight md:text-6xl">
        <span className="sr-only">{name}</span>
        <span aria-hidden="true">
          {name.split(' ').map((word) => (
            <span
              key={word}
              className="mx-[0.12em] inline-block whitespace-nowrap"
            >
              {Array.from(word).map((letter) => {
                const index = letterIndex;
                letterIndex += 1;
                return (
                  <span
                    key={index}
                    className="hero-letter"
                    style={{ '--i': index } as CSSProperties}
                  >
                    {letter}
                  </span>
                );
              })}
            </span>
          ))}
        </span>
      </h1>
      <div className="hero-fade mb-16 mt-6 font-body text-lg font-light tracking-wide text-gray-600 dark:text-gray-300 md:text-xl lg:text-2xl">
        <RoleTicker roles={roles} />
      </div>
    </header>
  );
};

export { HeroIntro };
