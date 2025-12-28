import { Check, Loader2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Badge } from "./ui/badge"

interface JobStatusProbs{
    status:"running" | "completed" | "success" | "failed",
    articles?:number,
    posters:number,
    posts?:number,
    sentiments?:number,
    approved?:boolean,

}

const JobStatus = ({status, sentiments, posters, posts, approved,articles}:JobStatusProbs) => {
  return (
    <Card>
        <CardHeader>
            <div className="flex items-center justify-between">
                <CardTitle>Job Status</CardTitle>
                <span className={`
                     text-sm font-medium px-3 py-1 rounded-full ${
                        status==="running"?"bg-blue-100 text-blue-700":
                        status==="success"?"bg-green-100 text-green-700":"bg-red-100 text-red-700"
                     }
                    `}>
                        {
                            status==="running"?<Loader2 className="w-4 h-4 animate-spin"/>:
                            status==="success"?"Completed":"Failed"
                        }
                    </span>
            </div>
        </CardHeader>

        <CardContent>
            <div className="flex flex-col space-y-6">
              <div className="flex items-center justify-between">
                <span>Articles Found:</span>
                <Badge variant={"outline"}>{articles||0}</Badge>
            </div>  
             <div className="flex items-center justify-between">
                <span>Sentiments Analyzed:</span>
                <Badge variant={"outline"}>{sentiments||0}</Badge>
            </div>  
             <div className="flex items-center justify-between">
                <span>Posts Created:</span>
                <Badge variant={"outline"}>{posts||0}</Badge>
            </div>  
             <div className="flex items-center justify-between">
                <span>Poster Generated:</span>
                <Badge variant={"outline"} className={`${posters>0&&"text-green-700"}`}>{posters>0?<Check className="w-4 h-4"/> :"No Yet"}</Badge>
            </div>  
              
            </div>
            {
                status==="success"&&approved&&(
         <div className="flex items-center justify-between mt-8 border-t py-5">
                <span>Approved:</span>
                <Badge variant={"outline"} className={`${posters>0&&"text-green-700"}`}>{posters>0?<><Check className="w-4 h-4"/> Done!</>:"..."}</Badge>
            </div>
                )
            }
            
        </CardContent>
    </Card>
  )
}

export default JobStatus