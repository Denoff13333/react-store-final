type Props = { page: number; pages: number; onPage: (n:number)=>void }
export default function Pagination({ page, pages, onPage }: Props) {
  if (pages <= 1) return null
  const items = Array.from({length: pages}, (_,i)=>i+1)
  return (
    <div style={{display:'flex', gap:6, marginTop:12}}>
      <button className="btn" disabled={page<=1} onClick={()=>onPage(page-1)}>Назад</button>
      {items.map(n=>(
        <button key={n} className="btn" onClick={()=>onPage(n)} style={n===page?{background:'var(--panel)'}:undefined}>{n}</button>
      ))}
      <button className="btn" disabled={page>=pages} onClick={()=>onPage(page+1)}>Вперёд</button>
    </div>
  )
}
