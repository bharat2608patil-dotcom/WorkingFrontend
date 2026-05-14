import axiosInstance from './axiosInstance';

export const authService = {
  login: async (credentials) => {
    try {
      const response = await axiosInstance.post('/api/auth/login', credentials);
      localStorage.setItem('userId', "bharart");
      if (response.data && response.data.token) {
        localStorage.setItem('userToken', response.data.token);
        if (response.data.role == "ROLE_CITIZEN") {
          if (response.data.userId) {
            localStorage.setItem('userId', String(response.data.userId));
          }
        }
        const userObj = {
          userId: response.data.userId,
          role: response.data.role,
          email: response.data.email || credentials.email,
          username: response.data.username
        };

        localStorage.setItem('user', JSON.stringify(userObj));

        // Debugging: Verify immediately after setting
        console.log("Saved userId:", localStorage.getItem('userId'));
      }
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : new Error("Network Error");
    }
  },

  // 2. PUBLIC REGISTRATION - Path: /api/auth/register
  register: async (userData) => {
    try {
      const response = await axiosInstance.post('/api/auth/register', userData);
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : new Error("Registration Failed");
    }
  },

  // 3. OTP REQUEST - Path: /api/auth/request-otp
  requestOtp: async (email) => {
    return await axiosInstance.post(`/api/auth/request-otp?email=${email}`);
  },

  // 4. VERIFY & UPDATE - Path: /api/auth/verify-and-update-password
  updatePassword: async (otpData) => {
    return await axiosInstance.put('/api/auth/verify-and-update-password', otpData);
  },

  // 5. HELPER: LOGOUT
  logout: () => {
    localStorage.clear();
    window.location.href = '/login';
  },

  // 6. HELPER: GET LOCAL DATA
  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }
};