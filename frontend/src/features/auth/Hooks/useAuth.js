import { useContext } from "react";
import { AuthContext } from "../Auth.context";
import { login, register, logout, getMe } from "../services/auth.api";

export default function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }


    const {
        user,
        setUser,
        loading,
        setLoading,
        error,
        setError,
        success,
        setSuccess,
    } = context;

    const handleLogin = async (email, password) => {
        setLoading(true);
        setError("");
        setSuccess("");
        try{
            const data = await login({ email, password });
            setUser(data.user);
            return true;
        }catch(error){
            console.error("Login failed:", error);
            setError(error.response?.data?.message || "Login failed");
            return false;
        }finally{
            setLoading(false);
        }
    };

    const handleRegister = async (username, email, password) => {
        setLoading(true);
        setError("");
        setSuccess("");
      
        try {
          const data = await register({ username, email, password });
          setUser(data.user);
          setSuccess(data.message || "Registration successful");
          return true; // ✅ MUST for navigation
        } catch (error) {
          console.error("Registration failed:", error);
          setError(error.response?.data?.message || "Registration failed");
      
          return false; // ❌ so navigation stops
        } finally {
          setLoading(false);
        }
      };

    const handleLogout = async () => {
        setLoading(true);
        setError("");
        setSuccess("");
        try{
            await logout();
            setUser(null);
        }
        catch(error){
            console.error("Logout failed:", error);
        }
        finally{
            setLoading(false);
        }

    };

    const handleGetMe = async () => {
        setLoading(true);
        setError("");

        try{
            const data = await getMe();
            setUser(data.user);
        } catch(error){
            console.error("GetMe failed:", error);
            setError(error.response?.data?.message || "Unable to fetch user");
        }
        finally{
            setLoading(false);
        }
    };


    return {
        user,
        loading,
        error,
        success,
        handleLogin,
        handleRegister,
        handleLogout,
        handleGetMe,
    };
}  
