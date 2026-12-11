let envelope = document.getElementById("envelope");
let abrir = document.getElementById("openbtn");
let fechar = document.getElementById("closebtn");
let papainoel = document.getElementById("papainoel");
let sealclip = document.querySelector(".clip");
let breakseal = document.getElementById("breakseal");
let hohoho = new Audio('hohoho.mp3')
let musicaNatal = new Audio("musica de natal.mp3")
let animação = false
let sinoNatalino = document.getElementById("sino")

musicaNatal.loop = true


function getSealCoordinates() { // função que calcula as cordenadas do da posição do clip, 
    // o x são as cordenadas horizontal do selo. a função getBoundingClientRect() retorna as medidas e a posição do elemento na tela, em pixels
    const rect = sealclip.getBoundingClientRect()
    return{
        x: rect.left + (rect.width / 2) - 30,
        y: rect.top + (rect.height / 2) - 50
    }
}


abrir.addEventListener('click',() => {
    if(animação || envelope.classList.contains('open')) return
    animação = true
    abrir.disabled = true
    fechar.disabled = true
    hohoho.play() 
   

    const targetPos = getSealCoordinates() // chama a função e coloque em targetPos

    papainoel.style.transition = "none"
    papainoel.style.left = "100vw"
    papainoel.style.top = `${targetPos.y - 40}px` // o valor de targetPos.y menos 40 
    papainoel.style.transform = "scaleX(1)"
    void papainoel.offsetWidth

    papainoel.style.transition = "all 1.4s cubic-bezier(0.25, 1, 0.5, 1)";
    papainoel.style.left = `${targetPos.x}px`
    papainoel.style.top = `${targetPos.y}px`


    setTimeout(() => {
        sealclip.style.opacity = "0"
        breakseal.style.opacity = "1"

        papainoel.style.transform = "scaleX(1) translateY(0)"


        setTimeout (()  => {
            papainoel.style.transition = "all 1.2s ease-in"
            papainoel.style.left = "-150px"
            papainoel.style.top  = `${targetPos.y -60}px`

            envelope.classList.add('open')

            setTimeout (() => {

                animação = false
                abrir.disabled = false
                fechar.disabled = false

            },1200)

        },250)


    },1400)
})


fechar.addEventListener('click',() => {
    if(animação || !envelope.classList.contains('open')) return
    hohoho.play()
    animação = true
    abrir.disabled = true
    fechar.disabled = true

    const targetPos = getSealCoordinates();

    
    papainoel.style.transition = "none"
    papainoel.style.left = "-150px"
    papainoel.style.top = `${targetPos.y - 50}px`
    papainoel.style.transform = "scaleX(-1)"
    breakseal.style.opacity = "1"
    sealclip.style.opacity = "0"
    void papainoel.offsetWidth // ele pega a largura mas não guarda e descarta o resultado, apenas força o navegador a aplicar e registrar a posição inicial definida anteriormente


    
    papainoel.style.transition = "all 1.4s cubic-bezier(0.25, 1, 0.5, 1)"
    papainoel.style.left = `${targetPos.x}px`
    papainoel.style.top = `${targetPos.y}px`

    
    setTimeout(() => {
        envelope.classList.remove('open')
        
        setTimeout(() => {
            breakseal.style.opacity = "0"
            sealclip.style.opacity = "1"

            setTimeout(() => {
                papainoel.style.transition = "all 1.2s ease-in"
                papainoel.style.left = "100vw"
                papainoel.style.top = `${targetPos.y - 60}px`

                setTimeout(() => {
                    papainoel.style.transform = "scaleX(1)"
                    animação = false
                    abrir.disabled = false
                    fechar.disabled = false
                }, 1200)
            }, 250)
        }, 550)
    }, 1400)
});



setInterval(snowFlake, 50) // a cada 50 milissegundos a função e execultada 

function snowFlake(){
    const snowFlake = document.createElement('i')

    snowFlake.classList.add('fa')
    snowFlake.classList.add('fa-snowflake')
    snowFlake.style.left = Math.random()*(window.innerWidth-25) + 'px'; // define uma posição  horizontal aleatória dentro da largura da janela. os flocos iram nascer em uma posição nova da janela
    snowFlake.style.animationDuration = Math.random()*3+2+'s'; // Define aleatoriamente quanto tempo a animação de queda do floco levará
    snowFlake.style.opacity = Math.random(); // Define uma transparência aleatória para o floco
    snowFlake.style.fontSize = Math.random()*15+12+'px'; // Define aleatoriamente o tamanho do símbolo do floco. O tamanho resultante ficará entre 12px e 27px

    document.body.appendChild(snowFlake);

    setTimeout(()=>{
        snowFlake.remove()
    }, 2000) //  cada 2000 segundos ele remove a animação snoflake para nao consumir memoria
}


sinoNatalino.addEventListener('click',() => {
    if(musicaNatal.paused) {
    musicaNatal.play()
    sinoNatalino.innerHTML = '<i class="fa-regular fa-bell"></i>';
    } else {
        musicaNatal.pause()
        sinoNatalino.innerHTML = '<i class="fa-regular fa-bell-slash"></i>';
    }


})
   