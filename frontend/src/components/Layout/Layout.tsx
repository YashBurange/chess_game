import Board from '../Board/Board';
import './Layout.css';

const Layout = ({
  onTileClick,
  onTileHover,
}: {
  onTileClick?: (row: number, column: number) => void;
  onTileHover?: (row: number, column: number) => void;
}) => {
  return (
    <div className="layout-container">
      <div className="layout-content">
        <Board 
          onTileClick={onTileClick}
          onTileHover={onTileHover}
        />
      </div>
    </div>
  );
};

export default Layout;

