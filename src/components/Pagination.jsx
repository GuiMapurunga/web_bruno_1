export function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 0) return null;

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '24px', marginTop: '32px' }}>
      <button 
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        style={{ background: 'none', border: 'none', cursor: currentPage === 1 ? 'not-allowed' : 'pointer', color: currentPage === 1 ? '#ccc' : '#000', fontWeight: 'bold' }}
      >
        &larr; PREVIOUS
      </button>
      
      <span style={{ fontSize: '0.9rem', color: '#555' }}>
        Page {currentPage} of {totalPages}
      </span>
      
      <button 
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        style={{ background: 'none', border: 'none', cursor: currentPage === totalPages ? 'not-allowed' : 'pointer', color: currentPage === totalPages ? '#ccc' : '#000', fontWeight: 'bold' }}
      >
        NEXT &rarr;
      </button>
    </div>
  );
}