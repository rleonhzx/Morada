/* ==========================================================
   Morada Arquitetura e Interiores
   Carrossel de fotos: setas, contador e teclado.
   (No celular, é só deslizar o dedo para o lado.)
   ========================================================== */

(function () {
  var carrosseis = document.querySelectorAll('.car');
  if (!carrosseis.length) return;

  var imagens = [];
  carrosseis.forEach(function (carrossel) {
    carrossel.querySelectorAll('img').forEach(function (imagem) {
      imagens.push(imagem);
    });
  });

  var imagemAtiva = null;
  var imagensDoGrupoAtivo = [];
  var fundo = null;
  var ampliacao = null;

  if (imagens.length) {
    fundo = document.createElement('div');
    fundo.className = 'image-hover-backdrop';
    fundo.setAttribute('role', 'group');
    fundo.setAttribute('aria-label', 'Navegação entre imagens');

    ampliacao = document.createElement('img');
    ampliacao.className = 'image-hover-preview';
    ampliacao.alt = '';
    ampliacao.draggable = false;

    var anterior = document.createElement('button');
    anterior.className = 'image-hover-arrow image-hover-previous';
    anterior.type = 'button';
    anterior.setAttribute('aria-label', 'Imagem anterior');

    var proxima = document.createElement('button');
    proxima.className = 'image-hover-arrow image-hover-next';
    proxima.type = 'button';
    proxima.setAttribute('aria-label', 'Próxima imagem');

    fundo.appendChild(anterior);
    fundo.appendChild(ampliacao);
    fundo.appendChild(proxima);
    document.body.appendChild(fundo);

    function mostrarImagem(imagem) {
      if (imagemAtiva) imagemAtiva.classList.remove('image-hover-source');
      imagemAtiva = imagem;
      imagensDoGrupoAtivo = imagem.closest('.car').querySelectorAll('img');
      ampliacao.src = imagem.currentSrc || imagem.src;
      ampliacao.alt = imagem.alt || '';
      imagem.classList.add('image-hover-source');
      fundo.classList.add('is-visible');
    }

    function fecharImagem() {
      if (!imagemAtiva) return;
      imagemAtiva.classList.remove('image-hover-source');
      imagemAtiva = null;
      fundo.classList.remove('is-visible');
      ampliacao.removeAttribute('src');
    }

    function navegarImagens(direcao) {
      var indice = Array.prototype.indexOf.call(imagensDoGrupoAtivo, imagemAtiva);
      var proximoIndice = (indice + direcao + imagensDoGrupoAtivo.length) % imagensDoGrupoAtivo.length;
      mostrarImagem(imagensDoGrupoAtivo[proximoIndice]);
    }

    anterior.addEventListener('click', function () {
      navegarImagens(-1);
    });

    proxima.addEventListener('click', function () {
      navegarImagens(1);
    });

    fundo.addEventListener('click', function (e) {
      if (e.target === fundo) fecharImagem();
    });

    imagens.forEach(function (imagem) {
      imagem.addEventListener('mouseenter', function () {
        imagem.classList.add('image-hover-hovered');
      });

      imagem.addEventListener('mouseleave', function () {
        imagem.classList.remove('image-hover-hovered');
      });

      imagem.addEventListener('click', function () {
        if (!imagemAtiva) mostrarImagem(imagem);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (!imagemAtiva) return;
      if (e.key === 'Escape') fecharImagem();
      if (e.key === 'ArrowLeft') navegarImagens(-1);
      if (e.key === 'ArrowRight') navegarImagens(1);
      if (e.key === 'Escape' || e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);
  }

  var avancosAutomaticos = [];
  var areasSobPonteiro = [];
  var secoesMonitoradas = [];
  var temporizadorAutoplay = null;
  var temporizadorRetomada = null;
  var pausaManual = false;
  var focoNaSecao = false;
  var intervaloAutoplay = 6500;
  var pausaInteracao = 6000;

  function cancelarAutoplay() {
    clearTimeout(temporizadorAutoplay);
    temporizadorAutoplay = null;
  }

  function agendarAutoplay() {
    cancelarAutoplay();
    if (areasSobPonteiro.length || focoNaSecao || pausaManual || !avancosAutomaticos.length) return;

    temporizadorAutoplay = setTimeout(function () {
      temporizadorAutoplay = null;
      if (document.querySelector('.image-hover-backdrop.is-visible')) {
        agendarAutoplay();
        return;
      }

      avancosAutomaticos.forEach(function (avancar) {
        avancar();
      });
      agendarAutoplay();
    }, intervaloAutoplay);
  }

  function pausarPorInteracao() {
    pausaManual = true;
    cancelarAutoplay();
    clearTimeout(temporizadorRetomada);
    temporizadorRetomada = setTimeout(function () {
      pausaManual = false;
      temporizadorRetomada = null;
      agendarAutoplay();
    }, pausaInteracao);
  }

  function pausarEnquantoInterage() {
    cancelarAutoplay();
    clearTimeout(temporizadorRetomada);
    temporizadorRetomada = null;
  }

  function monitorarPonteiro(elemento) {
    elemento.addEventListener('pointerenter', function () {
      if (areasSobPonteiro.indexOf(elemento) === -1) areasSobPonteiro.push(elemento);
      pausarEnquantoInterage();
    });
    elemento.addEventListener('pointerleave', function () {
      var indice = areasSobPonteiro.indexOf(elemento);
      if (indice !== -1) areasSobPonteiro.splice(indice, 1);
      if (!areasSobPonteiro.length) pausarPorInteracao();
    });
    elemento.addEventListener('pointerdown', pausarPorInteracao);
  }

  carrosseis.forEach(function (carrossel) {
    var controles = carrossel.nextElementSibling;
    if (!controles || !controles.classList.contains('ctl')) return;

    var contador = controles.querySelector('.car-counter');
    if (!contador) return;

    var botoes = controles.querySelectorAll('button');
    var total = carrossel.children.length;

    function posicaoDoConjunto(indice) {
      return carrossel.children[indice].offsetLeft - carrossel.firstElementChild.offsetLeft;
    }

    function indiceAtual() {
      var indiceMaisProximo = 0;
      var menorDistancia = Infinity;

      for (var i = 0; i < total; i++) {
        var distancia = Math.abs(carrossel.scrollLeft - posicaoDoConjunto(i));
        if (distancia < menorDistancia) {
          menorDistancia = distancia;
          indiceMaisProximo = i;
        }
      }

      return indiceMaisProximo;
    }

    function atualizar() {
      contador.textContent = (indiceAtual() + 1) + ' / ' + total;
    }

    function andar(direcao) {
      var proximoIndice = (indiceAtual() + direcao + total) % total;
      carrossel.scrollTo({ left: posicaoDoConjunto(proximoIndice), behavior: 'smooth' });
    }

    function avancarAutomaticamente() {
      if (total < 2) return;
      var proximoIndice = indiceAtual() >= total - 1 ? 0 : indiceAtual() + 1;
      carrossel.scrollTo({ left: posicaoDoConjunto(proximoIndice), behavior: 'smooth' });
    }

    avancosAutomaticos.push(avancarAutomaticamente);
    carrossel.addEventListener('scroll', atualizar, { passive: true });
    window.addEventListener('resize', atualizar);

    botoes.forEach(function (botao) {
      botao.addEventListener('click', function () {
        pausarPorInteracao();
        andar(Number(botao.dataset.d));
      });
    });

    monitorarPonteiro(carrossel);
    monitorarPonteiro(controles);
    carrossel.addEventListener('wheel', pausarPorInteracao, { passive: true });
    carrossel.addEventListener('click', pausarPorInteracao);

    var secaoProjetos = carrossel.closest('section');
    if (secaoProjetos && secoesMonitoradas.indexOf(secaoProjetos) === -1) {
      secoesMonitoradas.push(secaoProjetos);
      secaoProjetos.addEventListener('focusin', function () {
        focoNaSecao = true;
        pausarEnquantoInterage();
      });
      secaoProjetos.addEventListener('focusout', function (e) {
        if (!secaoProjetos.contains(e.relatedTarget)) {
          focoNaSecao = false;
          pausarPorInteracao();
        }
      });
    }

    carrossel.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); pausarPorInteracao(); andar(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); pausarPorInteracao(); andar(-1); }
    });

    atualizar();
  });

  agendarAutoplay();
})();
