import React from 'react'
import {Input} from '@/components/ui/input'
import {TextArea} from '@/components/ui/textarea'

function Script({videoData,onHandleInputChange}) {
  return (
    <div className='p-5 shadow rounded-xl'>
        <h2 className='font-bold text-lg'>Video ads script</h2>
        <div className='mt-3'>
            <label className='text-gray-500'>video project topic</label>
            <Input value={videoData?.topic} className={'text-lg'}/>
        </div>
        <div className='mt-3'>
            <label className='text-gray-500'>video script</label>
            <TextArea className={'text-lg'} 
            onChange={(e)=>onHandleInputChange('script',e.target.value)}
                value={videoData?.topic??videoData?.scriptVariant[0]?.content}/>
        </div>
        <div className='grid grid-cols-3 gap-3'>
            {videoData?.scriptVariant?.map((script,index)=>(
                <h2 key={index}
                className={`p-3 border rounded-lg line-clamp-4'
                ${script?.content==videoData?.script && 'border-primary}`}
               {onClick={()=>onHandleInputChange('script',script?.content)}>{script?.content}</h2>
            )
            )}
        </div>
    </div>
  )
}

export default Script