// [FRONTEND CHANGE START: Next.js Root Layout with SmoothScroll and Custom Cursor]
import './globals.css';
import CustomCursor from '../components/CustomCursor';
import SmoothScroll from '../components/SmoothScroll';

export const metadata = {
  title: 'Rakha Rendra | Creative Developer & UI/UX Designer',
  description: 'Turning ideas into exceptional digital experiences and interactive web products.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-surface-bg text-text-main font-body min-h-screen">
        <SmoothScroll>
          <CustomCursor />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
// [FRONTEND CHANGE END: Next.js Root Layout with SmoothScroll and Custom Cursor]