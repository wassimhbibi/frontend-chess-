import { Component, OnInit } from '@angular/core';

/* ================= TYPES ================= */
type PieceKey =
  | 'bR' | 'bN' | 'bB' | 'bQ' | 'bK' | 'bP'
  | 'wR' | 'wN' | 'wB' | 'wQ' | 'wK' | 'wP';

@Component({
  selector: 'app-index',
  templateUrl: './game-chess.component.html',
  styleUrls: ['./game-chess.component.scss']
})
export class GamechessComponent implements OnInit {

 board: (string | null)[][] = [];
  selected: { row: number; col: number } | null = null;

  pieces: Record<PieceKey, string> = {
    bR: '♜', bN: '♞', bB: '♝', bQ: '♛', bK: '♚', bP: '♟',
    wR: '♖', wN: '♘', wB: '♗', wQ: '♕', wK: '♔', wP: '♙'
  };

  ngOnInit(): void {
    this.initBoard();
  }

  /* ================= INIT ================= */
  initBoard() {
    this.board = Array.from({ length: 8 }, () => Array(8).fill(null));

    for (let i = 0; i < 8; i++) {
      this.board[1][i] = this.pieces.bP;
      this.board[6][i] = this.pieces.wP;
    }

    const order: Array<'R' | 'N' | 'B' | 'Q' | 'K'> =
      ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R'];

    for (let i = 0; i < 8; i++) {
      this.board[0][i] = this.pieces[`b${order[i]}` as PieceKey];
      this.board[7][i] = this.pieces[`w${order[i]}` as PieceKey];
    }
  }

  /* ================= CLICK ================= */
  onSquareClick(row: number, col: number) {
    if (this.selected) {
      if (this.isValidMove(this.selected.row, this.selected.col, row, col)) {
        this.movePiece(this.selected.row, this.selected.col, row, col);
      }
      this.selected = null;
    } else if (this.board[row][col]) {
      this.selected = { row, col };
    }
  }

  movePiece(fr: number, fc: number, tr: number, tc: number) {
    this.board[tr][tc] = this.board[fr][fc];
    this.board[fr][fc] = null;
  }

  isSelected(r: number, c: number): boolean {
    return this.selected?.row === r && this.selected?.col === c;
  }

  /* ================= CHESS LOGIC ================= */

  isValidMove(fr: number, fc: number, tr: number, tc: number): boolean {
    const piece = this.board[fr][fc];
    if (!piece) return false;

    const dr = tr - fr;
    const dc = tc - fc;

    // Rook
    if (piece === '♜' || piece === '♖') {
      return (dr === 0 || dc === 0) && this.isPathClear(fr, fc, tr, tc);
    }

    // Bishop
    if (piece === '♝' || piece === '♗') {
      return Math.abs(dr) === Math.abs(dc) && this.isPathClear(fr, fc, tr, tc);
    }

    // Queen
    if (piece === '♛' || piece === '♕') {
      return (
        (dr === 0 || dc === 0 || Math.abs(dr) === Math.abs(dc)) &&
        this.isPathClear(fr, fc, tr, tc)
      );
    }

    // Knight
    if (piece === '♞' || piece === '♘') {
      return (
        (Math.abs(dr) === 2 && Math.abs(dc) === 1) ||
        (Math.abs(dr) === 1 && Math.abs(dc) === 2)
      );
    }

    // King
    if (piece === '♚' || piece === '♔') {
      return Math.abs(dr) <= 1 && Math.abs(dc) <= 1;
    }

    // Pawn (basic)
    if (piece === '♟') {
      return dr === 1 && dc === 0 && !this.board[tr][tc];
    }
    if (piece === '♙') {
      return dr === -1 && dc === 0 && !this.board[tr][tc];
    }

    return false;
  }

  isPathClear(fr: number, fc: number, tr: number, tc: number): boolean {
    const stepR = Math.sign(tr - fr);
    const stepC = Math.sign(tc - fc);

    let r = fr + stepR;
    let c = fc + stepC;

    while (r !== tr || c !== tc) {
      if (this.board[r][c]) return false;
      r += stepR;
      c += stepC;
    }
    return true;
  }
}