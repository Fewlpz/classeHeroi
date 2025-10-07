class heroi {
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo;
    if (tipo === "mago") {
        this.ataque = "magia";
    } else if (tipo === "guerreiro") {
        this.ataque = "espada";
    } else if (tipo === "monge") {
        this.ataque = "artes marciais";
    } else {
        this.ataque = "shuriken";
    }
  }

  exibirMensagem() {
    return `${this.tipo} tem ${this.idade} anos e atacou usando ${this.ataque}`;
  }
}

const heroi1 = new heroi("Naruto", 17, "mago");
console.log(heroi1.exibirMensagem());
