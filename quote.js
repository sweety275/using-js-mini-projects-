let button1 = document.querySelector("#bu")
let button2 = document.querySelector("#but")

    const quote =document.getElementById("quote");
     const author =document.getElementById("author");

    const api_url = "https://go-quote.azurewebsites.net/docs/";

    async function getQuote(url) {
      const response = await fetch(url);
      var data = await response.json();
      console.log(data);
      quote.innerHTML = data.text
      author.innerHTML = data.author
    }

    getQuote(api_url);



