import { createSlice } from "@reduxjs/toolkit";

// 🔥 Load from localStorage
const users = JSON.parse(localStorage.getItem("users")) || [];
const currentUser = JSON.parse(localStorage.getItem("currentUser"));

const initialState = {
  users: users,
  user: currentUser,
  isAuthenticated: !!currentUser,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    register: (state, action) => {
      const { name, email, password } = action.payload;

      //Check if user already exists
      const exists = state.users.find((u) => u.email === email);

      if (exists) {
        alert("User already exists");
        return;
      }

      const newUser = { name, email, password };

      const updatedUsers = [...state.users, newUser];

      // Save all users
      localStorage.setItem("users", JSON.stringify(updatedUsers));
      localStorage.setItem("currentUser", JSON.stringify(newUser));

      state.users = updatedUsers;
      state.user = newUser;
      state.isAuthenticated = true;
    },

    login: (state, action) => {
      const { email, password } = action.payload;

      const user = state.users.find(
        (u) => u.email === email && u.password === password
      );

      if (!user) {
        alert("Invalid credentials");
        return;
      }

      localStorage.setItem("currentUser", JSON.stringify(user));

      state.user = user;
      state.isAuthenticated = true;
    },

    logout: (state) => {
      localStorage.removeItem("currentUser");

      state.user = null;
      state.isAuthenticated = false;
    },
  },
});

export const { register, login, logout } = userSlice.actions;
export default userSlice.reducer;