class Parquimetro{
    constructor(){
        this.valorPago = 0;
        this.tempo = 0;
        this.troco = 0;
    }

    //método principal que deve rodar quando clicar no botão
    calcularPrincipal(){
        //capturar input
        this.valorPago = parseFloat(document.getElementById("valorpago").value);
        if (this.valorPago < 1){
            alert("Valor insuficiente");
        }else {
            this.calcularTempoTroco();
            this.exibir();
        }

    }

    //calcular tempo e troco
    calcularTempoTroco(){
        if (this.valorPago < 1.75){
            this.tempo = 30;
            this.troco = this.valorPago - 1;
        }else if (this.valorPago < 3){
            this.tempo = 60;
            this.troco = this.valorPago - 1.75;
        }else {
            this.tempo = 120;
            this.troco = this.valorPago - 3;
        }
    }

    exibir(){
        document.getElementById("troco").textContent = `Seu troco é R$: ${this.troco.toFixed(2)}`;
        document.getElementById("tempo").textContent = `Tempo de permanência: ${this.tempo} minutos`;
    }

}

const parquimetro = new Parquimetro();