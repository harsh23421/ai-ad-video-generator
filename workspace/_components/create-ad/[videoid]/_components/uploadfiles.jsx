import { FilePlus2,ImageUp,X} from 'lucide-react';
import React, { useEffect, useState } from 'react'
import Image  from 'next/image';

function uploadfiles({videoData,onHandleInputChange}) {
    const [files,setFiles]=useState([]);
    const handleFileChange=(event)=>{
        const selectedFiles=Array.from(event.target.files);
        setFiles(prev=>[...prev,...selectedFiles]);

    }
    const removeImage = (indexToRemove) => {
    const uploadedFiles=files.filter((_, i) => i !== indexToRemove);
    setFiles(uploadedFiles)
  };
  useEffect(()=>{
    files&&onHandleInputChange('rawFiles',files)
  },[files])
    
  }
  return (
    <div className='p-5'>
        <h2 className='font-bold text-lg flex gap-2 items-center'>
            <Video className='p-2 bg-green-500 text-white h-10 w-10 rounded-md'/>
            image/vid upload
        </h2>
        <hr className='my-3'/>
        <div className=''>
            <label className='text-gray-400 '>upload image or video</label>
            <label htmlFor='fileupload'>
                <div className='p-3 bg-secondary border-dashed rounded-xl'>
                    <FilePlus2 className='h-10 w-10 text-gray-400'/>
                   <h2>click here to upload</h2>
                </div>
            </label>
            <input type='file' id="fileupload" className='invisible'
            accept='image*,video*'
            multiple
            onChange={handleFileChange}/>
        </div>
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3'>
            
            {Files.map((file,index)=>{
                const previewUrl=URL.createObjectURL(file);
                return(
                    <div key={index}>
                        <X className='absolute text-white text-sm' onClick={()=>removeImage(index)}/>
                        <Image src={previewUrl} alt='images' width={150} height={150}
                        className='w-[90px] h-[70px] object-cover'/>
                        </div>
                )

                
})}
        </div>
    </div>
  )
}

export default uploadfiles