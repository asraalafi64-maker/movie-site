import "./ActorCard.css";

function ActorCard({ fullName, birthYear, country, popularity, oscars, photo ,movieIds}) {
 
  const movieText =
    movieIds ===1 ? "סרטים בקטלוג" : movieIds + "סרטים בקטלוג."; return (

   
    <article className="actor-card">
      <img className="actor-card__photo" src={photo} alt={fullName} />
      <div className="actor-card__body">
        <h3 className="actor-card__name">{fullName}</h3>
        <p className="actor-card__meta">
          {country} · גיל {new Date().getFullYear()-birthYear}
        </p>

        <p className="actor-card__movies">
          {movieText}
        </p>

        <div className="actor-card__footer">
          <span className="actor-card__popularity">פופולריות {popularity}</span>
          {oscars>0 &&  <span className="actor-card__oscar">🏆 {oscars}</span>}
        </div>
      </div>
    </article>
  );
}

export default ActorCard;
