"use client"
import React, { useEffect } from 'react'
import {api} from '@/convex/_generated/api';
import {useMutation} from 'convex/react';
import {useUser} from '@clerk/nextjs';
import { UserDetailContext } from '../../public/ai-videos/context/userdetailcontext';
function Workspaceprovider({children}) {
    const newUserMutation=useMutation(api.users.CreateNewUser);
    const {user}=useUser();
    const [userDeatail,setUserDetail]=useState();
    useEffect(()=>{
      user&&CreateNewUser()
},[user])
    const CreateNewUser=async()=>{
    const result=await newUserMutation({
      name:user?.fullName,
      email:user?.primaryEmailAddress?.emailAddress,
      picture:user?.imageurl

    });
    console.log(result);
 }
    return (
      <UserDetailContext.Provider value={{userDeatail,setUserDetail}}>
        <SideBarProvider>
          <AppSideBar />
          <div>
          <SideBarTrigger />
          {children}</div>
        </SideBarProvider>
      </UserDetailContext.Provider>
  )
}

export default Workspaceprovider