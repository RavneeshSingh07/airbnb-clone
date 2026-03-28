import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";
import { Toaster } from "react-hot-toast";

// Context & Components
import { UserContextProvider } from "./UserContext";
import Layout from "./components/Layout";
import ScrollToTop from "./components/ScrollToTop";

// Pages
import IndexPage from "./pages/IndexPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import AccountPage from "./pages/AccountPage";
import PlacesFormPage from "./pages/PlacesFormPage";
import PropertyPage from "./pages/PropertyPage";
import BookingsPage from "./pages/BookingsPage";
import BookingSuccessPage from "./pages/BookingSuccessPage";
import BookingCancelPage from "./pages/BookingCancelPage";
import InfoPage from "./pages/InfoPage";

// Axios Configuration
axios.defaults.baseURL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5002/api";
axios.defaults.withCredentials = true;

const token = localStorage.getItem("token");
if (token) {
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
}

const INFO_ROUTES = [
    "/help", "/aircover", "/anti-discrimination", "/disability-support",
    "/cancellation-options", "/host", "/host/aircover", "/hosting-resources",
    "/community", "/hosting-responsibly", "/newsroom", "/features",
    "/careers", "/investors", "/gift-cards", "/privacy", "/terms", "/cookies",
];

export default function App() {
    return (
        <UserContextProvider>
            <Toaster position="bottom-right" toastOptions={{ duration: 3000 }} />
            <BrowserRouter>
                <ScrollToTop />
                <Routes>
                    <Route path="/" element={<Layout />}>
                        <Route index element={<IndexPage />} />
                        <Route path="login" element={<LoginPage />} />
                        <Route path="register" element={<RegisterPage />} />
                        <Route path="account/:subpage?" element={<AccountPage />} />
                        <Route path="account/places/new" element={<PlacesFormPage />} />
                        <Route path="account/places/:id" element={<PlacesFormPage />} />
                        <Route path="property/:id" element={<PropertyPage />} />
                        <Route path="account/bookings" element={<BookingsPage />} />
                        <Route path="booking/success/:id" element={<BookingSuccessPage />} />
                        <Route path="booking/cancel" element={<BookingCancelPage />} />
                        
                        {INFO_ROUTES.map(path => (
                            <Route key={path} path={path} element={<InfoPage path={path} />} />
                        ))}
                    </Route>
                </Routes>
            </BrowserRouter>
        </UserContextProvider>
    );
}

