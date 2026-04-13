import { prosesList } from "../lib/data";


export default function ProsesKerja() {
  return (
    <div className="fd-proses-grid">
      {prosesList.map(item => (
        <div key={item.step} className="fd-proses-item">
          <div className="fd-proses-item__num">{item.step}</div>
          <p className="fd-proses-item__name">{item.name}</p>
          <p className="fd-proses-item__desc">{item.description}</p>
        </div>
      ))}
    </div>
  )
}
