import { useCountries } from '../hooks/useCountries';
import { Card } from '../components/Card';
import { Header } from '../components/Header';
import { FilterBar } from '../components/FilterBar';
import { Pagination } from '../components/Pagination';

export function Home() {
  const {
    loading,
    searchTerm,
    selectedRegion,
    currentPage,
    totalPages,
    currentCountries,
    handleSearchChange,
    handleRegionChange,
    setCurrentPage
  } = useCountries();

  return (
    <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <Header />
      
      <FilterBar 
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        selectedRegion={selectedRegion}
        onRegionChange={handleRegionChange}
      />

      {loading ? (
        <p>Loading data...</p>
      ) : (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '24px', marginBottom: '40px' }}>
            {currentCountries.map((country) => (
              <Card
                key={country.cca3}
                code={country.cca3}
                flag={country.flags.svg}
                name={country.name.common}
                capital={country.capital?.[0] || 'N/A'}
                region={country.region}
                population={country.population}
              />
            ))}
          </div>

          <Pagination 
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}
    </div>
  );
}