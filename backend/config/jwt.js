// import jwt from "jsonwebtoken";

// export const generateToken=(user)=>{
//     return jwt.sign(
//         {
//         id:user._id,role:user.role
//     },
// process.env.JWT_SECRET,
// {expiresIn:"7d"}
// );
// };


import jwt from "jsonwebtoken";

export const generateToken = (id, role) => {
  return jwt.sign(
    { id, role },             // include role in token payload
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};
