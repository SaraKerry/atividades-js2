let numero=window.prompt("digite um número")

let numero2=window.prompt("digite outro número")

if (Number(numero) > Number(numero2)) {
    window.document.writeln(`${numero} é maior que ${numero2}`)
}
else{
    window.document.writeln(`${numero2} é maior que ${numero}`)
}

if (numero == numero2){
    window.document.writeln(`${numero} e ${numero2} são iguais`)
}