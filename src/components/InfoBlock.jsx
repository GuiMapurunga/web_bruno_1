export function InfoBlock({ label, value }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <span style={{ fontSize: '0.75rem', color: '#888', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 'bold' }}>
        {label}
      </span>
      <span style={{ fontSize: '1.1rem', fontWeight: '500', color: '#111' }}>
        {value}
      </span>
    </div>
  );
}