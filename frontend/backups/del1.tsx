{/* <main className="app-shell">
      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark">
            <HeartPulse size={21}/>
          </div>
          <div>
            <strong>OncoTwin</strong>
            <span>CLINICAL INTELLIGENCE</span>
          </div>
          <button className="mobile-close" onClick={()=>setMenuOpen(false)} aria-label="Close menu"><X size={18}/>
          </button>
        </div>
        <div className="workspace-label">WORKSPACE</div>
        <div className="nav-list">{navItems.map(({label,icon:Icon})=><button key={label} className={`nav-item ${active===label?'active':''}`} onClick={()=>selectNav(label)}><Icon size={18}/><span>{label}</span>{label==='AI Predictions'&&<span className="nav-dot"/>}</button>)}</div>
        <div className="sidebar-bottom"><div className="workspace-label">PREFERENCES</div><button className="nav-item"><Settings size={18}/><span>Settings</span></button><button className="nav-item"><CircleHelp size={18}/><span>Help & support</span></button><div className="user-card"><div className="avatar">DR</div><div><strong>Dr. Demo User</strong><span>Oncology workspace</span></div><ChevronDown size={15}/></div></div>
      </aside>
      <section className="main-area">
        <header className="topbar">
          <button className="mobile-menu" onClick={()=>setMenuOpen(true)} aria-label="Open menu"><Menu size={20}/></button>
          <div className="breadcrumb">Workspace <ChevronRight size={14}/><strong>{selectedPatient ? selectedPatient.name : active}</strong></div>
          <div className="top-actions"><div className="search-box"><Search size={16}/><input value={query} onChange={e=>{setQuery(e.target.value);if(active!=='Patients')setActive('Patients')}} placeholder="Search patients..."/></div><button className="icon-button" aria-label="Notifications"><Bell size={18}/><i/></button><div className="top-avatar">DR</div></div>
        </header>
      </section> */}