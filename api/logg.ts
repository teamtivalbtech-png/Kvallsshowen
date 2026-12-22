// Tar emot en kort mätning av hur filmerna gick på tv:n (laddtid, hack, kvalitet) och skriver den i serverloggen. Inget sparas i någon databas.
export default async function handler(req:any,res:any){let d=req.body;try{if(typeof d!=='string')d=JSON.stringify(d??'');console.log('TV '+String(d).slice(0,1500))}catch{}res.setHeader('cache-control','no-store');res.status(204).end()}
