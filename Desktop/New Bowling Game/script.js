// steps.
// drag the ball
// make the ball move
// knock the pins down
// move ball back into the original positon
// keep track of scoring
// switch between players

// keep track of who wins
let ball = {
  radius: 20,
};
let alleyObj = {};
let pinObj = {};

// create object for pins and alley
const gutterLeftElem = document.querySelector("#gutter-left");
const gutterRightElem = document.querySelector("#gutter-right");
let gutterWidth = ball.radius * 2 + 10; // +10px wider than the ball
gutterLeftElem.style.width = `${gutterWidth}px`;
gutterRightElem.style.width = `${gutterWidth}px`;

const ballElem = document.querySelector("#ball");
ballElem.style.width = `${ball.radius * 2}px`;
ballElem.style.height = `${ball.radius * 2}px`;

const alley = document.querySelector("#alley");
// const alleyRect = alley.getBoundingClientRect();

const pins = document.querySelectorAll(".pin");
const toggleGuttersBtn = document.getElementById("toggleGutters");
let currentPlayerElem = document.querySelector(".current-player");
let playerScoreElem = document.querySelectorAll(".player-score");

let startX;
let startY;
let startBallX;
let startBallY;
let ballX;
let ballY;
let deltaX;
let deltaY;
let isDragging = false;
let xSpeed = 5;
let ySpeed = -5;
// how many times per second your code updates and redraws on the screen
let framesPerSecond = 60;
let newX;
let newY;
let intendedX;
let intendedY;
let minX;
let minY;
let pointerOffsetX;
let pointerOffsetY;
let stopBall = false;
let reqBall;
let totalRolls = 0;
let ballInGutter = false;
let useBumpers = false;
let currentPlayerIndex = 0;
let players = ["Mary", "Bea", "John"];
let playerScores = [
  [0,0,0],
  [0,0,0]
];
let playerRolls = [
  [],
  [],
  []
];
let totalRoundsInGame = 10;
let rollCounted = false;
let pinsSettled = true;
let countPinsFallen = 0;
let countRolls = 0;
let maxRolls = 2;
let currentFrame;
let rollInFrame = 1;// 1 or 2
let pinsRemaining = 10;
let currentRound = 1;
let playerFrames = [
  [],// player 1 frames
  [], // player 2 frames
  [], //player 3 frames
];
let isStrike = false;
let isSpare = false;
let firstRoll = null;
let secondRoll = null;
let currentFrameIndex = 0;
let isRolling = false;
// rollProcessed means - i have already handled the scoring for THIS roll - dont run again
let rollProcessed = false;

document.addEventListener("DOMContentLoaded", () => {
  newX = (alley.offsetWidth - ballElem.offsetWidth) / 2;
  newY = alley.offsetHeight - ballElem.offsetHeight - 20;
  ballElem.style.left = newX + "px";
  ballElem.style.top = newY + "px";
});

function dragStart(event) {
  stopBall = true;
  isDragging = true;
  // record the inititl mouse X position(startX)
  // reocrd the balls current left positon
  startX = event.clientX;
  startY = event.clientY;
  ballX = ballElem.offsetLeft;
  ballY = ballElem.offsetTop;

  // pointer offset inside the ball
  pointerOffsetX = event.clientX - ballElem.offsetLeft;
  pointerOffsetY = event.clientY - ballElem.offsetTop;
}

// listen for pointermove on hte document
function dragMovement(event) {
  if (!isDragging) return; // revents movment if not draagging
  // on each move
  // calculate how far the mouse moved
  // udpate the balls postion
  // gives how far the pointer has moved from the start
  deltaX = event.clientX - startX;
  deltaY = event.clientY - startY;
  // clamp here clamp(intendedX, min ,max) - caps value betwee nteh min and max limits
  // intended positoin of the ball

  // where the pointer is
  // clamp
  intendedX = event.clientX - pointerOffsetX;
  intendedY = event.clientY - pointerOffsetY;
  maxX = alley.offsetWidth - ballElem.offsetWidth;
  maxY = alley.offsetHeight - ballElem.offsetHeight;
  // only clamp horizontally
  // let newY decrease naturally utnil you detect colliton of leave the alley
  newX = Math.min(Math.max(intendedX, 0), maxX);
  newY = Math.min(Math.max(intendedY, 0), maxY);
  ballElem.style.left = newX + "px";
  ballElem.style.top = newY + "px";

  // detect collision. detect the ball reaching the alley
}

function stopDrag() {
  // stopBall = false;
  // newX = ballElem.offsetLeft;
  // newY = ballElem.offsetTop;
  // isDragging = false;
  // requestAnimationFrame(rollBall);
  isDragging = false;
  // start rolling only if the ball is not already rolling
  if(stopBall){
    stopBall = false;
    requestAnimationFrame(rollBall);
  }
}

function resetBallPosition() {
  newX = (alley.offsetWidth - ballElem.offsetWidth) / 2;
  newY = alley.offsetHeight - ballElem.offsetHeight - 20;
  ballElem.style.left = newX + "px";
  ballElem.style.top = newY + "px";
  // ready for the next roll
  rollCounted = false;
  stopBall = false;
  pinsSettled = false;
}
function rollBall() {
  // newX += xSpeed;
  // newY += ySpeed;
  // // clamp agian to make sure it stays within lanes
  // newX = Math.max(0, Math.min(newX, alley.offsetWidth - ball.offsetWidth));
  // // newY = Math.max(0, Math.min(newY, alley.offsetHeight - ball.offsetHeight));
  // let ballRect = ball.getBoundingClientRect();
  // if(ballRect.top <= alleyRect.top){
  //     setTimeout(() => {
  //         resetBallPosition();
  //     }, 2000);
  //    return;
  // }
  // // move the ball
  // ball.style.left = newX + "px";
  // ball.style.top = newY + "px";
  // requestAnimationFrame(rollBall);

  // knockPinsDown();
  // bumpers();
  // makeGutters();
 
  // move the ball
  newX += xSpeed;
  newY += ySpeed;
  // clmp
  newX = Math.max(0, Math.min(newX, alley.offsetWidth - ballElem.offsetWidth));
  // udpate ball position
  ballElem.style.left = newX + "px";
  ballElem.style.top = newY + "px";
  // get ball rectangle for collsions
  let ballRect = ballElem.getBoundingClientRect();
  let alleyRect = alley.getBoundingClientRect();
  // check gutters first
  // makeGutters();
  // bumpers
  bumpers();
  // knock pins down
  knockPinsDown();
  
  // check if a ball has reached top or stopped
  if (ballRect.top <= alleyRect.top || stopBall || (guttersEnabled() && inGutter())) {
    // stopBall = true;// STOP THe loop
    // pinsSettled = true;
    // let pins settle before scoring
    setTimeout(() => {
      gameScoring();
      resetBallPosition();
      // resetBallPosition(); 
      // switchBetweenPlayers();
    }, 500);
    return;// stop rolling
  }
  // keep rolling

  // only call it if te ball is moving
  if(!stopBall){
    requestAnimationFrame(rollBall);
  }
  // requestAnimationFrame(rollBall);
  
}

function guttersEnabled() {
  return alley.classList.contains("use-gutters");
}

function bumpers() {
  // if(newX <= 0 || newX >= alley.offsetWidth - ballElem.offsetWidth){
  //     if(guttersEnabled()){
  //         xSpeed = 0;
  //         return;
  //     }
  //     else {
  //         xSpeed = -xSpeed * 0.9;
  //     }
  // }

  // use this function inside your bumpers() logic
  // if gutters are enabled -> ball sotps wen it enters a gutter
  // if bumpers are enabled -> ball bounces off the walls, ignore gutter check
  if (guttersEnabled()) {
    // stop the ball if it enters a gutter
    if (inGutter()) {
      xSpeed = 0;
      return;
    }
  } else {
    if (newX <= 0 || newX >= alley.offsetWidth - ballElem.offsetWidth) {
      xSpeed = -xSpeed * 0.9;
    }
  }
}

// steps.
// clean up code. remove unused code
// learn how to use prettier and eslint
// scoring
// look into making the ball have a spin. a new setting in the game. 
// disabled, left and right

function inGutter() {
  // if the ball currently isnide each gutter zone
  // figure out where hte left edge of the ball is
  // figure out where the right edge of the ball
  let leftEdgeOfBall = ballElem.offsetLeft;
  // thiknk of right edge as = left position + width
  let rightEdgeOfBall = ballElem.offsetLeft + ballElem.offsetWidth;
  let getGutterLeft = gutterLeftElem.offsetWidth;
  let getGutterRight = alley.offsetWidth - gutterRightElem.offsetWidth;
  if (leftEdgeOfBall < getGutterLeft || rightEdgeOfBall > getGutterRight) {
    return true;
  }
  return false;
}

function toggleGuttersFunc(event) {
  if (guttersEnabled()) {
    alley.classList.remove("use-gutters");
    alley.classList.add("use-bumpers");
    stopBall = true;
    // when switching to bumpers mode
    //1. reset xSeed to a positive or negative value (depedning on what direction you want)
    //2. reset ballInGutter to false
    //3. optionally set stopBall = false if you want to continue rolling
    xSpeed = 5;
    ballInGutter = false;
    stopBall = false;
  } else {
    console.log("bumpers are active");
    alley.classList.remove("use-bumpers");
    alley.classList.add("use-gutters");
    stopBall = true;
  }
}
toggleGuttersBtn.addEventListener("click", toggleGuttersFunc);

// angle the ball
function angleBall() {
  xSpeed = dragDeltaX * 0.1;
}

// knock pins down function
function knockPinsDown() {
  console.log(`roll in frame ${rollInFrame}`);
  // when the ball makes contact with the pin, knock it down
  // class - add class .fall
  let getBall = ballElem.getBoundingClientRect();
  let getPins = [...pins];
  getPins.forEach((pin) => {
    let pinRect = pin.getBoundingClientRect();
    if (
      getBall.right > pinRect.left &&
      getBall.left < pinRect.right &&
      getBall.bottom > pinRect.top &&
      getBall.top < pinRect.bottom 
    ) {
      pin.classList.add("fall");
      pin.classList.add(`fallOnRoll${rollInFrame + 1}`)
    }
  });
}

// switch between players
function switchBetweenPlayers() {
  // let currentPlayer = players[currentPlayerIndex];
  // currentPlayerIndex = (currentPlayerIndex + 1) % players.length;
  // // update the text related to the players
  // currentPlayerElem.innerHTML = currentPlayer;
  currentPlayerIndex = (currentPlayerIndex + 1) % players.length;
  rollCounted = false;
  playerScoreElem[currentPlayerIndex].innerHTML = frame
}
// keep track of scroring
function gameScoring() { 
  pinsSettled = true;
  stopBall = true;
  countPinsFallen = 0;
  // rollInFrame = 0;
  // you need to track which pins fell on this specific roll vs previos rolls
  // think about using a class, proerty or flag on each pin
  if(pinsSettled && stopBall && !rollCounted && !rollProcessed){
    // keep two counters for the frame. pinsFallenFirstRoll and pinsFallenSecondRoll
    let pinsFallenFirstRoll = 0;
    let pinsFallenSecondRoll = 0;
    if(rollInFrame === 1){
      for(let i = 0; i < pins.length; i++){
        // for each roll count counts that 
        let currentPin = pins[i];
        if(currentPin.classList.contains("fall") && !currentPin.classList.contains("counter")){
          currentPin.classList.add("counter");
          pinsFallenFirstRoll++;
        }
      }
      firstRoll = pinsFallenFirstRoll;
      rollProcessed = true;
      console.log(`The first roll is: ${firstRoll}`);
      // when a normal first roll happens(less than 10 pins)o
      // you need to increment rollInFrame so the next call to gameScorign()
      // counts as a second roll
      if(firstRoll < 10){
        rollInFrame++;
        startNewRoll();
      }
      if(firstRoll === 10){
        isStrike = true;
        rollCounted = true;
        endFrame();
        return;
      }
    }
    // second roll
    else if(rollInFrame === 2){
      for(let i = 0; i < pins.length; i++){
        let currentPin = pins[i];
        if(currentPin.classList.contains("fall") && !currentPin.classList.contains("counter")){
          currentPin.classList.add("counter");
          pinsFallenSecondRoll++;
        }
      }

      secondRoll = pinsFallenSecondRoll;
      rollProcessed = true;
      console.log(`The second roll is: ${secondRoll}`);
      if(firstRoll + secondRoll == 10){
        isSpare = true;
      }
      // now we can mark the roll as counted and end the frame
      rollCounted = true;
      endFrame();
    }
  }
}
function startNewRoll(){
  // reset per-roll flags for a new ball, without touching frame-level or pin-level state
  // keep rollInFrame as is(first roll or second roll is determined by the current frame state)
  // keep rolLCounted untouched(frame isnt dont yet)
  rollProcessed = false;
  pinsSettled = false;
  stopBall = false;
}
function endFrame(){
  playerFrames[currentPlayerIndex].push({
    firstRoll: firstRoll,
    secondRoll: secondRoll,
    isStrike: isStrike,
    isSpare: isSpare,
    score: null
  });
  pins.forEach(pin => pin.classList.remove("counter"));
  calculateScore();
  // reset variables
  pinsRemaining = 10;
  pins.forEach(pin => pin.classList.remove("fall"));
  rollInFrame = 1;
  rollCounted = false;
  firstRoll = 0;
  secondRoll = 0;
  isStrike = false;
  isSpare = false;
  switchBetweenPlayers();
  startNewRoll();
}
function calculateScore(){
  let totalScore = 0;
  // loop over each player
  for(let i = 0; i < playerFrames.length; i++){
    // loop over each frame for that player
    let frames = playerFrames[i];
    for(let j = 0; j < frames.length; j++){
      let currentFrame = frames[j];
      // reset the current frames score, before adding rolls or bonsues
      
      // add currentFrame.firstRoll + currentFrame.secondRoll
      currentFrame.score = Number((currentFrame.firstRoll || 0)) + Number((currentFrame.secondRoll || 0));
      

      // 1. add bonuses for spares
      // - check if currentFrame.isSpare is true
      // - if yes, add the first roll of the next frame as a bonus
      // - make sure the next frame exists frames[j + 1]
      if(currentFrame.isSpare && frames[j + 1]){
        currentFrame.score += frames[j + 1].firstRoll || 0;
      }
      // 1. add bonuses for strikes
      // check if the current frame is a strike
      if(currentFrame.isStrike && frames[j + 1]){
        //1. next frame is not a strike
        // - add both rolls from getNextFrame as the strike bonus
        if(!frames[j + 1].isStrike){
          let strikeBonus = frames[j + 1].firstRoll + frames[j + 1].secondRoll;
          currentFrame.score += strikeBonus;
        }
        // for the case when the next frame is a strike
        if(frames[j + 1].isStrike){
          if(frames[j + 2]){
            // the bonus is the next frames firstRoll
            let strikeBonus = frames[j + 1].firstRoll + frames[j + 2].firstRoll;
            currentFrame.score += strikeBonus;
          }
        }
      }
      totalScore += currentFrame.score;
    }
  }
  console.log(totalScore);
  return totalScore;
}
function uppdateFrameScore(){
  // after calculateScore(), think about how to fill the score property in the current frame

}
// show winner
function gameWinner() {

}

// clamp in javascript
ballElem.addEventListener("pointerdown", dragStart);
document.addEventListener("pointermove", dragMovement);
document.addEventListener("pointerup", stopDrag);