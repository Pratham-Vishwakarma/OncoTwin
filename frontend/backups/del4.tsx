{/* <>
            <div className="page-heading">
              <div>
                <div className="eyebrow">ONCOTWIN / PATIENT DOCUMENTATION</div>
                <h1>Clinical Records</h1>
                <p>View clinical documents and patient medical history.</p>
              </div>
              <span className="tag muted">Demo records</span>
            </div>
            <div className="demo-banner">
              <ShieldCheck size={17}/>
              <span>
                <strong>Synthetic data only.</strong>
                These records are examples for interface testing.
              </span>
            </div>
            <section className="panel">
              <div className="panel-heading">
                <div>
                  <h3>Select patient</h3>
                  <p>Choose a patient to view their clinical records.</p>
                </div>
              </div>
              <select
                className="filter-select"
                style={{minWidth:240, padding:12, marginTop:12}}
                value={recordPatient}
                onChange={e => setRecordPatient(e.target.value)}
              >
                {patients.map(p => (
                  <option key={p.patientId} value={p.patientId}>
                    {p.patientId} — {p.name}
                  </option>
                ))}
              </select>
            </section>
            <div className="section-title">
              <div>
                <h2>Medical documents</h2>
                <p>
                  {records.filter(r => r.patientId === recordPatient).length}
                  {' '}records found
                </p>
              </div>
              <button
                className="button primary"
                onClick={() => setShowAddRecord(true)}
              >
                <Plus size={16}/> Add record
              </button>
            </div>
            <div className="dashboard-grid">
              {records
                .filter(r => r.patientId === recordPatient)
                .map(record => (
                  <article className="panel" key={record.recordId}>
                    <div className="panel-heading">
                      <div>
                        <span className="eyebrow">{record.recordType}</span>
                        <h3>{record.title}</h3>
                      </div>
                      <FileText size={20}/>
                    </div>
                    <p style={{marginTop:12, color:'var(--muted)', fontSize:13}}>
                      {record.details}
                    </p>
                    <div className="stat-foot" style={{marginTop:16}}>
                      Record ID: {record.recordId}
                    </div>
                    <div className="complete-row" style={{marginTop:12}}>
                      <span>{record.recordDate}</span>
                      <span className="tag blue-tag">{record.status}</span>
                    </div>
                  </article>
                ))
              }
              {records.filter(r => r.patientId === recordPatient).length === 0 && (
                <div className="panel">
                  <div className="prediction-empty">
                    <FileText size={22}/>
                    <div>
                      <strong>No clinical records found</strong>
                      <p>No documents are available for this patient yet.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </> */}