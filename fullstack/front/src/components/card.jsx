export default function Card({ musica, imagem_album }) {
    return (
        <div>
            <h2>{musica}</h2>
            <img src={imagem_album} alt={`Imagem de ${musica}`} />
        </div>
    ) 
}