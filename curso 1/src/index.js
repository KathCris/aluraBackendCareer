// Foco de estudo é ler arquivos de textos e contar a quantidade de palavras que se repetem no texto

// fs é um módulo do Node.js para manipulação de arquivos
const fs = require('fs');

const pathFile = process.argv;
// process.argv é um array que contém os argumentos passados na linha de comando
const link = pathFile[2];

fs.readFile(link,'utf-8',(err, text)=>{
    breakInParagraphs(text);
    if (err) {
        return console.log(err);
    }
});

function countWords (text)  {
    const words = text.split(' ');
    const result = {};
    //LEMBRE-SE: ForEach não retorna um objeto/array ao final do loop, ele apenas faz o que foi pedido no loop
    words.forEach(word => { 
        if (word.length >= 3) {
            // verifica se a palavra já existe no objeto, se não existir, inicia com 0
            const cleanText = textCleaner(word)
            result[cleanText] = (result[cleanText] || 0) + 1;
        }
    });
    return result;
}

function textCleaner (word) {
    // Replace ele substitue o que colocamos no primeiro parametro pelo que colocamos no seguindo
    // Nesse caso estamos usando o RegEx no primeiro paramentro para procuar qualquer caracter especial e substituir por nada
    return word.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, '');
}

function breakInParagraphs (text) {
    const paragraphs = text.toLowerCase().split('\n');
    
    //O flatMap 'achata' o array e seus itens, deixando mais otimizado percorrer tudo.
    // exemplo: array base - [1, 2, [3, 4]] e com o flapmap ele transforma em [1, 2, 3, 4] para percorrer de forma mais performatica.
    const count =  paragraphs.flatMap((paragraph) => {
        if(!paragraph) return []; // como queremos remover os {} ao verificar todos os paragraph false (vazios) e returnar como [] faz com que o flapMap remova esse array vazio
        return countWords(paragraph);
    })


    //Filter - como queremos remover os {}, então verificarmos paragraph porque {} é lido como false no JS
    //LEMBRE-SE: Map retorna array ao final do loop
    //Problema em fazer filter e map: ambos percorem o array inteiro antes de passar para o proximo, deixando menos otimizado, por isso usamos o flapMap.
    // const count =  paragraphs
    //.filter((paragraph) => paragraph)
    //.map(paragraph => {
    //   return countWords(paragraph);
    //})
    console.log("count: ", count);
}


