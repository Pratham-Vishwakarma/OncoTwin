{/* <div className="profile-layout">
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
            </div> */}