import React, { useState, useEffect, Suspense } from "react";
import { BrowserRouter as Router, Route, Switch } from "react-router-dom";
import { useDispatch } from "react-redux";
import { load_UserProfile } from "./actions/userAction";
import axios from "axios";
import CricketBallLoader from "./component/layouts/loader/Loader";
import PrivateRoute from "./component/Route/PrivateRoute";
import { SpeedInsights } from "@vercel/speed-insights/react";
import "./App.css";
import Header from "./component/layouts/Header1.jsx/Header";
import Payment from "./component/Cart/Payment";
import Home from "./component/Home/Home";
import Services from "./Terms&Condtions/Service";
import Footer from "./component/layouts/Footer/Footer";
import ProductDetails from "./component/Product/ProductDetails";
import Products from "./component/Product/Products";
import Signup from "./component/User/SignUp";
import Login from "./component/User/Login";
import Profile from "./component/User/Profile";
import UpdateProfile from "./component/User/UpdateProfile";
import UpdatePassword from "./component/User/UpdatePassword";
import ForgetPassword from "./component/User/ForgetPassword";
import ResetPassword from "./component/User/ResetPassword";
import Shipping from "./component/Cart/Shipping";
import Cart from "./component/Cart/Cart";
import ConfirmOrder from "./component/Cart/ConfirmOrder";
import OrderSuccess from "./component/Cart/OrderSuccess";
import MyOrder from "./component/order/MyOrder";
import ContactForm from "./Terms&Condtions/Contact";
import AboutUsPage from "./Terms&Condtions/Aboutus";
import ReturnPolicyPage from "./Terms&Condtions/Return";
import TermsUse from "./Terms&Condtions/TermsAndUse";
import TermsAndConditions from "./Terms&Condtions/TermsCondtion";
import PrivacyPolicy from "./Terms&Condtions/Privacy";

axios.defaults.withCredentials = true;

const LazyDashboard = React.lazy(() => import("./component/Admin/Dashboard"));
const LazyProductList = React.lazy(() => import("./component/Admin/ProductList"));
const LazyOrderList = React.lazy(() => import("./component/Admin/OrderList"));
const LazyUserList = React.lazy(() => import("./component/Admin/UserList"));
const LazyUpdateProduct = React.lazy(() => import("./component/Admin/UpdateProduct"));
const LazyProcessOrder = React.lazy(() => import("./component/Admin/ProcessOrder"));
const LazyUpdateUser = React.lazy(() => import("./component/Admin/UpdateUser"));
const LazyNewProduct = React.lazy(() => import("./component/Admin/NewProduct"));
const LazyProductReviews = React.lazy(() => import("./component/Admin/ProductReviews"));

function App() {
  const [razorpayKey, setRazorpayKey] = useState("");
  const dispatch = useDispatch();

  // Fetch Razorpay key from backend
  async function getRazorpayKey() {
    try {
      const { data } = await axios.get("/api/v1/razorpaykey");
      if (data.razorpayKey) {
        sessionStorage.setItem("razorpayKey", JSON.stringify(data.razorpayKey));
        setRazorpayKey(data.razorpayKey);
      }
    } catch (error) {
      console.error("Error fetching Razorpay key:", error);
    }
  }

  useEffect(() => {
    const key = sessionStorage.getItem("razorpayKey");
    if (key) {
      setRazorpayKey(JSON.parse(key));
    } else {
      getRazorpayKey();
    }
  }, []);

  useEffect(() => {
    dispatch(load_UserProfile());
  }, [dispatch]);

  return (
    <>
      <Router>
        <SpeedInsights />
        <Switch>
          <Route exact path="/" render={() => (<><Header /><Home /><Services /><Footer /></>)} />
          <Route exact path="/product/:id" render={() => (<><Header /><ProductDetails /><Services /><Footer /></>)} />
          <Route exact path="/products" render={() => (<><Header /><Products /><Services /><Footer /></>)} />
          <Route path="/products/:keyword" render={() => (<><Header /><Products /><Services /><Footer /></>)} />
          <Route exact path="/signup" render={() => (<><Header /><Signup /><Services /><Footer /></>)} />
          <Route exact path="/login" render={() => (<><Header /><Login /><Services /><Footer /></>)} />
          <Route exact path="/password/forgot" render={() => (<><Header /><ForgetPassword /><Services /><Footer /></>)} />
          <Route exact path="/password/reset/:token" render={() => (<><Header /><ResetPassword /><Services /><Footer /></>)} />
          <Route exact path="/cart" render={() => (<><Header /><Cart /><Services /><Footer /></>)} />
          <Route exact path="/policy/return" render={() => (<><Header /><ReturnPolicyPage /><Services /><Footer /></>)} />
          <Route exact path="/policy/Terms" render={() => (<><Header /><TermsUse /><Services /><Footer /></>)} />
          <Route exact path="/policy/privacy" render={() => (<><Header /><PrivacyPolicy /><Services /><Footer /></>)} />
          <Route exact path="/terms/conditions" render={() => (<><Header /><TermsAndConditions /><Services /><Footer /></>)} />
          <Route exact path="/contact" render={() => (<><Header /><ContactForm /><Footer /></>)} />
          <Route exact path="/about_us" render={() => (<><Header /><AboutUsPage /><Footer /></>)} />
          <Route exact path="/account" render={() => (<><Header /><PrivateRoute exact path="/account" component={Profile} /><Services /><Footer /></>)} />
          <Route exact path="/profile/update" render={() => (<><Header /><PrivateRoute exact path="/profile/update" component={UpdateProfile} /><Services /><Footer /></>)} />
          <Route exact path="/password/update" render={() => (<><Header /><PrivateRoute exact path="/password/update" component={UpdatePassword} /><Services /><Footer /></>)} />
          <Route exact path="/orders" render={() => (<><Header /><PrivateRoute exact path="/orders" component={MyOrder} /><Services /><Footer /></>)} />
          <Route exact path="/shipping" render={() => (<><Header /><PrivateRoute exact path="/shipping" component={Shipping} /><Services /><Footer /></>)} />
          <Route exact path="/order/confirm" render={() => (<><Header /><PrivateRoute exact path="/order/confirm" component={ConfirmOrder} /><Services /><Footer /></>)} />
          <Route exact path="/success" render={() => (<><Header /><PrivateRoute exact path="/success" component={OrderSuccess} /><Services /><Footer /></>)} />
        </Switch>

        {/* Admin routes */}
        <Suspense fallback={<CricketBallLoader />}>
          <Switch>
            <PrivateRoute isAdmin={true} exact path="/admin/dashboard" component={LazyDashboard} />
            <PrivateRoute isAdmin={true} exact path="/admin/products" component={LazyProductList} />
            <PrivateRoute isAdmin={true} exact path="/admin/product/:id" component={LazyUpdateProduct} />
            <PrivateRoute isAdmin={true} exact path="/admin/reviews" component={LazyProductReviews} />
            <PrivateRoute isAdmin={true} exact path="/admin/orders" component={LazyOrderList} />
            <PrivateRoute isAdmin={true} exact path="/admin/order/:id" component={LazyProcessOrder} />
            <PrivateRoute isAdmin={true} exact path="/admin/new/product" component={LazyNewProduct} />
            <PrivateRoute isAdmin={true} exact path="/admin/users" component={LazyUserList} />
            <PrivateRoute isAdmin={true} exact path="/admin/user/:id" component={LazyUpdateUser} />
          </Switch>
        </Suspense>

        {/* Razorpay Payment Route */}
        <Route exact path="/process/payment">
          <Header />
          <PrivateRoute
            exact
            path="/process/payment"
            render={() => <Payment razorpayKey={razorpayKey} />}
          />
        </Route>
      </Router>
    </>
  );
}

export default App;
