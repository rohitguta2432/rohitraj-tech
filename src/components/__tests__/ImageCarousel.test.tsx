import '@testing-library/jest-dom';
import { fireEvent, render, screen } from '@testing-library/react';
import ImageCarousel from '../ImageCarousel';

jest.mock('next/image', () => ({
  __esModule: true,
  default: function Image({ alt }: { alt: string }) {
    return <span role="img" aria-label={alt} />;
  },
}));

const images = [
  { src: '/one.png', caption: 'One' },
  { src: '/two.png', caption: 'Two' },
];

describe('ImageCarousel', () => {
  it('renders nothing without images, and shows them if they arrive later', () => {
    const { container, rerender } = render(<ImageCarousel images={[]} projectName="Demo" />);
    expect(container).toBeEmptyDOMElement();
    rerender(<ImageCarousel images={images} projectName="Demo" />);
    expect(screen.getByRole('img', { name: 'Demo - One' })).toBeInTheDocument();
  });

  it('wraps around in both directions', () => {
    render(<ImageCarousel images={images} projectName="Demo" />);
    fireEvent.click(screen.getByRole('button', { name: 'Previous image' }));
    expect(screen.getByRole('img', { name: 'Demo - Two' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Next image' }));
    expect(screen.getByRole('img', { name: 'Demo - One' })).toBeInTheDocument();
  });

  it('follows the keyboard while zoomed and gives the page its scroll back on Escape', () => {
    render(<ImageCarousel images={images} projectName="Demo" />);
    fireEvent.click(screen.getByText('Click to zoom'));
    expect(document.body.style.overflow).toBe('hidden');
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(screen.getAllByRole('img', { name: 'Demo - Two' })).toHaveLength(2);
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('button', { name: 'Close zoom' })).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe('');
  });
});
