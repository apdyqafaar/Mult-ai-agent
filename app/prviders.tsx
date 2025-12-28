"use client"

import {QueryClient, QueryClientProvider}from "@tanstack/react-query"

import { useState } from "react"

const Prviders = ({children}:{children: React.ReactNode}) => {
  const [queryClient]=useState(()=>(
    new QueryClient({
      defaultOptions:{
        queries:{
          refetchOnWindowFocus:false,
          staleTime:1000
        }
      }
    })
  ))
  return (
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
  )
}

export default Prviders