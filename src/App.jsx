function App() {
  return (
    <div style={{
      padding: '40px',
      fontFamily: 'Arial, sans-serif',
      maxWidth: '1200px',
      margin: '0 auto'
    }}>
      <h1 style={{
        fontSize: '32px',
        fontWeight: 'bold',
        marginBottom: '20px',
        color: '#1f2937'
      }}>
        Break Point Café 🍔
      </h1>
      <p style={{
        fontSize: '16px',
        color: '#6b7280',
        marginBottom: '30px'
      }}>
        Welcome! The app is now running. React is working correctly.
      </p>
      <div style={{
        padding: '20px',
        backgroundColor: '#f3f4f6',
        borderRadius: '8px'
      }}>
        <p style={{ color: '#059669', fontWeight: '600' }}>
          ✓ App Status: RUNNING
        </p>
      </div>
    </div>
  );
}

export default App;
