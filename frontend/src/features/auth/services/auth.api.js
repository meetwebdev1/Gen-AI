import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api/auth", // ✅ backend URL (NOT 5173 / 3000)
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("authToken");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// ✅ REGISTER
export async function register({ username, email, password }) {
  try {
    const response = await api.post("/register", {
      username,
      email,
      password,
    });

    if (response.data?.token) {
      localStorage.setItem("authToken", response.data.token);
    }

    return response.data;
  } catch (error) {
    console.log(error.response?.data || error.message);
    throw error;
  }
}

// ✅ LOGIN
export async function login({ email, password }) {
  try {
    const response = await api.post("/login", {
      email,
      password,
    });

    console.log("LOGIN RESPONSE:", response.data); // 👈 ADD THIS LINE

    if (response.data?.token) {
      localStorage.setItem("authToken", response.data.token);
    }

    return response.data;
  } catch (error) {
    console.log(error.response?.data || error.message);
    throw error;
  }
}

// ✅ LOGOUT
export async function logout() {
  try {
    const response = await api.post("/logout");
    localStorage.removeItem("authToken");
    return response.data;
  } catch (error) {
    console.log(error.response?.data || error.message);
    throw error;
  }
}

// ✅ GET CURRENT USER
export async function getMe() {
  try {
    const response = await api.get("/get-me");
    return response.data;
  } catch (error) {
    console.log(error.response?.data || error.message);
    throw error;
  }
}