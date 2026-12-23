// Semana 01 - Segunda: tipos, variaveis, escopo, hoisting
// Mini-programa do dia: (preencher no bloco das 8h)
// Ideia: um conversor que mostra o tipo de cada valor e o que muda com conversao.
// tipos de variaveis--

// tipos inteiros: 

let x = 1;
let y = 3;

console.log(x + y);

// Tipos float - pontos flutuantes;

let float1 = 1.5;
let flaot2 = 5.5;

console.log(float1 + flaot2);

// Tipos de  boleanianos;

let verdade = true;
let falso = false

console.log(verdade)
console.log(verdade + falso)
console.log(falso + verdade)


if (float1 > 1.5 || float1 < 1.5) {
    console.log('Verdade');
} else {
    console.log('errado')
}

//loops d repetição

for(let i = 1; i <= 5; i++) {
    console.log(i);
};

console.log('-------------------------\n');

let i = 1;
while (i <= 5) {
    console.log(i);
    i++;
}

console.log('--------------------------\n');

let v = 1;
do {
    console.log(v);
    v++;
}
while(v < 0);

// strings dados de textos

let txt = 'Olá mundo';
console.log(txt)