{/* <>
            <div className="page-heading">
              <div>
                <div className="eyebrow">ONCOTWIN / INTELLIGENCE WORKSPACE</div>
                <h1>AI Prediction Workspace</h1>
                <p>Research-driven breast cancer outcome prediction and model analysis.</p>
              </div>
              <div className="heading-actions">
                <button className="button secondary" onClick={() => setActive('Patients')}>
                  <Users size={16}/> Patient directory
                </button>
              </div>
            </div>
            <div className="demo-banner">
              <ShieldCheck size={17}/>
              <span>
                <strong>Research prototype.</strong> No trained or clinically validated
                prediction model is currently connected. No clinical predictions are displayed.
              </span>
            </div>
            <div className="panel" style={{marginBottom:16}}>
              <div className="panel-heading">
                <div>
                  <h3>Prediction subject</h3>
                  <p>Select a synthetic patient for future model integration.</p>
                </div>
                <span className="tag muted">Demo data</span>
              </div>
              <div style={{display:'flex',gap:12,alignItems:'center',flexWrap:'wrap',marginTop:16}}>
                <select
                  className="filter-select"
                  style={{minWidth:240,padding:12}}
                  value={selectedPatient?.patientId || ''}
                  onChange={e => {
                    const patient = patients.find(p => p.patientId === e.target.value);
                    setSelectedPatient(patient || null);
                  }}
                >
                  <option value="">Choose a patient</option>
                  {patients.map(p => (
                    <option key={p.patientId} value={p.patientId}>
                      {p.patientId} — {p.name}
                    </option>
                  ))}
                </select>
                <button
                  className="button secondary"
                  onClick={() => setActive('Patients')}
                >
                  View patient records <ArrowUpRight size={15}/>
                </button>
              </div>
              {selectedPatient && (
                <p style={{color:'var(--muted)',fontSize:11,marginTop:12}}>
                  Selected: {selectedPatient.name} · {selectedPatient.stage} ·
                  ER {selectedPatient.er} · PR {selectedPatient.pr} ·
                  HER2 {selectedPatient.her2}
                </p>
              )}
            </div>
            <div className="section-title">
              <div>
                <h2>Prediction modules</h2>
                <p>Planned machine learning endpoints</p>
              </div>
              <span className="tag muted">Integration pending</span>
            </div>
            <div className="stats-grid">
              <article className="stat-card">
                <div className="stat-top">
                  <span>Recurrence prediction</span>
                  <Activity size={18}/>
                </div>
                <div className="stat-value" style={{fontSize:20}}>Pending</div>
                <div className="stat-foot">Recurrence risk estimation</div>
              </article>
              <article className="stat-card">
                <div className="stat-top">
                  <span>Survival analysis</span>
                  <HeartPulse size={18}/>
                </div>
                <div className="stat-value" style={{fontSize:20}}>Pending</div>
                <div className="stat-foot">Time-to-event modelling</div>
              </article>
              <article className="stat-card">
                <div className="stat-top">
                  <span>Treatment response</span>
                  <FlaskConical size={18}/>
                </div>
                <div className="stat-value" style={{fontSize:20}}>Pending</div>
                <div className="stat-foot">Treatment outcome estimation</div>
              </article>
              <article className="stat-card">
                <div className="stat-top">
                  <span>Model explainability</span>
                  <Dna size={18}/>
                </div>
                <div className="stat-value" style={{fontSize:20}}>Pending</div>
                <div className="stat-foot">Feature contribution analysis</div>
              </article>
            </div>
            <div className="dashboard-grid">
              <article className="panel">
                <div className="panel-heading">
                  <div>
                    <h3>Model integration status</h3>
                    <p>Research model deployment readiness</p>
                  </div>
                  <span className="tag muted">Not connected</span>
                </div>
                <div className="timeline">
                  {[
                    ['Recurrence model','Survival classification / time-to-event','Pending'],
                    ['Survival model','Cox proportional hazards / survival forest','Pending'],
                    ['Response model','Treatment response classification','Pending'],
                    ['Explainability','SHAP feature importance','Pending']
                  ].map(([name,description,status]) => (
                    <div className="timeline-item" key={name}>
                      <div className="timeline-icon">
                        <Activity size={16}/>
                      </div>
                      <div>
                        <strong>{name}</strong>
                        <span>{description}</span>
                      </div>
                      <span className="tag muted">{status}</span>
                    </div>
                  ))}
                </div>
              </article>
              <article className="panel">
                <div className="panel-heading">
                  <div>
                    <h3>Model evaluation</h3>
                    <p>Performance metrics after model validation</p>
                  </div>
                  <span className="tag muted">No results</span>
                </div>
                <div className="completeness">
                  {[
                    ['Concordance index (C-index)','Survival model'],
                    ['ROC-AUC','Classification model'],
                    ['Brier score','Prediction calibration'],
                    ['SHAP values','Model interpretability']
                  ].map(([metric,description]) => (
                    <div key={metric} style={{marginBottom:20}}>
                      <div className="complete-row">
                        <span>{metric}</span>
                        <strong>Not available</strong>
                      </div>
                      <div className="stat-foot">{description}</div>
                    </div>
                  ))}
                </div>
              </article>
            </div>
            <article className="panel" style={{marginTop:14}}>
              <div className="panel-heading">
                <div>
                  <h3>Prediction execution</h3>
                  <p>Run a prediction after a validated model is connected.</p>
                </div>
                <span className="tag muted">Disabled</span>
              </div>
              <div className="prediction-empty">
                <div className="brain-icon">
                  <FlaskConical size={22}/>
                </div>
                <div>
                  <strong>No trained model connected</strong>
                  <p>
                    Connect the approved model API and patient feature schema
                    before enabling prediction execution.
                  </p>
                </div>
              </div>
              <div className="prediction-note">
                <ShieldCheck size={15}/>
                Research outputs must be validated and are not clinical recommendations.
              </div>
            </article>
          </> */}