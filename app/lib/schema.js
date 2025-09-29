import {z} from "zod";

export const accountschema =z.object({
    name : z.string().min(1, "Name is required"),
    type: z.enum(["SAVINGS", "CURRENT"]),
    balance: z.string().min(1,"Initial Balance is Required"),
    isDefault : z.boolean().default(false),
})