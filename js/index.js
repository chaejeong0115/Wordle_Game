const Answer = "APPLE";

let index = 0;
let attempts = 0;
let time;

function appStart() {
  const gameOver = () => {
    const block_r = document.querySelectorAll(".board_block");
    block_r.forEach((e) => {
      e.style.background = "tomato";
    });
    window.removeEventListener("keydown", handleKeydown);
    clearInterval(time);
  };
  const nextLine = () => {
    attempts++;
    if (attempts === 6) {
      gameOver();
      return;
    }
    index = 0;
  };

  const gameClear = () => {
    window.removeEventListener("keydown", handleKeydown);
    clearInterval(time);
  };

  const handleEnterKey = () => {
    let correct_n = 0;

    for (let i = 0; i < 5; i++) {
      const block = document.querySelector(
        `.board_block[data-index='${attempts}${i}']`,
      );
      const Inter_letter = block.innerText;
      const Answer_letter = Answer[i];
      if (Inter_letter === Answer_letter) {
        correct_n++;
        block.style.background = "#6AAA64";
        console.log(correct_n);
      } else if (Answer.includes(Inter_letter)) {
        block.style.background = "#C9Ba58";
      } else block.style.background = "#787c7e";

      block.style.color = "white";
    }

    if (correct_n === 5) gameClear();
    else nextLine();
  };

  const handleBackspace = () => {
    if (index > 0) {
      const preBlock = document.querySelector(
        `.board_block[data-index='${attempts}${index - 1}']`,
      );
      preBlock.innerText = "";
    }
    if (index !== 0) index--;
  };

  const handleKeydown = (event) => {
    // console.log("키가 눌렸습니다. event => ", event);
    // console.log(event.key, event.keyCode);

    const key = event.key.toUpperCase();
    const keyCode = event.keyCode;
    const thisBlock = document.querySelector(
      `.board_block[data-index='${attempts}${index}']`,
    );
    if (event.key === "Backspace") handleBackspace();
    else if (index === 5) {
      if (event.key === "Enter") handleEnterKey();
      else return;
    } else if (65 <= keyCode && keyCode <= 90) {
      thisBlock.innerText = key;
      index++;
    }
  };
  const startTimer = () => {
    const startTime = new Date();

    function setTime() {
      const nowTime = new Date();
      const preTime = new Date(nowTime - startTime);
      const minute = preTime.getMinutes().toString().padStart(2, "0");
      const seconds = preTime.getSeconds().toString().padStart(2, "0");
      const timer = document.querySelector(".timer");
      timer.innerText = `Time : ${minute}:${seconds}`;
    }

    time = setInterval(setTime, 1000);
  };

  startTimer();
  window.addEventListener("keydown", handleKeydown);
}

appStart();
