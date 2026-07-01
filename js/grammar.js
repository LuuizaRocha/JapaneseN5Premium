window.GrammarPage = {
  render({containerId='grammar-root'}){
    const container = document.getElementById(containerId);
    if(!container) return;
    const data = window.GRAMMAR || [];
    container.innerHTML = `
      <div class="stagger">
        ${data.map(g => `
          <div class="grammar-item">
            <div class="grammar-header">
              <div>
                <div class="grammar-structure jp">${g.structure}</div>
                <div style="color:var(--text-secondary);font-size:0.9rem">${g.name}</div>
              </div>
              <span class="badge badge-primary">${g.level}</span>
            </div>
            <p style="color:var(--text-secondary);margin:8px 0">${g.explanation}</p>
            ${g.examples.map(e => `
              <div class="grammar-example">
                <div class="grammar-example-jp jp">${e.jp} <span style="color:var(--text-muted);font-size:0.85rem">(${e.kana})</span></div>
                <div class="grammar-example-pt">${e.pt}</div>
              </div>`).join('')}
            ${g.notes ? `<div style="margin-top:12px;font-size:0.85rem;color:var(--text-muted)"><strong>Nota:</strong> ${g.notes}</div>`:''}
          </div>`).join('')}
      </div>
    `;
  }
};
