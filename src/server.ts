// src/server.ts
import handler, { createServerEntry } from '@tanstack/react-start/server-entry'
import { WorkflowEntrypoint, type WorkflowStep, type WorkflowEvent } from "cloudflare:workers";

type Payload = {
    message: string;
}

export class SyosetsuTranslatorWorkflow extends WorkflowEntrypoint<Env, Payload> {
      async run(event: WorkflowEvent<Payload>, step: WorkflowStep) {
        const { message } = event.payload;
        const step1 = await step.do("Step 1", async (ctx) => {
          // Perform some asynchronous operation here
          console.log(message)
          return { message: `Processed: ${message}` };
        })
        await step.sleep("sleep 5 seconds", 5000);
        await step.do("final", async () => {
            console.log("Final step executed")
            return "done"
        })
      }
    
}

export default createServerEntry({
  fetch(request) {
    return handler.fetch(request)
  },
})