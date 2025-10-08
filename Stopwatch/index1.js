let time = 0;
let timerID;
let startButton = document.querySelector('.button-start');
let stopButton = document.querySelector('.button-stop');
let resetButton = document.querySelector('.button-reset');
let minute = document.querySelector('.min');
let seconds = document.querySelector('.sec');

function start(){
  if (timerID) return
  timerID = setInterval(() => {
    time++;
    if(time == 60){
      time = 0;
      minute.textContent = Number(minute.textContent) + 1;

    }
    seconds.textContent = time;

  }, 1000);
}

function stop() {
  clearInterval(timerID);
  timerID = null;
  console.log('Stopwatch stopped.');
}

const reset = () => {
  clearInterval(timerID)
  timerID = null;
  time = 0;
  seconds.textContent = 0;
  minute.textContent = 0;
  console.log('Stopwatch reset.')
}


startButton.addEventListener('click', start);
stopButton.addEventListener('click', stop);
resetButton.addEventListener('click', reset);

