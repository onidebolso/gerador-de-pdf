import React from 'react';
import { useState } from 'react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import ReportDocument from './ReportDocument.jsx';

function todayAsInputValue() {
  const date = new Date();
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60_000).toISOString().slice(0, 10);
}

export default function App() {
  const [form, setForm] = useState({
    title: '',
    author: '',
    date: todayAsInputValue(),
    summary: '',
    highlights: [],
    conclusion: '',
  });

  const [nextHighlightId, setNextHighlightId] = useState(1);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function addHighlight() {
    const id = nextHighlightId;
    setNextHighlightId((current) => current + 1);
    setForm((current) => ({
      ...current,
      highlights: [...current.highlights, { id, text: '' }],
    }));
  }

  function updateHighlight(id, text) {
    setForm((current) => ({
      ...current,
      highlights: current.highlights.map((highlight) =>
        highlight.id === id ? { ...highlight, text } : highlight,
      ),
    }));
  }

  function removeHighlight(id) {
    setForm((current) => ({
      ...current,
      highlights: current.highlights.filter((highlight) => highlight.id !== id),
    }));
  }

  const report = <ReportDocument {...form} />;

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Página inicial">
          <span className="brand-mark">P</span>
          <span>PDF Studio</span>
        </a>
        <span className="topbar-label">Demonstração com React PDF</span>
      </header>

      <section className="intro">
        <p className="eyebrow">Projeto de exemplo</p>
        <h1>Gere relatórios em PDF</h1>
        <p>
          Preencha os dados abaixo e baixe um documento PDF personalizado,
          criado diretamente no navegador.
        </p>
      </section>

      <section className="workspace" aria-label="Editor de relatório">
        <form className="editor-card" onSubmit={(event) => event.preventDefault()}>
          <div className="card-heading">
            <div>
              <p className="eyebrow">Conteúdo</p>
              <h2>Dados do relatório</h2>
            </div>
            <span className="step-badge">01</span>
          </div>

          <label>
            Título do relatório
            <input
              name="title"
              onChange={updateField}
              placeholder="Ex.: Panorama do projeto"
              value={form.title}
            />
          </label>

          <div className="field-row">
            <label>
              Autor
              <input
                name="author"
                onChange={updateField}
                placeholder="Seu nome"
                value={form.author}
              />
            </label>
            <label>
              Data
              <input
                name="date"
                onChange={updateField}
                type="date"
                value={form.date}
              />
            </label>
          </div>

          <label>
            Resumo executivo
            <textarea
              name="summary"
              onChange={updateField}
              placeholder="Escreva seu resumo executivo..."
              rows={6}
              value={form.summary}
            />
          </label>

          <div className="highlights-editor">
            <div className="section-heading">
              <div>
                <h3>Parágrafos destacados</h3>
                <p>Adicione os parágrafos que aparecerão em caixas verdes no PDF.</p>
              </div>
              <button className="add-highlight-button" onClick={addHighlight} type="button">
                + Adicionar parágrafo
              </button>
            </div>
            {form.highlights.length === 0 && (
              <p className="empty-highlights">Nenhum parágrafo destacado adicionado.</p>
            )}
            {form.highlights.map((highlight, index) => (
              <div className="highlight-field" key={highlight.id}>
                <label htmlFor={`highlight-${highlight.id}`}>
                  Parágrafo {index + 1}
                  <textarea
                    id={`highlight-${highlight.id}`}
                    onChange={(event) => updateHighlight(highlight.id, event.target.value)}
                    placeholder="Escreva o parágrafo destacado..."
                    rows={3}
                    value={highlight.text}
                  />
                </label>
                <button
                  aria-label={`Remover parágrafo ${index + 1}`}
                  className="remove-highlight-button"
                  onClick={() => removeHighlight(highlight.id)}
                  type="button"
                >
                  Remover
                </button>
              </div>
            ))}
          </div>

          <label>
            Conclusão
            <textarea
              name="conclusion"
              onChange={updateField}
              placeholder="Escreva sua conclusão..."
              rows={5}
              value={form.conclusion}
            />
          </label>

          <div className="download-area">
            <PDFDownloadLink
              className="download-button"
              document={report}
              fileName="relatorio-exemplo.pdf"
            >
              {({ loading, error }) => {
                if (error) return 'Não foi possível gerar o PDF';
                return loading ? 'Preparando PDF...' : 'Baixar relatório em PDF';
              }}
            </PDFDownloadLink>
            <p>O arquivo será gerado com os dados preenchidos acima.</p>
          </div>
        </form>

        <aside className="preview-card">
          <div className="card-heading">
            <div>
              <p className="eyebrow">Prévia do conteúdo</p>
              <h2>{form.title || 'Seu relatório'}</h2>
            </div>
            <span className="preview-indicator"><i /> Atualizada</span>
          </div>
          <div className="paper">
            <p className="paper-eyebrow">RELATÓRIO</p>
            <h3>{form.title || 'Relatório sem título'}</h3>
            <p className="paper-meta">
              Preparado por {form.author || 'Autor não informado'} · {form.date}
            </p>
            <div className="paper-rule" />
            <h4>Resumo executivo</h4>
            <p className="paper-summary">
              {form.summary || 'Seu resumo aparecerá aqui.'}
            </p>
            {form.highlights.some((highlight) => highlight.text.trim()) && (
              <>
                <h4>Parágrafos destacados</h4>
                {form.highlights
                  .filter((highlight) => highlight.text.trim())
                  .map((highlight) => (
                    <p className="paper-callout" key={highlight.id}>
                      {highlight.text}
                    </p>
                  ))}
              </>
            )}
            <h4>Conclusão</h4>
            <p className="paper-copy">
              {form.conclusion || 'Sua conclusão aparecerá aqui.'}
            </p>
            <div className="paper-footer">
              <span>Exemplo acadêmico · React PDF</span>
              <span>1 / 1</span>
            </div>
          </div>
          <div className="preview-note">
            <span className="info-icon">i</span>
            <p>
              Esta prévia em HTML representa o conteúdo. O arquivo baixado é
              montado pelo componente <code>ReportDocument</code>.
            </p>
          </div>
        </aside>
      </section>

      <footer className="page-footer">
        Feito para demonstrar geração de documentos com <strong>@react-pdf/renderer</strong>
      </footer>
    </main>
  );
}
