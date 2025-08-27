import { mutation } from "convex/server";

export const CreateNewUser=mutation({
    args:{
        name:v.string(),
        email:v.string(),
        picture:v.string()
    },
    handler:async(ctx,args)=>{
        const userData=await ctx.db.query('users')
        .filter(q=>q.eq(q.field('email'),args.email))
        .collect();
        if(userData?.length==0){
            const result=await ctx.db.insert({'users':{
            ...data    
            },
        })
    }
}
})