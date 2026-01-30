import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
        <Routes>
          <Route path="/" element={
            <div className="p-8 text-center">
              <h1 className="text-4xl font-bold text-blue-600 mb-4">Break Point</h1>
              <p className="text-lg text-gray-600">QR Food Ordering App Setup Complete</p>
            </div>
          } />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
