export function FilterBar({ searchTerm, onSearchChange, selectedRegion, onRegionChange }) {
  return (
    <div style={{ display: 'flex', gap: '16px', marginBottom: '32px', flexWrap: 'wrap' }}>
      <input
        type="text"
        placeholder="Search by nation, capital..."
        value={searchTerm}
        onChange={onSearchChange}
        style={{ padding: '12px 16px', flex: '1', minWidth: '250px', borderRadius: '8px', border: '1px solid #ddd', backgroundColor: '#f9f9f9' }}
      />
      <select
        value={selectedRegion}
        onChange={onRegionChange}
        style={{ padding: '12px 16px', borderRadius: '8px', border: '1px solid #ddd', backgroundColor: '#f9f9f9', minWidth: '200px' }}
      >
        <option value="">All Continents</option>
        <option value="Americas">Americas</option>
        <option value="Europe">Europe</option>
        <option value="Asia">Asia</option>
        <option value="Africa">Africa</option>
        <option value="Oceania">Oceania</option>
      </select>
    </div>
  );
}