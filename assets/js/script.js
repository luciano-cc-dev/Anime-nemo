function menuShow() {
    let menuOpen = document.querySelector('.mobile-menu')
    if(menuOpen.classList.contains('open')){
        menuOpen.classList.remove('open')
        document.querySelector('i').className = "fa-solid fa-bars"
    }else{
        menuOpen.classList.add('open')
        document.querySelector('i').className = "fa-solid fa-x"
    }
}