"use client"
import React,{useState} from 'react';
import Link from 'next/link';
import {Button} from '@/components/ui/button';
import {useConvex} from 'convex/react'
import { useContext } from 'react';
import { useEffect } from 'react';

function videolist() {
    const [videoList,setVideoList]=useState([]);
    const {userDetail}=useContext(UserDetailContext);
    const convex=useConvex();
    useEffect(()=>
    {
      userDetail && GetUserVideoList()
    },[userDetail])
    const GetUserVideoList=async()=>{
      const result=await convex.query(api.videoData.GetUsersVideo,{
        uid:userDetail?._id
      })
       setVideoList(result);
    }
  return (
    <div>
      {videolist?.length==0 &&
      <Link href={'/workspace/create-ad'}>
      <Button classname={"mt-5"}>create a new video ad</Button>
      </Link>
    )
    </div>
    }
</div>

export default videolist;