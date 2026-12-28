import './globals.css';
import './photo.css';
import './scene.css';
import Site from '../components/Site';

export const metadata = {
  title: 'Global Kitchen Center | Pots for everyday living',
  description: 'Explore plastic planters and household products from Global Kitchen Center in Kathmandu, Nepal. Retail and wholesale enquiries welcome.'
};

export default function RootLayout({ children }) {
  return <html lang="en"><body><Site>{children}</Site></body></html>;
}
