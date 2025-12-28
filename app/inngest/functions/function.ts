import { network } from "@/lib/tools/network";
import { inngest } from "../client";


export const newsAnalysisWorkflow=inngest.createFunction(
    {id:"news-analysis-workflow"},
    {event:"ai.agents/run"},
    async({event})=>{
     const runId=event.data.runId
     const limit=event.data.limit ||1
     const input=event.data.input

      try {
        const result=await network.run(input, {state:{
            data:{
                runId,
                limit
            }
            
        }})

        return{
            success:true,
            result:result.state.data
        }
      } catch (error) {
        console.log("Error at the inngest functions: ", error)

        // try {
        //     const{getDB}=await import("../../../db/connection")
        //     const db=await getDB()
        //     await db.collection("results").updateOne(
        //         {runId,status:"running"},
        //         {
        //             $set:{
        //                 status:"failed",
        //                 error:error instanceof Error? error.message:"UNKNOWN ERROR",
        //                 failedAt:new Date()
        //             }
        //         }
        //     )
        // } catch (error) {
        //     throw error
        // }
      }
    }
)