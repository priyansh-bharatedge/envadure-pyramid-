/* ==========================================================================
   PYRAMID WATERPROOFING SERVICES & ENVADURE™
   Project Showcase Filtering, Search & Grid Rendering
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initProjectsGrid();
});

function initProjectsGrid() {
  const grid = document.getElementById('projectsGrid');
  const getProjectsData = () => {
    if (typeof ContentStore !== 'undefined') return ContentStore.getProjects();
    if (typeof PROJECTS_DATA !== 'undefined') return PROJECTS_DATA;
    return [];
  };

  const allProjects = getProjectsData();
  if (!grid || !allProjects.length) return;

  const filterButtons = document.querySelectorAll('.filter-btn');
  const searchInput = document.getElementById('projectSearchInput');
  const countDisplay = document.getElementById('projectCountDisplay');

  let activeFilter = 'all';
  let searchQuery = '';

  function render() {
    const currentProjects = getProjectsData();
    const filtered = currentProjects.filter(p => {
      const matchesFilter = activeFilter === 'all' || p.category === activeFilter;
      const matchesSearch = !searchQuery || 
        (p.name && p.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (p.city && p.city.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (p.scope && p.scope.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (p.categoryLabel && p.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesFilter && matchesSearch;
    });

    if (countDisplay) {
      countDisplay.textContent = `Showing ${filtered.length} of ${currentProjects.length} Landmark Projects`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1rem; color: var(--text-muted);">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin: 0 auto 1rem; opacity: 0.5;">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <h4 style="color: var(--text-primary); margin-bottom: 0.5rem;">No projects matched your criteria</h4>
          <p>Try refining your search keyword or selecting a different category filter.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(p => `
      <div class="project-card">
        <div class="project-img-frame">
          <img src="${p.img}" alt="${p.name}" loading="lazy">
          <div class="project-img-overlay"></div>
          <span class="project-city-tag">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            <span>${p.city}</span>
          </span>
        </div>
        <div class="project-content">
          <div class="project-category-kicker">${p.categoryLabel}</div>
          <h3 class="project-title">${p.name}</h3>
        </div>
      </div>
    `).join('');
  }

  // Filter click handlers
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.getAttribute('data-filter');
      render();
    });
  });

  // Search input handler
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim();
      render();
    });
  }

  // Initial render
  render();
}
