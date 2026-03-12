let numero=window.prompt("digite um número")

let numero2=window.prompt("digite outro número")

let soma=Number(numero)+Number(numero2);

let subtração=Number(numero)-Number(numero2);

let multiplicação=Number(numero)*Number(numero2);

let divisão=Number(numero)/Number(numero2);

window.document.writeln(`os numero somados=${soma} <br>`);
window.document.writeln(`os numero subtraidos=${subtração} <br>`);
window.document.writeln(`os numero multiplidos=${multiplicação} <br>`);
window.document.writeln(`os numero divididos=${divisão}`);