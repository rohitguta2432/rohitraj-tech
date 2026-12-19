import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import Footer from '../Footer';
import type { CommonDictionary } from '@/lib/i18n';

jest.mock('next/link', () => {
  return function Link({ children, href, ...props }: { children: React.ReactNode; href: string; [key: string]: unknown }) {
    return <a href={href} {...props}>{children}</a>;
  };
});

jest.mock('@/lib/supabase', () => ({
  subscribeEmail: jest.fn().mockResolvedValue({ success: true }),
}));

const mockDict: CommonDictionary = {
  nav: {
    projects: 'Projects',
    notes: 'Notes',
    about: 'About',
    contact: 'Contact',
    viewCurrentWork: 'View Current Work',
  },
  footer: {
    brand: 'Rohit Raj · Forward Deployed Engineer · AI Consultant',
  },
  buttons: {
    viewProjects: 'View AI Projects',
    engineeringNotes: 'Engineering Notes',
    github: 'GitHub',
    viewRepository: 'View Repository',
  },
  language: {
    switchLanguage: 'Language',
  },
  subscribe: {
    title: 'Get Updates',
    placeholder: 'Enter your email',
    button: 'Subscribe',
    success: 'Thanks for subscribing!',
    error: 'Something went wrong. Try again.',
  },
};

describe('Footer', () => {
  it('renders without crashing', () => {
    render(<Footer dict={mockDict} />);
    expect(screen.getByText('Rohit Raj · Forward Deployed Engineer · AI Consultant')).toBeInTheDocument();
  });
});
