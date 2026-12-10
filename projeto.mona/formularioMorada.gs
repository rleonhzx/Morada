/**
 * Cria o formulário "Briefing de projeto | Morada Arquitetura e Interiores"
 * na sua conta Google, com todas as perguntas prontas.
 *
 * COMO USAR (no computador):
 * 1) Abra https://script.google.com e clique em "Novo projeto".
 * 2) Apague o que estiver lá, cole este código inteiro e clique em Salvar.
 * 3) No topo, escolha a função "criarFormulario" e clique em "Executar".
 * 4) Autorize o acesso quando o Google pedir (é a sua própria conta).
 * 5) Abra o formulário em forms.google.com (ele aparece lá, em "Recentes").
 *    O link para enviar aos clientes também aparece em "Execução > Registro".
 */
function criarFormulario() {
  var f = FormApp.create('Briefing de projeto | Morada Arquitetura e Interiores');

  f.setDescription(
    'Olá! Este questionário me ajuda a entender o seu projeto e a preparar uma proposta ' +
    'feita para o seu jeito de viver. Leva cerca de 5 minutos. ' +
    'Seus dados serão usados apenas para o contato e para a elaboração da proposta.'
  );
  f.setConfirmationMessage('Obrigada! Recebi as suas respostas e entrarei em contato pelo WhatsApp.');
  f.setCollectEmail(false);
  f.setProgressBar(true);

  // ---------- 1. Seus dados ----------
  f.addSectionHeaderItem().setTitle('Seus dados');
  f.addTextItem().setTitle('Nome completo').setRequired(true);
  f.addTextItem().setTitle('WhatsApp (com DDD)').setRequired(true);
  f.addTextItem().setTitle('E-mail');
  f.addMultipleChoiceItem()
    .setTitle('Como conheceu a Morada?')
    .setChoiceValues(['Indicação de amigo ou familiar', 'Instagram', 'Site', 'Já sou cliente'])
    .showOtherOption(true);

  // ---------- 2. O imóvel ----------
  f.addPageBreakItem().setTitle('O imóvel');
  f.addMultipleChoiceItem()
    .setTitle('Tipo de imóvel')
    .setChoiceValues(['Casa', 'Apartamento', 'Imóvel comercial'])
    .showOtherOption(true)
    .setRequired(true);
  f.addTextItem().setTitle('Bairro e cidade do imóvel');
  f.addTextItem().setTitle('Metragem aproximada (m²)');
  f.addMultipleChoiceItem()
    .setTitle('Situação do imóvel')
    .setChoiceValues([
      'Já tenho e moro nele',
      'Já tenho, mas está vazio',
      'Está em construção',
      'Na planta, ainda não recebi',
      'Vou comprar'
    ]);
  f.addMultipleChoiceItem()
    .setTitle('O imóvel é')
    .setChoiceValues(['Próprio', 'Alugado', 'Do cliente (projeto para terceiros)']);

  // ---------- 3. O projeto ----------
  f.addPageBreakItem().setTitle('O que você precisa');
  f.addCheckboxItem()
    .setTitle('Qual serviço você procura?')
    .setChoiceValues([
      'Projeto arquitetônico',
      'Projeto de interiores',
      'Móveis planejados',
      'Reforma',
      'Ainda não sei, preciso de orientação'
    ])
    .setRequired(true);
  f.addCheckboxItem()
    .setTitle('Quais ambientes entram no projeto?')
    .setChoiceValues([
      'Sala de estar',
      'Sala de jantar',
      'Cozinha',
      'Varanda ou área gourmet',
      'Suíte',
      'Quartos',
      'Banheiros e lavabo',
      'Home office',
      'Área de serviço',
      'Imóvel inteiro'
    ])
    .showOtherOption(true);
  f.addTextItem().setTitle('Quantas pessoas moram no imóvel?');
  f.addCheckboxItem()
    .setTitle('Moram no imóvel')
    .setChoiceValues(['Crianças', 'Idosos', 'Pets', 'Pessoas com necessidade de acessibilidade']);
  f.addMultipleChoiceItem()
    .setTitle('Você tem planta ou fotos do imóvel?')
    .setChoiceValues(['Sim, posso enviar pelo WhatsApp', 'Ainda não tenho', 'Preciso de levantamento no local']);

  // ---------- 4. Estilo e gostos ----------
  f.addPageBreakItem().setTitle('Estilo e gostos');
  f.addCheckboxItem()
    .setTitle('Quais estilos combinam com você?')
    .setChoiceValues([
      'Aconchegante',
      'Minimalista',
      'Moderno',
      'Clássico',
      'Rústico',
      'Industrial',
      'Natural, com madeira e plantas',
      'Ainda não sei'
    ])
    .showOtherOption(true);
  f.addParagraphTextItem().setTitle('Cores, materiais e texturas que você ama');
  f.addParagraphTextItem().setTitle('O que você NÃO quer de jeito nenhum no projeto?');
  f.addParagraphTextItem().setTitle('Como é a casa dos seus sonhos? Descreva em poucas palavras ou como você quer se sentir nela');
  f.addTextItem().setTitle('Link de referências (Pinterest, Instagram ou outro), se tiver');

  // ---------- 5. Prazo e investimento ----------
  f.addPageBreakItem().setTitle('Prazo e investimento');
  f.addMultipleChoiceItem()
    .setTitle('Quando pretende começar?')
    .setChoiceValues(['O quanto antes', 'Em 1 a 3 meses', 'Em 3 a 6 meses', 'Ainda estou pesquisando']);
  f.addMultipleChoiceItem()
    .setTitle('Valor que pretende investir na obra e nos móveis (opcional)')
    .setChoiceValues([
      'Até R$ 20 mil',
      'De R$ 20 mil a R$ 50 mil',
      'De R$ 50 mil a R$ 100 mil',
      'Acima de R$ 100 mil',
      'Prefiro conversar sobre isso'
    ]);
  f.addParagraphTextItem().setTitle('Mais alguma coisa que eu deva saber?');

  Logger.log('Editar o formulário: ' + f.getEditUrl());
  Logger.log('Link para enviar aos clientes: ' + f.getPublishedUrl());
}

id da implantaçao
AKfycbyOf-ebJOdEiM_B_n20zcQuhHo0tb5TYNhcxoPAkdrUmEOUabnPhFeRebG7PqkhfzYT
URL
https://script.google.com/macros/s/AKfycbyOf-ebJOdEiM_B_n20zcQuhHo0tb5TYNhcxoPAkdrUmEOUabnPhFeRebG7PqkhfzYT/exec
pdf do contrato
https://acrobat.adobe.com/id/urn:aaid:sc:US:5a85321f-d9ca-4dea-9a2a-c2ae9c5ab034