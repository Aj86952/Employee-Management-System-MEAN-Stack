import jwt from "jsonwebtoken";

function isAuthenticated(req, res, next) {
  const token = req.header("Authorization");
  if (token) {
    try {
      const decode = jwt.verify(token, "Secrete");
      req.user = decode;
      next();
    } catch (error) {
      res.status(401).json({ message: "Invalid Token!" });
    }
  } else {
    res.status(401).json({ message: "Access Denied!" });
  }
}

function isAdmin(req, res, next) {
  console.log("isAdmin req.user", req.user);
  if (req.user && req.user.isAdmin) {
    next();
  } else {
    res.status(403).json({ message: "Forbidden!" });
  }
}

export { isAuthenticated, isAdmin };
