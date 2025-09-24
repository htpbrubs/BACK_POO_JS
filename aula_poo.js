const nome = "Ana";      // string (texto)
let idade = 20;          // number (número, inteiro ou decimal)
let altura = 1.65;       // number
let estudando = true;    // boolean (true/false)
let nada = null;         // null (ausência intencional de valor)
let indefinido;          // undefined (não recebeu valor ainda)

console.log("1) Variáveis e tipos");
console.log(typeof nome, nome);
console.log(typeof idade, idade);
console.log(typeof altura, altura);
console.log(typeof estudando, estudando);
console.log(typeof nada, nada);           // "object" (peculiaridade histórica do JS)
console.log(typeof indefinido, indefinido);

// Reatribuição com let:
idade = idade + 1; // incrementando idade
console.log("Nova idade:", idade);

// Template string (interpolação): facilita montar textos
console.log(`Olá, meu nome é ${nome} e tenho ${idade} anos.`);

// ⚠️ Evite "var" — exemplo apenas para mostrar comportamento antigo:
var exemploVar = "posso confundir escopos";
console.log(exemploVar);

/* =========================================================
 * 2) IF / ELSE IF / ELSE
 * =========================================================
 * - Usado para tomar decisões com base em condições booleanas (true/false).
 * - Operadores de comparação: >, <, >=, <=, === (igualdade estrita), !== (diferença estrita).
 * - Evite "==" e "!=" (igualdade solta) porque convertem tipos automaticamente.
 */

console.log("\n2) Condicionais (if/else if/else)");

const nota = 7.5;
const media = 6;

if (nota >= media) {
  console.log("Aprovado!");
} else if (nota >= media - 1) {
  console.log("Em recuperação.");
} else {
  console.log("Reprovado.");
}

// Demonstração de === vs ==
console.log("0 == false ?", 0 == false);   // true (conversão implícita) -> EVITE
console.log("0 === false ?", 0 === false); // false (tipos diferentes)   -> PREFIRA

// Exemplo de "guard clause" (saída rápida quando não faz sentido continuar):
function dividir(a, b) {
  // Se b for 0, a divisão não faz sentido. Saímos cedo com uma mensagem.
  if (b === 0) {
    return "Erro: divisão por zero.";
  }
  return a / b;
}
console.log("10 / 2 =", dividir(10, 2));
console.log("10 / 0 =", dividir(10, 0));

/* =========================================================
 * 3) LAÇOS DE REPETIÇÃO: for, for...of, for...in, forEach
 * =========================================================
 * - "for" clássico: ótimo para quando você precisa do índice (posição no array).
 * - "for...of": percorre valores de arrays/iteráveis (mais simples quando não precisa do índice).
 * - "for...in": percorre chaves (índices em array, propriedades em objetos) — use com objetos.
 * - "forEach": método de array que recebe uma função e executa para cada item.
 */

console.log("\n3) Laços de repetição");

const numeros = [10, 20, 30, 40];

// for clássico (usa índice i)
for (let i = 0; i < numeros.length; i++) {
  const valor = numeros[i];
  console.log(`for clássico -> índice ${i} valor ${valor}`);
}

// for...of (pega diretamente os valores)
for (const valor of numeros) {
  console.log(`for...of -> valor ${valor}`);
}

// for...in (em arrays retorna os índices como strings; MUITO usado para objetos)
for (const chave in numeros) {
  console.log(`for...in (array) -> chave ${chave}, valor ${numeros[chave]}`);
}

// forEach (função de callback chamada para cada elemento)
numeros.forEach(function (valor, indice) {
  console.log(`forEach -> índice ${indice}, valor ${valor}`);
});

// DICA: break e continue no for clássico
for (let i = 0; i < numeros.length; i++) {
  if (numeros[i] === 30) {
    console.log("Achei o 30, parando loop com break.");
    break; // encerra o laço
  }
}

/* =========================================================
 * 4) while e do...while
 * =========================================================
 * - while: repete enquanto a condição for verdadeira. Cuidado com loops infinitos.
 * - do...while: executa o bloco pelo menos UMA vez, e depois testa a condição.
 */

console.log("\n4) while e do...while");

// while (contagem regressiva)
let cont = 3; // use let para poder reatribuir
while (cont > 0) {
  console.log(`while -> cont = ${cont}`);
  cont--; // importante: mudar a variável de controle para não travar
}

// do...while (executa pelo menos uma vez)
let tentativa = 0;
do {
  console.log(`do...while -> tentativa ${tentativa}`);
  tentativa++;
} while (tentativa < 2);

/* =========================================================
 * 5) FUNÇÕES
 * =========================================================
 * - Servem para agrupar código reutilizável.
 * - Com ou sem parâmetros; com ou sem retorno.
 * - Formas de declarar:
 *    a) Declaração tradicional: function soma(a, b) { ... }
 *    b) Função anônima em const/let: const soma = function(a, b) { ... }
 *    c) Arrow function (=>): const soma = (a, b) => a + b;
 * - Dica: defina responsabilidades claras para cada função (faz 1 coisa bem feita).
 */

// a) Declaração tradicional (com parâmetros e retorno)
function somar(a, b) {
  // Validação simples
  if (typeof a !== "number" || typeof b !== "number") {
    return "Parâmetros inválidos: use números.";
  }
  return a + b; // retorna o resultado
}

console.log("\n5) Funções");
console.log("somar(3, 5) =", somar(3, 5));
console.log("somar('3', 5) =", somar("3", 5)); // mostra a validação

// b) Função sem retorno (apenas executa uma ação)
function saudacao(nomePessoa) {
  console.log(`Olá, ${nomePessoa}! Bem-vindo(a)!`);
}
saudacao("Maria");

// c) Função com valor padrão em parâmetro
function potencia(base, expoente = 2) {
  // se não mandar expoente, considera 2 (quadrado)
  return base ** expoente;
}
console.log("potencia(3) =", potencia(3));       // 3^2
console.log("potencia(2, 3) =", potencia(2, 3)); // 2^3

// d) Função anônima atribuída a uma constante
const multiplicar = function (x, y) {
  return x * y;
};
console.log("multiplicar(4, 5) =", multiplicar(4, 5));

// e) Arrow function (curta e não cria seu próprio "this")
const dividirArrow = (x, y) => {
  if (y === 0) return "Não é possível dividir por zero.";
  return x / y;
};
console.log("dividirArrow(10, 2) =", dividirArrow(10, 2));

/* =========================================================
 * 6) LISTAS (ARRAYS)
 * =========================================================
 * - Array é uma lista ordenada de valores. Índices começam em 0.
 * - Operações comuns:
 *   * Acesso por índice: arr[0]
 *   * Tamanho: arr.length
 *   * Inserir/remover no fim: push / pop
 *   * Inserir/remover no início: unshift / shift (cuidado, são mais "caros")
 *   * Procurar: includes, indexOf
 *   * Cortar/Clonar parcial: slice
 *   * Remover/Inserir em posição: splice
 *   * Juntar em string: join
 *   * Concatenar arrays: concat ou spread (...)
 */

console.log("\n6) Listas (Arrays)");

const frutas = ["maçã", "banana", "uva"];
console.log("Inicial:", frutas, "tamanho:", frutas.length);

// Acesso por índice
console.log("Primeira fruta:", frutas[0]); // maçã

// Inserindo no fim (push) e removendo do fim (pop)
frutas.push("pera"); // ["maçã","banana","uva","pera"]
console.log("Após push:", frutas);
const removidaFim = frutas.pop(); // remove "pera"
console.log("Após pop:", frutas, "| removida:", removidaFim);

// Inserindo no início (unshift) e removendo do início (shift)
frutas.unshift("manga"); // ["manga","maçã","banana","uva"]
console.log("Após unshift:", frutas);
const removidaInicio = frutas.shift(); // remove "manga"
console.log("Após shift:", frutas, "| removida:", removidaInicio);

// Checar se existe um item (includes) e pegar posição (indexOf)
console.log("Tem 'banana'?", frutas.includes("banana")); // true
console.log("Índice de 'uva':", frutas.indexOf("uva"));  // 2 (por exemplo)

// slice: não altera o original; retorna um "recorte"
const primeirasDuas = frutas.slice(0, 2);
console.log("slice(0,2):", primeirasDuas, "| original:", frutas);

// splice: altera o array original (remover/insert)
const removidas = frutas.splice(1, 1, "kiwi"); // remove 1 a partir do índice 1 e insere "kiwi"
console.log("Após splice:", frutas, "| removidas:", removidas);

// join: transforma em string com separador
console.log("Join com vírgula:", frutas.join(", "));

// concat e spread para juntar arrays
const citricas = ["laranja", "limão"];
const todas = frutas.concat(citricas);
const todas2 = [...frutas, ...citricas]; // mesmo resultado com spread
console.log("concat:", todas, "| spread:", todas2);

// Percorrendo com índice (boa para validação de índice antes de acessar)
for (let i = 0; i < frutas.length; i++) {
  // Boa prática: checar se o índice existe antes de acessar (evita undefined)
  if (i >= 0 && i < frutas.length) {
    console.log(`frutas[${i}] = ${frutas[i]}`);
  }
}

// Exemplos rápidos de map/filter (úteis no dia a dia; não precisa decorar agora):
const tamanhos = frutas.map((f) => f.length); // cria novo array com o tamanho de cada fruta
const comA = frutas.filter((f) => f.includes("a")); // mantém apenas frutas que contêm "a"
console.log("map (tamanhos):", tamanhos);
console.log("filter (contém 'a'):", comA);

/* =========================================================
 * 7) CLASSES (ATRIBUTOS E MÉTODOS BÁSICOS)
 * =========================================================
 * - Classe define um "molde" de objeto: quais atributos (dados) e métodos (funções) ele tem.
 * - "constructor" é chamado quando criamos um novo objeto (new MinhaClasse(...)).
 * - "this" se refere ao objeto atual (instância) dentro dos métodos.
 */

console.log("\n7) Classes (atributos e métodos)");

class Aluno {
  // O constructor define os atributos iniciais do objeto Aluno
  constructor(nome, email) {
    this.nome = nome;    // atributo (propriedade) "nome"
    this.email = email;  // atributo "email"
    this.notas = [];     // começa com lista vazia de notas
  }

  // Método para adicionar uma nota (sem retorno)
  adicionarNota(nota) {
    // Validação simples de entrada
    if (typeof nota !== "number" || nota < 0 || nota > 10) {
      console.log("Nota inválida. Use um número entre 0 e 10.");
      return; // sem retorno específico (undefined)
    }
    this.notas.push(nota);
  }

  // Método que calcula a média (com retorno)
  calcularMedia() {
    if (this.notas.length === 0) return 0;
    const soma = this.notas.reduce((acc, n) => acc + n, 0);
    return soma / this.notas.length;
  }

  // Método que retorna string apresentando o aluno
  apresentar() {
    // Ex.: "Aluno: Ana (ana@email.com) - média: 8.5"
    const media = this.calcularMedia();
    return `Aluno: ${this.nome} (${this.email}) - média: ${media.toFixed(2)}`;
  }

  // Método simples que retorna se está aprovado (ex.: média >= 6)
  aprovado() {
    return this.calcularMedia() >= 6;
  }
}

// Criando objetos (instâncias) da classe Aluno
const aluno1 = new Aluno("Ana", "ana@email.com");
aluno1.adicionarNota(8);
aluno1.adicionarNota(7.5);
console.log(aluno1.apresentar(), "| Aprovado?", aluno1.aprovado());

const aluno2 = new Aluno("João", "joao@email.com");
aluno2.adicionarNota(5.5);
aluno2.adicionarNota(6);
console.log(aluno2.apresentar(), "| Aprovado?", aluno2.aprovado());