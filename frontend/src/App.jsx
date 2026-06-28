import { RouterProvider } from "react-router-dom";
import router from "./app.routes.jsx";
import { InterviewProvider } from "./features/auth/interview.context.jsx";
import { AuthProvider } from "./features/auth/Auth.context.jsx";

function App() {
  return (
    <AuthProvider>
      <InterviewProvider>
        <RouterProvider router={router} />
      </InterviewProvider>
    </AuthProvider>
  );
}

export default App;