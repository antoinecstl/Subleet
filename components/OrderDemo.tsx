'use client'

import { useRef, useState } from 'react'
import {
  CATALOGUE, EXAMPLES, FREE_SHIPPING, article, checksOf, draftReply, euros, readOrder, summary, totals,
  type Line,
} from '@/lib/order-demo'

type Sheet = { name: string; rows: string[][] }
type State = { text: string; sheet: Sheet | null; lines: Line[]; done: boolean }

const MAX_FILE = 2_000_000
const MAX_ROWS = 300

const read = (text: string, sheet: Sheet | null): State =>
  ({ text, sheet, lines: readOrder(text, sheet?.rows).lines, done: false })

async function readFile(file: Blob): Promise<string[][]> {
  const { readSheet } = await import('read-excel-file/browser')
  const rows = await readSheet(file)
  return rows.slice(0, MAX_ROWS).map(row => row.map(cell => (cell === null || cell === undefined ? '' : String(cell))))
}

export default function OrderDemo() {
  const [state, setState] = useState<State>(() => read(EXAMPLES[0].text, null))
  const [example, setExample] = useState<string>(EXAMPLES[0].id)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const request = useRef(0)

  const { text, sheet, lines, done } = state
  const order = readOrder(text, sheet?.rows)
  const sums = totals(lines)
  const reply = draftReply(order, lines)
  const open = lines.filter(l => !l.ref || !l.qty || checksOf(l).length).length

  const load = (next: State, id = '') => {
    setState(next)
    setExample(id)
    setError('')
    setCopied(false)
  }

  const openExample = async (item: (typeof EXAMPLES)[number]) => {
    const turn = ++request.current
    if (!item.file) return load(read(item.text, null), item.id)
    try {
      const res = await fetch(item.file)
      if (!res.ok) throw new Error()
      const rows = await readFile(await res.blob())
      if (turn === request.current) load(read(item.text, { name: 'bon-de-commande-exemple.xlsx', rows }), item.id)
    } catch {
      if (turn === request.current) setError('L’exemple Excel n’a pas pu être chargé. Réessayez.')
    }
  }

  const openFile = async (file: File | undefined) => {
    if (!file) return
    const turn = ++request.current
    if (!/\.xlsx$/i.test(file.name)) return setError('Choisissez un fichier Excel au format .xlsx.')
    if (file.size > MAX_FILE) return setError('Ce fichier dépasse 2 Mo, la limite de la démo.')
    try {
      const rows = await readFile(file)
      if (turn === request.current) load(read(text, { name: file.name, rows }))
    } catch {
      if (turn === request.current) setError('Ce fichier n’a pas pu être lu. Est-ce bien un classeur Excel ?')
    }
  }

  const change = (id: number, patch: Partial<Line>) => {
    setCopied(false)
    setState(s => ({ ...s, done: false, lines: s.lines.map(l => (l.id === id ? { ...l, ...patch } : l)) }))
  }

  const remove = (id: number) => {
    setCopied(false)
    setState(s => ({ ...s, done: false, lines: s.lines.filter(l => l.id !== id) }))
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(reply)
      setCopied(true)
    } catch {
      setError('La copie a été bloquée par le navigateur. Sélectionnez le texte à la main.')
    }
  }

  return (
    <div className="demo">
      <div className="demo-examples" role="group" aria-label="Exemples de commandes">
        {EXAMPLES.map(item => (
          <button key={item.id} type="button" aria-pressed={example === item.id} onClick={() => openExample(item)}>
            {item.label}
          </button>
        ))}
      </div>

      <div className="demo-grid">
        <section className="sheet demo-mail" aria-labelledby="demo-mail">
          <h2 id="demo-mail">Le mail reçu</h2>
          <label>
            Texte du mail, modifiable
            <textarea
              value={text}
              rows={15}
              maxLength={6000}
              spellCheck={false}
              onChange={e => { request.current++; load(read(e.target.value, sheet)) }}
            />
          </label>
          {sheet ? (
            <p className="demo-file">
              <span>Pièce jointe : <strong>{sheet.name}</strong></span>
              <button type="button" className="demo-text" onClick={() => { request.current++; load(read(text, null)) }}>Retirer</button>
            </p>
          ) : (
            <label className="demo-file">
              Joindre un bon de commande Excel (.xlsx)
              <input type="file" accept=".xlsx" onChange={e => { openFile(e.target.files?.[0]); e.target.value = '' }} />
            </label>
          )}
          {error && <p className="form-error" role="alert">{error}</p>}
          <p className="note">Le mail et le fichier restent dans votre navigateur. Rien n’est envoyé à Subleet.</p>
        </section>

        <section className="sheet demo-quote" aria-labelledby="demo-quote">
          <div className="heading">
            <h2 id="demo-quote">Le devis à valider</h2>
            <p className="soft" role="status">{summary(lines)}</p>
          </div>

          <dl className="demo-facts">
            <div><dt>Client</dt><dd>{order.contact || <em>non trouvé</em>}</dd></div>
            <div><dt>Livraison</dt><dd>{order.date || <em>à demander</em>}</dd></div>
            <div><dt>Adresse</dt><dd>{order.address || <em>à demander</em>}</dd></div>
          </dl>

          {lines.length === 0 ? (
            <p className="demo-empty">Aucune ligne de commande trouvée. Essayez par exemple « 3 cartons de gobelets ».</p>
          ) : (
            <ul className="demo-lines">
              {lines.map(line => {
                const item = article(line.ref)
                const checks = checksOf(line)
                const choices = line.options.length ? CATALOGUE.filter(a => line.options.includes(a.ref)) : CATALOGUE
                return (
                  <li key={line.id} className={checks.length ? 'flagged' : undefined}>
                    <p className="demo-source">{line.source.replace(/^[-•*]\s*/, '')}</p>
                    <div className="demo-line">
                      <select
                        aria-label={`Article pour : ${line.source}`}
                        value={line.ref}
                        onChange={e => change(line.id, { ref: e.target.value, checks: line.qty ? [] : line.checks, accepted: false })}
                      >
                        {!line.ref && <option value="">Choisir un article</option>}
                        {choices.map(a => <option key={a.ref} value={a.ref}>{a.name}</option>)}
                      </select>
                      <input
                        type="number"
                        min={1}
                        max={9999}
                        aria-label={`Quantité pour : ${item?.name ?? line.source}`}
                        value={line.qty || ''}
                        onChange={e => change(line.id, {
                          qty: Math.max(0, Math.min(9999, Math.floor(Number(e.target.value) || 0))),
                          checks: line.ref ? [] : line.checks,
                          accepted: false,
                        })}
                      />
                      <span className="demo-price">{item && line.qty ? euros(item.price * line.qty) : 'à préciser'}</span>
                    </div>
                    <p className="note">{item && <>{item.ref}, {item.pack}, {euros(item.price)} HT. </>}</p>
                    {checks.length > 0 && (
                      <div className="demo-check">
                        <p>{checks.join(' ')}</p>
                        <div>
                          {line.ref && line.qty > 0 && <button type="button" className="demo-text" onClick={() => change(line.id, { checks: [], accepted: true })}>C’est bon</button>}
                          <button type="button" className="demo-text" onClick={() => remove(line.id)}>Retirer la ligne</button>
                        </div>
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>
          )}

          <dl className="demo-total">
            <div><dt>Articles HT</dt><dd>{euros(sums.goods)}</dd></div>
            <div><dt>Livraison (offerte dès {FREE_SHIPPING} € HT)</dt><dd>{euros(sums.shipping)}</dd></div>
            <div><dt>TVA 20 %</dt><dd>{euros(sums.vat)}</dd></div>
            <div className="sum"><dt>Total TTC</dt><dd>{euros(sums.total)}</dd></div>
          </dl>

          <button
            type="button"
            className="button"
            disabled={done || open > 0 || lines.length === 0}
            onClick={() => setState(s => ({ ...s, done: true }))}
          >
            {done ? 'Devis validé' : open ? `Encore ${open} ligne${open > 1 ? 's' : ''} à vérifier` : 'Valider le devis'}
          </button>
          {done && <p className="note" role="status">Ici, la démo s’arrête. Dans votre outil, le devis partirait dans votre logiciel de gestion.</p>}
        </section>

        <section className="sheet demo-reply" aria-labelledby="demo-reply">
          <div className="heading">
            <h2 id="demo-reply">La réponse préparée</h2>
            <button type="button" className="demo-text" onClick={copy}>{copied ? 'Texte copié' : 'Copier le texte'}</button>
          </div>
          <p className="demo-letter">{reply}</p>
        </section>
      </div>
    </div>
  )
}
