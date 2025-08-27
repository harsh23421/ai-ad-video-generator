"use client"
import React, { useContext, useState } from 'react'
import {Button} from '@/components/ui/button'
import {Input} from '@/components/ui/input'
import {LoaderCircle, Sparkles} from 'lucide-react'
import Image from 'next/image'
import { useRouter } from 'next/dist/client/router'

function CreateAds() {
    const [userInput,setUserInput]=useState();
    const [loading,setLoading]=useState(false);
    const{userDetail,setUserDetail}=useContext(userDetail);
    const router=useRouter();
    const GenerateAIvideoscript=async()=>{
      const result=await axios.post('/api/generate-script',{
        topic:userInput
      });
      console.log(result.data);
      const RAWResult=(result?.data).replace('```json');
      const JSONResult=JSON.parse(RAWResult);
      const resp=await CreateNewVideoData({
        uid:userDetail?._id,
        topic:userInput,
        scriptVariant:JSONResult
      }

      );
      console.log(resp);
      setLoading(false);
      router.push('/workspace/create-ad/'+resp);
    }
  return (
    <div className='p-10,mt-3'>
        <div>
            <Image src={'/advertisement.png'} alt='icon' width={15}></Image>
        </div>
        <h2 className='font-bold text-2xl text-center'>Create ads with the powerful ad generator</h2>CreateAds
        <Input placeholder='enter the topic or product info'
        className={'w-lg text-lg mt-5'}
        onChange={(e)=>setUserInput(e.target.value)}/>
        <Button className={'w-lg text-2xl'} onClick={GenerateAIvideoscript}
        disabled={loading}>{loading?<LoaderCircle className='animate-spin'/>:<Sparkles />}Generate</Button>
        </div>
  )
}

export default CreateAds