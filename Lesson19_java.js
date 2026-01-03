console.log('Hoang viet hung')

const elByUD= document.getElementById('id-1')
console.log('elByUD', elByUD )

elByUD.style.color= "purple"
elByUD.style.fontSize = "24px"

const elByClass= document.getElementsByClassName('class-1')
console.log('elByClass', elByClass)
elByClass[0].style.color= "crimson"

const groupEls= document.getElementsByClassName('group-class')
console.log('groupEls:', groupEls)
groupEls[0].style.color= 'yellow'
groupEls[1].style.color= 'pink'
groupEls[2].style.color= 'cyan'