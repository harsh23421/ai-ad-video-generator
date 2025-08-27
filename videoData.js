import { mutation, query } from "./_generated/server";

export const CreateNewVideoData=mutation({
    args:{
        scriptvariant:v.any()
    },
    handler:async(ctx,args)=>{
        const result=await ctx.db.insert('videoData',{
            uid:args.uid,
            topic:args.topic,
            scriptVariant:args.scriptVariant
        })
        return result;
    }
})

export const GetVideoDataById=query({
    args:{
        vid:v.id('videoData')
    },
    handler:async(ctx,args)=>{
        const result=await ctx.db.get(args.vid);
        return result;
    }
})
export const updateInitialVideoData=mutation({
    args:{
        
            topic:v.string(),
            scriptVariant:v.any(),
            script:v.string(),
            assets:v.any(),
            avatar:v.any(),
            voice:v.any(),
            uid:v.id(''),
            voiceurl:v.string(),
            avatarUrl:v.string(),
            videoUrl:v.any(),
            status:v.optional(v.number()),
            videoDataRecordId:v.id('videoData')

    },
    handler:async(ctx,args)=>{
        const result=await ctx.db.patch(args.videoDataRecordId,{
            assets:args.assets,
            avatar:args.avatar,
            voice:args.voice,
            voiceUrl:args.voiceUrl,
            script:args.script,
            scriptVariant:args.scriptVariant,
            topic:args.topic,
            status:1
        })
        return result;
    }
}
)
export const UpdateAvatarUrl=mutation({
    args:{
        vId:v.id('videoData'),
        avatarUrl:v.string(),
        status:v.number()
    },
    handler:async(ctx,args)=>{
        const result=await ctx.db.patch(args,vId,{
            avatarUrl:args.avatarUrl,
            status:args.status
        })
        return result;
    }

})