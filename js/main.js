
/* ==================================================
   ON-SITE ENGINEERING
   Main JavaScript
   ================================================== */

'use strict';

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function activate(buttons, selected) {
  buttons.forEach(button => {
    const active = button === selected;

    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}


/* ==================================================
   1. MOBILE NAVIGATION
   ================================================== */

const dropdown = $('.dropdown');
const toggle = $('.dropdown-toggle');
const menu = $('#mobile-menu');

function setMenu(open) {
  dropdown.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  menu.hidden = !open;
}

toggle.addEventListener('click', () => {
  setMenu(menu.hidden);
});

document.addEventListener('click', e => {
  if (!dropdown.contains(e.target)) {
    setMenu(false);
  }
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !menu.hidden) {
    setMenu(false);
    toggle.focus();
  }
});

menu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    setMenu(false);
  });
});


/* ==================================================
   2. CONTACT FORM AND ENQUIRY PREFILL
   ================================================== */

const form = $('.contact-form');
const message = $('#message');
const success = $('#form-success');
const error = $('#form-error');
const submit = $('.contact-submit');

let previousPrefill = '';

function prefill(text) {

  if (submit.disabled) return;

  form.hidden = false;
  success.hidden = true;
  error.hidden = true;

  let existing = message.value;

  // Remove previous automatic selection while
  // preserving the visitor's own message.

  if (
    previousPrefill &&
    existing.startsWith(previousPrefill)
  ) {
    existing = existing.slice(previousPrefill.length);
  }

  previousPrefill = text + '\n\n';

  message.value = previousPrefill + existing.trim();

}


/* Contact form submission */

form.addEventListener('submit', async e => {

  e.preventDefault();

  if (submit.disabled) return;

  submit.disabled = true;
  submit.textContent = 'Sending...';
  error.hidden = true;

  try {

    const response = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: {
        Accept: 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error('Submission failed');
    }

    form.reset();

    previousPrefill = '';

    form.hidden = true;
    success.hidden = false;

    success.scrollIntoView({
      block: 'center'
    });

  } catch (err) {

    error.hidden = false;

  } finally {

    submit.disabled = false;
    submit.textContent = 'Submit Enquiry →';

  }

});


/* Return to homepage after submission */

$('.form-home-btn').addEventListener('click', () => {

  success.hidden = true;
  form.hidden = false;

});


/* ==================================================
   3. INTERACTIVE PROJECT LIFECYCLE
   ================================================== */


const stages = {

  planning: {

    label: 'Planning',

    options: [

      [
        'Construction Planning',
        'Construction methodologies, sequencing, work package planning and site readiness.'
      ],

      [
        'Quality Management Planning',
        'Quality plans, ITPs, inspection requirements and QA processes.'
      ],

      [
        'Technical Coordination',
        'Drawing reviews, technical requirements, construction interfaces and buildability coordination.'
      ],

      [
        'Communication & Stakeholder Planning',
        'Communication plans, stakeholder engagement, disruption planning and reporting processes.'
      ]

    ]

  },


  construction: {

    label: 'Construction',

    options: [

      [
        'Construction Execution & Management',
        'Work package delivery, subcontractor management, construction sequencing and progress monitoring.'
      ],

      [
        'Site Engineering & Technical Support',
        'On-site engineering, technical problem-solving, RFIs and installation coordination.'
      ],

      [
        'Quality Management & Inspections',
        'QA system administration, inspections, ITPs, NCRs and quality reporting.'
      ],

      [
        'Building Services Coordination',
        'Multidisciplinary services coordination, installation management and interface resolution.'
      ]

    ]

  },


  commissioning: {

    label: 'Commissioning',

    options: [

      [
        'Commissioning Management',
        'Commissioning programmes, progress monitoring, coordination and reporting.'
      ],

      [
        'Testing & Witnessing',
        'Functional testing coordination, consultant witnessing and verification.'
      ],

      [
        'Systems Integration',
        'Multidisciplinary system interfaces, integrated testing and fine-tuning.'
      ],

      [
        'Client & Operator Training',
        'Training coordination, stakeholder communication and completion records.'
      ]

    ]

  },


  handover: {

    label: 'Handover',

    options: [

      [
        'Defect Management',
        'Defect tracking, remedial works and consultant comment close-out.'
      ],

      [
        'Regulatory Compliance',
        'Council inspections, CPU and CCC coordination.'
      ],

      [
        'Handover Documentation',
        'O&M manuals, as-built drawings, producer statements and warranties.'
      ],

      [
        'Project Close-out',
        'Outstanding deliverables, completion tracking and client handover management.'
      ]

    ]

  }

};




/* ==================================================
   PROJECT LIFECYCLE - MULTIPLE SELECTIONS
   ================================================== */

const stageButtons = $$('.lifecycle-step');
const options = $('#requirement-options');
const description = $('#requirement-description');
const requirementsSubmit = $('#requirements-submit');

let currentStage = 'construction';


/* Store selections independently for each stage */

const selectedRequirements = {

  planning: new Set(),
  construction: new Set(),
  commissioning: new Set(),
  handover: new Set()

};


/* Create selection summary */

const selectionSummary = document.createElement('div');

selectionSummary.className = 'selection-summary';

selectionSummary.innerHTML = `
  <div class="selection-summary-header">
    <span id="selection-count"></span>
    <button type="button" id="clear-requirements">
      Clear all
    </button>
  </div>
  <div id="selected-requirements-list"></div>
`;

requirementsSubmit.before(selectionSummary);


/* Count selected requirements */

function totalSelected() {

  return Object.values(selectedRequirements)
    .reduce((total, items) => total + items.size, 0);

}


/* Update selection summary */

function updateSummary() {

  const total = totalSelected();

  $('#selection-count').textContent =
    `${total} support requirement${total === 1 ? '' : 's'} selected`;

  $('#clear-requirements').disabled = total === 0;

  requirementsSubmit.textContent = total
    ? `Discuss Your Requirements (${total}) →`
    : 'Discuss Your Requirements →';

  requirementsSubmit.classList.toggle(
    'disabled',
    total === 0
  );

  requirementsSubmit.setAttribute(
    'aria-disabled',
    String(total === 0)
  );


  /* Update selection counts for each stage */

  stageButtons.forEach(button => {

    const stage = button.dataset.stage;
    const count = selectedRequirements[stage].size;

    let counter = button.querySelector('.stage-count');

    if (!counter) {

      counter = document.createElement('span');
      counter.className = 'stage-count';

      button.appendChild(counter);

    }

    counter.textContent = count
      ? `${count} selected`
      : '';

  });


  /* Display selected requirements by stage */

  const list = $('#selected-requirements-list');

  list.replaceChildren();

  Object.entries(stages).forEach(([key, stage]) => {

    if (!selectedRequirements[key].size) return;

    const group = document.createElement('div');
    group.className = 'selected-stage-group';

    const heading = document.createElement('strong');

    heading.textContent = stage.label;

    group.appendChild(heading);

    stage.options.forEach(([name], index) => {

      if (!selectedRequirements[key].has(index)) return;

      const item = document.createElement('div');
      item.className = 'selected-requirement';

      const label = document.createElement('span');
      label.textContent = name;

      const remove = document.createElement('button');

      remove.type = 'button';
      remove.textContent = '×';

      remove.setAttribute(
        'aria-label',
        `Remove ${name}`
      );

      remove.addEventListener('click', () => {

        selectedRequirements[key].delete(index);

        selectStage(currentStage);

      });

      item.append(label, remove);

      group.appendChild(item);

    });

    list.appendChild(group);

  });

  list.hidden = total === 0;

}


/* Select or deselect a requirement */

function toggleRequirement(index, button) {

  const selected = selectedRequirements[currentStage];

  if (selected.has(index)) {

    selected.delete(index);

  } else {

    selected.add(index);

  }

  const active = selected.has(index);

  button.classList.toggle('active', active);

  button.setAttribute(
    'aria-pressed',
    String(active)
  );

  description.textContent = active
    ? stages[currentStage].options[index][1]
    : 'Select all applicable support requirements.';

  updateSummary();

}


/* Switch between project stages */

function selectStage(stage) {

  currentStage = stage;

  activate(
    stageButtons,
    stageButtons.find(
      button => button.dataset.stage === stage
    )
  );

  options.replaceChildren(

    ...stages[stage].options.map(([name], index) => {

      const button = document.createElement('button');

      const active =
        selectedRequirements[stage].has(index);

      button.type = 'button';

      button.className = 'requirement-option';

      button.textContent = name;

      button.classList.toggle('active', active);

      button.setAttribute(
        'aria-pressed',
        String(active)
      );

      button.addEventListener('click', () => {

        toggleRequirement(index, button);

      });

      return button;

    })

  );

  description.textContent =
    'Select all applicable support requirements.';

  updateSummary();

}


/* Project stage click events */

stageButtons.forEach(button => {

  button.addEventListener('click', () => {

    selectStage(button.dataset.stage);

  });

});


/* Clear all selections */

$('#clear-requirements').addEventListener('click', () => {

  Object.values(selectedRequirements).forEach(items => {

    items.clear();

  });

  selectStage(currentStage);

});


/* Populate contact form with all selections */

requirementsSubmit.addEventListener('click', e => {

  if (!totalSelected()) {

    e.preventDefault();

    return;

  }

  const groups = Object.entries(stages)

    .filter(([key]) => selectedRequirements[key].size)

    .map(([key, stage]) => {

      const items = stage.options

        .filter((_, index) =>
          selectedRequirements[key].has(index)
        )

        .map(([name]) => `- ${name}`);

      return `${stage.label}:\n${items.join('\n')}`;

    });

  prefill(groups.join('\n\n'));

});


/* Initialise project lifecycle */

selectStage(currentStage);



/* ==================================================
   4. EXPERTISE & SERVICES
   Option C - Selective Experience Metrics
   ================================================== */

const services = {

  /* Site Engineering & Supervision */

  site: {

    tasks: [

      'Site supervision and technical support',
      'Subcontractor coordination',
      'Construction sequencing',
      'Technical issue resolution'

    ],

    experience:

      'Hands-on experience across three new buildings, covering foundations, concrete, precast, façades and interior finishes.'

  },


  /* Quality Management & Inspections */

  quality: {

    tasks: [

      'Development and administration of QA systems',
      'Inspection and test plans',
      'Quality inspections and documentation',
      'Defect and non-conformance management'

    ],

    experience:

      'Experience administering construction quality systems across approximately 40 QA packages, from installation through to defect close-out.'

  },


  /* Building Services Coordination */

  services: {

    tasks: [

      'Multidisciplinary building services coordination',
      'Installation sequencing',
      'Technical interfaces and shop drawing coordination',
      'Substation works coordination'

    ],

    experience:

      'Coordination experience across seven building services disciplines: electrical, mechanical, fire, hydraulics, nurse call, security and data, including two new critical infrastructure substations.'

  },


  /* Commissioning Coordination */

  commission: {

    tasks: [

      'Commissioning planning and tracking',
      'Testing and witnessing coordination',
      'Commissioning defect close-out',
      'Systems fine-tuning support'

    ],

    experience:

      'Commissioning involvement across all seven building services disciplines, from commissioning planning through to testing, witnessing and fine-tuning.'

  },


  /* Compliance & Handover */

  handover: {

    tasks: [

      'Council inspection coordination',
      'O&M and as-built documentation',
      'CPU and CCC coordination',
      'Client handover support'

    ],

    experience:

      'Experience supporting five client handovers, eight CPU applications and three CCC applications, including regulatory inspections and compliance documentation.'

  },


  /* Live Environment Management */

  live: {

    tasks: [

      'Disruption planning and coordination',
      'Services shutdown coordination',
      'Critical activity planning',
      'Operational stakeholder coordination'

    ],

    experience:

      'Experience in operational healthcare environments, including 20+ services shutdowns and 200+ disruption notices submitted.'

  },


  /* Technical & Project Support */

  support: {

    tasks: [

      'RFI and technical submission tracking',
      'Technical documentation and document control',
      'Consultant coordination',
      'Project administration'

    ],

    experience:

      'Practical experience resolving technical queries, coordinating consultants and maintaining construction documentation across multidisciplinary project teams.'

  }

};


/* ==================================================
   5. INTERACTIVE SERVICE SELECTION
   ================================================== */

const serviceButtons = $$('.service-choice');

let selectedService = serviceButtons[0];


/* Update selected service */

function selectService(button) {

  selectedService = button;

  activate(serviceButtons, button);

  const key = button.dataset.service;
  const data = services[key];


  /* Update service heading */

  $('#service-title').textContent =
    button.querySelector('span').textContent;


  /* Update service icon */

  $('#detail-icon-use').setAttribute(
    'href',
    '#i-' + key
  );


  /* Update service capabilities */

  $('#service-tasks').replaceChildren(

    ...data.tasks.map(task => {

      const li = document.createElement('li');

      li.textContent = task;

      return li;

    })

  );


  /* Update relevant professional experience */

  $('#service-experience').textContent =
    data.experience;

}


/* Service selection click events */

serviceButtons.forEach(button => {

  button.addEventListener('click', () => {

    selectService(button);

  });

});


/* Populate contact form with selected service */

$('#service-enquiry').addEventListener('click', () => {

  prefill(
    'Support required: ' +
    selectedService.querySelector('span').textContent
  );

});


/* Initialise expertise and services section */

selectService(selectedService);


/* ==================================================
   END OF JAVASCRIPT
   ================================================== */
