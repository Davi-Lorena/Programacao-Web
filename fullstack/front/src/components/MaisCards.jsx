import Card from './card'

export default function MaisCards({ cards }) {
  return (
    <div>
      {cards.map(card => (
        <Card key={card.id} {...card} />
      ))}
    </div>
  )
}
