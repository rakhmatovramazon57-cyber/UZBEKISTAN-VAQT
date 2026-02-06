let h1 = document.querySelector("h1")

setInterval(() => {
  let datetime = new Date().toLocaleTimeString()
  h1.textContent = datetime
}, 100)