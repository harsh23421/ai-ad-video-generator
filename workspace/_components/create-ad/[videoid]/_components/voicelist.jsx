import axios from 'axios';
import { Mic, PlayCircleIcon } from 'lucide-react';
import React, { useEffect, useState } from 'react'

function voicelist({videoData,onHandleInputChange}) {
   const [voicelist,setvoicelist]=useState([]);
   const[playAudio,setPlayAudio]=useState([]);
   const audioRef=useRef(null)
    useEffect(()=>{
        getvoicelist();
    },[])
    const getvoicelist=async()=>{
        const result=await axios.get('/api/get-voice-list');
        console.log(result.data)
        setvoicelist(result.data)
    }
    useEffect(()=>{
        if(audioRef?.current && playAudio){
            audioRef?.current.load();
            audioRef?.current.play();
        }

    },[playAudio])

    return(
    
        <div className='p-5'>
        <h2 className='font-bold text-lg flex gap-2 items-center'>
            <Mic className='p-2 bg-green-500 text-white h-10 w-10 rounded-md'/>
            select voice </h2>
            <hr className='my-3'/>
            <audio controls ref={audioRef} className='hidden'>
                 <source src={playAudio} type='audio/mp3'/>
             </audio>
        
                 <div>
                <label> select voice for your ad </label>
                <div>
                    {voicelist.map((voice,index)=>
                    (
                        <div key={index} className={`flex items-center cursor-pointer
                            ${videoData?.voice?._id==voice?._id && 'bg-blue-100 text-primary border-primary'}
                        onClick={()=>onHandleInputChange('voice',voice)}`>
                            <div className='flex gap-2 items-center'>
                            <PlayCircleIcon className='text-primary' onClick={()=>setPlayAudio(voice?.preview)}/>
                            <div>
                                <h2>{voice.name}</h2>
                                <h2 className='text-xs'>{voice.accent} ({voice.description})</h2>
                                </div>
                                </div>
                    </div>
                    )})
                    </div>
                    </div>
                
                
    )
}

export default voicelist