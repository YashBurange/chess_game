import React from 'react';
import { PieceType, PlayerColor } from '../../types';
import './Piece.css';

// Import white pieces
import WhitePawn from '../../assets/pieces/pawn-w.svg?react';
import WhiteKnight from '../../assets/pieces/knight-w.svg?react';
import WhiteBishop from '../../assets/pieces/bishop-w.svg?react';
import WhiteRook from '../../assets/pieces/rook-w.svg?react';
import WhiteQueen from '../../assets/pieces/queen-w.svg?react';
import WhiteKing from '../../assets/pieces/king-w.svg?react';

// Import black pieces
import BlackPawn from '../../assets/pieces/pawn-b.svg?react';
import BlackKnight from '../../assets/pieces/knight-b.svg?react';
import BlackBishop from '../../assets/pieces/bishop-b.svg?react';
import BlackRook from '../../assets/pieces/rook-b.svg?react';
import BlackQueen from '../../assets/pieces/queen-b.svg?react';
import BlackKing from '../../assets/pieces/king-b.svg?react';

interface PieceProps {
  type: PieceType;
  color: PlayerColor;
  className?: string;
}

// Map piece types and colors to their SVG components
const pieceComponents: Record<PlayerColor, Record<PieceType, React.ComponentType<React.SVGProps<SVGSVGElement>>>> = {
  white: {
    pawn: WhitePawn,
    knight: WhiteKnight,
    bishop: WhiteBishop,
    rook: WhiteRook,
    queen: WhiteQueen,
    king: WhiteKing,
  },
  black: {
    pawn: BlackPawn,
    knight: BlackKnight,
    bishop: BlackBishop,
    rook: BlackRook,
    queen: BlackQueen,
    king: BlackKing,
  },
};

const Piece = ({ type, color, className = '' }: PieceProps) => {
  const PieceComponent = pieceComponents[color][type];
  
  if (!PieceComponent) {
    return null;
  }
  
  return (
    <PieceComponent 
      className={`chess-piece ${className}`}
    />
  );
};

export default Piece;

