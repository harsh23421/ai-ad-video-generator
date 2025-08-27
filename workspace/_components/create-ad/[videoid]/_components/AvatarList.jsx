import React, { useEffect,useState } from 'react';
import {User} from 'lucide-react';
import axios from 'axios';
function AvatarList({videoData,onHandleInputChange}) {
    const [avatarList,setAvatarList]=useState([]);
    useEffect(()=>{
        GetAvatar();
    },[])
    const GetAvatar=async()=>{
        const result=await axios.get('/api/get-avatar-list')
        console.log(result.data);
        setAvatarList(result.data?.results);
    }
  return (
    <div className='p-5 shadow rounded-xl'>
        <div className='p-5 shadow rounded-xl'>
                <h2 className='font-bold text-lg'>Video ads script</h2>
                <div className='mt-3'>
                    <User className='text-red-500'/>select avatar
                    <Input value={videoData?.topic} className={'text-lg'}/>
                    <hr className='my-3'/>
                    <div>
                        <label>select your favourite avatar for the video</label>
                        <div className='flex flex-wrap gap-5 h-[200px] overflow-auto mt-3'>
                            {avatarList?.length>0&&avatarList?.map((avatar,index)=>(
                                <div key={index} onClick={()=>onHandleInputChange('avatar',avatar)}
                                className={`${videoData?.avatar?._id==avatar?._id && 'border border-primary bg-blue-100 text-primary'}p-1 rounded-lg cursor-pointer`}>
                                    <Image src={avatar?.thumbnailUrl} alt={avatar?.avatar_id}
                                    width={100}
                                    height={100}
                                    className='rounded-lg bg-black'
                                    />
                                    <h2>{avatar?.name}</h2>
                                    </div>

                            ))}
                        </div>
                    </div>
                </div>
                </div>
 </div>
  )
}

export default AvatarList