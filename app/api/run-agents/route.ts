import { inngest } from "@/app/inngest/client";
import { getDB } from "@/db/connection";
import { nanoid } from "nanoid";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req:NextRequest) {
    

    try {
        const {input, limit=1}=await req.json()
        if(!input){
            return NextResponse.json({message:"Input Prompt is required"}, {status:400})
        }

        // generating runId
        const runId=nanoid()
        try {
          const db=await getDB()
          const result=await db.collection("results").insertOne({
            runId,
            input,
            limit,
            status:"running",
            progress:{},
            state:{},
             createdAt: new Date(),
             updatedAt: new Date()
          }
        )
        } catch (dbError) {
            console.log("Error at creating the result collection")
            throw dbError
        }

        // now calling  the inngest
        await inngest.send({
            name:"ai.agents/run",
            data:{
                input,
                limit,
                runId
            }
        })


        // user cant wait so we will return what is going on
        return NextResponse.json({
            status:"running",
            runId,
            message:"Agents running in background",
            input
        })

    } catch (error) {
        console.error("Internal server error: ", error)
        return NextResponse.json({message:"Internal server error"}, {status:500})
    }
}