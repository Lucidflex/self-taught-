let url ="https://api.chucknorris.io/jokes/random";
const getjoke  = async (url) => {
    const jokeData = await fetch(url);
    const joke = await jokeData.json();
    return joke
} 

const  TheJoke = document.querySelector('h1');
TheJoke.innerText = getjoke(url)
getjoke(url).then(joke =>
{
    TheJoke.innerText =joke.value;
    document.querySelector("img").src = joke.icon_url; 
})