import './App.css';
import { useState } from 'react';

const WINNING_LINES = [
  ["/pierre.png", "/papier.png"],
  ["/papier.png", "/ciseaux.png"],
  ["/ciseaux.png", "/pierre.png"],
]

function getWinner(playerChoice, computerChoice){
  if(playerChoice == computerChoice){
    return "égalité"
  }
  for(const [a, b] of WINNING_LINES){
    if(a === playerChoice && b === computerChoice){
      return "computer"
    }else if (a === computerChoice&& b === playerChoice){
      return "player"
    }
  }
  return null
}

export default function App(){
  const [displayImagePlayer, setDisplayImagePlayer] = useState()
  const [displayImageComputer, setDisplayImageComputer] = useState()
  const [player, setPlayer] = useState(true)
  const [computer, setComputer] = useState(false)
  const [choice, setChoice] = useState(["/pierre.png", "/papier.png", "/ciseaux.png"])
  const [score, setScore] = useState([0, 0])
  
  const winner = getWinner(displayImagePlayer, displayImageComputer)
  const isDraw = winner == "égalité"

  function handleClick(i){
    if(player === true){
      setDisplayImagePlayer(choice[i])
      setPlayer(false)
    } 
    setComputer(true)
    const computerTurn = choice[Math.floor(Math.random() * choice.length)]
    setDisplayImageComputer(computerTurn)
    setComputer(false)
    setPlayer(true)
    if (winner) return

    const playerChoice = choice[i]
    const computerChoice = computerTurn
    
    const newWinner = getWinner(playerChoice, computerChoice)
    if(newWinner === "player"){
      setScore(s => [s[0] + 1, s[1]])
    }else if(newWinner === "computer"){
      setScore(s => [s[0], s[1] + 1])
    }
  }

  return(
    <>
    <h1>Pierre / Papier / Ciseaux</h1>
    <p className="score">Votre score: {score[0]} | Le score de l'adversaire: {score[1]}</p>
    <p className="status">
      <span>{winner === "player" && "Vous avez gagné !"} </span>
      <span>{winner === "computer" && "L'adversaire a gagné !"} </span>
      <span>{isDraw && "Match nul !"}</span>
    </p>
    <div id='displayImage'>
      <article id='player'>
        <h2>Joueur</h2>
        <img src={displayImagePlayer} alt='change'/>
      </article>
      <article id='computer'>
        <h2>Adversaire</h2>
        <img src={displayImageComputer} alt="choice" />
      </article>
    </div>
    <div id='buttons-game'>
      <button id="pierre" value="/pierre.png" onClick={() => handleClick(0)}><img src={choice[0]} alt="pierre" /></button>
      <button id="papier" value="/papier.png" onClick={() => handleClick(1)}><img src={choice[1]} alt="papier" /></button>
      <button id="ciseaux" value="/ciseaux.png" onClick={() => handleClick(2)}><img src={choice[2]} alt="ciseaux" /></button>
    </div>
    </>
  )
}