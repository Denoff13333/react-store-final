
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section>
      <h1>Добро пожаловать!</h1>
      <p className="badge">Добро пожаловать в наш онлайн-магазин. Здесь вы найдете каталог товаров, сможете добавить их в корзину и оформить заказ. Всё просто и удобно.</p>
      <div style={{marginTop:12}}>
        <Link className="btn" to="/catalog">Перейти в каталог</Link>
      </div>
    </section>
  )
}
