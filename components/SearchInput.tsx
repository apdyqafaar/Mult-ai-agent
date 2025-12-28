import { Loader2 } from "lucide-react"
import { Button } from "./ui/button"
import { Card, CardContent, CardHeader } from "./ui/card"
import { Input } from "./ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface PageProps{
    input:string,
    limit:number,
    isLoading:boolean,
    onInputChange:(value:string)=> void,
    onLimitChange:(value:number)=> void,
    onRun:()=> void
}
const SearchInput = ({input, limit, onInputChange, onRun, onLimitChange, isLoading}:PageProps) => {
  return (
    <Card>
        <CardHeader>
            Search News
        </CardHeader>
        <CardContent className="space-y-4">
            <Input  value={input} onChange={(e)=> onInputChange(e.target.value)} disabled={isLoading} className="text-base"/>

            <div>
               <Select
               onValueChange={(e)=> onLimitChange(Number(e))}
               disabled={isLoading}
               >
  <SelectTrigger className="w-[180px]">
    <SelectValue placeholder="Theme" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value={"1"}>1 Results</SelectItem>
    <SelectItem value={"2"}>2 Results</SelectItem>
    <SelectItem value={"3"}>3 Results</SelectItem>
    <SelectItem value={"4"}>4 Results</SelectItem>
    <SelectItem value={"5"}>5 Results</SelectItem>
    <SelectItem value={"6"}>6 Results</SelectItem>
    <SelectItem value={"7"}>7 Results</SelectItem>
  </SelectContent>
</Select>
            </div>

             <Button
              onClick={onRun}
              disabled={isLoading || !input}
             >{isLoading?<>
             <Loader2 className=" animate-spin w-4 h-4"/> Running...
            </>:"Run Agents"}</Button>
        </CardContent>
    </Card>
  )
}

export default SearchInput