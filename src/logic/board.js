import { WINNER_COMBOS } from '../constants';
export const checkWinner = (boardToCheck) => {
for(const combo of WINNER_COMBOS){
    const [a, b, c] = combo;
    if(
        boardToCheck[a] && //Validates if thre is something inside the boardToCheck[a]
        boardToCheck[a] === boardToCheck[b] && //Validates if the position a is equal to position b
        boardToCheck[a] === boardToCheck[c] //Validates if the position a is equal to position c
    ){
        return boardToCheck[a] // TRERE IS A WINNER
    }
    //if there is no a winner the for loop return null 
}
return null;
}

export const checkEndGame = (newBoard) => {
return newBoard.every((square) => square !== null);
}