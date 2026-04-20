import { Link } from 'react-router-dom';

export function Card({ flag, name, capital, region, population, code }) {
  return (
    <Link to={`/country/${code}`} style={{ textDecoration: 'none', color: 'inherit' }}>
      <div style={{ border: '1px solid #e0e0e0', borderRadius: '8px', overflow: 'hidden', height: '100%' }}>
        <img 
          src={flag} 
          alt={name} 
          style={{ width: '100%', height: '160px', objectFit: 'cover' }} 
        />
        <div style={{ padding: '16px' }}>
          <h3 style={{ margin: '0 0 8px 0' }}>{name}</h3>
          <p style={{ margin: '4px 0', fontSize: '14px' }}>Capital: {capital}</p>
          <p style={{ margin: '4px 0', fontSize: '14px' }}>Region: {region}</p>
          <p style={{ margin: '4px 0', fontSize: '14px' }}>Population: {population.toLocaleString('pt-BR')}</p>
        </div>
      </div>
    </Link>
  );
}