
const lista = document.querySelectorAll('.lista')

function ativaLink(){
    for(let i of lista){
        i.classList.remove('ativo')
    }
    this.classList.add('ativo')
    setTimeout(() => {
        window.location.href = this.id
    },600)
}

for(let i of lista){
    i.addEventListener('click', ativaLink)
}