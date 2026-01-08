import { Piece } from '../../types';
import PieceComponent from '../Piece/Piece';
import './Tile.css';

interface TileProps {
  row: number;
  column: number;
  color: 'light' | 'dark';
  piece?: Piece | null;
  isSelected?: boolean;
  isHighlighted?: boolean;
  onClick?: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

const Tile = ({
  row,
  column,
  color,
  piece,
  isSelected = false,
  isHighlighted = false,
  onClick,
  onMouseEnter,
  onMouseLeave,
}: TileProps) => {
  const tileClasses = `tile ${color === 'light' ? 'tileLight' : 'tileDark'} ${
    isSelected ? 'tile-selected' : ''
  } ${isHighlighted ? 'tile-highlighted' : ''}`;

  return (
    <div
      className={tileClasses}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      data-row={row}
      data-column={column}
    >
      {piece && (
        <PieceComponent
          type={piece.type}
          color={piece.color}
        />
      )}
    </div>
  );
};

export default Tile;

