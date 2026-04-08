import { useState } from 'react'

export default function App() {
  let [computerChoice, setComputerChoice] = useState("");
  let [userChoice, setUserChoice] = useState("");
  let [userScore, setUserScore] = useState(0);
  let [computerScore, setComputerScore] = useState(0);
  let [computerWinStreak, setComputerWinStreak] = useState(0);
  let [userWinStreak, setUserWinStreak] = useState(0);
  let [roundCount, setRoundCount] = useState(0);
  let [winner, setWinner] = useState("");
  function handleClick(_userChoice){
    let randomNum = Math.random();
    let _computerChoice = "";
    let _userScore = userScore;
    let _computerScore = computerScore;
    let _computerWinStreak = computerWinStreak;
    let _userWinStreak = userWinStreak;
    let _winner = winner;
    let _roundCount = roundCount;
    if (randomNum < 0.34){
      _computerChoice = "Rock";
    }
    else if(randomNum < 0.67){
      _computerChoice = "Paper";
    }
    else{
      _computerChoice = "Scissor";
    }
    if(_userChoice === "Reset"){
      _userScore = 0;
      _computerScore = 0;
      _userChoice = "";
      _computerChoice = "";
      _userWinStreak = 0;
      _computerWinStreak = 0;
      _roundCount = 0;
      _winner = "";
    }
    else if (_computerChoice === _userChoice){
      _winner = "DRAW";
      _roundCount++;
    }
    else if((_userChoice === "Rock" && _computerChoice === "Scissor")||
  (_userChoice === "Paper" && _computerChoice === "Rock")||
  (_userChoice === "Scissor" && _computerChoice === "Paper")){
    _userScore++;
    _userWinStreak++;
    _computerWinStreak = 0;
    _winner = "YOU";
    _roundCount++;
  }
    else{
      _computerScore++;
      _computerWinStreak++;
      _userWinStreak = 0;
      _winner = "COMPUTER";
      _roundCount++;
    }
    setUserScore(_userScore);
    setComputerScore(_computerScore);
    setComputerChoice(_computerChoice);
    setUserChoice(_userChoice);
    setUserWinStreak(_userWinStreak);
    setComputerWinStreak(_computerWinStreak);
    setWinner(_winner);
    setRoundCount(_roundCount);
  }

  return (
    <div>
      <h1>Computer : User</h1>
      <h1>{computerChoice}:{userChoice}</h1>
      <h1>{computerScore}:{userScore}</h1>
      <h1>Winner: {winner}</h1>
      <h1>Your win streak: {userWinStreak}</h1>
      <h1>Computer's win streak: {computerWinStreak}</h1>
      <h1>Total Rounds: {roundCount}</h1>
      <button onClick={()=>{handleClick("Rock")}}>🪨</button>
      <button onClick={()=>{handleClick("Paper")}}>📄</button>
      <button onClick={()=>{handleClick("Scissor")}}>✂️</button>
      <button onClick={()=>{handleClick("Reset")}}>Reset</button>
    </div>
  )
}

