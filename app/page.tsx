//This is a server side componeent where we won't add the front end logic.

import { Button } from "@/components/ui/button";
import Image from "next/image";
import Herosection from "@/components/herosection"
import {featuresdata, howitworks, statsdata, testimonialdata} from '@/Assets/data';
import { Card, CardContent } from '@/components/ui/card'
import Link from "next/link";



export default function Home() {
  return (
    <div className="mt-40">
      <Herosection/>
      <section className='mt-20 py-20 bg-blue-50'>
        <div className='container mx-auto px-4 py'>
          <div className='grid grid-cols-2 md:grid-cols-4 gap-8'>
            {statsdata.map((step, index)=>(
              <div key={index} className='text-center'>
                <div className='text-4xl font-bold mb-2 text-blue-600'>{step.value}</div>
                <div className='text-gray-600'>{step.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className='py-20'>
        <div className='container mx-auto px-4'>
          <h2 className='text-3xl font-bold text-center mb-12'>
            Everthing you need to save money.
          </h2>

          <div className='  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {
              featuresdata.map((feature, index)=>(
              <Card key={index} className='p-6'>
              <CardContent className='space-y-4 pt-4'>
                {feature.icon}
                <h3 className='text-xl font-semibold'>{feature.title}</h3>
                <p className=' text-gray-600'>{feature.description}</p>
              </CardContent>
              
            </Card>
              ))
            }
          </div>
        </div>
      </section>

      <section className=' py-20 bg-blue-50'> 
        <div className='container mx-auto px-4'>
          <h2 className='text-3xl font-bold text-center mb-12'>
            How it works ?
          </h2>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            {howitworks.map((step, index)=>(
              <div key={index} className='text-center'>
                <div className='w-16 h-16  bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 '>{step.icon}</div>
                <h3 className='text-xl font-semibold mb-4 '>{step.title}</h3>
                <p className="text-gray-600 ">{step.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section className=' py-20'> 
        <div className='container mx-auto px-4'>
          <h2 className='text-3xl font-bold text-center mb-12'>
            What Our Users Say
          </h2>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            {testimonialdata.map((testdata, index)=>(
              <Card key={index} className='p-6'>
              <CardContent className=' pt-4'>
                <div className="flex mb-4">
                  <Image
                    src={testdata.image}
                    alt={testdata.Name}
                    width={40}
                    height={40}
                    className="rounded-full"
                  />
                  <div className="ml-4">
                    <div className="font-semibold"> {testdata.Name}</div>
                    <div className="text-gray-600">{testdata.role}</div>
                     </div>
                </div>
                <p className=' text-gray-600'>{testdata.quote}</p>
              </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>


      <section className='mt-20 py-20 bg-blue-600'>
        <div className='container mx-auto px-4 py'>
          <div className='text-center'>
            <h2 className="text-3xl text-white font-bold mb-4">Ready to save your hard earned money ?</h2>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto">Money is important for human survival. save it so that you can secure your future. Dont jusdge me this is test data.</p>
            <Link href="/">
              <Button 
                size="lg"
                className="bg-white text-blue-600 hover:bg-blue-50 animate-bounce text-xl">
                  Let's Roll
              </Button>
            </Link>
          </div>
        </div>
      </section>


    </div>

    
  );
}
