
/*
 * AcheAqui — Guia de Serviços Municipais
 * Município de Banabuiú — CE
 * CEP: 63960-000
 *
 * Cadastro atualizado de secretarias, órgãos, unidades e serviços.
 * Informações preliminares sujeitas à confirmação.
 */

const complexo =
  'Complexo Administrativo Municipal, Rua Demócrito Pinto, Centro'

const prefeitura =
  'Prefeitura Municipal, Avenida Queiroz Pessoa, Centro'

function unidade(id, nome, categoria, orgaoResponsavel, endereco, observacao = '') {
  return {
    id,
    nome,
    categoria,
    orgaoResponsavel,
    endereco,
    observacao,
    setores: [],
  }
}

export const orgaos = [
  // ==========================================
  // PREFEITURA MUNICIPAL
  // ==========================================
  {
    id: 'prefeitura',
    nome: 'Prefeitura Municipal de Banabuiú',
    categoria: 'prefeitura',
    endereco: 'Avenida Queiroz Pessoa, Centro',
    setores: [
      'Recursos Humanos (RH)',
      'Licitação',
      'Tesouraria',
      'Setor Jurídico',
      'Setor de Compras',
      'Tributação',
      'Secretaria de Finanças',
      'Gabinete do Prefeito',
      'Secretaria/Chefia de Gabinete',
      'Sala do Prefeito',
      'Controle Interno',
      'Ouvidoria Municipal',
    ],
  },

  // ==========================================
  // SECRETARIA DE SAÚDE
  // ==========================================
  {
    id: 'saude',
    nome: 'Secretaria Municipal de Saúde',
    categoria: 'secretaria',
    endereco: complexo,
    setores: [
      'Gabinete da Secretária de Saúde',
      'Assessoria da Secretaria de Saúde',
      'Recursos Humanos (RH)',
      'Sistemas de Informação em Saúde',
      'Emissão do Cartão SUS',
      'Atenção Primária à Saúde (APS)',
      'Vigilância Sanitária e Ambiental',
      'Vigilância Epidemiológica',
      'Setor de Compras da Saúde',
      'Saúde do Trabalhador',
      'Ouvidoria Municipal do SUS',
    ],
    observacao: 'Confirmar a localização individual dos setores.',
  },

  // UNIDADES BÁSICAS DE SAÚDE

  unidade(
    'ubs-sede-1',
    'UBS Jason Maia Perdigão — Sede I',
    'unidade-saude',
    'saude',
    'Rua Irmã Tavares, nº 72, Centro'
  ),

  unidade(
    'ubs-sede-2',
    'UBS Maria das Dores Silva (Maria Miguel) — Sede II',
    'unidade-saude',
    'saude',
    'Rua Ana Maria da Conceição, Conjunto Esperança',
    'Confirmar denominação oficial.'
  ),

  unidade(
    'ubs-barra-sitia',
    'UBS Antônio Saraiva Rabelo',
    'unidade-saude',
    'saude',
    'Distrito de Barra do Sitiá'
  ),

  unidade(
    'ubs-lagoa-meio',
    'UBS Tereza Rodrigues Lemos',
    'unidade-saude',
    'saude',
    'Localidade de Lagoa do Meio'
  ),

  unidade(
    'ubs-rinare',
    'UBS Marina Barros Maciel',
    'unidade-saude',
    'saude',
    'Distrito de Rinaré'
  ),

  unidade(
    'ubs-boagua',
    'UBS Raimundo Ferreira Dutra',
    'unidade-saude',
    'saude',
    'Localidade de Boágua'
  ),

  unidade(
    'ubs-pedras-brancas',
    'UBS João Ferreira do Nascimento',
    'unidade-saude',
    'saude',
    'Distrito de Pedras Brancas'
  ),

  unidade(
    'ubs-laranjeiras',
    'UBS Maria Elisa Silveira',
    'unidade-saude',
    'saude',
    'Localidade de Laranjeiras'
  ),

  unidade(
    'ubs-ferrolandia',
    'UBS Maria Cândida da Cunha',
    'unidade-saude',
    'saude',
    'Localidade de Ferrolândia'
  ),

  // PONTOS DE APOIO À SAÚDE

  unidade(
    'apoio-jurema',
    'Ponto de Apoio de Saúde de Jurema',
    'ponto-apoio',
    'saude',
    'Localidade de Jurema'
  ),

  unidade(
    'apoio-tanquinhos',
    'Ponto de Apoio de Saúde de Tanquinhos',
    'ponto-apoio',
    'saude',
    'Localidade de Tanquinhos'
  ),

  // HOSPITAL E SERVIÇOS ESPECIALIZADOS

  unidade(
    'hospital',
    'Hospital Municipal Senador Carlos Jereissati',
    'unidade-saude',
    'saude',
    'Rua Valdemar Lobo, s/n, Centro'
  ),

  unidade(
    'samu',
    'Serviço de Atendimento Móvel de Urgência (SAMU)',
    'unidade-saude',
    'saude',
    'Rua Francisco Calixto',
    'Número do imóvel a confirmar.'
  ),

  unidade(
    'caps',
    'Centro de Atenção Psicossocial — CAPS I Banabuiú',
    'unidade-saude',
    'saude',
    'Rua Francisco Soares, s/n, Centro'
  ),

  unidade(
    'fisioterapia',
    'Centro de Fisioterapia e Reabilitação',
    'unidade-saude',
    'saude',
    'Rua Irmã Tavares'
  ),

  unidade(
    'centro-ambulatorial',
    'Centro Ambulatorial de Consultas e Exames',
    'unidade-saude',
    'saude',
    'Rua Raimundo Dias'
  ),

  unidade(
    'laboratorio',
    'Centro de Saúde Dr. Francisco Evandro Teixeira de Lima — Laboratório Municipal',
    'unidade-saude',
    'saude',
    'Rua Raimundo Dias, nº 169, Centro'
  ),

  unidade(
    'regulacao',
    'Central de Regulação Ambulatorial Dr. Benedito Gonçalves de Melo',
    'unidade-saude',
    'saude',
    'Rua Raimundo Dias, nº 155, Centro'
  ),

  unidade(
    'caf',
    'Central de Abastecimento Farmacêutico (CAF)',
    'unidade-saude',
    'saude',
    'Rua Demócrito Pinto, Centro'
  ),

  unidade(
    'ceo',
    'Centro de Especialidades Odontológicas (CEO)',
    'unidade-saude',
    'saude',
    'Rua Demócrito Pinto'
  ),

  unidade(
    'endemias',
    'Setor de Controle de Endemias',
    'unidade-saude',
    'saude',
    'Rua Francisco Calixto'
  ),

  unidade(
    'conselho-saude',
    'Conselho Municipal de Saúde (CMS)',
    'conselho',
    'saude',
    'Endereço a confirmar'
  ),

  // ==========================================
  // SECRETARIA DE EDUCAÇÃO
  // ==========================================
  {
    id: 'educacao',
    nome: 'Secretaria Municipal de Educação',
    categoria: 'secretaria',
    endereco: 'Avenida Queiroz Pessoa, Centro',
    setores: [],
    observacao: 'Endereço atualizado conforme levantamento da equipe.',
  },

  // ESCOLAS MUNICIPAIS — SEDE

  unidade(
    'escola-celestino',
    'Escola de Ensino Fundamental de Tempo Integral Celestino de Sousa',
    'escola',
    'educacao',
    'Rua Demócrito Pinto, Centro'
  ),

  unidade(
    'escola-celestino-anexo',
    'Escola de Ensino Fundamental Celestino de Sousa — Anexo',
    'escola',
    'educacao',
    'Rua Demócrito Pinto, Centro',
    'Confirmar funcionamento atual.'
  ),

  unidade(
    'escola-raul-urquidi',
    'Escola de Ensino Fundamental de Tempo Integral Raul Urquidi',
    'escola',
    'educacao',
    'Rua Raul Urquidi, Centro',
    'Confirmar endereço atual: Rua Raul Urquidi ou Rua Demócrito Pinto.'
  ),

  unidade(
    'escola-irma-ruth',
    'Escola de Ensino Fundamental de Tempo Integral Irmã Ruth Távora de Albuquerque',
    'escola',
    'educacao',
    'Travessa Manoel Gerônimo, Conjunto Esperança',
    'Confirmar denominação atual do bairro.'
  ),

  // ESCOLAS MUNICIPAIS — ZONA RURAL

  unidade(
    'escola-pedras-brancas',
    'Escola de Ensino Fundamental José Antonio de Oliveira',
    'escola',
    'educacao',
    'Distrito de Pedras Brancas'
  ),

  unidade(
    'escola-jurema',
    'Escola de Ensino Fundamental Ernesto de Sousa Nobre',
    'escola',
    'educacao',
    'Localidade de Jurema Nova'
  ),

  unidade(
    'escola-boagua',
    'Escola de Ensino Fundamental Coronel Pergentino Ferreira',
    'escola',
    'educacao',
    'Localidade de Boágua'
  ),

  unidade(
    'escola-lagoa-serra',
    'Escola de Ensino Fundamental Abel Ferreira Lima',
    'escola',
    'educacao',
    'Localidade de Lagoa da Serra'
  ),

  unidade(
    'escola-barra-sitia',
    'Escola de Ensino Fundamental Vanderlei Aguiar',
    'escola',
    'educacao',
    'Distrito de Barra do Sitiá'
  ),

  unidade(
    'escola-ferrolandia',
    'Escola de Ensino Fundamental João Ferreira',
    'escola',
    'educacao',
    'Localidade de Ferrolândia'
  ),

  unidade(
    'escola-lagoa-meio',
    'Escola de Ensino Fundamental Elias Fernandes',
    'escola',
    'educacao',
    'Localidade de Lagoa do Meio'
  ),

  unidade(
    'escola-laranjeiras',
    'Escola de Ensino Fundamental Paulo Sarasate',
    'escola',
    'educacao',
    'Localidade de Laranjeiras'
  ),

  unidade(
    'escola-rinare',
    'Escola de Ensino Fundamental Alberina Ferreira Maia',
    'escola',
    'educacao',
    'Distrito de Rinaré'
  ),

  // CRECHES MUNICIPAIS

  unidade(
    'creche-carlos-jereissati',
    'Creche Municipal Senador Carlos Jereissati',
    'creche',
    'educacao',
    'Rua Ana Maria da Conceição, Conjunto Esperança',
    'Confirmar funcionamento atual.'
  ),

  unidade(
    'creche-irma-elogia',
    'Creche Irmã Elogia',
    'creche',
    'educacao',
    'Endereço a confirmar',
    'Confirmar nome oficial e verificar se é uma unidade distinta.'
  ),

  unidade(
    'creche-pedras-brancas',
    'Creche Casinha de Criança',
    'creche',
    'educacao',
    'Distrito de Pedras Brancas',
    'Confirmar funcionamento atual.'
  ),

  unidade(
    'creche-boagua',
    'Creche Maria Ygnes',
    'creche',
    'educacao',
    'Localidade de Boágua',
    'Confirmar funcionamento atual.'
  ),

  unidade(
    'creche-barra-sitia',
    'Creche Jardim de Deus',
    'creche',
    'educacao',
    'Distrito de Barra do Sitiá',
    'Confirmar funcionamento atual.'
  ),

  // UNIDADES EDUCACIONAIS ESPECIALIZADAS

  unidade(
    'uniceb',
    'UNICEB — Unidade Integrada da Criança Especial de Banabuiú',
    'unidade-educacional',
    'educacao',
    'Rua Demócrito Pinto, Centro',
    'Confirmar funcionamento atual.'
  ),

  unidade(
    'unic',
    'UNIC — Unidade Integrada da Criança',
    'unidade-educacional',
    'educacao',
    'Avenida Queiroz Pessoa, Centro',
    'Confirmar funcionamento atual.'
  ),

  // EDUCAÇÃO ESTADUAL

  {
    id: 'educacao-estadual',
    nome: 'Secretaria da Educação do Estado do Ceará (SEDUC)',
    categoria: 'orgao-estadual',
    endereco: 'Endereço da representação local a confirmar',
    setores: [],
  },

  unidade(
    'liceu',
    'Escola de Ensino Médio de Tempo Integral Jacob Nobre de Oliveira Benevides — Liceu de Banabuiú',
    'escola-estadual',
    'educacao-estadual',
    'Rua Ana Nilda Batista Sá, s/n, Alto Alegre',
    'Confirmar bairro: Alto Alegre ou Centro.'
  ),

  // ==========================================
  // SECRETARIA DE ASSISTÊNCIA SOCIAL
  // ==========================================
  {
    id: 'assistencia',
    nome: 'Secretaria Municipal de Assistência Social',
    categoria: 'secretaria',
    endereco: 'Endereço a confirmar',
    setores: [],
  },

  unidade(
    'cras-rosalina',
    'Centro de Referência de Assistência Social — CRAS Rosalina',
    'unidade-assistencia',
    'assistencia',
    'Vila Brasília'
  ),

  unidade(
    'cras-barra-sitia',
    'CRAS de Barra do Sitiá',
    'unidade-assistencia',
    'assistencia',
    'Distrito de Barra do Sitiá',
    'Confirmar nome e funcionamento da unidade.'
  ),

  unidade(
    'cras-pedras-brancas',
    'CRAS de Pedras Brancas',
    'unidade-assistencia',
    'assistencia',
    'Distrito de Pedras Brancas',
    'Confirmar nome e funcionamento da unidade.'
  ),

  unidade(
    'assistencia-borboletas',
    'Unidade de Assistência Social — Borboletas',
    'unidade-assistencia',
    'assistencia',
    'Vila Brasília',
    'Nome oficial, natureza do serviço e endereço a confirmar.'
  ),

  // ==========================================
  // SECRETARIA DE CULTURA
  // ==========================================
  {
    id: 'cultura',
    nome: 'Secretaria Municipal de Cultura',
    categoria: 'secretaria',
    endereco: complexo,
    setores: [
      'Gabinete da Secretária de Cultura',
      'Sala de atendimento do SEBRAE',
    ],
  },

  // ==========================================
  // SECRETARIA DE AGRICULTURA
  // ==========================================
  {
    id: 'agricultura',
    nome: 'Secretaria Municipal de Agricultura',
    categoria: 'secretaria',
    endereco: complexo,
    setores: [
      'Serviço de Inspeção Municipal (SIM)',
    ],
  },

  unidade(
    'sim',
    'Serviço de Inspeção Municipal (SIM)',
    'servico-municipal',
    'agricultura',
    'Endereço específico a confirmar'
  ),

  // ==========================================
  // SECRETARIA DE PESCA
  // ==========================================
  {
    id: 'pesca',
    nome: 'Secretaria Municipal de Pesca',
    categoria: 'secretaria',
    endereco: 'Rua Antônio Alves Bezerra',
    setores: [],
  },

  // ==========================================
  // SECRETARIA DE INFRAESTRUTURA E OBRAS
  // ==========================================
  {
    id: 'infraestrutura',
    nome: 'Secretaria Municipal de Infraestrutura e Obras',
    categoria: 'secretaria',
    endereco: 'Avenida Adília Cajazeiras',
    setores: [],
  },

  // ==========================================
  // SECRETARIA DE ESPORTE
  // ==========================================
  {
    id: 'esporte',
    nome: 'Secretaria Municipal de Esporte',
    categoria: 'secretaria',
    endereco: 'Ginásio Descoberto João Claudino',
    setores: [],
  },

  // ==========================================
  // SECRETARIA DE FINANÇAS
  // ==========================================
  {
    id: 'financas',
    nome: 'Secretaria Municipal de Finanças',
    categoria: 'secretaria',
    endereco: prefeitura,
    setores: [
      'Tesouraria',
      'Tributação',
    ],
  },

  // ==========================================
  // AUTARQUIA MUNICIPAL DO MEIO AMBIENTE
  // ==========================================
  {
    id: 'meio-ambiente',
    nome: 'Autarquia Municipal do Meio Ambiente (AMAB)',
    categoria: 'autarquia',
    endereco: 'Rua Francisco Calixto, em frente à base do SAMU',
    setores: [],
  },

  // ==========================================
  // AUTARQUIA DE TRÂNSITO
  // ==========================================
  {
    id: 'transito',
    nome: 'Autarquia Municipal de Trânsito',
    categoria: 'autarquia',
    endereco: 'Rua Irmã Tavares',
    setores: [],
  },

  // ==========================================
  // SAAE
  // ==========================================
  {
    id: 'saae',
    nome: 'Serviço Autônomo de Água e Esgoto (SAAE)',
    categoria: 'autarquia',
    endereco: 'Rua Francisco Calixto, Centro',
    setores: [],
    observacao: 'Confirmar número do imóvel.',
  },

  // ==========================================
  // JUSTIÇA ELEITORAL
  // ==========================================
  {
    id: 'forum-eleitoral',
    nome: 'Fórum Eleitoral',
    categoria: 'outro-orgao',
    endereco: 'Avenida Queiroz Pessoa, em frente à Prefeitura Municipal',
    setores: [],
  },

  // ==========================================
  // SERVIÇOS BANCÁRIOS E EMPREENDEDORISMO
  // ==========================================
  {
    id: 'santander',
    nome: 'Santander',
    categoria: 'apoio-empreendedor',
    endereco: complexo,
    setores: [],
    observacao: 'Confirmar modalidade de atendimento disponível.',
  },

  {
    id: 'crediamigo',
    nome: 'Crediamigo — Banco do Nordeste',
    categoria: 'apoio-empreendedor',
    endereco: complexo,
    setores: [],
  },

  {
    id: 'sebrae',
    nome: 'SEBRAE — Atendimento ao Empreendedor',
    categoria: 'apoio-empreendedor',
    endereco: `${complexo}, Secretaria de Cultura`,
    setores: [],
  },
]
