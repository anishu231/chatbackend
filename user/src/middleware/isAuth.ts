// import type { NextFunction, Request, Response } from "express";
// import type { IUser } from "../model/User.js";
// import jwt, { type JwtPayload } from "jsonwebtoken";

// export interface AuthencatedRequest extends Request{
//     user?:IUser | null;

// }
// export const isAuth= async(req:AuthencatedRequest, res:Response,next:NextFunction):
// Promise<void>=>{
//     try {
//         const authHeader=req.headers.authorization
//         if(!authHeader || !authHeader.startsWith("Bearer ")){
//             res.status(400).json({
//                 message:"Please Login - No Auth header",
//             });
//             return;
//         }
//         const token = authHeader.split(" ")[1] as string;
//         const decodedValue=jwt.verify(token,process.env.JWT_SECRET as string) as JwtPayload
//         if(!decodedValue || !decodedValue.user){
//             res.status(400).json({
//                 message:"Invalid token",
//             });
//             return;
    
//         }
//         req.user=decodedValue.user;
//         next();
//     } catch (error) {
//         res.status(401).json({
//             message:"Please Login - JWT error"
//         });
        
//     }

// };

import type { NextFunction, Request, Response } from "express";
import type { IUser } from "../model/User.js";
import jwt, { type JwtPayload } from "jsonwebtoken";

export interface AuthencatedRequest extends Request {
    user?: IUser | null;
}

export const isAuth = async (
    req: AuthencatedRequest,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            res.status(400).json({
                message: "Please Login - No Auth header",
            });
            return;
        }

        const token = authHeader.split(" ")[1] as string;
        const decodedValue = jwt.verify(token, process.env.JWT_SECRET as string) as JwtPayload;

        if (!decodedValue || !decodedValue.user) {
            res.status(400).json({
                message: "Invalid token",
            });
            return;
        }

        req.user = decodedValue.user as IUser;
        next();
    } catch (error) {
        res.status(401).json({
            message: "Please Login - JWT error",
        });
    }
};