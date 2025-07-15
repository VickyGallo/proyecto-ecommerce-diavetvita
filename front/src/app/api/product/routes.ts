 export const dynamic = 'force-static'

 //en las api routes no funciona bien axios, por eso usamos fetch 
 
export async function GET() {
  const res = await fetch(process.env.API_URL + '/products');
  const data = await res.json();
 
  return Response.json(data);
}