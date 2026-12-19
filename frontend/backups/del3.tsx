{/* <>
            <div className="page-heading">
              <div>
                <div className="eyebrow">
                  ONCOLOGY WORKSPACE / BREAST CANCER
                </div>
                <h1>Patient overview</h1>
                <p>Review patient information, longitudinal changes and research-model outputs.</p>
              </div>
              <div className="heading-actions">
                <button className="button secondary">
                  <CalendarDays size={16}/> 
                  Last 6 months 
                  <ChevronDown size={14}/>
                </button>
                <button className="button primary" onClick={()=>{
                  setActive('Patients');
                  setShowAdd(true)
                }}>
                  <Plus size={17}/> 
                  Add patient
                </button>
              </div>
            </div>
            <div className="demo-banner">
              <ShieldCheck size={17}/>
              <span>
                <strong>
                  Prototype with synthetic data.
                </strong> 
                No real patient information or clinically validated predictions are shown.
              </span>
            </div>
            <section className="patient-strip">
              <div className="patient-main">
                <div className="patient-avatar">P1</div>
                  <div>
                    <div className="patient-name">Patient P-001 
                      <span className="status-pill">Demo profile</span>
                    </div>
                    <div className="patient-meta">52 years · Female · Breast cancer · Updated 09 Dec 2026
                    </div>
                  </div>
                </div>
                <div className="patient-facts">
                  <div>
                    <span>Clinical stage</span>
                    <strong>Stage II</strong>
                  </div>
                  <div>
                    <span>Receptor profile</span>
                    <strong>ER+ / PR+ / HER2−</strong>
                  </div>
                <div>
                  <span>Care status</span>
                  <strong className="green-text">Follow-up</strong>
                </div>
              </div>
              <button className="text-link" onClick={()=>setActive('Patients')}>
                View patients     
                <ChevronRight size={15}/>
              </button>
            </section>
            <div className="section-title">
              <div>
                <h2>Clinical snapshot</h2>
                <p>Key information from the current patient record</p>
              </div>
              <button className="subtle-link" onClick={()=>setActive('Patients')}>
                View directory
                <ChevronRight size={15}/>
              </button>
            </div>
            <div className="stats-grid">
              <article className="stat-card">
                <div className="stat-top">
                  <span>Patients in demo directory</span>
                  <Users size={17}/>
                </div>
                <div className="stat-value">
                  {patients.length.toString().padStart(2,'0')}
                </div>
                <div className="stat-foot">Synthetic profiles</div>
              </article>
              <article className="stat-card">
                <div className="stat-top">
                  <span>Clinical documents</span>
                  <FileText size={17}/>
                </div>
                <div className="stat-value">08</div>
                <div className="stat-foot">Illustrative sample count</div>
              </article>
              <article className="stat-card">
                <div className="stat-top">
                  <span>Biomarkers recorded</span>
                  <Dna size={17}/>
                </div>
                <div className="stat-value">03</div>
                <div className="stat-foot">ER, PR and HER2</div>
              </article>
              <article className="stat-card">
                <div className="stat-top">
                  <span>Twin updates</span>
                  <HeartPulse size={17}/>
                </div>
                <div className="stat-value">04</div>
                <div className="stat-foot">Illustrative timeline events</div>
              </article>
            </div>
            <div className="dashboard-grid">
              <article className="panel trend-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Longitudinal observations</h3>
                    <p>Illustrative trend · not a real clinical measurement</p>
                  </div>
                  <button className="more-button">•••</button>
                </div>
                <div className="chart-legend">
                  <span className="legend-dot"/>
                  <span>Example clinical measurement</span>
                </div>
                <div className="chart-wrap">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={trendData} margin={{top:10,right:8,left:-22,bottom:0}}>
                      <defs>
                        <linearGradient id="fillTrend" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#75caff" stopOpacity={.22}/>
                          <stop offset="100%" stopColor="#65d9cc" stopOpacity={.01}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid stroke="rgba(151,184,193,.13)" vertical={false}/>
                      <XAxis 
                        dataKey="month" 
                        tickLine={false} 
                        axisLine={false} 
                        tick={{fill:'#78939e',fontSize:11}}
                      />
                      <YAxis 
                        tickLine={false} 
                        axisLine={false} 
                        tick={{fill:'#78939e',fontSize:11}}
                      />
                      <Tooltip 
                        contentStyle={{background:'#142635',border:'rgba(117,202,255,.25)',borderRadius:10,
                        color:'#e7f0f3',
                        fontSize:11}}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="marker" 
                        stroke="#75caff" 
                        strokeWidth={2.5} 
                        fill="url(#fillTrend)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </article>
              <article className="panel">
                <div className="panel-heading">
                  <div>
                    <h3>AI prediction workspace</h3>
                    <p>Model outputs after validation and integration</p>
                  </div>
                  <span className="tag muted">Not connected</span>
                </div>
                <div className="prediction-empty">
                  <div className="brain-icon">
                    <FlaskConical size={22}/>
                  </div>
                  <div>
                    <strong>No validated prediction available</strong>
                    <p>Connect a trained model and approved input schema to display a research prediction.</p>
                  </div>
                </div>
                <div className="prediction-note">
                  <ShieldCheck size={15}/> Research outputs are not clinical recommendations.
                </div>
              </article>
            </div>
          </> */}