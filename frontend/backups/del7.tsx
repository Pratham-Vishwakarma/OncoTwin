{/* <div className="stats-grid patient-stats">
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
                                <select value={stageFilter} onChange={e=>onStageFilterChange(e.target.value)}>
                                    <option>All stages</option>
                                    <option>Stage I</option>
                                    <option>Stage II</option>
                                    <option>Stage III</option>
                                    <option>Stage IV</option>
                                </select>
                            </label>
                            <label className="filter-select">
                                <select value={statusFilter} onChange={e=>onStatusFilterChange(e.target.value)}>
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
                                    onClick={() => onSelectPatient(p)}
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
                                    onClick={() => onSelectPatient(p)}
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
                </section> */}