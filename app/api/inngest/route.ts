import { inngest } from "@/app/inngest/client";
import { newsAnalysisWorkflow } from "@/app/inngest/functions/function";
import { serve } from "inngest/next";

// Create an API that serves zero functions
export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [
    /* your functions will be passed here later! */
    newsAnalysisWorkflow
  ],
});