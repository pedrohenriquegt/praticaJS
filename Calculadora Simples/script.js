function calcular() {
  let valorA = document.getElementById("valorA");
  let valorB = document.getElementById("valorB");
  let res = document.getElementById("res");
  let operacao = document.getElementById("operacao");

  let soma;
  let va = Number(valorA.value);
  let vb = Number(valorB.value);
  let ope = operacao.value;
  switch (ope) {
    case "add":
      soma = va + vb;
      break;
    case "sub":
      if (va > vb) {
        soma = va - vb;
      } else {
        soma = vb - va;
      }
      break;
    case "mult":
      soma = va * vb;
      break;
    case "div":
      soma = va / vb;
      break;
    case "poten":
      soma = va ** vb;
  }

  res.style.display = "block";
  res.innerHTML = `O Resultado é: ${soma}`;
}
