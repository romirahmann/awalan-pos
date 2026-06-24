import { createBrowserRouter } from "react-router-dom";
import { AuthLayout } from "../layouts/AuthLayout.jsx";
import LoginPage from "../features/auth/pages/login.jsx";
import { MainLayout } from "../layouts/MainLayout.jsx";
import DashboardLayout from "../features/main/Dashboard.jsx";

export const router = createBrowserRouter([
  {
    element: <AuthLayout />,
    children: [
      {
        path: "/login",
        element: <LoginPage />,
      },
    ],
  },
  {
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <DashboardLayout />,
      },
    ],
  },
]);
