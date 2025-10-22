import './globals.css';
import Providers from '../components/Providers';
export const metadata = { title: 'ITAM Demo', description: 'IT Asset Management Demo' };
export default function RootLayout({ children }){
  return (
    <html lang='en'>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
