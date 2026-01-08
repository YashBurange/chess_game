import { BOARD_SIZE } from './constants';

export interface BoardTile {
  row: number;
  column: number;
  color: 'light' | 'dark';
}

/**
 * Generate all board tiles with their positions and colors
 */
export function generateBoardTiles(): BoardTile[] {
  const tiles: BoardTile[] = [];
  
  for (let row = 0; row < BOARD_SIZE; row++) {
    for (let col = 0; col < BOARD_SIZE; col++) {
      const isLight = (row + col) % 2 === 0;
      tiles.push({
        row,
        column: col,
        color: isLight ? 'light' : 'dark',
      });
    }
  }
  
  return tiles;
}

export const BOARD_TILES = generateBoardTiles();

