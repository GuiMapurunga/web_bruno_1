import { useParams, Link } from 'react-router-dom';
import { useCountryDetail } from '../hooks/useCountryDetail';
import { InfoBlock } from '../components/InfoBlock';

export function Detail() {
  const { code } = useParams();
  const { country, loading } = useCountryDetail(code);

  if (loading) {
    return <div style={{ padding: '40px', textAlign: 'center', fontFamily: 'sans-serif' }}>Carregando dados do país...</div>;
  }

  if (!country) {
    return <div style={{ padding: '40px', textAlign: 'center', fontFamily: 'sans-serif' }}>País não encontrado.</div>;
  }

  const currencyKey = country.currencies ? Object.keys(country.currencies)[0] : null;
  const currency = currencyKey ? country.currencies[currencyKey] : null;
  const currencyDisplay = currency ? `${currency.name} - ${currencyKey} - ${currency.symbol}` : 'N/A';
  
  const languagesDisplay = country.languages ? Object.values(country.languages).join(', ') : 'N/A';

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '32px', fontFamily: 'sans-serif' }}>
      
      <div style={{ marginBottom: '40px' }}>
        <Link to="/" style={{ textDecoration: 'none', color: '#555', fontWeight: 'bold', fontSize: '1rem' }}>
          &larr; Voltar para a lista
        </Link>
      </div>

      <div style={{ width: '100%', marginBottom: '40px', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
        <img 
          src={country.flags.svg} 
          alt={`Bandeira de ${country.name.common}`} 
          style={{ width: '100%', maxHeight: '500px', objectFit: 'cover', display: 'block' }} 
        />
      </div>

      <div style={{ marginBottom: '48px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '3.5rem', margin: '0 0 12px 0', color: '#111', letterSpacing: '-1px' }}>
          {country.name.official}
        </h1>
        <p style={{ fontSize: '1.5rem', color: '#666', margin: 0 }}>
          {country.name.common}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px', padding: '40px', backgroundColor: '#f4f4f4', borderRadius: '16px', marginBottom: '48px' }}>
        <InfoBlock label="Capital" value={country.capital?.[0] || 'N/A'} />
        <InfoBlock label="Population" value={country.population?.toLocaleString('pt-BR')} />
        <InfoBlock label="Continent" value={country.region} />
        <InfoBlock label="Languages" value={languagesDisplay} />
        <InfoBlock label="Sub-region" value={country.subregion || 'N/A'} />
        <InfoBlock label="Currency" value={currencyDisplay} />
        <InfoBlock label="Area" value={`${country.area?.toLocaleString('pt-BR')} km²`} />
        <InfoBlock label="Country Code" value={country.cca3} />
      </div>

      <div style={{ padding: '40px', border: '1px solid #eaeaea', borderRadius: '16px', backgroundColor: '#fff' }}>
        <h2 style={{ fontSize: '1.8rem', margin: '0 0 16px 0', color: '#111', fontStyle: 'italic' }}>
          The Heart of {country.region}
        </h2>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#444', margin: 0 }}>
          {country.name.common} is a fascinating country located in {country.region}. 
          With a population of over {country.population?.toLocaleString('pt-BR')} people, it holds a significant presence in {country.subregion || 'its area'}. 
          Its vast landscapes cover approximately {country.area?.toLocaleString('pt-BR')} square kilometers, offering a rich diversity of culture, history, and natural resources.
        </p>
      </div>

    </div>
  );
}