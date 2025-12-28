"use client"

import ArticlesComponent from "@/components/ArticlesComponent";
import JobStatus from "@/components/JobStatus";
import SearchInput from "@/components/SearchInput";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";
import { toast } from "sonner";

export default function Home() {
  const [input, setInput]=useState("")
  const [limit, setLimit]=useState(1)
  const [isloading, setIsloading]=useState(false)
  const [runid, SetRunId]=useState<string |null>(null)

 
  const handleRun= async()=>{
    if(!input) return

    try {
      setIsloading(true)
      const res=await axios.post(`/api/run-agents`,{input, limit})
      SetRunId(res.data.runId)
    } catch (error) {
      console.log("Failed to run agent", error)
      toast.warning("Failed to run agents. Please try again")
    }finally{
      setIsloading(false)
    }
  }

  const {data:resultData, isLoading}=useQuery({
    queryKey:["results", runid],
    queryFn:async()=>{
      const response=await fetch(`/api/results/${runid}`)
      return response.json()
    },
    enabled: !!runid,
    refetchInterval:(query)=>{
     const data=query.state.data
     if(data?.status==="completed" ||data?.status==="success" || data?.status==="failed") return false

     return 2000
    }
  })

  return (
   <main className="min-h-screen bg-white p-8 ">
  <div className="max-w-6xl mx-auto ">
    
    {/* header */}
    <header className="mb-8 border-b pb-4">
       <h1 className="text-4xl font-bold text-gray-900">Ai News Agents</h1>
       <p className="text-muted-foreground mt-1">Multi-agents system with intelligent routing</p>
    </header>

    {/* input forms components */}
    <div>
      <SearchInput limit={limit} input={input} onInputChange={setInput} onLimitChange={setLimit} isLoading={isloading} 
      onRun={handleRun}/>
    </div>

    {/* Results */}
    {
      resultData &&(
        <>
        <div className="my-10">
        <JobStatus sentiments={resultData.state.sentiments?.length} posts={resultData.state.posts?.length} articles={resultData.state.articles?.length} approved={resultData.state.approved} posters={resultData.state.posters?.length} status={resultData.status}/>

        </div>

        {/* Data grid*/}
        <div  className="grid grid-cols-2 gap-7">
         {
          resultData?.state.articles&&(
             <ArticlesComponent articles={resultData.state.articles}/>
          )
         }
         
        </div>
        </>
        
      )
    }

    
  </div>
   </main>
  );
}
