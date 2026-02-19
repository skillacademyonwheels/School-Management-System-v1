import AdminJS from "adminjs";
import AdminJSExpress from "@adminjs/express";
import User from "../models/user.models.js";

const adminJs = new AdminJS({
    resources: [User],
    rootPath: "/admin",
});

export const buildAdminRouter = () =>
    AdminJSExpress.buildAuthenticatedRouter(
        adminJs,
        {
            authenticate: async (email, password) => {
                const user = await User.findOne({ email });

                if (user && user.role === "admin") {
                    return user;
                }
                return null;
            },
            cookiePassword: "supersecret",
        }
    );
