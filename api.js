// API wrapper. Local demo fallback is intentional; production must use Vercel API routes.
const API_BASE = "";
async function apiRequest(path, options={}) {
  const response = await fetch(`${API_BASE}/api/${path}`, {headers:{"Content-Type":"application/json",...(options.headers||{})},...options});
  const data = await response.json().catch(()=>({error:"Invalid server response"}));
  if(!response.ok) throw new Error(data.error || `Request failed (${response.status})`);
  return data;
}