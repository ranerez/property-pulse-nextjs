import '@/assets/styles/globals.css';

export const metadata = {
  title: 'Next.js App',
  description: 'A Next.js application with a custom layout.',
};

const Main = ({ children }: { children: React.ReactNode }) => {
  return (
    <html>
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
};

export default Main;
