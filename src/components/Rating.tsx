export default function Rating({ value=4 }: { value?: number }) {
  const v = Math.max(0, Math.min(5, Math.round(value)))
  return (
    <div aria-label={`Рейтинг ${v} из 5`} style={{letterSpacing: 2, color: '#f6d365'}}>
      {'★★★★★☆☆☆☆☆'.slice(5 - v, 10 - v)}
    </div>
  )
}
