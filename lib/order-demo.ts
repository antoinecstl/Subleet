/**
 * Démo « bon de commande reçu par mail ».
 * Lecture par règles, sans réseau ni IA : tout s'exécute dans le navigateur du visiteur.
 * Le catalogue et les exemples sont fictifs.
 */

export type Article = {
  ref: string
  name: string
  /** Conditionnement vendu, et nombre de pièces qu'il contient. */
  pack: string
  size: number
  price: number
  min?: number
  match: RegExp
  bonus?: RegExp
  /** Mots qui désignent le conditionnement vendu, puis une pièce seule. */
  packWord: RegExp
  pieceWord?: RegExp
  /** Dimension du produit, pour repérer une demande qui ne correspond pas. */
  dim?: [value: number, unit: string]
}

export const CATALOGUE: Article[] = [
  { ref: 'GB-25', name: 'Gobelets carton 25 cl', pack: 'carton de 1 000', size: 1000, price: 42, match: /\bgobelets?\b/, packWord: /^cartons?/, dim: [25, 'cl'] },
  { ref: 'AS-23', name: 'Assiettes en pulpe 23 cm', pack: 'carton de 500', size: 500, price: 58.5, match: /\bassiettes?\b/, packWord: /^cartons?/, dim: [23, 'cm'] },
  { ref: 'CV-03', name: 'Kits couverts bois 3 pièces', pack: 'carton de 500', size: 500, price: 61, match: /\b(kits? )?couverts?\b/, packWord: /^cartons?/, pieceWord: /^kits?/ },
  { ref: 'SR-30', name: 'Serviettes blanches 2 plis 30 cm', pack: 'carton de 2 400', size: 2400, price: 27.9, match: /\bserviettes?\b/, packWord: /^cartons?/, dim: [30, 'cm'] },
  { ref: 'SK-32', name: 'Sacs kraft à poignées 32 cm', pack: 'carton de 250', size: 250, price: 39.5, match: /\bsacs?\b/, bonus: /kraft|poignee|papier/, packWord: /^cartons?/, dim: [32, 'cm'] },
  { ref: 'SP-11', name: 'Sacs-poubelle 110 L', pack: 'carton de 200', size: 200, price: 34.8, match: /\bsacs?\b/, bonus: /poubelle/, packWord: /^cartons?/, dim: [110, 'l'] },
  { ref: 'BR-12', name: 'Boîtes repas kraft 1 200 ml', pack: 'carton de 300', size: 300, price: 66, match: /\bboites?( a)? repas\b|\bbarquettes?\b/, packWord: /^cartons?/, dim: [1200, 'ml'] },
  { ref: 'GN-M', name: 'Gants nitrile, taille M', pack: 'boîte de 100', size: 100, price: 7.2, min: 10, match: /\bgants?\b/, bonus: /\bm\b/, packWord: /^boites?/ },
  { ref: 'GN-L', name: 'Gants nitrile, taille L', pack: 'boîte de 100', size: 100, price: 7.2, min: 10, match: /\bgants?\b/, bonus: /\bl\b/, packWord: /^boites?/ },
  { ref: 'FL-45', name: 'Film alimentaire 45 cm, 300 m', pack: 'rouleau', size: 1, price: 8.9, min: 6, match: /\bfilms?\b/, packWord: /^(rouleaux?|films?)/, dim: [45, 'cm'] },
  { ref: 'EM-06', name: 'Essuie-mains', pack: 'colis de 6 rouleaux', size: 6, price: 23.4, match: /\bessuie[- ]?mains?\b/, packWord: /^colis/, pieceWord: /^rouleaux?/ },
  { ref: 'LV-05', name: 'Liquide vaisselle pro 5 L', pack: 'bidon', size: 1, price: 14.6, match: /\b(liquide|produit) vaisselle\b/, packWord: /^bidons?/, dim: [5, 'l'] },
]

export const FREE_SHIPPING = 300
export const SHIPPING = 18
export const VAT = 0.2

export type Line = {
  id: number
  /** Le passage du mail ou du fichier d'où vient la ligne. */
  source: string
  /** Référence retenue, ou vide si l'outil ne tranche pas. */
  ref: string
  /** Références possibles quand la demande est ambiguë. */
  options: string[]
  /** 0 quand la quantité manque. */
  qty: number
  /** Ce qu'une personne doit regarder avant de valider. */
  checks: string[]
  /** Vrai quand une personne a relu la ligne. */
  accepted?: boolean
}

export type Order = { lines: Line[]; date: string; address: string; contact: string }

export const article = (ref: string) => CATALOGUE.find(a => a.ref === ref)

const WORDS: Record<string, number> = {
  un: 1, une: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9, dix: 10,
  douze: 12, quinze: 15, vingt: 20, trente: 30, cinquante: 50, cent: 100,
}
const PACKING = 'cartons?|colis|boites?|rouleaux?|bidons?|paquets?|lots?|palettes?|sachets?'
const MONTHS = 'janvier|fevrier|mars|avril|mai|juin|juillet|aout|septembre|octobre|novembre|decembre'
const DAYS = 'lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche'
const DATE = new RegExp(`((${DAYS}) )?(\\b\\d{1,2}(er)? (${MONTHS})\\b( \\d{4})?|\\b\\d{1,2}/\\d{1,2}(/\\d{2,4})?\\b)|\\b(${DAYS})( prochain)?\\b`)

/** Minuscules, sans accents, longueur conservée pour retrouver le texte d'origine. */
const plain = (text: string) =>
  Array.from(text, c => c.normalize('NFD')[0]).join('').toLowerCase().replace(/[’`]/g, "'").replace(/[\u00a0\u202f\t]/g, ' ')

const REF = new RegExp(`\\b(${CATALOGUE.map(a => a.ref.toLowerCase().replace('-', '[- ]?')).join('|')})\\b`)
const refFrom = (found: string) =>
  CATALOGUE.find(a => a.ref.toLowerCase().replace('-', '') === found.replace(/[- ]/, ''))?.ref

const plural = (n: number, word: string) => `${n} ${word}${n > 1 ? 's' : ''}`

function findArticles(text: string): { ref: string; options: string[] } {
  const byRef = text.match(REF)
  if (byRef) return { ref: refFrom(byRef[0]) ?? '', options: [] }
  const scored = CATALOGUE.filter(a => a.match.test(text)).map(a => ({ ref: a.ref, score: a.bonus?.test(text) ? 1 : 0 }))
  const best = Math.max(...scored.map(s => s.score))
  const top = scored.filter(s => s.score === best).map(s => s.ref)
  return top.length === 1 ? { ref: top[0], options: [] } : { ref: '', options: top }
}

/** Points à vérifier sur une ligne, minimum de commande compris. */
export function checksOf(line: Line): string[] {
  const min = article(line.ref)?.min
  return min && line.qty && line.qty < min && !line.accepted ? [...line.checks, `Minimum de ${min} pour cet article.`] : line.checks
}

function readSegment(source: string, id: number): Line | null {
  const checks: string[] = []
  let text = plain(source).replace(new RegExp(DATE, 'g'), ' ').replace(/\b\d{1,2} ?h( ?\d{2})?\b/g, ' ')
  const found = findArticles(text)

  const replaced = text.match(/au lieu d(e |')(\d+|[a-z]+)/)
  if (replaced) {
    text = text.replace(replaced[0], ' ')
    checks.push('Le client corrige une demande précédente.')
  }

  const dims = [...text.matchAll(/(\d[\d ]*(?:[.,]\d+)?) ?(cl|ml|cm|mm|l|m|plis)\b/g)]
  let rest = text.replace(REF, ' ')
  for (const d of dims) rest = rest.replace(d[0], ' ')
  rest = rest.replace(new RegExp(`\\b(${Object.keys(WORDS).join('|')}) (?=${PACKING}|kits?|gobelets?|assiettes?|sacs?|gants?)`, 'g'), (_, w: string) => `${WORDS[w]} `)

  const number = rest.match(/\b\d{1,3}(?: \d{3})+\b|\b\d+\b/)
  const known = Boolean(found.ref || found.options.length)
  const listed = /^\s*[-•*]/.test(source)
  if (!number) {
    if (!known || !listed) return null
    return { id, source: source.trim(), ...found, qty: 0, checks: ['Quantité absente du mail.'] }
  }

  let qty = Number(number[0].replace(/ /g, ''))
  if (!qty) return null
  const after = rest.slice((number.index ?? 0) + number[0].length).replace(/^\s*(x|\*|de)?\s*/, '')
  const packed = after.match(new RegExp(`^(${PACKING})\\b`))?.[0]
  if (!known) {
    if (!packed && !listed) return null
    return { id, source: source.trim(), ref: '', options: [], qty, checks: ['Article introuvable dans le catalogue.'] }
  }

  const a = article(found.ref || found.options[0])!
  if (found.options.length) checks.push('Plusieurs articles possibles.')

  const isPiece = a.pieceWord?.test(after) || (!packed && a.size > 1 && qty >= 50)
  if (isPiece && a.size > 1) {
    const packs = Math.ceil(qty / a.size)
    checks.push(`${qty.toLocaleString('fr-FR').replace(/\s/g, ' ')} pièces demandées, vendu par ${a.pack} : ${packs} proposé${packs > 1 ? 's' : ''}.`)
    qty = packs
  } else if (packed && !a.packWord.test(packed)) {
    checks.push(`Demandé en « ${packed} », vendu par ${a.pack}.`)
  } else if (!packed && !a.packWord.test(after)) {
    checks.push(`Unité non précisée, comptée par ${a.pack}.`)
  }

  if (a.dim) {
    const asked = dims.filter(d => d[2] === a.dim![1]).map(d => Number(d[1].replace(/ /g, '').replace(',', '.')))
    if (asked.length && !asked.includes(a.dim[0])) checks.push(`${asked[0]} ${a.dim[1]} demandés, le catalogue a du ${a.dim[0]} ${a.dim[1]}.`)
  }
  return { id, source: source.trim(), ...found, qty, checks }
}

/** Découpe une phrase « 3 cartons de X, 2 cartons de Y et 5 boîtes de Z ». */
const split = (line: string) => line.split(/[;+]|,(?!\d)|\bet (?=\d|une?\b|deux\b|trois\b|quatre\b|cinq\b|six\b|dix\b)|[.?!](?:\s|$)/i)

const isHeader = (row: string[]) => row.some(c => /^(ref|reference|code)/.test(plain(c))) && row.some(c => /^(qte|quantite|nombre)/.test(plain(c)))

function readSheet(rows: string[][], firstId: number): Line[] {
  const at = rows.findIndex(isHeader)
  if (at < 0) return rows.flatMap((row, i) => readSegment(`- ${row.filter(Boolean).join(' ')}`, firstId + i) ?? [])
  const head = rows[at].map(plain)
  const col = (test: RegExp) => head.findIndex(c => test.test(c))
  const [cRef, cName, cQty] = [col(/^(ref|code)/), col(/^(designation|article|produit|libelle)/), col(/^(qte|quantite|nombre)/)]

  return rows.slice(at + 1).flatMap((row, i): Line[] => {
    const code = (row[cRef] ?? '').trim()
    const name = (row[cName] ?? '').trim()
    if (!code && !name) return []
    const cell = (row[cQty] ?? '').trim()
    const qty = Number(cell.replace(/\s/g, '').replace(',', '.'))
    const base = { id: firstId + i, source: `Ligne ${at + i + 2} : ${[code, name, cell && `qté ${cell}`].filter(Boolean).join(', ')}` }
    if (!cell && /^total/.test(plain(code || name))) return []
    const byCode = plain(code).match(REF)
    const found = byCode ? { ref: refFrom(byCode[0]) ?? '', options: [] } : findArticles(plain(name))
    const checks: string[] = []
    if (!byCode && code) checks.push(found.ref ? `Référence « ${code} » inconnue, article retrouvé par son nom.` : `Référence « ${code} » inconnue.`)
    else if (found.options.length) checks.push('Plusieurs articles possibles.')
    else if (!found.ref) checks.push('Article introuvable dans le catalogue.')
    if (byCode && name && !article(found.ref)?.match.test(plain(name))) checks.push('La référence et la désignation ne correspondent pas.')
    const valid = Number.isInteger(qty) && qty > 0
    if (!valid) checks.push(cell ? `Quantité illisible : « ${cell} ».` : 'Quantité absente du fichier.')
    return [{ ...base, ...found, qty: valid ? qty : 0, checks }]
  })
}

function markRepeats(lines: Line[]): Line[] {
  const seen = new Set<string>()
  return lines.map(line => {
    if (!line.ref) return line
    if (!seen.has(line.ref)) { seen.add(line.ref); return line }
    return { ...line, checks: [...line.checks, 'Article déjà présent plus haut.'] }
  })
}

export function readOrder(mail: string, sheet: string[][] = []): Order {
  const rows = mail.split('\n')
  const end = rows.findIndex(r => /^\s*(cordialement|bien a vous|bonne journee|merci d'avance|merci,?\s*$|a bientot)/.test(plain(r)))
  const body = end < 0 ? rows : rows.slice(0, end)
  const contact = end < 0 ? '' : rows.slice(end + 1).map(r => r.trim()).filter(Boolean).slice(0, 2).join(', ')

  const addressRow = body.find(r => /\b\d{5}\b/.test(r)) ?? ''
  const rowDate = plain(addressRow).match(DATE)
  const address = (rowDate ? addressRow.slice((rowDate.index ?? 0) + rowDate[0].length) : addressRow)
    .replace(/^.*?\b(?:adresse|livraison|livrer|livrez|au|à)\b[^:\d]*:?\s*/i, '')
    .replace(/[.\s]+$/, '')
  const all = plain(body.join('\n'))
  const found = all.match(DATE)
  const date = found ? body.join('\n').slice(found.index, (found.index ?? 0) + found[0].length) : ''

  const typed = body
    .filter(r => r !== addressRow && !/\b0\d([ .]?\d{2}){4}\b/.test(r))
    .flatMap(split)
    .flatMap((s, i) => readSegment(s, i) ?? [])
  return { lines: markRepeats([...typed, ...readSheet(sheet, 1000)]), date, address, contact }
}

/** Montants à la française, identiques côté serveur et navigateur. */
export const euros = (n: number) =>
  `${n.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0')}\u00a0€`

export function totals(lines: Line[]) {
  const goods = lines.reduce((sum, l) => sum + (article(l.ref)?.price ?? 0) * l.qty, 0)
  const shipping = goods === 0 || goods >= FREE_SHIPPING ? 0 : SHIPPING
  const vat = (goods + shipping) * VAT
  return { goods, shipping, vat, total: goods + shipping + vat }
}

/** Brouillon de réponse : ce qui est prêt, puis les questions restantes. */
export function draftReply(order: Order, lines: Line[]): string {
  const ready = lines.filter(l => l.ref && l.qty)
  const questions = lines.filter(l => !l.ref).map(l =>
    l.options.length
      ? `Pour « ${clean(l.source)} », quel article souhaitez-vous : ${l.options.map(r => article(r)!.name).join(' ou ')} ?`
      : `Nous n’avons pas trouvé « ${clean(l.source)} » dans notre catalogue. Pouvez-vous préciser l’article ?`)
  for (const l of lines) if (l.ref && !l.qty) questions.push(`Quelle quantité souhaitez-vous pour : ${article(l.ref)!.name} ?`)
  if (!order.date) questions.push('Pour quelle date souhaitez-vous être livré ?')
  if (!order.address) questions.push('Quelle est l’adresse de livraison ?')

  const parts = ['Bonjour,', 'Merci pour votre commande.']
  if (ready.length) {
    parts.push(`Voici ce que nous avons noté${order.date ? ` pour ${/^\d/.test(order.date) ? 'le ' : ''}${order.date}` : ''} :\n${ready
      .map(l => { const a = article(l.ref)!; return `- ${l.qty} × ${a.name} (${a.pack}) : ${euros(a.price * l.qty)} HT` }).join('\n')}`)
    const t = totals(lines)
    parts.push(`Total : ${euros(t.goods + t.shipping)} HT, soit ${euros(t.total)} TTC, livraison ${t.shipping ? 'comprise' : 'offerte'}.`)
  }
  if (questions.length) parts.push(`${questions.length > 1 ? 'Il nous manque quelques précisions' : 'Il nous manque une précision'} :\n${questions.map(q => `- ${q}`).join('\n')}`)
  else parts.push('Pouvez-vous nous confirmer ce devis par retour de mail ?')
  parts.push('Bonne journée,')
  return parts.join('\n\n')
}

const clean = (source: string) =>
  /^Ligne \d+ : /.test(source) ? source.replace(/^Ligne \d+ : /, '') : source.replace(/^\s*[-•*]\s*/, '').replace(/^\D*(?=\d)/, '')

export const summary = (lines: Line[]) => {
  const n = lines.filter(l => checksOf(l).length).length
  return `${plural(lines.length, 'ligne')} lue${lines.length > 1 ? 's' : ''}, ${n ? `${n} à vérifier` : 'rien à vérifier'}`
}

export const EXAMPLES = [
  {
    id: 'mail',
    label: 'Commande écrite dans le mail',
    subject: 'Commande',
    file: null,
    text: `Bonjour,

Il me faudrait pour le 14 janvier :
- 3 cartons de gobelets
- 800 assiettes
- 2 cartons de serviettes
- 12 boîtes de gants
- 4 rouleaux de film alimentaire

Livraison : 18 rue des Tanneurs, 69007 Lyon

Merci,
Claire Morel
Traiteur Exemple`,
  },
  {
    id: 'excel',
    label: 'Bon de commande Excel',
    subject: 'Bon de commande joint',
    file: '/demo/bon-de-commande-exemple.xlsx',
    text: `Bonjour,

Vous trouverez notre bon de commande en pièce jointe.
Livraison le 21 janvier au 5 quai de la Fosse, 44000 Nantes

Bonne journée,
Karim Benali
Restaurant Exemple`,
  },
  {
    id: 'vague',
    label: 'Demande incomplète',
    subject: 'Réassort',
    file: null,
    text: `Bonjour,

Pouvez-vous me remettre 2 cartons de sacs et 5 cartons de gobelets 20 cl ? Il me faut aussi 3 cartons de pailles.

Cordialement,
Julie Perrin
Café Exemple`,
  },
] as const
