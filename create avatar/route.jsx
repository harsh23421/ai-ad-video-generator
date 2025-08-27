export async function POST(req) {
    const {avatarId,voiceUrl,videoRecordId}=await req.json();
    const result=await axios.post('https://openapi.akool.com/api/open/v3/talkingavatar/create',{
        
    "width": 3840,
    "height": 2160,
    "avatar_from": 2,
    "elements": [
        {
            "type": "image",
            "url": "https://drz0f01yeq1cx.cloudfront.net/1729480978805-talkingAvatarbg.png",
            "width": 780,
            "height": 438,
            "scale_x": 1,
            "scale_y": 1,
            "offset_x": 1920,
            "offset_y": 1080
        },
        {
            "type": "avatar",
            "scale_x": 1,
            "scale_y": 1,
            "width": 1080,
            "height": 1080,
            "offset_x": 1920,
            "offset_y": 1080,
            avatar_id:avatarId
        },
        {
            "type": "audio",
            "url": voiceUrl
        }
    ],
    headers:{
        Authorization:'Bearer'+process.env.AKOOL_API_TOKEN
    }
}
    )
    console.log(result.data);
    return NextResponse.json(result?.data);
}
const genearateAvatarid=result?.data?.data?._id;
  const poll=async(retries=10,interval=2000)=>{
    for(let i=0;i<retries;i++){
        const pollRes=await axios.get('https://openapi.akool.com/api/open/v3/audio/infobymodelid?audio_model_id=')
    }
  }
  const audiofile=await axios.get("https://openapi.akool.com/api/open/v3/audio/infobymodelid?audio_model_id="+genearatevoiceid,{
    headers:{
        Authorization:'Bearer'+process.env.AKOOL_API_TOKEN
    }
    
    
  });
  const status=pollRes?.data?.data?.status
  if(status===3){
    return pollRes.data.data.url;
  }
  else if(status===4){
    throw new Error("audio generation failed")
  }
  await new Promise(resolve=>setTimeout(resolve,interval))
  const audiourl=await poll

  console.log(audiofile?.data)
  return NextResponse.json(audiofile?.data)
  export async function GET() {
  // Send your event payload to Inngest
  await inngest.send({
    name: "create-avatar",
    data: {
     avatarId:avatarId,
     voiceUrl:voiceUrl,
     videoRecordId:videoRecordId
    },
  });

  return NextResponse.json({ message: "Event sent!" });
}

    
