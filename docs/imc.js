function calculoIMC(peso, altura){
    return peso/(altura*altura);
}

function classificacaoIMC(peso, altura){
    let imc = calculoIMC(peso,altura);

    if(imc < 18.5){
        return "Magreza"
    }
    else if(imc >= 18.5 && imc <= 24.9){
        return "Normal"
    }
    else if(imc >= 25 && imc <= 29.9){
        return "Sobrepeso"
    }
    else if(imc >= 30 && imc <= 39.9){
        return "Obesidade"
    }
    else if(imc >= 40){
        return "Obesidade Grave"
    }

}

function exibeTela(classificacao){
    return `<div>
    <p>O valor é igual a ${classificacao}</p>
    </div>`
}



function acaoIMC(event){

    event.preventDefault()

    const form = event.target;
    const peso = form.peso.value;
    const altura = form.altura.value;
    document.getElementById('resposta').innerHTML = exibeTela(classificacaoIMC(peso,altura));
}
