// generating a random number between 1 to 100
let randomNum  = parseInt(Math.random() * 100 + 1);

// selecting all input type fields or value changing type
const userInput = document.querySelector("#guessField")
const submit = document.querySelector("#submit")
const startOver = document.querySelector(".resultParas")
const guessSlot = document.querySelector(".guesses")
const remaining = document.querySelector(".remGuesses")
const lowOrHigh = document.querySelector(".lowHigh")

const p = document.createElement("p")

// An array to show the user input value as pevious guesses so that the user will not reattempt with the same wrong value 
let prevGuess = []

// which number of guees is this yours let start with 1
let numGuess = 1

// One condition that allows you to play in every situation
let playGame = true;

// To check if the player or user is availabe to play the game or not
if(playGame){
    submit.addEventListener('click', function(e){
        // As this is a form which send the value to the server thus it is used to prevent the values to go at the server or at the caller
        e.preventDefault()
        // select the input value and hold it
        const guess = parseInt(userInput.value)
        console.log(guess);
        // Pass the input 
        validateGuess(guess);
    });
}

// check whether the number is valid or not
function validateGuess(guess){
    if(isNaN(guess)){
        alert('Please enter a valid number:')
    }
    else if(guess < 1){
        alert('Please enter a number more than 1')
    }
    else if(guess >100){
        alert('Please enter a number less than 100')
    }
    else{
        // push the input guess into the array
        prevGuess.push(guess)

        cleanUpGuess(guess)

        if(numGuess === 11){
            displayMessage(`Game over. Random number was ${randomNum}`)
            endGame()
        }
        else{
            checkGuess(guess)
        }
    }
}

// to print the msg that your guess value was low or high than actual random number
function checkGuess(guess){
    if(guess === randomNum){
        displayMessage(`You guessed it right`)
        endGame()
    }
    else if(guess < randomNum){
        displayMessage(`Your number is too low`)
    }
    else{
        displayMessage(`Your number is too high`)       
    }
}

// current input guess will be cleaned and a cleanup  method for next input 
function cleanUpGuess(guess){
    userInput.value = ''
    // showing the pushed current guess
    guessSlot.innerHTML += `${guess}     `
    numGuess ++;
    remaining.innerHTML = `${11-numGuess}`
}

// All DOM manipulation - Your input value will be displayed as the counting of prevGuess inc and guesses remaining dec 
function displayMessage(message){
    lowOrHigh.innerHTML = `<h4>${message}</h4>`
}

// To end a current ongoing game
function endGame(){
    // clean the guess variable
    userInput.value = ''
    // to prevent from adding more values than limit => disabled attribute is used as key value pair
    userInput.setAttribute('disabled', '')
    // create a button for startrt a new game after over 
    p.classList.add('button')
    p.innerHTML = '<h2 id="newGame" style =  "text-align:center">Start new game</h2>'
    startOver.appendChild(p)
    // to end the game
    playGame = false
    newGame()
}

// To start a new game
function newGame(){
    const newGameButton = document.querySelector(".newGame")
    newGameButton.addEventListener('click', function(e){
        randomNum = parseInt(Math.random() * 100 +1);
        prevGuess = []
        numGuess = 1
        guessSlot.innerHTML =  ''
        remaining.innerHTML = `${11-numGuess}    `
        userInput.removeAttribute('disabled')
        startOver.removeChild(p)
        // to start the new game
        playGame = true
    });
}
