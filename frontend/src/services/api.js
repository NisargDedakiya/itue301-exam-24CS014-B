const BASE=import.meta.env.VITE_API_URL||'http://localhost:5000/api/v1';
export async function api(path,{token,method='GET',body}={}){const r=await fetch(`${BASE}${path}`,{method,headers:{'Content-Type':'application/json',...(token?{Authorization:`Bearer ${token}`}:{})},...(body?{body:JSON.stringify(body)}:{})});let data={};try{data=await r.json()}catch{}if(!r.ok){const e=new Error(data.message||'Request failed');e.status=r.status;throw e}return data}

