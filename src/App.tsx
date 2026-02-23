import './App.css'

function App() {
  const totalSteps = 3
  const currentStep = 1

  return (
    <div className="app-root">
      <div className="app-shell">
        <header className="app-top-bar">
          <div className="app-top-bar__title">Job Notification App</div>
          <div className="app-top-bar__progress">
            Step {currentStep} / {totalSteps}
          </div>
          <div className="app-top-bar__status">
            <span className="badge">Not started</span>
          </div>
        </header>

        <section className="app-context">
          <h1 className="app-context__headline">
            Design system foundation for notifications
          </h1>
          <p className="app-context__subtext">
            Establish the visual language, layout structure, and core components
            before introducing any product functionality.
          </p>
        </section>

        <main className="app-workspace">
          <section className="app-workspace__primary">
            <div className="card">
              <h2
                className="heading-serif"
                style={{
                  fontSize: 'var(--font-size-heading-md)',
                  margin: 0,
                  marginBottom: 'var(--space-2)',
                }}
              >
                Component library
              </h2>
              <p className="text-muted text-block">
                Buttons, inputs, cards, and layout primitives share a single set
                of tokens for color, spacing, and typography. This keeps every
                screen calm, predictable, and easy to extend.
              </p>

              <div
                className="stack-horizontal"
                style={{ marginTop: 'var(--space-3)' }}
              >
                <button className="button button--primary" type="button">
                  Primary action
                </button>
                <button className="button button--secondary" type="button">
                  Secondary action
                </button>
              </div>
            </div>

            <div className="card">
              <h2
                className="heading-serif"
                style={{
                  fontSize: 'var(--font-size-heading-md)',
                  margin: 0,
                  marginBottom: 'var(--space-2)',
                }}
              >
                States and feedback
              </h2>
              <p
                className="text-block"
                style={{ marginBottom: 'var(--space-2)' }}
              >
                Success, warning, and neutral messages use consistent language
                and color so that outcomes are immediately clear without
                overwhelming the page.
              </p>
              <ul style={{ margin: 0, paddingLeft: 'var(--space-3)' }}>
                <li className="text-success">
                  Saved. Your changes are now part of this step.
                </li>
                <li className="text-warning">
                  Review. Some details still need your attention.
                </li>
              </ul>
            </div>
          </section>

          <aside className="app-workspace__secondary">
            <div className="card">
              <div className="prompt-card__label">Step explanation</div>
              <div className="prompt-card__body">
                <p className="text-muted text-block">
                  This panel explains the current step and provides a reusable
                  prompt that matches the design language of the app.
                </p>
                <div>
                  <label className="prompt-card__label" htmlFor="design-prompt">
                    Copyable prompt
                  </label>
                  <textarea
                    id="design-prompt"
                    className="prompt-card__textarea"
                    readOnly
                    value="Create a calm, production-grade layout for a job notification workflow using this design system. Do not add business logic yet."
                  />
                </div>
                <div>
                  <button className="button button--secondary" type="button">
                    Copy prompt
                  </button>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="prompt-card__label">Error example</div>
              <p className="text-block">
                We could not save this configuration yet. Check that each
                required field has a value, then try again. Your progress on
                this page has not been lost.
              </p>
            </div>
          </aside>
        </main>

        <footer className="app-proof-footer">
          <div className="app-proof-footer__label">Proof footer</div>
          <div className="app-proof-footer__items">
            <div className="proof-checkbox">
              <span className="proof-checkbox__box" aria-hidden="true" />
              <span>UI Built</span>
            </div>
            <div className="proof-checkbox">
              <span className="proof-checkbox__box" aria-hidden="true" />
              <span>Logic Working</span>
            </div>
            <div className="proof-checkbox">
              <span className="proof-checkbox__box" aria-hidden="true" />
              <span>Test Passed</span>
            </div>
            <div className="proof-checkbox">
              <span className="proof-checkbox__box" aria-hidden="true" />
              <span>Deployed</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}

export default App
