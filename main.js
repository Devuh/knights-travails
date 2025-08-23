function findPossibleMoves(pos) {
  let moves = [];

  let move1 = [pos[0] + 1, pos[1] + 2];
  let move2 = [pos[0] + 2, pos[1] + 1];
  let move3 = [pos[0] - 1, pos[1] - 2];
  let move4 = [pos[0] - 2, pos[1] - 1];
  let move5 = [pos[0] + 1, pos[1] - 2];
  let move6 = [pos[0] + 2, pos[1] - 1];
  let move7 = [pos[0] - 1, pos[1] + 2];
  let move8 = [pos[0] - 2, pos[1] + 1];

  moves.push(move1, move2, move3, move4, move5, move6, move7, move8);

  return moves.filter((move) => {
    if((move[0] < 0 || move[1] < 0) || (move[0] > 7 || move[1] > 7)) {
      return false;
    }
    return true;
  });
}

function knightMoves(start, end) {
  let visited = [];
  visited[start] = true;
  let path = [];
  let queue = [start];
  let found = false;
  let parents = [];
  let index = 0;

  while(queue.length > 0) {
    let current = queue.shift();
    let children = findPossibleMoves(current);
    path.push(current);

    for(let child of children) {
      if(!visited[child]) {
        let newChild = [...child];
        newChild.push(index);
        parents.push(newChild);
        queue.push(child);
        visited[child] = true;
        visited[child[1] + "," + child[0]] = true;
      }
      if(child[0] == end[0] && child[1] == end[1]) {
        found = [...child, index];
        path.push(child);
      };
    }

    index++;
    if(found) break;
  }

  if(!found) throw new Error("Destination not found");

  let tail = found;
  let newPath = [[tail[0],tail[1]]];

  while(tail[2] != 0) {
    tail = parents[tail[2]-1];
    newPath.unshift([tail[0],tail[1]]);
  }

  newPath.unshift([start[0],start[1]]);

  return newPath;
}

function printKnightPath(start, end) {
  let result = knightMoves(start,end);
  console.log(`You made it in ${result.length} moves! Here's your path:`);
  console.log(result);
}

printKnightPath([0,0],[7,7]);