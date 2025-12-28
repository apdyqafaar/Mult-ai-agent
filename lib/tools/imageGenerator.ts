import { createTool } from "@inngest/agent-kit";
import OpenAI from "openai";
import {fromJSONSchema, z} from "zod"


const openai=new OpenAI({
    apiKey:process.env.OPENAI_API_KEY
})


export const generatePosterTool=createTool({
    name:"generate_poster",
    description:"Generate a single, aye-catching poster for the social posts",
    parameters:z.object({
        prompt:z.string().describe("A detailed description of the poster to generate")
    }),
    handler: async(input, {network, step})=>{
      const imageUrl=await step?.run("dall-e-api-call", async()=>{
        const response=await openai.images.generate({
            model:"dall-e-3",
            prompt:input.prompt,
            n:1,
            size:"1024x1024",
            quality:"standard"
        })
        
       
            return response.data?.[0].url
      })
//  console.log("Dalli image ", imageUrl)
      if(!imageUrl) {
        console.log("Failed to generate poster")
        throw new Error("Failed to generate the image")
      }


      const poster={
        url:imageUrl,
        prompt:input.prompt
      }

    //  getting is there are old posters
      const existingPosters=network?.state.data.posters ||[]
      network.state.data.posters=[...existingPosters, poster]

    //   saving to db
     await step?.run("save_to_db", async()=>{
        const {getDB} =await import("../../db/connection")
        const db=getDB()

        const runId=network?.state.data.runId
        if(runId){
            const result= (await db).collection("results").updateOne(
                {
                    runId, status:"running"
                },
                {
                    $set:{
                        "state.posters":network?.state.data.posters || [],
                        "progress.porterGenerator":"completed",
                        updatedAt:new Date()
                    }
                }
            )
        }else{
            console.log("No runId in network state data")
        }
     })

     return {success:true, imageUrl, prompt:input.prompt}
    }
})