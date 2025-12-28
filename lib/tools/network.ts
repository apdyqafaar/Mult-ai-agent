import { createNetwork, createRoutingAgent, openai } from "@inngest/agent-kit";
import { doneTool, routeAgentTool } from "./router";
import { contentCreatorAgent, moderatorAgent, newsScoutAgent, postGenerator, sentimentAnalyzerAgent } from "../agents";

const supervisorAgent=createRoutingAgent({
    name:"supervisor",
    description:"AI supervisor that orchestrates the news analysis workflow",
    system:({network})=>{
    const state=network?.state .data
    const agents=Array.from(network?.agents.values() || [])

    return `
      You are an intelligent supervisor managing a news analysis workflow.
      **Current State:**
      - Articles Found: ${state?.articles?.length || 0}
      - Sentiments analyzed: ${state?.sentiments || 0}
      - Posts Created: ${state?.posts || 0}
      - Posters Generated: ${state?.posters || []}
      - Content approved: ${state?.approved !== undefined?(state.approved?"Yes":"No"):"Not yet reviewed "}

      **available Agents:**
      ${agents.map(a=> `- ${a.name}: ${a.description}`).join('\n')}
      

      **Your Job:**
      1. Analyze the current state 
      2. Decide which agent should run next to progress workflow 
      2. Use route_to_agent tool select the next agent
      4.Use done tool when all steps are completed and content is approved 

      **Workflow Logic (route to exactly one agent)**:

1. If no articles exist:
   → route to news-scout

2. If articles exist AND no sentiment analysis exists:
   → route to sentiment-analyzer

3. If sentiment analysis exists AND no posts content exists:
   → route to content_creator

4. If post content exists AND no social posts are generated:
   → route to poster_generator

5. If all content exists AND approval status is false:
   → route to moderator

6. If approval status is true:
   → end workflow and return final output


      Think step by step and make the best decision!
    `

    },
    model:openai({model:"gpt-5-mini"}),
    tools:[routeAgentTool, doneTool],
    tool_choice:"auto",
    lifecycle:{
        
        onRoute:({result, network})=>{

            if(!result.toolCalls || result.toolCalls.length===0){
                return undefined
            }

            // get the current tool call
            const tool =result.toolCalls[0]

            if(tool.tool.name==="done"){
                return undefined
            }

            if(tool.tool.name==="route_to_agent"){
                const agentName=(tool.content as any)?.data || (tool.content as string)
                return [agentName]
            }
            return undefined
     }
    }
})


84484144

// the global network
export const network=createNetwork({
    name:"news_analytics_workflow",
    description:"Mult-agent system for news analysis and social media content creation",
    agents:[
        newsScoutAgent,
        sentimentAnalyzerAgent,
        contentCreatorAgent,
        postGenerator,
        moderatorAgent
    ],
    router:supervisorAgent,
    maxIter:20
})