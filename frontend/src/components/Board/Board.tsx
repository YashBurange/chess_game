import { useMemo } from 'react';
import Tile from '../Tile/Tile';
import './Board.css';
import {
  BOARD_SIZE,
  BOARD_TILES,
  getInitialBoardState,
  getPieceAt,
} from '../utils';
import { useBoardSizing } from '../../hooks';

const Board = ({
  onTileClick,
  onTileHover,
}: {
  onTileClick?: (row: number, column: number) => void;
  onTileHover?: (row: number, column: number) => void;
}) => {
  const { tileSize, boardRef } = useBoardSizing();

  // Initialize board state with pieces in starting positions
  const boardState = useMemo(() => getInitialBoardState(), []);

  // Coordinate labels
  const letters = useMemo(() => ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'], []);
  const numbers = useMemo(() => ['8', '7', '6', '5', '4', '3', '2', '1'], []);

  // Create grid with coordinates baked in (9x9 grid)
  const gridItems = useMemo(() => {
    const items: Array<{ type: 'coord' | 'tile'; row: number; col: number; content?: string; tileData?: typeof BOARD_TILES[0] }> = [];
    
    // Top row: empty corner + letters
    items.push({ type: 'coord', row: 0, col: 0, content: '' });
    for (let col = 0; col < BOARD_SIZE; col++) {
      items.push({ type: 'coord', row: 0, col: col + 1, content: letters[col] });
    }
    
    // Board rows with numbers on left
    for (let row = 0; row < BOARD_SIZE; row++) {
      // Number coordinate
      items.push({ type: 'coord', row: row + 1, col: 0, content: numbers[row] });
      // Tiles
      for (let col = 0; col < BOARD_SIZE; col++) {
        const tile = BOARD_TILES.find(t => t.row === row && t.column === col);
        if (tile) {
          items.push({ type: 'tile', row: row + 1, col: col + 1, tileData: tile });
        }
      }
    }
    
    return items;
  }, [letters, numbers]);

  const handleTileClick = (row: number, column: number) => {
    const piece = getPieceAt(boardState, row, column);
    
    // Log grid position
    console.log(`Grid position: row ${row}, column ${column}`);
    
    // Log piece information
    if (piece) {
      console.log(`Piece: ${piece.color} ${piece.type}`);
    } else {
      console.log('Piece: empty');
    }
    
    if (onTileClick) {
      onTileClick(row, column);
    }
  };

  const handleTileHover = (row: number, column: number) => {
    if (onTileHover) {
      onTileHover(row, column);
    }
  };

  return (
    <div 
      ref={boardRef}
      className="board-container"
    >
      <div 
        className="board"
        style={{
          gridTemplateColumns: `24px repeat(${BOARD_SIZE}, ${tileSize}px)`,
          gridTemplateRows: `24px repeat(${BOARD_SIZE}, ${tileSize}px)`,
        }}
      >
        {gridItems.map((item) => {
          if (item.type === 'coord') {
            return (
              <div
                key={`coord-${item.row}-${item.col}`}
                className="coord-cell"
              >
                {item.content}
              </div>
            );
          } else if (item.type === 'tile' && item.tileData) {
            const piece = getPieceAt(boardState, item.tileData.row, item.tileData.column);
            return (
              <Tile
                key={`tile-${item.tileData.row}-${item.tileData.column}`}
                row={item.tileData.row}
                column={item.tileData.column}
                color={item.tileData.color}
                piece={piece}
                onClick={() => handleTileClick(item.tileData!.row, item.tileData!.column)}
                onMouseEnter={() => handleTileHover(item.tileData!.row, item.tileData!.column)}
              />
            );
          }
          return null;
        })}
      </div>
    </div>
  );
};

export default Board;
