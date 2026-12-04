// Håller Supabase vaket. Gratisprojekt pausas efter en vecka utan frågor till databasen, och spelet använder bara realtidskanaler.
// Vercel anropar den här en gång per dygn (se crons i vercel.json). Nyckeln är den publika som redan finns i appen.
// GraphQL-anropet kör en riktig SQL-funktion i Postgres (graphql_public.graphql), så det räknas som databasaktivitet.
const URL='https://ubbuxifxoxgdbzgcvcvy.supabase.co',KEY='sb_publishable_RHnG0AeR35JK93-zm4w6qg_NMAQ6xc4';
export default async function handler(_req:any,res:any){
  const h={apikey:KEY,authorization:'Bearer '+KEY,'content-type':'application/json'};let ok=0;const fel:string[]=[];
  for(let i=0;i<6;i++){try{const r=await fetch(URL+'/graphql/v1',{method:'POST',headers:h,body:JSON.stringify({query:'{ __typename }'})});if(r.status===200)ok++;else fel.push(String(r.status))}catch(e:any){fel.push(String(e))}
    try{await fetch(URL+'/rest/v1/',{headers:h})}catch{}}
  res.setHeader('cache-control','no-store');res.status(200).json({ok:ok>0,databasfragor:ok,fel,tid:new Date().toISOString()});
}
