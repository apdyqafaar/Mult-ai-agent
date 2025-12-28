import { createTool } from "@inngest/agent-kit";
import {z} from "zod"

export const routeAgentTool=createTool({
    name:"route_to_agent", 
    description:"Route to the next agent in the workflow",
    parameters:z.object({
        agent_name:z.string().describe("The name of the agent to route to"),
         reasoning:z.string().describe("The reason for routing to this next agent ")
    }),
    
    handler:({agent_name, reasoning}, {network, step})=>{
         console.log("Supervisor is Routing to agent: ", agent_name)

         if(!network){
            throw new Error("Network not found")
         }



        //  checking if agent is exists 
        const agent=network.agents.get(agent_name)
        if(!agent){
            throw new Error("This current agent not found")
        }

        return agent.name
          
        
    }
})





export const doneTool=createTool({
    name:"done", 
    description:"Call to the that workflow is done",
    parameters:z.object({
         reasoning:z.string().describe("The reasoning fot the completing the workflow")
    }),

    handler:({reasoning})=>{
     console.log("Supervisor: workflow has done with reasoning of:", reasoning)
     return undefined
    }

})