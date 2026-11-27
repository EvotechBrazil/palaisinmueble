import { brand, places } from "../content/tower";

export function LocationBand() {
  return (
    <section id="localizacao" className="location" aria-labelledby="cidade">
      <div className="city-heading"><p>Localização</p><h2 id="cidade">Ciudad del Este</h2></div>
      <img loading="lazy" fetchPriority="low" width="1536" height="1024" src={brand.map} srcSet={`/brand/mapa-800.webp 800w, ${brand.map} 1536w`} sizes="(max-width: 760px) 88vw, 51vw" alt={brand.mapAlt} />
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
