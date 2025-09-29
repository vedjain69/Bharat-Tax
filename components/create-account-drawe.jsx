"use client";

import React, { useEffect, useState } from 'react'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

import { Form, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { accountschema } from '../app/lib/schema';
import { Input } from "../components/ui/input";
import { Switch } from "../components/ui/switch";
import { Button } from "../components/ui/button";
import useFetch from '../hooks/use-fetch';
import { createAccount } from '../actions/dashboard';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';


const CreateAccountDrawer = ({ children }) => {


    const [open, setOpen] = useState(false);

    const { register, handleSubmit, setvalue, reset, watch, formState: { errors } } = useForm({
        resolver: zodResolver(accountschema),
        defaultValues: {
            name: "",
            type: "CURRENT",
            balance: "",
            isDefault: false,
        },
    })

    


    const{
        data : newAccount,
        error,
        fn: createAccountFn,
        loading:createAccountLoading,

    }=useFetch(createAccount);

    useEffect(()=>{
        if(newAccount && !createAccountLoading){
            toast.success("Account Created Successfully")
            reset();
            setOpen(false);
        }
    },[createAccountLoading,newAccount]);


    useEffect(()=>{
        if(error){
            toast.error(error.message || "Failed to create account");
        }
    },[error]);

    const onSubmit = async(data)=>{
        createAccountFn(data);
    }
    return (
        <div>
            <Drawer open={open} onOpenChange={setOpen} >
                <DrawerTrigger className='w-full' asChild>{children}</DrawerTrigger>
                <DrawerContent className='pb-8'>
                    <DrawerHeader>
                        <DrawerTitle className="text-left">Create Account </DrawerTitle>
                    </DrawerHeader>
                    <div className='px-4 pb-4 space-y-4'>
                        <form className='space-y-4' onSubmit={handleSubmit(onSubmit)}>
                            <div className='space-y-2'>
                                <label htmlFor='name' className='text-sm font-medium'>Account Name </label>
                                <Input id="name" placeholder="e.g. , Main Checking" {...register("name")} />

                                {errors.name && (<p className='text-sm text-red-500'>{errors.name.message}</p>)}
                            </div>


                            <div className='space-y-2'>
                                <label htmlFor='type' className='text-sm font-medium'>Select Type</label>
                                <Select>
                                    <SelectTrigger id="type">
                                        <SelectValue placeholder="Select Type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="CURRENT">Current</SelectItem>
                                        <SelectItem value="SAVINGS">Savings</SelectItem>

                                    </SelectContent>
                                </Select>

                                {errors.name && (<p className='text-sm text-red-500'>{errors.name.message}</p>)}
                            </div>

                            <div className='space-y-2'>
                                <label htmlFor='balance' className='text-sm font-medium'>Balance</label>
                                <Input id="name" step="0.01" placeholder="0.00" {...register("balance")} />

                                {errors.name && (<p className='text-sm text-red-500'>{errors.name.message}</p>)}
                            </div>

                            <div className='space-y-2 flex justify-between rounded-lg border p-3'>
                                <div className='space-y-0.5'>
                                    <label htmlFor='isDefault' className='cursor-pointer text-sm font-medium'>Set as Default</label>
                                    <p className='text-sm text-shadow-muted-foreground'> The account will be selected by default for transactions.</p>
                                </div>
                                <Switch id='isDefault' onCheckedChange={(checked) => setValue("isDefault", checked)} checked={watch("isDefault")}></Switch>
                            </div>

                            <div className='flex gap-4 pt-4 pb-4 mb-4'>
                                <DrawerClose asChild>
                                    <Button className='flex-1' variant="outline">Cancel</Button>
                                </DrawerClose>

                                <Button className='flex-1' type='submit' disabled={createAccountLoading}>
                                    {createAccountLoading?<><Loader2 className='mr-2 h-4 w-4 animate-spin'/>Creating...</>:"Create Account"}
                                </Button>
                            </div>
                        </form>
                    </div>


                </DrawerContent>
            </Drawer>
        </div>
    )
}

export default CreateAccountDrawer;
