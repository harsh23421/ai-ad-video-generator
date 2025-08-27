import React, { useEffect, useState } from 'react'
import {api} from '@/convex/_generated/api';
import {useConvex, useMutation, useQuery} from 'convex/react';
import {useParams, useRouter} from 'next/navigation'
import Script from './_components/Script';
import { Sparkle } from 'lucide-react';
import {Button} from '@/components/ui/button';
import ImageKit from 'imagekit';
function CreateVideo() {
    const {video_id}=useParams();
    const [isGenerateButtonClick,setIsGenerateButton]=useState(false);
    const [Loading,setLoading]=useState(false);
    const router=useRouter()
    const createVideoDataEntry=useMutation(api.videoData.updateInitialVideoData)
    console.log(video_id);
    const VideoData=useQuery(api.VideoData.GetVideoDtaById,{
        vid:video_id
    });
    const ImageKit=new ImageKit({
        publickey:process.env.NEXT_PUBLIC_PUBLIC_KEY,
        privatekey:process.env.NEXT_PUBLIC_PRIVATE_KEY,
        urlEndPoint:process.env.NEXT_PUBLIC_IMAGEKIT_URL
    })
    const convex=useConvex();
    useEffect(()=>{
        GetVideoData();
    },[])
    console.log(VideoData);
    const GetVideoData=async()=>{
        const result=await convex.query(api.videoData.GetVideoData,{
            vid:video_id
        });
        console.log(result);
        setVideoData(result);
    }
    const onHandleInputChange=async(field,value,updatetodb=false)=>{
        setVideoData(prev=>({
            ...prev,
            [field]:value
        })

        )
        console.log(VideoData);    
    }
    const GenerateVideo=async()=>{
        const rawFiles=VideoData?.rawFiles
        let uploadedFiles=[];

         rawFiles.forEach(async(file) => {
            const imageRef=await imagekit.upload({
                file:file,
                fileName:Date.now().toString()+".png",
                isPublished:True
            })
            console.log(imageRef.url);
            uploadedFiles.push(imageRef.url)
        });
       onHandleInputChange('assets',uploadedFiles);
       const uploadPromise=rawFiles.map(async (file)=>
        await imagekit.upload({
            file:file,
            fileName:Date.now().toString()+".png",
            isPublished:True
        })
    )
    
    }
    useEffect(async()=>{
        if(videoData?.voiceUrl){
            const result=await createVideoDataEntry({
            topic:videoData?.topic,
            scriptVariant:videoData?.scriptVariant,
            videoDataRecordId:video_id,
            assets:videoData?.assets,
            avatar:videoData?.avatar,
            script:videoData?.script,
            voice:videoData?.voice,
            voiceUrl:videoData?.voiceUrl
        });

        }
    },[videoData?.voiceUrl])
    try {
        const uploadedFiles=await Promise.all
        const uploadedFile=uploadedFilesPromise.map((imageRef)=>imageRef.url)
        console.log(uploadedFiles);
        onHandleInputChange('assets',uploadedFiles)
    }
    catch(e){
        console.log("Error",e)
    }
    const result=await axios.post('api/createvoice',{
        script:videoData?.script,
        voiceId:videoData?.voice?.voice_id
    });
    console.log(result?.data?.audioUrl);
    onHandleInputChange('voiceUrl',result?.data)
  return (
    <div>
        <h2 className='font-bold text-2xl'>create video ad</h2>
        <div className='grid grid-cols-1 md:grid-cols-3 mt-3'>
            <div className='md:col-span-2'>
                <Script videoData={videoData} onHandleInputChange={onHandleInputChange}/>
                <UploadFiles videoData={videoData} onHandleInputChange={onHandleInputChange}/>
                <AvatarList videoData={videoData} onHandleInputChange={onHandleInputChange}/>
                <VoiceList videoData={videoData} onHandleInputChange={onHandleInputChange}/>
                <Button className={'mt-5 w-full'} onClick={GenerateVideo}><Sparkle/>Generate</Button>
                </div>
                <div>
                    preview </div>
                    </div>
                    </div>
  )
}

export default CreateVideo