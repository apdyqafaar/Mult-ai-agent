import {  createTool } from "@inngest/agent-kit";
import {z} from"zod"

// save sentiments
export const saveSentiment=createTool({
    name:"save_sentiments",
    description:"Save the sentiment analysis of the articles to the database",
    parameters: z.object({
        sentiments:z.array(
            z.object({
            sentiment:z.enum(["positive", "negative", "neural"]),
            score:z.number().min(0).max(1),
            brief:z.string()
     } ))
    }),
    handler: async(input,{network, step})=>{
        // storing sentiments
        network.state.data.sentiments=input.sentiments 

        await step?.run("save_to_db", async()=>{
            const {getDB}= await import("../../db/connection")
            const db= await getDB()

            const runId=network.state.data.runId
            if(runId){
                const result=await db.collection("results").updateOne(
                    {
                        runId, status:"running"
                    },
                    {
                        $set:{
                            "state.sentiments":input.sentiments,
                            "progress.sentimentAnalyzer":"completed",
                            updatedAt:new Date()
                        }
                    }
                )
            }else{
                console.log("No runId in the network sate data")
            }
            return{success:true, count:input.sentiments.length}
        })
    }
})

// save posts
export const savePosts=createTool({
    name:"save_posts",
    description:"Save the social media posts to the database",
    parameters:z.object({
        posts:z.array(
            z.object({
                title:z.string(),
                content:z.string(),
                platform:z.enum(["twitter", "LinkedIn"])
            })
        )
    }),
    handler:async(input, {network, step})=>{
      network.state.data.posts=input.posts

      await step?.run("saving_posts", async()=>{
        const {getDB}=await import("../../db/connection")
        const db=await getDB()

        const runId=network.state.data.runId
        if(runId){
            const result =await db.collection("results").updateOne(
                {runId, status:"running"},
                {
                    $set:{
                        "state.posts":input.posts,
                        "progress.contentCreator":"completed",
                        updatedAt:new Date()
                    }
                }
            )
        }else{
            console.log("Failed to save posts on db")
        }

        return {succes:true, count:input.posts.length}
      })
    }
})


// approve tool
export const approveContentTool=createTool({
    name:"approve_content",
    description:"Approve or reject content",
    parameters:z.object({
            approved:z.boolean(),
            notes:z.string().default("")
    }),

    handler:async(input, {network, step})=>{
        
        network.state.data.approved=input.approved
        if(input.notes){
            network.state.data.notes=input.notes
        }

        await step?.run("saving_to_db", async()=>{
         const {getDB} =await import("../../db/connection")
         const db=await getDB()

         const runId=network.state.data.runId
         console.log("runId IN Moderator", runId)
         if(runId){
            const result=await db.collection("results").updateOne(
                {runId, status:"running"},
                {
                    $set:{
                        'state.approved':input.approved,
                        'state.moderatorNotes':input.notes,
                        'progress.moderator':"completed",
                        'status':"success",
                        updatedAt:new Date(),
                        completedAt:new Date()
                    }
                }
            )
         }else{
            console.log("No runId running")
         }

          return {succes:true, approved:input.approved}

        })
    }
})



