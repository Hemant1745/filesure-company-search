export const clean = value => value.normalize('NFKC').toLowerCase()
  .replace(/[^\p{L}\p{M}\p{N}]+/gu,' ').trim()
const compact = s => s.replaceAll(' ','')
const expand = s => s.replace(/\bpvt\b/g,'private').replace(/\bltd\b/g,'limited')

export function prepare(rows) {
  return rows.map(row => {
    const aliases = row.old_name.split(/[;|\n]/).map(x=>x.trim()).filter(Boolean)
    return {...row, aliases, number:compact(clean(row.company_number)),
      keys:[row.name,...aliases].map(n=>expand(clean(n)))}
  }).sort((a,b)=>a.name.localeCompare(b.name)||a.number.localeCompare(b.number))
}

// Optimal string alignment distance, including adjacent transpositions.
function near(a,b) {
  const limit = a.length >= 9 ? 2 : 1
  if (a.length<4 || Math.abs(a.length-b.length)>limit) return false
  let prev, row = Array.from({length:b.length+1},(_,i)=>i)
  for(let i=1;i<=a.length;i++){
    const next=[i]
    for(let j=1;j<=b.length;j++){
      next[j]=Math.min(row[j]+1,next[j-1]+1,row[j-1]+Number(a[i-1]!==b[j-1]))
      if(i>1 && j>1 && a[i-1]===b[j-2] && a[i-2]===b[j-1])
        next[j]=Math.min(next[j],prev[j-2]+1)
    }
    if(Math.min(...next)>limit) return false
    prev=row
    row=next
  }
  return row[b.length]<=limit
}

function score(key,s,words){
  const value=compact(key)
  if(value===s) return 1
  if(value.startsWith(s)) return 3
  const parts=key.split(' ')
  if(words.length===1 && parts.some(p=>p.startsWith(s))) return 4
  if(s.length>=3 && value.includes(s)) return 5
  if(near(s,value)) return 6
  if(words.length>parts.length) return Infinity
  let edits=0
  for(const word of words){
    let i=parts.findIndex(p=>p.startsWith(word))
    if(i<0){
      if(++edits>1) return Infinity
      i=parts.findIndex(p=>near(word,p))
      if(i<0) return Infinity
    }
    parts.splice(i,1)
  }
  return edits ? 7 : 4
}

export function search(data,query='',state='',status=''){
  if(query.length>512) return []
  const raw=clean(query), id=compact(raw), q=expand(raw), s=compact(q)
  if(query.trim() && !s) return []
  const words=q.split(' '), results=[]
  for(const row of data){
    if((state && state!==row.state.trim()) || (status && status!==row.status.trim())) continue
    let rank=!s ? 0 : row.number===id ? 0 :
      id.length>=3 && /\d/.test(id) && row.number.includes(id) ? 2 : Infinity
    let alias=''
    if(s && rank!==0) row.keys.forEach((key,i)=>{
      const r=score(key,s,words)
      if(r<rank){ rank=r; alias=i ? row.aliases[i-1] : '' }
    })
    if(rank!==Infinity) results.push({row,rank,alias})
  }
  return results.sort((a,b)=>a.rank-b.rank || Number(!!a.alias)-Number(!!b.alias))
}
