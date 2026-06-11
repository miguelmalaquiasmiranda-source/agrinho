function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(220);
}let tratorX;
let tratorLargura = 80;
let tratorAltura = 50;

// Elementos que caem
let itens = [];
let velocidadeQueda = 3.5;

// Pontuações (Barras)
let producao = 100;
let meioAmbiente = 100;

let estadoJogo = "INICIO"; // INICIO, JOGO, GAMEOVER

function setup() {
  createCanvas(600, 400);
  tratorX = width / 2;
}

function draw() {
  // Cenário de fundo
  background(180, 220, 150); // Verde campo
  
  if (estadoJogo === "INICIO") {
    telaInicio();
  } else if (estadoJogo === "JOGO") {
    jogar();
  } else if (estadoJogo === "GAMEOVER") {
    telaGameOver();
  }
}

function telaInicio() {
  fill(50, 100, 30);
  textAlign(CENTER);
  textSize(26);
  text("Agro Forte: Futuro Sustentável", width / 2, 100);
  textSize(16);
  text("Colete Sementes (Produção) e adubo/água (Meio Ambiente).", width / 2, 160);
  text("Desvie dos agrotóxicos para não poluir o solo!", width / 2, 190);
  fill(200, 50, 50);
  textSize(20);
  text("Pressione ESPAÇO para Começar", width / 2, 280);
}

function jogar() {
  desenharCenario();
  moverTrator();
  desenharTrator();
  gerenciarItens();
  desenharBarras();
  verificarFimJogo();
}

function telaGameOver() {
  background(50);
  fill(255);
  textAlign(CENTER);
  textSize(32);
  text("Fim de Jogo!", width / 2, height / 2 - 20);
  textSize(16);
  text("O equilíbrio foi perdido.", width / 2, height / 2 + 20);
  text("Pressione ENTER para Reiniciar", width / 2, height / 2 + 60);
}

function desenharCenario() {
  // Céu azul
  fill(135, 206, 235);
  rect(0, 0, width, height - 80);
  
  // Solo fértil
  fill(139, 69, 19);
  rect(0, height - 80, width, 80);
}

function desenharTrator() {
  fill(200, 50, 50); // Trator vermelho
  rect(tratorX - tratorLargura/2, height - 120, tratorLargura, tratorAltura);
  fill(50); // Rodas
  ellipse(tratorX - 25, height - 90, 30, 30);
  ellipse(tratorX + 25, height - 90, 30, 30);
}

function moverTrator() {
  if (keyIsDown(LEFT_ARROW)) {
    tratorX -= 5;
  }
  if (keyIsDown(RIGHT_ARROW)) {
    tratorX += 5;
  }
  // Limites da tela
  tratorX = constrain(tratorX, tratorLargura/2, width - tratorLargura/2);
}

function gerenciarItens() {
  // Criar itens aleatoriamente
  if (frameCount % 40 === 0) {
    let tipoItem = random(["semente", "semente", "gota", "sol", "agrotoxico"]);
    let novoItem = {
      x: random(20, width - 20),
      y: -20,
      tipo: tipoItem,
      tamanho: 25
    };
    itens.push(novoItem);
  }

  // Mover e desenhar os itens
  for (let i = itens.length - 1; i >= 0; i--) {
    let item = itens[i];
    item.y += velocidadeQueda;

    // Desenhar cada item dependendo do tipo
    fill(255);
    if (item.tipo === "semente") {
      fill(255, 215, 0); // Ouro - Produção
      ellipse(item.x, item.y, item.tamanho);
    } else if (item.tipo === "gota") {
      fill(0, 191, 255); // Azul Água - Sustentável
      ellipse(item.x, item.y, item.tamanho);
    } else if (item.tipo === "sol") {
      fill(255, 140, 0); // Laranja Sol - Sustentável
      ellipse(item.x, item.y, item.tamanho);
    } else if (item.tipo === "agrotoxico") {
      fill(128, 0, 128); // Roxo Químico - Danoso
      rect(item.x - 10, item.y - 10, 20, 20);
    }

    // Colisão com o Trator
    if (item.y > height - 130 && item.y < height - 70) {
      if (item.x > tratorX - tratorLargura/2 && item.x < tratorX + tratorLargura/2) {
        aplicarEfeitoItem(item.tipo);
        itens.splice(i, 1); // Remover item
        continue;
      }
    }

    // Remover item se cair do mapa
    if (item.y > height) {
      itens.splice(i, 1);
    }
  }
}

function aplicarEfeitoItem(tipo) {
  if (tipo === "semente") {
    producao += 15;
  } else if (tipo === "gota") {
    meioAmbiente += 15;
  } else if (tipo === "sol") {
    meioAmbiente += 10;
  } else if (tipo === "agrotoxico") {
    meioAmbiente -= 30; // Prejudica a Sustentabilidade
  }

  // Limitar as barras para não ultrapassar 100%
  producao = constrain(producao, 0, 100);
  meioAmbiente = constrain(meioAmbiente, 0, 100);
}

function desenharBarras() {
  // Barra de Produção (Azul)
  fill(100);
  rect(20, 20, 200, 20);
  fill(30, 144, 255);
  rect(20, 20, producao * 2, 20);
  fill(0);
  textSize(14);
  text("Produção", 70, 35);

  // Barra de Meio Ambiente (Verde)
  fill(100);
  rect(width - 220, 20, 200, 20);
  fill(46, 139, 87);
  rect(width - 220, 20, meioAmbiente * 2, 20);
  fill(0);
  text("Meio Ambiente", width - 120, 35);
}

function verificarFimJogo() {
  if (producao <= 0 || meioAmbiente <= 0) {
    estadoJogo = "GAMEOVER";
  }
}

function keyPressed() {
  if (keyCode === 32 && estadoJogo === "INICIO") { // Barra de espaço
    estadoJogo = "JOGO";
  }
  if (keyCode === ENTER && estadoJogo === "GAMEOVER") { // Enter
    producao = 100;
    meioAmbiente = 100;
    itens = [];
    estadoJogo = "JOGO";
  }
}
