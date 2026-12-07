
import type { Request, Response, NextFunction } from "express"


export function asyncHandler(controller: (req: Request, res: Response, next: NextFunction) => Promise<void>) {
    return function (req: Request, res: Response, next: NextFunction) {
        try{
            controller(req, res, next)
        }catch(error){
            res.status(500).json({ error: "Internal Server Error" })
        }
    }
}