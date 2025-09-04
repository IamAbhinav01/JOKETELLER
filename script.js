// script.js
const button = document.getElementById('button');

async function speak() {
  const joke = await getJokes(); // ✅ wait for joke
  if (!joke) return;

  const utterance = new SpeechSynthesisUtterance(joke);

  // Pick a voice (optional)
  const voices = speechSynthesis.getVoices();
  if (voices.length > 0) {
    utterance.voice = voices[0];
  }

  // Speak the joke
  speechSynthesis.speak(utterance);
}

async function getJokes() {
  let joke = '';
  const api_url = `https://v2.jokeapi.dev/joke/Programming,Dark,Spooky`;
  try {
    const response = await fetch(api_url);
    const data = await response.json();
    if (data.setup) {
      joke = `${data.setup} ... ${data.delivery}`;
    } else {
      joke = data.joke;
    }
    console.log('Fetched Joke:', joke);
  } catch (error) {
    console.log('oops', error);
  }
  return joke;
}
