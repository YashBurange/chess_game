import { Piece, PieceType, PlayerColor } from '../../types';

/**
 * Initialize the board with pieces in their starting positions
 */
export function getInitialBoardState(): Map<string, Piece> {
  const pieces = new Map<string, Piece>();
  
  // Helper to create piece key
  const getKey = (row: number, col: number) => `${row}-${col}`;
  
  // Place white pieces (row 6-7)
  const whitePieces: PieceType[] = ['rook', 'knight', 'bishop', 'queen', 'king', 'bishop', 'knight', 'rook'];
  whitePieces.forEach((type, col) => {
    pieces.set(getKey(7, col), {
      type,
      color: 'white',
      position: { row: 7, col },
    });
  });
  
  // White pawns (row 6)
  for (let col = 0; col < 8; col++) {
    pieces.set(getKey(6, col), {
      type: 'pawn',
      color: 'white',
      position: { row: 6, col },
    });
  }
  
  // Place black pieces (row 0-1)
  const blackPieces: PieceType[] = ['rook', 'knight', 'bishop', 'queen', 'king', 'bishop', 'knight', 'rook'];
  blackPieces.forEach((type, col) => {
    pieces.set(getKey(0, col), {
      type,
      color: 'black',
      position: { row: 0, col },
    });
  });
  
  // Black pawns (row 1)
  for (let col = 0; col < 8; col++) {
    pieces.set(getKey(1, col), {
      type: 'pawn',
      color: 'black',
      position: { row: 1, col },
    });
  }
  
  return pieces;
}

/**
 * Get piece at a specific board position
 */
export function getPieceAt(
  pieces: Map<string, Piece>,
  row: number,
  col: number
): Piece | undefined {
  const key = `${row}-${col}`;
  return pieces.get(key);
}

