import '../styles/global.css';

import { domAnimation, LazyMotion, MotionConfig } from 'motion/react';
import type { AppProps } from 'next/app';

import { ThemeProvider } from '../context/ThemeContext';

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider>
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">
          <Component {...pageProps} />
        </MotionConfig>
      </LazyMotion>
    </ThemeProvider>
  );
}

export default MyApp;
