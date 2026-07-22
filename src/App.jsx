import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Category from "./pages/Category";
import MenuManagement from "./pages/MenuManagement";
import TableManagement from "./pages/TableManagement";
import OrderManagement from "./pages/OrderManagement";
import BillManagement from "./pages/BillManagement";
import PaymentManagement from "./pages/PaymentManagement";
import FeedbackManagement from "./pages/FeedbackManagement";
import Reports from "./pages/Reports";
import Logout from "./pages/Logout";
import OrderStatus from "./pages/OrderStatus";
import Checkout from "./pages/Checkout";
import OrderTracking from "./pages/OrderTracking";
import Feedback from "./pages/Feedback";
import Payment from "./pages/Payment";
import WaiterLogin from "./pages/WaiterLogin";
import WaiterDashboard from "./pages/WaiterDashboard";
import RunningTables from "./pages/RunningTables";
import Settings from "./pages/Settings";
import WaiterPOS from "./pages/WaiterPOS";
import WaiterMenu from "./pages/WaiterMenu";
import WaiterBill from "./pages/WaiterBill";
import UserManagement from "./pages/UserManagement";

function App() {

    return (

        <Routes>

            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/categories" element={<Category />} />
           <Route path="/menu-management" element={<MenuManagement />} />
           <Route path="/tables" element={<TableManagement />} />
            <Route path="/orders" element={<OrderManagement />} />
            <Route path="/bills" element={<BillManagement />} />
            <Route path="/payments" element={<PaymentManagement />} />
            <Route path="/feedbacks" element={<FeedbackManagement />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/logout" element={<Logout />} />
            <Route path="/order-status" element={<OrderStatus />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/track-order" element={<OrderTracking />} />
            <Route path="/feedback" element={<Feedback />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/waiter-login" element={<WaiterLogin />} />
            <Route path="/waiter-dashboard" element={<WaiterDashboard />} />
            <Route path="/running-tables" element={<RunningTables />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/waiter" element={<WaiterPOS />} />
            <Route path="/waiter/menu/:tableNumber" element={<WaiterMenu />} />
            <Route path="/waiter/bill/:orderId" element={<WaiterBill />}/>
            <Route path="/parcel" element={<WaiterMenu />} />
            <Route path="/admin/users"element={<UserManagement />}/>
        </Routes>

    );

}

export default App;