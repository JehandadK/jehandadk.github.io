import type { GetStaticProps, NextPage } from 'next';
import Head from 'next/head';

import DevicePreview from '../components/DevicePreview';

const PreviewPage: NextPage = () => {
  return (
    <>
      <Head>
        <title>Device Preview - Visual Testing Tool</title>
        <meta
          name="description"
          content="Visual testing tool for responsive design and animations"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <DevicePreview url="http://localhost:4005" />
    </>
  );
};

// Local tool only: leave it out of the exported production site.
export const getStaticProps: GetStaticProps = async () =>
  process.env.NODE_ENV === 'production' ? { notFound: true } : { props: {} };

export default PreviewPage;
