import { NextApiRequest, NextApiResponse } from "next";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const userSession = req.cookies.jwt || null;
  res.status(200).json({ userSession });
}
