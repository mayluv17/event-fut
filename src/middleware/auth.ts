import { NextFunction, Request, Response } from "express";

export async function authRequest(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    // authenticate user
    // or bearer token
    next();
  } catch (error) {
    console.error(error);
    res.status(401).json({ message: "Failed to authenticate request" });
  }
}
