{/* <>
            <div className="page-heading">
              <div>
                <div className="eyebrow">
                  ONCOLOGY WORKSPACE / PATIENT DIRECTORY
                </div>
                <h1>
                  {selectedPatient ? 'Patient profile' : 'Patient management'}
                </h1>
                <p>
                  {selectedPatient ? 'Synthetic demonstration patient record.' : 'Browse, search and manage synthetic breast cancer patient profiles.'}
                </p>
              </div>
              <div className="heading-actions">
                {selectedPatient ? 
                  <button className="button secondary" onClick={()=>setSelectedPatient(null)}>
                    ← Back to directory
                  </button> 
                  : 
                  <button className="button primary" onClick={()=>setShowAdd(true)}>
                    <UserPlus size={16}/> 
                    Register patient
                  </button>
                }
              </div>
            </div>
            <div className="demo-banner">
              <ShieldCheck size={17}/>
              <span>
                <strong>Demo data only.</strong> 
                Patient records are stored in localStorage. Do not enter real patient information.
              </span>
            </div>
            {selectedPatient ? (
              <div className="profile-layout">
                <article className="panel profile-hero">
                  <div className="patient-avatar large-avatar">
                    {selectedPatient.name.split(' ').map(n=>n[0]).slice(0,2).join('')}
                  </div>
                  <div>
                    <div className="eyebrow">
                      {selectedPatient.patientId} · DEMO RECORD
                    </div>
                    <h2>{selectedPatient.name}</h2>
                    <p>{selectedPatient.age} years · {selectedPatient.sex} · {selectedPatient.cancer}</p>
                    <span className="status-pill">{selectedPatient.status}</span>
                  </div>
                </article>
                <div className="stats-grid profile-stats">
                  <article className="stat-card">
                    <div className="stat-top">
                      Clinical stage 
                      <Activity size={16}/>
                    </div>
                    <div className="stat-value">
                      {selectedPatient.stage}
                    </div>
                    <div className="stat-foot">
                      Demo clinical classification
                    </div>
                  </article>
                  <article className="stat-card">
                    <div className="stat-top">
                      Last updated 
                      <CalendarDays size={16}/>
                    </div>
                    <div className="stat-value date-value">
                      {selectedPatient.updated}
                    </div>
                    <div className="stat-foot">
                      Synthetic record date
                    </div>
                  </article>
                </div>
                <article className="panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Receptor profile</h3>
                      <p>Illustrative biomarker status</p>
                    </div>
                    <span className="tag blue-tag">Demo</span>
                  </div>
                  <div className="receptor-grid">
                    {[
                      ['ER',selectedPatient.er],
                      ['PR',selectedPatient.pr],
                      ['HER2',selectedPatient.her2]
                    ].map(([k,v])=>
                      <div className="receptor-card" key={k}>
                        <span>{k}</span>
                        <strong>{v}</strong>
                      </div>
                    )}
                  </div>
                </article>
                <article className="panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Digital twin status</h3>
                      <p>Longitudinal data and prediction services are not connected yet.</p>
                    </div>
                    <span className="tag muted">Not connected</span>
                  </div>
                  <p className="profile-note">This profile is a frontend demonstration record. Clinical documents, follow-up events and validated AI outputs will be connected in later development stages.</p>
                </article>
              </div>
            ) : (
              <>
                <div className="stats-grid patient-stats">
                  <article className="stat-card">
                    <div className="stat-top">
                      Total demo patients 
                      <Users size={17}/>
                    </div>
                    <div className="stat-value">
                      {patients.length.toString().padStart(2,'0')}
                    </div>
                    <div className="stat-foot">
                      Synthetic profiles in this session
                    </div>
                  </article>
                  <article className="stat-card">
                    <div className="stat-top">
                      Active treatment 
                      <Activity size={17}/>
                    </div>
                    <div className="stat-value">
                      {patients.filter(p=>p.status==='Active treatment').length.toString().padStart(2,'0')}
                    </div>
                    <div className="stat-foot">
                      Demo care status
                    </div>
                  </article>
                  <article className="stat-card">
                    <div className="stat-top">
                      Follow-up 
                      <CalendarDays size={17}/>
                    </div>
                    <div className="stat-value">
                      {patients.filter(p=>p.status==='Follow-up').length.toString().padStart(2,'0')}
                    </div>
                    <div className="stat-foot">
                      Demo care status
                    </div>
                  </article>
                  <article className="stat-card">
                    <div className="stat-top">
                      Under review 
                      <ClipboardList size={17}/>
                    </div>
                    <div className="stat-value">
                      {patients.filter(p=>p.status==='Under review').length.toString().padStart(2,'0')}
                    </div>
                    <div className="stat-foot">
                      Demo care status
                    </div>
                  </article>
                </div>
                <section className="panel directory-panel">
                  <div className="directory-toolbar">
                    <div>
                      <div className="panel-heading">
                        <div>
                          <h3>Patient directory</h3>
                          <p>{filteredPatients.length} of {patients.length} records</p>
                        </div>
                      </div>
                    </div>
                    <div className="filter-controls">
                      <label className="filter-select">
                        <Filter size={14}/>
                        <select value={stageFilter} onChange={e=>setStageFilter(e.target.value)}>
                          <option>All stages</option>
                          <option>Stage I</option>
                          <option>Stage II</option>
                          <option>Stage III</option>
                          <option>Stage IV</option>
                        </select>
                      </label>
                      <label className="filter-select">
                        <select value={statusFilter} onChange={e=>setStatusFilter(e.target.value)}>
                          <option>All statuses</option>
                          <option>Active treatment</option>
                          <option>Follow-up</option>
                          <option>Under review</option>
                        </select>
                      </label>
                    </div>
                  </div>
                  <div className="table-scroll">
                    <table className="patient-table">
                      <thead>
                        <tr>
                          <th>Patient</th>
                          <th>Stage</th>
                          <th>Receptor profile</th>
                          <th>Care status</th>
                          <th>Last updated</th>
                          <th></th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredPatients.map(p => (
                          <tr key={p.patientId}>
                            <td>
                              <button
                                className="patient-cell"
                                onClick={() => setSelectedPatient(p)}
                              >
                                <span className="mini-avatar">
                                  {p.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                                </span>
                                <span>
                                  <strong>{p.name}</strong>
                                  <small>{p.patientId} · {p.age} years</small>
                                </span>
                              </button>
                            </td>
                            <td>
                              <span className="stage-label">{p.stage}</span>
                            </td>
                            <td>
                              <span className="receptor-text">
                                ER {p.er === 'Positive' ? '+' : '−'} /
                                PR {p.pr === 'Positive' ? '+' : '−'} /
                                HER2 {p.her2 === 'Positive' ? '+' : '−'}
                              </span>
                            </td>
                            <td>
                              <span className={`care-status ${
                                p.status === 'Follow-up'
                                  ? 'status-follow'
                                  : p.status === 'Active treatment'
                                  ? 'status-active'
                                  : 'status-review'
                              }`}>
                                {p.status}
                              </span>
                            </td>
                            <td className="date-cell">
                              {p.updated}
                            </td>
                            <td>
                              <button
                                className="row-open"
                                onClick={() => setSelectedPatient(p)}
                                aria-label={`Open ${p.name}`}
                              >
                                <ArrowUpRight size={16}/>
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {filteredPatients.length === 0 && (
                      <div className="empty-state">
                        <Users size={25}/>
                        <strong>No matching patients</strong>
                        <span>Try changing your search or filters.</span>
                      </div>
                    )}
                  </div>
                </section>
              </>
            )}
          </> */}