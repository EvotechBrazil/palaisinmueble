import { brand, places } from "../content/tower";

export function LocationBand() {
  return (
    <section id="localizacao" className="location" aria-labelledby="cidade">
      <div className="city-heading"><p>Localização</p><h2 id="cidade">Ciudad del Este</h2></div>
      <img loading="lazy" src={brand.map} alt={brand.mapAlt} />
      <div className="places">
        {places.map((place) => (
          <article key={place.name}>
            <h3>{place.name}</h3>
            <p>{place.note}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
