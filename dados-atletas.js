class Atleta {
    constructor (nome, idade, peso, altura, notas){
        this.nome = nome;
        this.idade = idade;
        this.peso = peso;
        this.altura = altura;
        this.notas = notas;
    }

    calculoCategoria(){
        if(this.idade >= 9 && this.idade <= 11){
            return "Infantil"
        }else if(this.idade >= 12 && this.idade <= 13){
            return "Juvenil"
        }else if(this.idade >= 14 && this.idade <= 15){
            return "Intermediário"
        }else if(this.idade >= 16 && this.idade <= 30){
            return "Adulto"
        }else {
            return "Sem categoria"
        }
    }

    calculaIMC(){
        // Fórmula: imc = peso / (altura x altura)
        return ((this.peso / (this.altura * 2)).toFixed(2))
    }
    calculaMediaValida(){
        let notasOrdenadas = [this.notas].sort(function(a, b){return a - b});
        let notasValidas = notasOrdenadas.slice (1, notasOrdenadas.length -1);
        let soma = 0
        notasValidas.forEach(function(){
            soma = soma + nota
        });
        let media = (soma / notasValidas.length).toFixed(2)

    }

    obtemNomeAtleta(){}
    obtemIdadeAtleta(){}
    obtemPesoAtleta(){}
    obtemNotasAtleta(){}
    obtemCategoria(){}
    obtemIMC(){}
    obtemMediaValida(){}

}