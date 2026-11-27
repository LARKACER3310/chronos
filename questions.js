// Evidence-first questions: actual headings and explicit statements, not a fixed questionnaire.
export function sections(text){
 const out=[{name:'Overview',text:''}];
 for(const line of text.split('\n')){const m=line.match(/^\s*(={2,})\s*(.*?)\s*\1\s*$/);if(m)out.push({name:m[2],text:''});else out.at(-1).text+=line+'\n';}
 return out.filter(s=>s.text.trim().length>30&&!/^(references|notes|external links|bibliography|further reading|see also|sources|citations)$/i.test(s.name));
}
export function branches(ss,title){
 const out=[],seen=new Set();
 function add(question,name,text){const key=question.toLowerCase();if(seen.has(key)||text.trim().length<35)return;seen.add(key);out.push({title:question,key:'branch'+out.length,items:[{name,text:text.trim()}]});}
 for(const s of ss){
  const paragraphs=s.text.split(/\n+/).map(x=>x.trim()).filter(x=>x.length>35);
  for(const p of paragraphs){
   const sentences=p.match(/[^.!?]+(?:[.!?]+(?=\s|$)|$)/g)||[p];
   for(const raw of sentences){const line=raw.trim();if(line.length<40||line.length>650)continue;
    const m=line.match(/^(.{3,100}?)\s+(was|were|is|are)\s+(built|constructed|founded|established|designed|invented|discovered|commissioned|created|developed|written|introduced)\s+by\s+(.+)/i);
    if(m&&!/^(it|they|this|these|he|she)\b/i.test(m[1]))add(`Who ${m[3].toLowerCase()} ${m[1]}?`,s.name,line);
    const purpose=line.match(/^(.{3,100}?)\s+(was|were)\s+(built|constructed|created|designed|established)\s+(?:as|to|for)\s+(.+)/i);
    if(purpose&&!/^(it|they|this|these)\b/i.test(purpose[1]))add(`Why ${purpose[2]} ${purpose[1]} ${purpose[3]}?`,s.name,line);
    const date=line.match(/^(.{3,100}?)\s+(was|were)\s+(built|constructed|founded|established|completed|invented|discovered|introduced)\s+(?:in|around|on|between)\s+((?:c\.\s*)?\d{1,4}\b.*)/i);
    if(date&&!/^(it|they|this|these)\b/i.test(date[1]))add(`When ${date[2]} ${date[1]} ${date[3]}?`,s.name,line);
   }
  }
  if(s.name!=='Overview'&&paragraphs.length){const h=s.name.replace(/\s+/g,' ').trim();const question=/\?$/.test(h)?h:`What does ${h.toLowerCase()} reveal about ${title}?`;add(question,h,paragraphs.slice(0,3).join('\n\n'));}
 }
 if(!out.length&&ss.length)add(`What is known about ${title}?`,ss[0].name,ss[0].text);
 return out.slice(0,40);
}
