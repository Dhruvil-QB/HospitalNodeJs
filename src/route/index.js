import { authGaurd } from "../middleware/authGaurd.js";
import apiRoutes from "./api.route.js";
import authRoutes from "./auth.route.js";

const initialize = (app) => {
  app.use("/api/auth", authRoutes);
  app.use("/api/hospital", apiRoutes);
};
export default { initialize };
