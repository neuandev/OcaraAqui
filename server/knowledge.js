import { orgaos } from '../src/dados/orgaos.js'

function normalizar(valor = '') {
  return String(valor)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

function textoDoOrgao(orgao) {
  return normalizar([
    orgao.id,
    orgao.nome,
    orgao.categoria,
    orgao.orgaoResponsavel,
    orgao.endereco,
    orgao.observacao,
    ...(orgao.setores || []),
  ].filter(Boolean).join(' '))
}

export function buscarOrgaos(consulta, limite = 8) {
  const termos = normalizar(consulta)
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
    .split(/\s+/)
    .filter((termo) => termo.length > 1)

  if (!termos.length) return []

  return orgaos
    .map((orgao) => {
      const nome = normalizar(orgao.nome)
      const texto = textoDoOrgao(orgao)
      const pontuacao = termos.reduce((total, termo) => {
        if (nome.includes(termo)) return total + 4
        if (texto.includes(termo)) return total + 1
        return total
      }, 0)

      return { orgao, pontuacao }
    })
    .filter((item) => item.pontuacao > 0)
    .sort((a, b) => b.pontuacao - a.pontuacao)
    .slice(0, limite)
    .map(({ orgao }) => ({
      id: orgao.id,
      nome: orgao.nome,
      categoria: orgao.categoria,
      endereco: orgao.endereco || 'Não informado no cadastro',
      setores: orgao.setores || [],
      observacao: orgao.observacao || null,
      orgaoResponsavel: orgao.orgaoResponsavel || null,
    }))
}
