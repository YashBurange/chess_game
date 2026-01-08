import ReactDOM from 'react-dom/client';
import './src/index.css';
import Layout from './src/components/Layout/Layout';

function App() {
  const handleTileClick = (row: number, column: number) => {
    console.log(`Tile clicked: row ${row}, column ${column}`);
  };

  const handleTileHover = (_row: number, _column: number) => {
    // Optional: handle tile hover
  };

  return (
    <Layout 
      onTileClick={handleTileClick}
      onTileHover={handleTileHover}
    />
  );
}

// Loads board to DOM  
const rootElement = document.getElementById('root');
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(<App />);
}