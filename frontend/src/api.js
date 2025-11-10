// import axios from "axios";

// const API = axios.create({ baseURL: "http://localhost:5000/api/auth" });

// export const loginUser = (data) => API.post("/login", data);
// export const registerUser = (data) => API.post("/register", data);
import axios from "axios";

const API_URL = "http://localhost:5000/api"; // aapka backend URL

export const loginUser = (data) => {
  return axios.post(`${API_URL}/login`, data);
};

export const registerUser = (data) => {
  return axios.post(`${API_URL}/register`, data);
};
