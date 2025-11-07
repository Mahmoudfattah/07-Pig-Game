'use strict';
const score0El = document.getElementById('score--0');
const score1El = document.getElementById('score--1');
const diceEl = document.querySelector('.dice');
const btnNew = document.querySelector('.btn--new');
const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');
const current0El = document.getElementById('current--0');
const current1El = document.getElementById('current--1');
const player0El = document.querySelector('.player--0');
const player1El = document.querySelector('.player--1');

score0El.textContent = 0;
score1El.textContent = 0;
diceEl.classList.add('hidden');

let currentScore = 0;
let score = [0, 0];
let activePlayer = 0; 
let playing = true;

const switchPlayer = function () {
  currentScore = 0;
  activePlayer = activePlayer === 0 ? 1 : 0;
  //if the class there it will remove it and if not it will added it
  player0El.classList.toggle('player--active');
  player1El.classList.toggle('player--active');
};

btnRoll.addEventListener('click', function () {
  if (playing) {
    const dice = Math.trunc(Math.random() * 6) + 1;

    diceEl.classList.remove('hidden');
    diceEl.src = `dice-${dice}.png`;

    if (dice !== 1) {
      currentScore += dice;
      document.getElementById(`current--${activePlayer}`).textContent =
        currentScore;
    } else {
      document.getElementById(`current--${activePlayer}`).textContent = 0;
      switchPlayer();
    }
  }
});

btnHold.addEventListener('click', function () {
  if (playing) {
    score[activePlayer] += currentScore;
    document.querySelector(`#score--${activePlayer}`).textContent =
      score[activePlayer];
    document.getElementById(`current--${activePlayer}`).textContent = 0;

    if (score[activePlayer] >= 10) {
      playing = false;
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.add('player--winner');
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.remove('player--activer');
      diceEl.classList.add('hidden');
    } else {
      switchPlayer();
    }
  }
});

btnNew.addEventListener('click', function () {
  // document.querySelector(`#score--${activePlayer}`).textContent = 0;
  score0El.textContent = 0;
score1El.textContent = 0;
  document
    .querySelector(`.player--${activePlayer}`)
    .classList.remove('player--winner');
  document
    .querySelector(`.player--${activePlayer}`)
    .classList.add('player--activer');
  currentScore = 0;
  score[activePlayer] = 0;

  activePlayer = 0;
  playing = true;
});

// btnRoll.addEventListener('click', function () {
//   const dice = Math.trunc(Math.random() * 6) + 1;
//   console.log(dice)
//   diceEl.classList.remove('hidden');
//   diceEl.src = `dice-${dice}.png`;

//   if (dice !== 1) {
//     currentScore += dice;
//     document.getElementById(`current--${activePlayer}`).textContent = currentScore

//   } else{
//      document.getElementById(`current--${activePlayer}`).textContent = 0
//     switchPlayer()

//     //we use toggel to do the same idea but with shorter code
//     //  if(player0El.classList.contains('player--active')){
//     //     player1El.classList.add('player--active')
//     //     player0El.classList.remove('player--active')
//     // }else if(player1El.classList.contains('player--active')){
//     //     player0El.classList.add('player--active')
//     //     player1El.classList.remove('player--active')
//     // }

//   }
// });

//  btnHold.addEventListener('click',function(){
//     score[activePlayer] += currentScore
//    document.querySelector(`#score--${activePlayer}`).textContent = score[activePlayer]

//    if(score[activePlayer] >= 100){
//     playing = false
//   document.querySelector(`#player--${activePlayer}`).classList.classList.add('player--winer')
//   document.querySelector(`#player--${activePlayer}`).classList.classList.add('player--activer')
//    }else{
//     switchPlayer()
//    }

// })
