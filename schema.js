import { defineSchema,defineTable } from "convex/server";
import{v} from "convex/values";
export default defineSchema({
    users:defineTable({
        name:v.string(),
        email:v.string(),
        picture:v.string(),
        credits:v.string(),
        paymentId:v.optional(v.string())

    }),
    videoData:defineTable({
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
    status:v.optional(v.number())
    })
})