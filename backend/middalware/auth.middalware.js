import jwt from "jsonwebtoken";

const isAuth = (req, res, next) => {
    try {

        // aa headers no use local storeage ma token store karavo to thay 6e .
        // const authHeader = req.headers.authorization;
        // if (!authHeader || !authHeader.startsWith("Bearer ")) {
        //     return res.status(401).json({ message: "Token not provided" });
        // }

        // const token = authHeader.split(" ")[1];

        const token = req.cookies.token;  // cookies ma token store karavo to aa lakhavanu 6e

        if (!token) {
            return res.status(401).json({ message: "Unauthorized user" })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // role base access controll kariyu 6e.
        if (decoded.role !== "admin") {
            return res.status(403).json({ message: "You don't have access to create music" })
        }

        //  IMPORTANT — match your token payload key
        // req.userId = decoded.userId;  // change from decoded.id

        // Convert to number because _id type is Number
        // req.userId = Number(decoded.userId);

        req.userId = decoded.userId;
        next();

    } catch (error) {
        return res.status(401).json({ message: "Invalid or Expired Token" });
    }
};

export default isAuth;