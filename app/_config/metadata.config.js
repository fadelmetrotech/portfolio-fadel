/** @type {import('next').Metadata} */
export const rootMetadata = {
  metadataBase: new URL('https://fadel.dev/'),
  title: {
    template: '%s | Fadel Abderrahmane',
    default: 'Fadel Abderrahmane • AI Engineer & Full-Stack Developer',
  },
  description:
    'Building the AI Voice of Algeria. Specializing in Large Language Models, custom Text-to-Speech synthesis, intelligent automation, and high-performance full-stack web applications.',
  generator: 'Fadel Abderrahmane',
  applicationName: 'Fadel Abderrahmane Portfolio',
  referrer: 'origin-when-cross-origin',
  keywords: [
    'AI Engineer',
    'Full-Stack Developer',
    'LLM',
    'Text-to-Speech',
    'Algeria',
    'Voice AI',
  ],
  authors: [{ name: 'Fadel Abderrahmane' }],
  creator: 'Fadel Abderrahmane',
  publisher: 'Fadel Abderrahmane',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};
