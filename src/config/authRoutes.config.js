// define the routes for auth-related API endpoints
const authRoutesList = {
  create: "/register",
  login: "/login",
  otp: "/otp",
  // logout: '/logout',
  forgotPassword: "/forgot-password",
  resetPassword: "/reset-password",
  update: "/block/:id",
};

export default authRoutesList;
