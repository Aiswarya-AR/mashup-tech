import { RouterProvider } from 'react-router-dom';
import router from './config/routes/Routes';
import { Provider } from 'react-redux';
import store from './store/store';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <RouterProvider router={router} fallbackElement={<p>Initial Load...</p>} />
    </Provider>
  );
}

export default App;
