import styles from "./CardPokemon.module.css";

function CardPokemon({ nome, tipo, poder, foto, id }) {
    return(
        <div className={styles.card}>
        <img
          src={foto}
          alt={`Foto de ${nome}`}
          className={styles.foto} 
          />
        
       <h2 className={styles.nome}>{nome}</h2>
       <p className={styles.texto}> Tipo:{tipo}</p>
       <p className={styles.texto}> Poder:{poder}</p>
       <p className={styles.numero}>#{id}</p>
       </div>
    );
}

export default CardPokemon;