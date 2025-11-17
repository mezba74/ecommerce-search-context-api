import { createBrowserRouter } from "react-router";
import RootLayout from '../Router/RootLayout'
import Home from '../Components/Home'
import Product from "../Components/Product";
import ProductDetails from "../Components/ProductDetails";
import Carts from "../Components/Carts";
export const router = createBrowserRouter([
    {
        path: '/',
        element: <RootLayout></RootLayout>,
        children: [
            {
                index: true,
                element: <Home></Home>,
                loader: () => fetch('/data.json')
            },
            {
                path: '/products',
                element: <Product></Product>,
                loader: () => fetch('/data.json')
            },
            {
                path: '/products-details/:id',
                element: <ProductDetails></ProductDetails>,
                loader: async ({ params }) => {
                    const data = await fetch('/data.json')
                    const res = await data.json()
                    const filterData = res.find((product) => product.id === parseInt(params.id))
                    return filterData
                }
            },
            {
                path: '/carts',
                element: <Carts></Carts>

            }
        ]
    }
])