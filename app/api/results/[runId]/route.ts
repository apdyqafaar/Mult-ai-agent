import { getDB } from "@/db/connection";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req:NextRequest,{params}:{params:Promise<{runId:string}>}) {
    

    try {
        const {runId}=await params
        if(!runId){
            return NextResponse.json({message:"runId is required"}, {status:400})
        }

        // generating runId
      
 
          const db=await getDB()
          const result=await db.collection("results").findOne({runId})
           if(!result){
            return NextResponse.json({message:"Run not found"}, {status:400})
        }


        // user cant wait so we will return what is going on
        return NextResponse.json({
            status:result.status ,
            runId:result.runId,
            input:result.input,
            progress:result.progress || {},
            state:result.state || {},
            completedAt:result.completedAt,
            updatedAt:result.updatedAt,
            createdAt:result.createdAt,
             
        })

    } catch (error) {
        console.error("Internal server error: ", error)
        return NextResponse.json({message:"Internal server error"}, {status:500})
    }
}