import { createBrowserRouter, Navigate } from "react-router-dom";
import Protected from "./features/auth/components/Protected";
import Interview from "./features/auth/pages/interview";
import Home from "./features/auth/pages/Home";
import Login from "./features/auth/pages/Login";
import Register from "./features/auth/pages/Register";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/login" replace />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/home",
    element: (
      <Protected>
        <Home />
      </Protected>
    ),
  },
  {
    path: "/interview/:id",
    element: (
      <Protected>
        <Interview />
      </Protected>
    ),
  },
]);

export default router;