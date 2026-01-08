/**
 * Core type definitions for the chess application
 */

export type PlayerColor = 'white' | 'black';
export type PieceType = 'pawn' | 'knight' | 'bishop' | 'rook' | 'queen' | 'king';

export interface BoardPosition {
  row: number;
  col: number;
}

export interface Piece {
  type: PieceType;
  color: PlayerColor;
  position: BoardPosition;
}

