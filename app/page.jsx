import {
  Contact,
  Description,
  Experience,
  Header,
  Navbar,
  Project,
  SliceSection,
  Thumbnail,
  Transition,
} from '@/layout';

/** @type {import('next').Metadata} */
export const metadata = {
  title: 'Home | Fadel Abderrahmane',
  description:
    'Building the AI Voice of Algeria. Specializing in Large Language Models, custom Text-to-Speech synthesis, intelligent automation, and high-performance full-stack web applications.',
};

export default function Home() {
  return (
    <Transition>
      <Navbar />
      <Header />
      <main>
        <Description />
        <Experience />
        <Thumbnail />
        <Project />
        <SliceSection />
      </main>
      <Contact />
    </Transition>
  );
}
