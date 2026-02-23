
import EkomartHome from '@/themes/ekomart/pages/EkomartHome';
import ElectroHome from '@/themes/electro/pages/electroHome/ElectroHome';
import MarketProHome from '@/themes/marketpro/pages/marketProHome/MarketProHome';
import ThemeSelector from '@/themes/themeSelector/ThemeSelector';
import { createBrowserRouter } from 'react-router-dom';

const router = createBrowserRouter([
  {
    id: 'root',
    path: '/',
    loader() {
      return false;
    },
    element: <ThemeSelector />,
    children: [
      {
        path: 'ekomart',
        element: <EkomartHome />,
        id: 'ekomart',
      },
      {
        path: 'marketpro',
        element:<MarketProHome />,
        id: 'marketpro',
      },
      {
        path: 'electro',
        element: <ElectroHome />,
        id: 'electro',
      },
    ],
  }]);
export default router;
