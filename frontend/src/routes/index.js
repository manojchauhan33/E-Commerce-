import { createBrowserRouter } from 'react-router-dom'
import App from '../App'
import Home from '../pages/Home'
import Login from '../pages/Login'
import ForgotPassowrd from '../pages/ForgotPassowrd'
import SignUp from '../pages/SignUp'
import AdminPanel from '../pages/AdminPanel'
import AllUsers from '../pages/AllUsers'
import AllProducts from '../pages/AllProducts'
import CategoryProduct from '../pages/CategoryProduct'
import ProductDetails from '../pages/ProductDetails'
import Cart from '../pages/Cart'
import SearchProduct from '../pages/SearchProduct'
import Success from '../pages/Success'
import Cancel from '../pages/Cancel'
import OrderPage from '../pages/OrderPage'
import Content from '../pages/Contect'
import AboutUs from '../pages/AboutUs'
import AllOrders from '../pages/AllOrders'
import Profile from '../pages/YourProfile'
import EditProfile from '../pages/EditProfile'
import Costomise from '../pages/Costomise'


const router = createBrowserRouter([
    {
        path : "/",
        element : <App/>,

        children : [
            {
                path : "",
                element: <Home/>
            },
            {
                path : "login",
                element: <Login/>
            },
            {
                path : "forgot-password",
                element : <ForgotPassowrd />
            },
            {
                path:"sign-up",
                element: <SignUp />
            },{
                path : "product-category",
                element : <CategoryProduct/>
            },
            {
                path : "product/:id",
                element : <ProductDetails/>
            },
            {
                path : 'cart',
                element : <Cart/>
            },
            {
                path : "success",
                element : <Success/>
            },
            {
                path : "cancel",
                element : <Cancel/>
            },
            {
                path : "search",
                element : <SearchProduct/>
            },
            {
                path : "order",
                element : <OrderPage />
            },
            {
                path: "contect",
                element: <Content />
            },
            {
                path : "about",
                element : <AboutUs />
            },
            
            {
                path : "user-profile",
                element : <Profile />
            },
            {
                path : "edit-profile",
                element : <EditProfile />
            },
            {
                path : "costomise",
                element : <Costomise />
            },
            {
                path: "admin-panel",
                element: <AdminPanel />,
                children : [
                    {
                        path : "all-users",
                        element : <AllUsers/>
                    },{
                        path : "all-products",
                        element : <AllProducts/>
                    },

                    {
                        path : "all-orders",
                        element : <AllOrders />
                    }
                ]
            }
            
        ]
    }
])

export default router
