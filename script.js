let clickCount = 0

function handleClick(event) {
    clickCount++;
    const clickedButton = event.currentTarget
    if (clickCount % 2 !==0){
        clickedButton.textContent = "X"
        clickedButton.disabled = true;
    }
    else {
         clickedButton.textContent = "O";
         clickedButton.disabled = true;
    }
    checkWinner()
}

const btn1 = document.querySelector(".btn1")
const btn2 = document.querySelector(".btn2")
const btn3 = document.querySelector(".btn3")
const btn4 = document.querySelector(".btn4")
const btn5 = document.querySelector(".btn5")
const btn6 = document.querySelector(".btn6")
const btn7 = document.querySelector(".btn7")
const btn8 = document.querySelector(".btn8")
const btn9 = document.querySelector(".btn9")
const text = document.querySelector(".text")

function checkWinner() {
    if (
        btn1.textContent &&
        btn1.textContent === btn2.textContent &&
        btn2.textContent === btn3.textContent
    ) {
        console.log(`Winner is ${btn1.textContent}`);
        text.textContent = `Winner is ${btn1.textContent}`
        disablegame()

    }
    else if (
        btn4.textContent &&
        btn4.textContent === btn5.textContent &&
        btn5.textContent === btn6.textContent
    ) {
        console.log(`Winner is ${btn4.textContent}`);
        text.textContent = `Winner is ${btn4.textContent}`
        disablegame()
    }
    else if (
        btn7.textContent &&
        btn7.textContent === btn8.textContent &&
        btn8.textContent === btn9.textContent
    ) {
        console.log(`Winner is ${btn7.textContent}`);
        text.textContent = `Winner is ${btn7.textContent}`
        disablegame()
    }
    else if (
        btn1.textContent &&
        btn1.textContent === btn4.textContent &&
        btn4.textContent === btn7.textContent
    ) {
        console.log(`Winner is ${btn1.textContent}`);
        text.textContent = `Winner is ${btn1.textContent}`
        disablegame()
        
    }
    else if (
        btn2.textContent &&
        btn2.textContent === btn5.textContent &&
        btn5.textContent === btn8.textContent
    ) {
        console.log(`Winner is ${btn2.textContent}`);
        text.textContent = `Winner is ${btn2.textContent}`
        disablegame()
    }
    else if (
        btn3.textContent &&
        btn3.textContent === btn6.textContent &&
        btn6.textContent === btn9.textContent
    ) {
        console.log(`Winner is ${btn3.textContent}`);
        text.textContent = `Winner is ${btn3.textContent}`
        disablegame()
    }
    else if (
        btn1.textContent &&
        btn1.textContent === btn5.textContent &&
        btn5.textContent === btn9.textContent
    ) {
        console.log(`Winner is ${btn1.textContent}`);
        text.textContent = `Winner is ${btn1.textContent}`
        disablegame();
    }
    else if (
        btn3.textContent &&
        btn3.textContent === btn5.textContent &&
        btn5.textContent === btn7.textContent
    ) {
        console.log(`Winner is ${btn3.textContent}`);
        text.textContent = `Winner is ${btn3.textContent}`
        disablegame()
    }
    else if (clickCount === 9){
        text.textContent = `Game is draw`
        disablegame()
    }
    
}
function disablegame(){
    const disable =  document.querySelectorAll("button:not(.reload)")
    disable.forEach(button => button.disabled = true)
}
function reload(){
    location.reload();
}