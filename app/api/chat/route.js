import { products, business } from '../../../lib/catalog';

function localAnswer(question) {
  const nepali=/[\u0900-\u097F]/.test(question);
  const q=question.toLowerCase();
  const found=products.filter(p=>q.includes(p.id)||q.includes(p.name.toLowerCase())||q.includes(p.category.toLowerCase()));
  if(found.length) return found.map(p=>p.name+' ('+p.id+') — '+p.description).join('\n');
  if(nepali) return 'हामी काठमाडौंमा प्लास्टिकका गमला उपलब्ध गराउँछौं। थोक वा उपलब्धताबारे जानकारीका लागि WhatsApp मा सम्पर्क गर्नुहोस्।';
  if(/price|stock|cost|available|wholesale|contact|phone/.test(q))return 'We welcome retail and wholesale enquiries in Kathmandu. Please contact us on WhatsApp to confirm prices and availability.';
  if(/product|pot|catalog/.test(q))return 'Our collection includes '+products.map(p=>p.name).join(', ')+'. Open a product to see its details.';
  return 'I can help with our pots and business enquiries. Please contact us on WhatsApp for anything else.';
}

export async function POST(request) {
  let question;
  try {question=String((await request.json()).question||'').trim().slice(0,1000);}catch{return Response.json({error:'Invalid request'},{status:400});}
  if(!question)return Response.json({error:'Question required'},{status:400});
  if(process.env.OPENAI_API_KEY) {
    try {
      const response=await fetch('https://api.openai.com/v1/chat/completions',{
        method:'POST',headers:{Authorization:'Bearer '+process.env.OPENAI_API_KEY,'Content-Type':'application/json'},
        body:JSON.stringify({model:'gpt-4o-mini',temperature:0.2,messages:[
          {role:'system',content:'You are the Global Kitchen Center product assistant. Answer in English or Nepali to match the user. Use only the following business and product data. Do not offer color choices or variants. Never invent prices, stock, contact details or product facts. For unknown information suggest WhatsApp or phone. Business: '+JSON.stringify(business)+' Products: '+JSON.stringify(products)},
          {role:'user',content:question}
        ]})
      });
      if(response.ok){const data=await response.json();const answer=data.choices?.[0]?.message?.content;if(answer)return Response.json({answer});}
    }catch{}
  }
  return Response.json({answer:localAnswer(question)});
}
