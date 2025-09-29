"use server"; //so that it knows that it is a server file 

import {auth } from "@clerk/nextjs/server";
import {db} from "@/lib/prisma";
import { serialize } from "v8";
import { revalidatePath } from "next/cache";


const serializeTransaction=(obj)=>{
    const serialized= {...obj};
    if(obj.balance){
        serialized.balance=obj.balance.toNumber();
    }
}

export async function createAccount(data){
    //check whether user is logged in or not just like check user 
    try{
        const {userId}= await auth();
        if(!userId) throw new Error("Unauthorised");

        const user = await db.user.findUnique({
            where: {clerkUserid:userId},
        });

        if(!user) {
            throw new Error("User not found");
        }
//To convert the balance amount to float before saving in DB
        const balanceFloat= parseFloat(data.balance)
        if(isNaN(balanceFloat)){
            throw new Error("Invalid Balance Amount");
        }


// To manage which account will be default of the user
        //Check if user's first account 
        const existingAccounts= await db.account.findMany({
            where:{userId:user.id},
        })

        const shouldBeDefault=existingAccounts.length===0?true:data.isdefault;

//If the account has to be default then unset other default account 
        if(shouldBeDefault){
            await db.account.updateMany({
                where: {userId: user.id, isDefault:true},
                data: {isDefault:false},
            })

        }


        const account = await db.account.create({
            data:{
                ...data, 
                balance:balanceFloat,
                userId:user.id,
                isDefault: shouldBeDefault
            },
        });

//because next js does not accepts deciaml value : 
        const serializedAccount=serializeTransaction(account);

        revalidatePath("/dashboard");
        return {
            success:true, data:serializedAccount
        }; 
    } catch (error){
        throw new Error(error.message);
    }; 


}