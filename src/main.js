import { PROPERTIES, PROCESS_STEPS, AGENTS, KPI_CHARTS, INVESTMENT_OFFERS } from './data.js';

// State
let listings = [...PROPERTIES];
let activeCategory = 'buy';
let activeProcessIndex = 0; // First Realtor On Duty service active by default

// DOM References
const propertiesGrid = document.getElementById('properties-grid');
const propertiesHeading = document.getElementById('properties-heading');
const propertiesCount = document.getElementById('properties-count');
const filterTabs = document.querySelectorAll('.filter-tab');
const filterCountry = document.getElementById('filter-country');
const filterType = document.getElementById('filter-type');
const filterPrice = document.getElementById('filter-price');
const filterSize = document.getElementById('filter-size');
const filterBeds = document.getElementById('filter-beds');
const filterFloors = document.getElementById('filter-floors');
const filterQuery = document.getElementById('filter-query');
const moreOptionsBtn = document.getElementById('toggle-more-options');
const moreOptionsPanel = document.getElementById('more-options-panel');
const moreOptionsIcon = document.getElementById('more-options-icon');
const clearFiltersBtn = document.getElementById('clear-filters');
const showPropertiesBtn = document.getElementById('show-properties-btn');

const processTitle = document.getElementById('process-step-title');
const processDesc = document.getElementById('process-step-desc');
const processImg = document.getElementById('process-image');
const floorplanLabel = document.getElementById('floorplan-label');
const floorplanCode = document.getElementById('floorplan-code');
const processStepsList = document.querySelector('.process-steps-list');

const agentsTrack = document.getElementById('agents-track');
const agentsPrevBtn = document.getElementById('agents-prev');
const agentsNextBtn = document.getElementById('agents-next');

const kpiGrid = document.getElementById('kpi-grid');
const investmentsList = document.getElementById('investments-list');
const toastEl = document.getElementById('toast');

// Inline SVG Icons matching the crisp hairline icons in the Dribbble shot
const ICONS = {
  area: `<svg class="spec-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 5.5V2.5H5.5M10.5 2.5H13.5V5.5M13.5 10.5V13.5H10.5M5.5 13.5H2.5V10.5" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>`,
  floors: `<svg class="spec-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13V9H7V6H11V3H13.5" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>`,
  beds: `<svg class="spec-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 12V6.5M2 9.5H14V12M4.5 9.5V7.5H7.5V9.5M8.5 9.5V7.5H13.5V9.5" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>`,
  baths: `<svg class="spec-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5H13.5V10.5C13.5 12.1 12.2 13 10.5 13H5.5C3.8 13 2.5 12.1 2.5 10.5V8.5ZM4 8.5V4.5C4 3.5 4.8 3 5.5 3C6.2 3 6.8 3.5 6.8 4.2" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>`
};

let toastTimer;
function showToast(message) {
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 3200);
}

// ==========================================================================
// 1. Property Filtering & Grid Rendering
// ==========================================================================

const CATEGORY_HEADINGS = {
  buy: 'New properties',
  rent: 'Luxury rentals',
  'new-developments': 'New developments',
  commercial: 'Commercial spaces'
};

function getFilteredProperties() {
  const country = filterCountry.value;
  const type = filterType.value;
  const priceRange = filterPrice.value;
  const sizeRange = filterSize.value;
  const minBeds = filterBeds.value;
  const minFloors = filterFloors.value;
  const query = filterQuery.value.trim().toLowerCase();

  return listings.filter((item) => {
    if (item.category !== activeCategory) return false;
    if (country !== 'all' && item.country !== country) return false;
    if (type !== 'all' && item.type !== type) return false;

    if (priceRange !== 'all') {
      const [minP, maxP] = priceRange.split('-').map(Number);
      if (item.price < minP || item.price > maxP) return false;
    }

    if (sizeRange !== 'all') {
      const [minS, maxS] = sizeRange.split('-').map(Number);
      if (item.size < minS || item.size > maxS) return false;
    }

    if (minBeds !== 'all' && item.beds < Number(minBeds)) return false;
    if (minFloors !== 'all' && item.floors < Number(minFloors)) return false;

    if (
      query &&
      !item.title.toLowerCase().includes(query) &&
      !item.location.toLowerCase().includes(query)
    ) {
      return false;
    }

    return true;
  });
}

function renderProperties() {
  const filtered = getFilteredProperties();
  propertiesHeading.textContent = CATEGORY_HEADINGS[activeCategory] || 'New properties';
  propertiesCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'property' : 'properties'}`;

  if (filtered.length === 0) {
    propertiesGrid.innerHTML = `
      <div class="empty-state">
        <p>No properties match your current filter selection.</p>
        <button type="button" class="btn-outline" id="empty-reset-btn">Reset all filters</button>
      </div>
    `;
    document.getElementById('empty-reset-btn')?.addEventListener('click', resetAllFilters);
    return;
  }

  propertiesGrid.innerHTML = filtered
    .map(
      (p) => `
      <article class="property-card" data-property-id="${p.id}" tabindex="0" role="button" aria-label="View details for ${p.title}">
        <div class="property-photo-wrap">
          <img src="${p.image}" alt="${p.title} in ${p.location}" class="property-photo" />
        </div>
        <div class="property-body">
          <div class="property-head">
            <h4 class="property-title">${p.title}</h4>
            <span class="property-price">${p.priceLabel}</span>
          </div>
          <div class="property-location">${p.location}</div>
          <div class="property-specs">
            <span class="spec-item">${ICONS.area} ${p.size} m²</span>
            <span class="spec-item">${ICONS.floors} ${p.floors} ${p.floors === 1 ? 'floor' : 'floors'}</span>
            <span class="spec-item">${ICONS.beds} ${p.beds} beds</span>
            <span class="spec-item">${ICONS.baths} ${p.baths} ${p.baths === 1 ? 'bath' : 'baths'}</span>
          </div>
        </div>
      </article>
    `
    )
    .join('');

  propertiesGrid.querySelectorAll('.property-card').forEach((card) => {
    const open = () => openPropertyDialog(card.dataset.propertyId);
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
}

function resetAllFilters() {
  filterCountry.value = 'all';
  filterType.value = 'all';
  filterPrice.value = 'all';
  filterSize.value = 'all';
  filterBeds.value = 'all';
  filterFloors.value = 'all';
  filterQuery.value = '';
  renderProperties();
}

function setActiveCategory(category) {
  activeCategory = category;
  filterTabs.forEach((tab) => {
    const isMatch = tab.dataset.category === category;
    tab.classList.toggle('is-active', isMatch);
    tab.setAttribute('aria-selected', String(isMatch));
  });
  renderProperties();
}

filterTabs.forEach((tab) => {
  tab.addEventListener('click', () => setActiveCategory(tab.dataset.category));
});

[filterCountry, filterType, filterPrice, filterSize, filterBeds, filterFloors].forEach((sel) => {
  sel.addEventListener('change', renderProperties);
});
filterQuery.addEventListener('input', renderProperties);

moreOptionsBtn.addEventListener('click', () => {
  const expanded = moreOptionsPanel.hidden;
  moreOptionsPanel.hidden = !expanded;
  moreOptionsBtn.setAttribute('aria-expanded', String(expanded));
  moreOptionsIcon.textContent = expanded ? '−' : '+';
});

clearFiltersBtn.addEventListener('click', () => {
  resetAllFilters();
  showToast('Filters cleared');
});

showPropertiesBtn.addEventListener('click', () => {
  renderProperties();
  propertiesGrid.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

// Header popover category shortcuts
document.querySelectorAll('[data-nav-category]').forEach((btn) => {
  btn.addEventListener('click', () => {
    setActiveCategory(btn.dataset.navCategory);
    document.getElementById('nav-properties-menu')?.hidePopover?.();
    document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' });
  });
});

// ==========================================================================
// 2. Interactive 4-Step Process Switcher
// ==========================================================================

function renderProcessModule() {
  const step = PROCESS_STEPS[activeProcessIndex];
  processTitle.textContent = step.title;
  processDesc.textContent = step.description;
  floorplanLabel.textContent = step.floorplanLabel;
  floorplanCode.textContent = step.floorplanCode;

  if (processImg.getAttribute('src') !== step.image) {
    processImg.classList.add('is-switching');
    setTimeout(() => {
      processImg.src = step.image;
      processImg.alt = step.title;
      processImg.classList.remove('is-switching');
    }, 140);
  }

  processStepsList.innerHTML = PROCESS_STEPS.map(
    (s, idx) => `
      <button
        type="button"
        class="process-step-btn ${idx === activeProcessIndex ? 'is-active' : ''}"
        role="tab"
        aria-selected="${idx === activeProcessIndex}"
        data-step-index="${idx}"
      >
        ${s.label}
      </button>
    `
  ).join('');

  processStepsList.querySelectorAll('.process-step-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeProcessIndex = Number(btn.dataset.stepIndex);
      renderProcessModule();
    });
  });
}

// ==========================================================================
// 3. Expert Agents Carousel
// ==========================================================================

function renderAgents() {
  agentsTrack.innerHTML = AGENTS.map(
    (agent) => `
      <article class="agent-card">
        <div class="agent-photo-box">
          <img src="${agent.image}" alt="${agent.name}, ${agent.role}" class="agent-photo" />
          <div class="agent-watermark" aria-hidden="true">
            <span>REALTOR</span>
            <span>ON DUTY</span>
          </div>
        </div>
        <div class="agent-body">
          <h3 class="agent-name">${agent.name}</h3>
          <div class="agent-role">${agent.role}</div>
          <div class="agent-rating">${agent.rating}<span>/${agent.reviews} reviews</span></div>
          <div class="agent-actions">
            <button
              type="button"
              class="btn-primary agent-phone-btn"
              data-copy-phone="${agent.phoneFull}"
              data-agent-name="${agent.name}"
              title="Copy ${agent.phoneFull}"
            >
              ${agent.phoneDisplay}
            </button>
            <button
              type="button"
              class="btn-outline agent-email-btn"
              data-email-agent="${agent.name}"
              aria-label="Email ${agent.name}"
            >
              @
            </button>
          </div>
        </div>
      </article>
    `
  ).join('');

  agentsTrack.querySelectorAll('[data-copy-phone]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const phone = btn.dataset.copyPhone;
      try {
        await navigator.clipboard.writeText(phone);
      } catch {
        // Clipboard unavailable in insecure contexts; still show number in toast
      }
      showToast(`${btn.dataset.agentName}: ${phone} copied`);
    });
  });

  agentsTrack.querySelectorAll('[data-email-agent]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openConsultationDialog(`Direct message to ${btn.dataset.emailAgent}`);
    });
  });
}

agentsPrevBtn.addEventListener('click', () => {
  const step = Math.max(280, agentsTrack.clientWidth * 0.55);
  agentsTrack.scrollBy({ left: -step, behavior: 'smooth' });
});

agentsNextBtn.addEventListener('click', () => {
  const step = Math.max(280, agentsTrack.clientWidth * 0.55);
  agentsTrack.scrollBy({ left: step, behavior: 'smooth' });
});

// ==========================================================================
// 4. KPI Bar Charts & Investment Offers
// ==========================================================================

function renderKpiCharts() {
  kpiGrid.innerHTML = KPI_CHARTS.map(
    (chart) => `
      <article class="kpi-card" data-kpi-id="${chart.id}">
        <div>
          <div class="kpi-head">
            <span class="kpi-label">${chart.label}</span>
            <span class="kpi-hover-readout" data-readout="${chart.id}"></span>
          </div>
          <div class="kpi-value">${chart.value}</div>
        </div>
        <div class="kpi-bars" role="img" aria-label="${chart.label}: ${chart.value}">
          ${chart.bars
            .map(
              (bar) => `
            <div
              class="kpi-bar"
              style="height: ${bar.height}%"
              data-period="${bar.period}"
              data-display="${bar.display}"
              tabindex="0"
              aria-label="${bar.period}: ${bar.display}"
            ></div>
          `
            )
            .join('')}
        </div>
      </article>
    `
  ).join('');

  kpiGrid.querySelectorAll('.kpi-card').forEach((card) => {
    const readout = card.querySelector('.kpi-hover-readout');
    card.querySelectorAll('.kpi-bar').forEach((bar) => {
      const show = () => {
        readout.textContent = `${bar.dataset.period} · ${bar.dataset.display}`;
      };
      const hide = () => {
        readout.textContent = '';
      };
      bar.addEventListener('mouseenter', show);
      bar.addEventListener('focus', show);
      bar.addEventListener('mouseleave', hide);
      bar.addEventListener('blur', hide);
    });
  });
}

function downloadBrochure(offer) {
  const content = [
    'SYED KAMRAN — CENTURY 21 GREEN REALTY INC., BROKERAGE',
    '=====================================================',
    `Asset: ${offer.title}`,
    `Location: ${offer.location}`,
    `Specifications: ${offer.size} m² | ${offer.floors} floors | ${offer.beds} beds | ${offer.baths} baths`,
    `Minimum Entry (${offer.investLabel}): ${offer.investAmount}`,
    `Target IRR: ${offer.irr}`,
    `Projected Return: ${offer.returnAmount}`,
    '',
    offer.description,
    '',
    'Contact: syed.kamran@century21.ca | (647) 403-7979 | 204 – 10220 Derry Rd. W., Milton, ON'
  ].join('\n');

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${offer.id}-brochure.txt`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast(`Downloaded ${offer.title} brochure`);
}

function renderInvestments() {
  investmentsList.innerHTML = INVESTMENT_OFFERS.map(
    (offer) => `
      <article class="invest-row reveal-on-scroll">
        <div class="invest-photo-wrap">
          <img src="${offer.image}" alt="${offer.title}" class="invest-photo" />
        </div>
        <div class="invest-info">
          <div>
            <h4 class="invest-title">${offer.title}</h4>
            <div class="property-location">${offer.location}</div>
            <div class="property-specs">
              <span class="spec-item">${ICONS.area} ${offer.size} m²</span>
              <span class="spec-item">${ICONS.floors} ${offer.floors} ${offer.floors === 1 ? 'floor' : 'floors'}</span>
              <span class="spec-item">${ICONS.beds} ${offer.beds} beds</span>
              <span class="spec-item">${ICONS.baths} ${offer.baths} ${offer.baths === 1 ? 'bath' : 'baths'}</span>
            </div>
            <p class="invest-desc">${offer.description}</p>
          </div>
          <div class="invest-ctas">
            <button type="button" class="btn-primary" data-book-invest="${offer.id}">Book now</button>
            <button type="button" class="btn-outline" data-download-brochure="${offer.id}">
              Download brochure ↓
            </button>
          </div>
        </div>
        <div class="invest-metrics">
          <div class="metric-item">
            <strong>${offer.investAmount}</strong>
            <span>${offer.investLabel}</span>
          </div>
          <div class="metric-item">
            <strong>${offer.irr}</strong>
            <span>IRR</span>
          </div>
          <div class="metric-item">
            <strong>${offer.returnAmount}</strong>
            <span>Return</span>
          </div>
        </div>
      </article>
    `
  ).join('');

  investmentsList.querySelectorAll('[data-book-invest]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const offer = INVESTMENT_OFFERS.find((o) => o.id === btn.dataset.bookInvest);
      if (offer) {
        openConsultationDialog(`Investment reservation: ${offer.title} (${offer.investAmount})`);
      }
    });
  });

  investmentsList.querySelectorAll('[data-download-brochure]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const offer = INVESTMENT_OFFERS.find((o) => o.id === btn.dataset.downloadBrochure);
      if (offer) downloadBrochure(offer);
    });
  });
}

// ==========================================================================
// 5. Native Dialog Modals & Closedby Fallback
// ==========================================================================

function openPropertyDialog(propertyId) {
  const prop = listings.find((p) => p.id === propertyId);
  if (!prop) return;

  const dialog = document.getElementById('property-dialog');
  const body = document.getElementById('property-dialog-body');

  body.innerHTML = `
    <img src="${prop.image}" alt="${prop.title}" class="prop-modal-img" />
    <div class="prop-modal-meta">
      <div>
        <div class="property-location">${prop.location}</div>
        <h1 id="prop-dialog-title" class="modal-title" style="margin-top:4px">${prop.title}</h1>
        <div class="kpi-value" style="font-size:26px; margin: 6px 0 14px">${prop.priceLabel}</div>
        <p class="invest-desc" style="margin-top:0">${prop.description}</p>
        <div class="property-specs" style="margin-bottom:14px">
          <span class="spec-item">${ICONS.area} ${prop.size} m²</span>
          <span class="spec-item">${ICONS.floors} ${prop.floors} ${prop.floors === 1 ? 'floor' : 'floors'}</span>
          <span class="spec-item">${ICONS.beds} ${prop.beds} beds</span>
          <span class="spec-item">${ICONS.baths} ${prop.baths} ${prop.baths === 1 ? 'bath' : 'baths'}</span>
        </div>
        <div class="prop-modal-tags">
          ${prop.features.map((f) => `<span class="prop-tag">${f}</span>`).join('')}
        </div>
      </div>
      <div class="invest-ctas">
        <button type="button" class="btn-primary" id="prop-book-viewing">Book private viewing</button>
        <button type="button" class="btn-outline" id="prop-calc-mortgage">Estimate mortgage</button>
      </div>
    </div>
  `;

  document.getElementById('prop-book-viewing').addEventListener('click', () => {
    dialog.close();
    openConsultationDialog(`Private viewing: ${prop.title} (${prop.location})`);
  });

  document.getElementById('prop-calc-mortgage').addEventListener('click', () => {
    dialog.close();
    const priceInput = document.getElementById('mort-price');
    priceInput.value = Math.min(1500000, Math.max(150000, prop.price));
    updateMortgageCalculation();
    document.getElementById('mortgage-dialog').showModal();
  });

  dialog.showModal();
}

function openConsultationDialog(subject) {
  const dialog = document.getElementById('consultation-dialog');
  document.getElementById('consult-dialog-title').textContent = subject || 'Book a private call';
  document.getElementById('consult-subject').value = subject || 'General consultation';
  dialog.showModal();
}

// Generic modal openers & closers
document.querySelectorAll('[data-open-modal]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = document.getElementById(btn.dataset.openModal);
    if (!target) return;
    if (btn.dataset.modalSubject) {
      openConsultationDialog(btn.dataset.modalSubject);
      return;
    }
    target.showModal();
  });
});

document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
  btn.addEventListener('click', () => {
    btn.closest('dialog')?.close();
  });
});

document.querySelectorAll('[data-close-drawer]').forEach((el) => {
  el.addEventListener('click', () => {
    document.getElementById('mobile-nav-drawer')?.hidePopover?.();
  });
});

// Consultation Form Submit
document.getElementById('consultation-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('consult-name').value.trim();
  const subject = document.getElementById('consult-subject').value;
  e.target.reset();
  document.getElementById('consultation-dialog').close();
  showToast(`Confirmed for ${name}: ${subject}`);
});

// Mortgage Calculator Logic
const mortPrice = document.getElementById('mort-price');
const mortDown = document.getElementById('mort-down');
const mortRate = document.getElementById('mort-rate');
const mortTerm = document.getElementById('mort-term');

function updateMortgageCalculation() {
  const price = Number(mortPrice.value);
  const downPct = Number(mortDown.value);
  const rate = Number(mortRate.value);
  const years = Number(mortTerm.value);

  const downCash = Math.round(price * (downPct / 100));
  const principal = price - downCash;
  const monthlyRate = rate / 100 / 12;
  const numPayments = years * 12;

  const monthly =
    monthlyRate === 0
      ? principal / numPayments
      : (principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments))) /
        (Math.pow(1 + monthlyRate, numPayments) - 1);

  document.getElementById('mort-price-val').textContent = `$${price.toLocaleString()}`;
  document.getElementById('mort-down-val').textContent = `${downPct}%`;
  document.getElementById('mort-rate-val').textContent = `${rate.toFixed(1)}%`;
  document.getElementById('mort-monthly').textContent = `$${Math.round(monthly).toLocaleString()}/mo`;
  document.getElementById('mort-loan').textContent = `$${principal.toLocaleString()}`;
  document.getElementById('mort-down-cash').textContent = `$${downCash.toLocaleString()}`;
}

[mortPrice, mortDown, mortRate, mortTerm].forEach((el) => {
  el.addEventListener('input', updateMortgageCalculation);
});

document.getElementById('mort-apply-btn').addEventListener('click', () => {
  const monthly = document.getElementById('mort-monthly').textContent;
  document.getElementById('mortgage-dialog').close();
  openConsultationDialog(`Mortgage pre-approval (${monthly} estimate)`);
});

// Post a Property Form Submit (adds live to catalog)
document.getElementById('post-property-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const title = document.getElementById('post-title').value.trim();
  const category = document.getElementById('post-category').value;
  const location = document.getElementById('post-location').value.trim();
  const price = Number(document.getElementById('post-price').value);
  const size = Number(document.getElementById('post-size').value);
  const beds = Number(document.getElementById('post-beds').value);
  const baths = Number(document.getElementById('post-baths').value);

  const country = location.split('/')[0]?.trim() || 'USA';
  const isRent = category === 'rent';

  const newProp = {
    id: `custom-${Date.now()}`,
    category,
    title,
    price,
    priceLabel: isRent ? `$${price.toLocaleString()}/mo` : `$${price.toLocaleString()}`,
    country,
    location,
    type: 'New property',
    size,
    floors: 2,
    beds,
    baths,
    image: './images/hero-villa.jpg',
    description: `Newly listed architectural property in ${location} submitted directly via Horizon Estate.`,
    features: ['Verified Listing', 'Private Viewing', '3D Tour Ready']
  };

  listings = [newProp, ...listings];
  e.target.reset();
  document.getElementById('post-property-dialog').close();
  setActiveCategory(category);
  showToast(`Published "${title}" to ${category}`);
  document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' });
});

// Contact Section Form Submit
document.getElementById('contact-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('contact-name').value.trim();
  const service = document.getElementById('contact-service').value;
  e.target.reset();
  showToast(`Thank you ${name} — inquiry sent for ${service}`);
});

// Fallback for <dialog closedby="any"> in browsers without native support (e.g. Safari)
if (!('closedBy' in HTMLDialogElement.prototype)) {
  const outside = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => {
      pressedOutside = outside(e, dialog);
    });
    dialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && outside(e, dialog)) dialog.close();
    });
  }
}

// Fallback for CSS Scroll-Driven Animations when unsupported
if (
  !CSS.supports('(animation-timeline: view()) and (animation-range: entry)') &&
  matchMedia('(prefers-reduced-motion: no-preference)').matches
) {
  const targets = document.querySelectorAll('.reveal-on-scroll');
  targets.forEach((el) => el.classList.add('reveal-fallback-hidden'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-fallback-visible');
          entry.target.classList.remove('reveal-fallback-hidden');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  targets.forEach((el) => observer.observe(el));
}

// Initial Render
renderProperties();
renderProcessModule();
renderAgents();
renderKpiCharts();
renderInvestments();
updateMortgageCalculation();
