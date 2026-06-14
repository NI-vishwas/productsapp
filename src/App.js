import logo from './logo.svg';
import './App.css';
import Home from './Pages/Home';
import Page404 from './Pages/Page404'

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Layout from './Components/Layout';
import AddProduct from './Pages/AddProduct';
import Register from './Pages/Register';

const router = createBrowserRouter([
  {
    element: <Layout />,
    errorElement: <Page404 />,
    children:[
      { path:"/", element: <Home />},
      { path: "addProduct", element: <AddProduct />},
      { path: "register", element:<Register /> }
    ],
  },
]);

function App() {

  return (
    <RouterProvider router={router} />
  );
}

export default App;
