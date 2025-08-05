const express = require('express')


const router = express.Router()

const userSignUpController = require("../controller/user/userSignUp")
const userSignInController = require('../controller/user/userSignIn')
const userDetailsController = require('../controller/user/userDetails')
const authToken = require('../middleware/authToken')
const userLogout = require('../controller/user/userLogout')
const allUsers = require('../controller/user/allUsers')
const updateUser = require('../controller/user/updateUser')
const UploadProductController = require('../controller/product/uploadProduct')
const getProductController = require('../controller/product/getProduct')
const updateProductController = require('../controller/product/updateProduct')
const getCategoryProduct = require('../controller/product/getCategoryProductOne')
const getCategoryWiseProduct = require('../controller/product/getCategoryWiseProduct')
const getProductDetails = require('../controller/product/getProductDetails')
const addToCartController = require('../controller/user/addToCartController')
const countAddToCartProduct = require('../controller/user/countAddToCartProduct')
const addToCartViewProduct = require('../controller/user/addToCartViewProduct')
const updateAddToCartProduct = require('../controller/user/updateAddToCartProduct')
const deleteAddToCartProduct = require('../controller/user/deleteAddToCartProduct')
const searchProduct = require('../controller/product/searchProduct')
const filterProductController = require('../controller/product/filterProduct')
const paymentController = require('../controller/order/paymentController')
const webhooks = require('../controller/order/webhooks')
const orderController = require('../controller/order/order.controller')
const forgotPasswordController = require('../controller/user/forgotPasswordController')
const verifyPayment = require('../controller/order/verifyPayment')
const codOrderController = require('../controller/order/codOrderController')
const getAllOrdersForAdmin = require('../controller/order/getAllOrdersForAdmin')
const updateOrderStatus = require('../controller/order/updateOrderStatus')
const cancelOrder = require('../controller/order/cancelOrder')
const cancelSingleItem = require('../controller/order/cancelSingleItem')
const deleteCancelledItem = require('../controller/order/deleteCancelledProduct')
const deleteOrder = require('../controller/order/deleteOrder')
const { createCustomPerfume } = require('../controller/order/customisationController')




router.post("/signup",userSignUpController)
router.post("/signin",userSignInController)
router.get("/user-details",authToken,userDetailsController)
router.get("/userLogout",userLogout)


//admin panel
router.get("/all-user",authToken,allUsers)
router.post("/update-user",authToken,updateUser)


//upload
router.post("/upload-product",authToken,UploadProductController)
router.get("/get-product",getProductController)
router.post("/update-product",authToken,updateProductController)
router.get("/get-categoryProduct",getCategoryProduct)
router.post("/category-product",getCategoryWiseProduct)
router.post("/product-details",getProductDetails)
router.get("/search",searchProduct)
router.post("/filter-product",filterProductController)



//card 
router.post("/addtocart",authToken,addToCartController)
router.get("/countAddToCartProduct",authToken,countAddToCartProduct)
router.get("/view-card-product",authToken,addToCartViewProduct)
router.post("/update-cart-product",authToken,updateAddToCartProduct)
router.post("/delete-cart-product",authToken,deleteAddToCartProduct)

// payment
router.post('/checkout',authToken,paymentController)
router.post('/webhook',webhooks)  // api/webhook
router.get('/order-list',authToken,orderController)

router.post("/forgot-password", forgotPasswordController);

router.post('/api/verify-payment', verifyPayment)




router.post("/cod-order", authToken, codOrderController);

router.get("/all-orders",authToken, getAllOrdersForAdmin);
router.post('/update-order-status', authToken, updateOrderStatus);

router.patch("/order-cancel/:orderId", authToken, cancelOrder);

router.patch("/cancel-single-item",authToken, cancelSingleItem);

router.patch("/delete-cancelled-item", authToken, deleteCancelledItem);
router.delete("/delete-order/:id", deleteOrder);


router.post("/custom-perfume", createCustomPerfume);






module.exports = router