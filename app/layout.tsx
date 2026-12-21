import '@/assets/styles/globals.css';
import { Suspense } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AuthProvider from '@/components/AuthProvider';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { GlobalProvider } from '@/context/GlobalContext';
import 'photoswipe/dist/photoswipe.css';

export const metadata = {
  title: 'Next.js App',
  description: 'A Next.js application with a custom layout.',
};

const Main = ({ children }: { children: React.ReactNode }) => {
  return (
    <AuthProvider>
      <GlobalProvider>
        <html lang='en' suppressHydrationWarning>
          <body suppressHydrationWarning>
            {/* Navbar reads the URL, which isn't known while prerendering dynamic routes */}
            <Suspense
              fallback={
                <nav className='h-20 bg-blue-700 border-b border-blue-500' />
              }
            >
              <Navbar />
            </Suspense>
            <main>{children}</main>
            <Footer />
            <ToastContainer />
          </body>
        </html>
      </GlobalProvider>
    </AuthProvider>
  );
};
export default Main;
