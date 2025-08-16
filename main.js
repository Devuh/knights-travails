function findPossibleMoves(pos) {
  let moves = [];

  let move1 = [pos[0] + 1, pos[1] + 2];
  let move2 = [pos[0] + 2, pos[1] + 1];
  let move3 = [pos[0] - 1, pos[1] - 2];
  let move4 = [pos[0] - 2, pos[1] - 1];

  moves.push(move1, move2, move3, move4);

  moves = moves.filter((move) => {
    if((move[0] < 0 || move[1] < 0) || (move[0] > 7 || move[1] > 7)) {
      return false;
    }
    return true;
  });

  return moves;
}

function knightMoves(start, end) {

}