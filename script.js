const container = document.getElementById('mud-container')
const card = document.querySelector('.card')

function createSplash(delay){
  setTimeout(() => {
    const splash = document.createElement('div')
    const size = Math.random() * 500 + 80
    splash.classList.add('splash')
    splash.style.width = `${size}px`
    splash.style.height = `${size}px`
    splash.style.left = `${Math.random() * window.innerWidth}px`
    splash.style.top = `${Math.random() * window.innerHeight}px`
    splash.style.transform = `rotate(${Math.random()*360}deg)`
    container.appendChild(splash)
  }, 7000 + delay)
}

for(let i=0;i<250;i++){
  createSplash(i * 70)
}

/* tempo aproximado do gif */
setTimeout(() => {
  document.getElementById('details').scrollIntoView({ behavior:'smooth'})
  
  setTimeout(() => {
    card.classList.add('show')
  }, 700)
}, 11000)