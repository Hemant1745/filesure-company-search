import {prepare,search} from './search.mjs'
const $=selector=>document.querySelector(selector)
const input=$('input'), state=$('#state'), status=$('#status'), list=$('#list'), nav=$('nav')
let data, page=0, matches=[]
const size=10
function el(tag,text='',cls=''){
  const node=document.createElement(tag)
  node.className=cls
  node.textContent=text
  return node
}
function card({row:r,alias,rank}){
  const details=el('details'), line=el('summary','','grid')
  const name=el('div','','name')
  const initials=r.name.trim().split(/\s+/).slice(0,2).map(w=>w[0]).join('').toUpperCase()
  const icon=el('span',initials,'tile shade'+(initials.charCodeAt(1)%5))
  icon.setAttribute('aria-hidden','true')
  const identity=el('div',r.name)
  if(alias) identity.append(el('small','Matched former name · '+alias))
  else if(r.aliases.length) identity.append(el('small','Formerly '+r.aliases.join(' · ')))
  if(rank>=6) identity.append(el('small','Approximate match'))
  name.append(icon,identity)
  const badge=el('span',r.status||'Status unknown','badge '+({'Active':'green','Strike Off':'red','Amalgamated':'blue','Under Liquidation':'amber'}[r.status.trim()]||''))
  line.append(name,el('span',r.company_number,'num'),el('span',r.state||'State unavailable','place'),badge,el('span','','arrow'))
  const extra=el('div','','extra')
  function field(label,value){
    const item=el('div',label)
    item.append(el('strong',value))
    extra.append(item)
  }
  field('Company number',r.company_number)
  if(r.incorporated) field('Incorporated',new Date(r.incorporated).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}))
  if(r.paid_up_capital_inr) field('Paid-up capital','₹'+BigInt(r.paid_up_capital_inr).toLocaleString('en-IN'))
  if(r.aliases.length) field('Former names',r.aliases.join(' · '))
  details.append(line,extra)
  return details
}
function render(){
  const total=matches.length,start=page*size,end=Math.min(total,start+size)
  const active=Boolean(input.value||state.value||status.value)
  $('.reset').hidden=!active
  $('#count').textContent=total+' '+(total===1?'company':'companies')
  $('h2').textContent=active?'Search results':'Company directory'
  nav.hidden=total<=size
  list.replaceChildren()
  if(!total){
    const box=el('div','','empty')
    const reset=el('button','Clear search and filters')
    reset.onclick=clear
    box.append(el('h3','No companies found'),el('p',input.value.length>512?'Try a shorter name or company number.':state.value||status.value?'Your filters may be excluding matches. Clear them or try another name.':'Check the spelling or try a former name or company number.'),reset)
    list.append(box)
    return
  }
  const head=el('div','','grid head')
  for(const label of ['Company name','Company number','State','Status']) head.append(el('span',label))
  list.append(head,...matches.slice(start,end).map(card))
  $('nav span').textContent='Showing '+(start+1)+'–'+end+' of '+total
  $('#prev').disabled=!page
  $('#next').disabled=end>=total
}
function update(){
  if(!data)return
  page=0
  matches=search(data,input.value,state.value,status.value)
  render()
}
function clear(){
  input.value=state.value=status.value=''
  update()
  input.focus()
}
function jump(){
  const target=$('summary')||$('.empty')
  if(!target)return
  target.tabIndex=0
  target.focus({preventScroll:true})
  $('.tools').scrollIntoView({block:'start'})
}
$('#prev').onclick=()=>{page--;render();jump()}
$('#next').onclick=()=>{page++;render();jump()}
$('.reset').onclick=clear
input.oninput=state.onchange=status.onchange=update
$('form').onsubmit=e=>{e.preventDefault();update();jump()}
for(const b of document.querySelectorAll('#examples button')) b.onclick=()=>{
  input.value=b.textContent
  input.focus()
  update()
}
try{
  const response=await fetch('directory.json')
  if(!response.ok) throw Error()
  data=prepare(await response.json())
  for(const select of [state,status]){
    const options=new Set(data.map(row=>row[select.id].trim()).filter(Boolean))
    for(const item of [...options].sort())select.add(new Option(item,item))
  }
  update()
}catch{
  $('#count').textContent='Directory unavailable'
  const retry=el('button','Retry')
  retry.onclick=()=>location.reload()
  list.className='empty'
  list.replaceChildren(el('p','Couldn’t load the directory. Try again or download the full CSV.'),retry)
}
