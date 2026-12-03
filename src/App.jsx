import { useState } from 'react'
import { orgaos } from './dados/orgaos.js'
import './App.css'

const servicos = [
  { nome: 'Saúde', descricao: 'UBS, hospital e serviços de saúde.', icone: '❤️', categoria: 'saude' },
  { nome: 'Educação', descricao: 'Escolas e serviços educacionais.', icone: '🎓', categoria: 'educacao' },
  { nome: 'Assistência Social', descricao: 'CRAS e serviços socioassistenciais.', icone: '👥', categoria: 'assistencia' },
  { nome: 'Cultura', descricao: 'Cultura, eventos e empreendedorismo.', icone: '🎭', categoria: 'cultura' },
  { nome: 'Agricultura', descricao: 'Serviços agrícolas e inspeção municipal.', icone: '🌱', categoria: 'agricultura' },
  { nome: 'Pesca', descricao: 'Secretaria Municipal de Pesca.', icone: '🐟', categoria: 'pesca' },
  { nome: 'Infraestrutura e Obras', descricao: 'Obras e infraestrutura municipal.', icone: '👷', categoria: 'infraestrutura' },
  { nome: 'Esporte', descricao: 'Secretaria Municipal de Esporte.', icone: '🏆', categoria: 'esporte' },
  { nome: 'Finanças', descricao: 'Tesouraria e tributação municipal.', icone: '💰', categoria: 'financas' },
  { nome: 'Prefeitura e Administração', descricao: 'Gabinete, RH, licitação e ouvidoria.', icone: '🏛️', categoria: 'prefeitura' },
  { nome: 'Meio Ambiente', descricao: 'Autarquia Municipal do Meio Ambiente.', icone: '🌳', categoria: 'meio-ambiente' },
  { nome: 'Trânsito', descricao: 'Autarquia Municipal de Trânsito.', icone: '🚦', categoria: 'transito' },
  { nome: 'Água e Esgoto', descricao: 'Serviço Autônomo de Água e Esgoto — SAAE.', icone: '💧', categoria: 'saae' },
  { nome: 'Educação Estadual', descricao: 'Escola estadual e informações educacionais.', icone: '🎓', categoria: 'educacao-estadual' },
  { nome: 'Justiça Eleitoral', descricao: 'Localização do Fórum Eleitoral.', icone: '⚖️', categoria: 'forum-eleitoral' },
  { nome: 'Bancos e Empreendedorismo', descricao: 'Santander, Crediamigo e SEBRAE.', icone: '🏦', categoria: 'apoio-empreendedor' },
  { nome: 'Todos os Serviços', descricao: 'Consulte todos os órgãos cadastrados.', icone: '▦', categoria: 'todos' },
]

const grupos = {
  prefeitura: 'Administração Municipal',
  secretaria: 'Secretarias Municipais',
  'unidade-saude': 'Unidades e Serviços de Saúde',
  'ponto-apoio': 'Pontos de Apoio à Saúde',
  escola: 'Escolas Municipais',
  creche: 'Creches Municipais',
  'unidade-educacional': 'Unidades Educacionais Especializadas',
  'escola-estadual': 'Escolas Estaduais',
  'orgao-estadual': 'Órgãos Estaduais',
  'unidade-assistencia': 'Unidades de Assistência Social',
  autarquia: 'Autarquias',
  conselho: 'Conselhos Municipais',
  'servico-municipal': 'Serviços Municipais',
  'outro-orgao': 'Outros Órgãos',
  'apoio-empreendedor': 'Bancos e Empreendedorismo',
}

function normalizar(texto = '') {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()
}

function textoOrgao(orgao) {
  return normalizar([
    orgao.nome,
    orgao.endereco,
    orgao.id,
    grupos[orgao.categoria] || '',
    ...(orgao.setores || []),
  ].join(' '))
}

function pesquisarOrgaos(consulta) {
  const termos = normalizar(consulta).split(/\s+/).filter(Boolean)
  return orgaos.filter((orgao) =>
    termos.every((termo) => textoOrgao(orgao).includes(termo))
  )
}

function irParaConsulta() {
  requestAnimationFrame(() => {
    const elemento = document.getElementById('consulta-orgaos')
    if (elemento) {
      const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      elemento.scrollIntoView({ behavior: reduzirMovimento ? 'auto' : 'smooth', block: 'start' })
    }
  })
}

function linkMapa(orgao) {
  return 'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent(`${orgao.nome}, ${orgao.endereco || ''}, Banabuiú, Ceará`)
}

function App() {
  const [pergunta, setPergunta] = useState('')
  const [resposta, setResposta] = useState('')
  const [resultadosAssistente, setResultadosAssistente] = useState([])
  const [historico, setHistorico] = useState([])
  const [carregando, setCarregando] = useState(false)
  const [busca, setBusca] = useState('')
  const [categoriaSelecionada, setCategoriaSelecionada] = useState(null)
  const [orgaoSelecionado, setOrgaoSelecionado] = useState(null)

  function selecionarCategoria(categoria) {
    setCategoriaSelecionada(categoria)
    setOrgaoSelecionado(null)
    setBusca('')
    irParaConsulta()
  }

  function voltarInicio() {
    setCategoriaSelecionada(null)
    setOrgaoSelecionado(null)
    setBusca('')
  }

  function abrirOrgao(orgao) {
    setOrgaoSelecionado(orgao)
    irParaConsulta()
  }

  async function enviarPergunta(evento) {
    evento.preventDefault()
    const mensagem = pergunta.trim()
    if (!mensagem || carregando) return

    setResultadosAssistente([])
    setCarregando(true)
    setResposta('')

    try {
      const respostaApi = await fetch(`${import.meta.env.VITE_API_URL || ''}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: mensagem, history: historico }),
      })
      const dados = await respostaApi.json()

      if (!respostaApi.ok) {
        throw new Error(dados.error || 'Não foi possível consultar o assistente. Tente novamente.')
      }

      setResposta(dados.answer)
      setResultadosAssistente(
        (dados.sources || [])
          .map((fonte) => orgaos.find((orgao) => orgao.id === fonte.id))
          .filter(Boolean)
      )
      setHistorico((anterior) => [
        ...anterior,
        { role: 'user', content: mensagem },
        { role: 'assistant', content: dados.answer },
      ].slice(-10))
      setPergunta('')
    } catch (erro) {
      setResposta(erro.message || 'Ocorreu um erro ao consultar o assistente. Tente novamente.')
    } finally {
      setCarregando(false)
    }
  }

  function filtrarOrgaos() {
    const lista = busca.trim() ? pesquisarOrgaos(busca) : orgaos
    if (!categoriaSelecionada || categoriaSelecionada === 'todos') return lista

    return lista.filter((orgao) =>
      orgao.id === categoriaSelecionada ||
      orgao.orgaoResponsavel === categoriaSelecionada ||
      orgao.categoria === categoriaSelecionada
    )
  }

  const orgaosFiltrados = filtrarOrgaos()
  const categoriaAtual = servicos.find((servico) => servico.categoria === categoriaSelecionada)
  const orgaosAgrupados = orgaosFiltrados.reduce((resultado, orgao) => {
    const grupo = grupos[orgao.categoria] || 'Demais Serviços'
    if (!resultado[grupo]) resultado[grupo] = []
    resultado[grupo].push(orgao)
    return resultado
  }, {})
  const mostrarConsulta = Boolean(categoriaSelecionada || busca.trim() || orgaoSelecionado)
  const respostaEhErro = Boolean(resposta && historico.at(-1)?.content !== resposta)

  return (
    <div className="app">
      <header className="cabecalho">
        <div className="cabecalho-conteudo">
          <a className="marca" href="#inicio" aria-label="AcheAqui — início">
            <span className="marca-icone"><img src={`${import.meta.env.BASE_URL}acheaqui-robo.svg`} alt="" /></span>
            <span>
              <strong>AcheAqui</strong>
              <small>Guia de Serviços Municipais — Banabuiú</small>
            </span>
          </a>
          <p className="cabecalho-frase">Encontre serviços, unidades de saúde,<br /> escolas e muito mais, de forma rápida!</p>
        </div>
      </header>

      <main id="inicio">
        <section className="hero" aria-labelledby="titulo-boas-vindas">
          <div className="hero-mascote" aria-hidden="true">
            <img className="mascote-robo" src={`${import.meta.env.BASE_URL}acheaqui-robo.svg`} alt="Símbolo AcheAqui" />
          </div>

          <div className="hero-conteudo">
            <p className="sobretitulo">SEU GUIA DIGITAL DE BANABUIÚ</p>
            <h1 id="titulo-boas-vindas">Bem-vindo ao AcheAqui!</h1>
            <p className="hero-descricao">
              Sou seu assistente virtual. Pergunte o que precisar encontrar em Banabuiú.
            </p>

            <form className="chat-form" onSubmit={enviarPergunta}>
              <label className="sr-only" htmlFor="pergunta-assistente">Pergunte ao assistente virtual</label>
              <span className="campo-icone" aria-hidden="true">✦</span>
              <input
                id="pergunta-assistente"
                type="text"
                placeholder="Ex.: Onde fica o hospital municipal?"
                value={pergunta}
                maxLength={2000}
                disabled={carregando}
                onChange={(evento) => setPergunta(evento.target.value)}
              />
              <button type="submit" disabled={carregando || !pergunta.trim()}>
                {carregando ? 'Consultando...' : '➤  Enviar'}
              </button>
            </form>

            {historico.length === 0 && !carregando && (
              <div className="sugestao-pergunta">
                <span className="sugestao-icone" aria-hidden="true">♟</span>
                <span>Experimente perguntar sobre saúde, educação ou serviços municipais.</span>
              </div>
            )}

            {(historico.length > 0 || carregando || respostaEhErro) && (
              <div className="conversa" aria-live="polite" aria-label="Conversa com o assistente">
                {historico.map((mensagem, indice) => (
                  <div className={`mensagem ${mensagem.role === 'user' ? 'mensagem-usuario' : 'mensagem-assistente'}`} key={indice}>
                    {mensagem.role === 'assistant' && <span className="avatar-mensagem" aria-hidden="true">🤖</span>}
                    <p>{mensagem.content}</p>
                  </div>
                ))}
                {carregando && (
                  <div className="mensagem mensagem-assistente" role="status">
                    <span className="avatar-mensagem" aria-hidden="true">🤖</span>
                    <p>Estou consultando os registros do AcheAqui<span className="pontos-carregando">...</span></p>
                  </div>
                )}
                {respostaEhErro && <p className="mensagem-erro" role="alert">{resposta}</p>}
              </div>
            )}
          </div>
        </section>

        <section className="secao-servicos" aria-labelledby="titulo-servicos">
          <div className="secao-cabecalho">
            <div>
              <span className="secao-simbolo" aria-hidden="true">▦</span>
              <h2 id="titulo-servicos">Secretarias e Serviços Disponíveis</h2>
            </div>
            <button className="link-ver-todos" type="button" onClick={() => selecionarCategoria('todos')}>
              Ver todos <span aria-hidden="true">→</span>
            </button>
          </div>

          <div className="busca-geral">
            <label htmlFor="busca-servicos">O que você procura?</label>
            <div className="busca-campo">
              <span aria-hidden="true">⌕</span>
              <input
                id="busca-servicos"
                type="search"
                placeholder="Ex.: UBS, escola, Cartão SUS, Rinaré..."
                value={busca}
                onChange={(evento) => {
                  setBusca(evento.target.value)
                  setCategoriaSelecionada(null)
                  setOrgaoSelecionado(null)
                }}
              />
              {busca && <button type="button" onClick={voltarInicio} aria-label="Limpar pesquisa">×</button>}
            </div>
          </div>

          <div className="lista-servicos">
            {servicos.map((servico) => (
              <button
                type="button"
                className={`cartao-servico ${categoriaSelecionada === servico.categoria ? 'cartao-selecionado' : ''}`}
                key={servico.categoria}
                onClick={() => selecionarCategoria(servico.categoria)}
              >
                <span className="icone-servico" aria-hidden="true">{servico.icone}</span>
                <span className="texto-servico">
                  <strong>{servico.nome}</strong>
                  <small>{servico.descricao}</small>
                </span>
                <span className="seta-servico" aria-hidden="true">→</span>
              </button>
            ))}
          </div>
        </section>

        {(() => {
          const destaques = ['apoio-jurema', 'apoio-tanquinhos', 'santander']
            .map((id) => orgaos.find((orgao) => orgao.id === id))
            .filter(Boolean)
          const registrosExibidos = resultadosAssistente.length > 0 ? resultadosAssistente : destaques

          return (
            <section className="secao-registros" aria-labelledby="titulo-registros">
              <div className="secao-cabecalho">
                <div>
                  <span className="secao-simbolo" aria-hidden="true">📍</span>
                  <h2 id="titulo-registros">
                    {resultadosAssistente.length > 0 ? 'Registros consultados no AcheAqui' : 'Registros em destaque no AcheAqui'}
                  </h2>
                </div>
                <a
                  className="botao-ver-mapa"
                  href="https://www.google.com/maps/search/?api=1&query=Banabui%C3%BA%2C+Cear%C3%A1"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ▣ Ver no mapa
                </a>
              </div>

              <div className="registros-com-mapa">
                <div className="grade-registros">
                  {registrosExibidos.map((orgao, indice) => (
                    <article className="cartao-registro cartao-registro-foto" key={orgao.id}>
                      <div className={`registro-foto registro-foto-${indice % 3}`} aria-hidden="true">
                        <span>📍</span>
                      </div>
                      <div className="registro-info">
                        <h3>{orgao.nome}</h3>
                        <p>{orgao.endereco || 'Endereço a confirmar'} · Banabuiú-CE</p>
                        <div className="registro-acoes">
                          <button type="button" onClick={() => abrirOrgao(orgao)}>Ver detalhes</button>
                          {orgao.endereco && !normalizar(orgao.endereco).includes('confirmar') && (
                            <a href={linkMapa(orgao)} target="_blank" rel="noopener noreferrer">Abrir no mapa ↗</a>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                <div className="mapa-destaques">
                  <iframe
                    title="Mapa de Banabuiú, Ceará"
                    src="https://www.google.com/maps?q=Banabui%C3%BA%2C%20Cear%C3%A1&output=embed"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Banabui%C3%BA%2C+Cear%C3%A1"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    📍 Abrir no Google Maps
                  </a>
                </div>
              </div>
              <p className="nota-registros">
                Consulte os detalhes e a localização dos serviços cadastrados no AcheAqui.
              </p>
            </section>
          )
        })()}

        {mostrarConsulta && (
          <section className="consulta-orgaos" id="consulta-orgaos">
            <div className="secao-cabecalho consulta-cabecalho">
              <div>
                <span className="secao-simbolo" aria-hidden="true">▤</span>
                <h2>{categoriaAtual?.nome || 'Consulta de Serviços'}</h2>
              </div>
              <button type="button" className="botao-voltar" onClick={voltarInicio}>← Voltar ao início</button>
            </div>

            {!orgaoSelecionado ? (
              <>
                <p className="texto-resultado">{orgaosFiltrados.length} registro(s) encontrado(s). Selecione uma unidade para consultar.</p>
                {orgaosFiltrados.length === 0 ? (
                  <div className="estado-vazio">
                    <span aria-hidden="true">🔎</span>
                    <strong>Nenhum serviço encontrado</strong>
                    <p>Tente pesquisar por outro nome ou localidade.</p>
                  </div>
                ) : (
                  Object.entries(orgaosAgrupados).map(([grupo, lista]) => (
                    <div className="grupo-orgaos" key={grupo}>
                      <h3>{grupo}</h3>
                      <div className="lista-orgaos">
                        {lista.map((orgao) => (
                          <button type="button" className="item-orgao" key={orgao.id} onClick={() => abrirOrgao(orgao)}>
                            <strong>{orgao.nome}</strong>
                            <span>📍 {orgao.endereco || 'A confirmar'}</span>
                            <span>Ver informações →</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))
                )}
              </>
            ) : (
              <div className="detalhes-orgao">
                <button
                  type="button"
                  className="botao-voltar"
                  onClick={() => {
                    setOrgaoSelecionado(null)
                    if (!categoriaSelecionada && !busca.trim()) setCategoriaSelecionada('todos')
                  }}
                >
                  ← Voltar à lista de órgãos
                </button>
                <h3>{orgaoSelecionado.nome}</h3>
                <p><strong>Localização:</strong> {orgaoSelecionado.endereco || 'A confirmar'}</p>
                <p><strong>Município:</strong> Banabuiú — CE</p>
                <p><strong>CEP:</strong> 63960-000</p>
                {orgaoSelecionado.setores?.length > 0 && (
                  <>
                    <h4>Setores e serviços disponíveis</h4>
                    <ul>{orgaoSelecionado.setores.map((setor) => <li key={setor}>{setor}</li>)}</ul>
                  </>
                )}
                {orgaoSelecionado.endereco && !normalizar(orgaoSelecionado.endereco).includes('confirmar') && (
                  <a className="link-mapa" href={linkMapa(orgaoSelecionado)} target="_blank" rel="noopener noreferrer">
                    📍 Pesquisar localização no Google Maps
                  </a>
                )}
                {orgaoSelecionado.observacao && (
                  <p className="aviso-cadastro"><strong>Informação em verificação:</strong> {orgaoSelecionado.observacao}</p>
                )}
                <p className="aviso-cadastro">Cadastro preliminar. Endereços, contatos, horários e localização poderão ser confirmados e complementados.</p>
              </div>
            )}
          </section>
        )}

        <section className="assistente-status" aria-label="Status do assistente virtual">
          <span className="status-icone" aria-hidden="true">◷</span>
          <div>
            <h2>Assistente Virtual AcheAqui</h2>
            <p>Consulte informações sobre secretarias, unidades, setores e serviços cadastrados.</p>
            <span className="status-online"><i /> Online · Pronto para ajudar!</span>
          </div>
          <span className="status-decoracao" aria-hidden="true">⌖</span>
        </section>
      </main>

      <footer className="rodape">
        <div className="rodape-conteudo">
          <span aria-hidden="true">♥</span>
          <p>AcheAqui — Projeto de Extensão ACE 6 | Sistemas de Informação · Banabuiú-CE</p>
          <a href="#inicio">Voltar ao topo ↑</a>
        </div>
      </footer>
    </div>
  )
}

export default App
