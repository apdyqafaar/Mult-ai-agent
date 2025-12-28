import { createTool } from "@inngest/agent-kit";
import axios from "axios";
import { z } from "zod";
import { formatingArticles } from "../formating/articles";

export const serperSearchTool = createTool({
  name: "search_news",
  description:
    "Search for latest news ANY topic: (Ai, Sports, politics, technology, entertainment, etc)",
  parameters: z.object({
    query: z
      .string()
      .describe("Search query - any topic the user wants news about"),
  }),

  handler: async (input, { network, step }) => {
    console.log(`News search request ${input.query}`);

  //  configuring thr axios api
    let data = JSON.stringify({
      q: input.query,
    });

    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: "https://google.serper.dev/search",
      headers: {
        "X-API-KEY": process.env.SERPER_API_KEY,
        "Content-Type": "application/json",
      },
      data: data,
    };

    // running the step
    const response=await step?.run("serper_api-call", async()=>{
         const res = await axios.request(config);
        if(!res) throw new Error(`serper api error ${res}`)

          const data=res.data

          return data
    })

  //  formatting extracting articles
  const articles = formatingArticles(response)
  



if(articles.length===0) throw new Error("No articles were found")

  // updating network for the other ais
  network.state.data.articles=articles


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
                            "state.articles":articles,
                            "progress.articles":"completed",
                            updatedAt:new Date()
                        }
                    }
                )
            }else{
                console.log("No runId in the network sate data")
            }

 
    
 return {success:true, count:articles.length}
  },
});
