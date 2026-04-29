import { useMutation } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { createServerFn, useServerFn } from "@tanstack/react-start";
import { env } from "cloudflare:workers";
import React from "react";

export const Route = createFileRoute("/")({ component: Home });

const triggerWorkflowFn = createServerFn({
    method: "POST",
}).inputValidator((data: { message: string }) => data).handler(async ({data}) => {
    await env.ST_WORKFLOW.create({params: data})
    return "ok"
});

function Home() {
    const [message, setMessage] = React.useState("");
    const {mutate, isSuccess} = useMutation({
        mutationFn: (data: { message: string }) => triggerWorkflowFn({data}),
    })
    return (
        <div className="p-8">
            <h1 className="text-4xl font-bold">Welcome to TanStack Start</h1>
            <input 
                type="text" 
                value={message} 
                onChange={(e) => setMessage(e.target.value)} 
                placeholder="Enter a message" 
            />
            <button onClick={() => mutate({ message })}>Trigger Workflow</button>
            <div>
                {isSuccess && <p>Workflow triggered successfully!</p>}
            </div>
        </div>
    );
}
