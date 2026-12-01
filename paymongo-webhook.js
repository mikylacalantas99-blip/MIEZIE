// Verify PayMongo webhook signature against the raw request body and configured webhook secret.
// Make processing idempotent using the provider event id. Never trust frontend payment status.
export const config={api:{bodyParser:false}};
export default async function handler(req,res){if(req.method!=="POST")return res.status(405).end();return res.status(501).json({error:"Webhook verification and event processing must be configured before launch."});}