let hamburger = document.querySelector('.hamburger')
let navMenu = document.querySelector('.navbar ul')

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active')
})