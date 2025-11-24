const jokes = ["My wife told me to stop impersonating a flamingo. I had to put my foot down.",

"I went to buy some camo pants but couldn't find any.",

"I failed math so many times at school, I can't even count.",

"I used to have a handle on life, but then it broke.",

"I was wondering why the frisbee kept getting bigger and bigger, but then it hit me.",

"I heard there were a bunch of break-ins over at the car park. That is wrong on so many levels.",

"I want to die peacefully in my sleep like my grandfather, not screaming and yelling like the passengers in his car.",

"When life gives you melons, you might be dyslexic.",

"Don't you hate it when someone answers their own questions? I do.",

"I told him to be himself; that was pretty mean, I guess."]

function getRandomJoke(jokes){
    // 1. Get the length of the array.
    const arrayLength = jokes.length;

    // 2. Generate a random floating-point number between 0 (inclusive) and 1 (exclusive).
    // Math.random() // e.g., 0.78923...
  
    // 3. Multiply by the array length. This shifts the range from 0-1 to 0-9.999...
    // Math.random() * arrayLength // e.g., 7.8923... (for an array of length 10)
  
    // 4. Use Math.floor() to round down to the nearest whole number.
    // This gives us a valid integer index (0, 1, 2, ..., 9).
    const randomIndex = Math.floor(Math.random() * arrayLength);
    // 5. Use the random index to return the joke.
    return jokes[randomIndex];
}




// 6. Get references to the HTML elements
const jokeOutputElement = document.getElementById('jokeOutput');
const jokeButtonElement = document.getElementById('jokeButton');

// 7. Define the function that updates the page
function displayRandomJoke() {
  const joke = getRandomJoke(jokes);
  // Set the text content of the paragraph element
  jokeOutputElement.textContent = joke; 

  // 8.Change the button text after the first press
  if (jokeButtonElement.textContent === "Get a Joke!") {
     jokeButtonElement.textContent = "Another Joke, Please!";
  }
}

// 9. Attach the function to the button click event
jokeButtonElement.addEventListener('click', displayRandomJoke);

