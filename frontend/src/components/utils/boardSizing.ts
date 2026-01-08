import { BOARD_SIZE, MIN_TILE_SIZE, MAX_TILE_SIZE } from './constants';

/**
 * Calculate the board size based on tile size
 */
export function calculateBoardSize(tileSize: number): number {
  return tileSize * BOARD_SIZE;
}

/**
 * Clamp tile size within min and max bounds
 */
export function clampTileSize(size: number): number {
  return Math.max(MIN_TILE_SIZE, Math.min(MAX_TILE_SIZE, size));
}

