import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import AIProjects from '../AIProjects';
import type { HomeDictionary } from '@/lib/i18n';

jest.mock('next/link', () => {
  return function Link({ children, href, ...props }: { children: React.ReactNode; href: string; [key: string]: unknown }) {
    return <a href={href} {...props}>{children}</a>;
  };
});

jest.mock('next/image', () => {
  return function Image({ alt, ...props }: { src: string; alt: string; [key: string]: unknown }) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img alt={alt} {...props} />;
  };
});

const mockDict: HomeDictionary = {
  hero: {
    subtitle: '',
    titleLine1: 'Get your AI MVP live in 6 weeks.',
    titleLine2: '29 products shipped, every one documented.',
    approach: {
      title: 'My Approach',
      items: {
        problemFirst: { title: 'Problem First', description: 'desc' },
        aiTool: { title: 'AI as a Tool', description: 'desc' },
        productionReady: { title: 'Production-Ready', description: 'desc' },
        openEngineering: { title: 'Open Engineering', description: 'desc' },
      },
    },
  },
  aiProjects: {
    sectionTitle: 'AI Projects',
    sectionHeading: 'Production-Ready AI Systems',
    sectionDescription: 'Not experiments.',
    labels: { problem: 'Problem', solution: 'Solution', aiApproach: 'AI Approach', techStack: 'Tech Stack' },
    readNotes: 'Read full architecture notes',
  },
};

describe('AIProjects', () => {
  it('renders without crashing', () => {
    render(<AIProjects dict={mockDict} />);
    expect(screen.getByText('Production-Ready AI Systems')).toBeInTheDocument();
  });
});
