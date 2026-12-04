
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



/* Project lifecycle elements */

const stageButtons = $$('.lifecycle-step');
const options = $('#requirement-options');

let currentStage = 'construction';
let currentRequirement = 0;


/* Update selected requirement */

function selectRequirement(index) {

  currentRequirement = index;

  const buttons = [...options.children];

  activate(buttons, buttons[index]);

  $('#requirement-description').textContent =
    stages[currentStage].options[index][1];

}


/* Update selected project stage */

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

      button.type = 'button';
      button.className = 'requirement-option';
      button.textContent = name;

      button.addEventListener('click', () => {
        selectRequirement(index);
      });

      return button;

    })

  );

  selectRequirement(0);

}


/* Project stage click events */

stageButtons.forEach(button => {

  button.addEventListener('click', () => {
    selectStage(button.dataset.stage);
  });

});


/* Populate contact form with selected requirements */

$('#requirements-submit').addEventListener('click', () => {

  prefill(
    `Project stage: ${stages[currentStage].label}\n` +
    `Support required: ${stages[currentStage].options[currentRequirement][0]}`
  );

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

      'Administration of existing QA systems',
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

      'Coordination experience across seven building services disciplines: electrical, mechanical, fire, hydraulics, nurse call, security and data, including two new substations and one upgrade.'

  },


  /* Commissioning Coordination */

  commission: {

    tasks: [

      'Commissioning planning and tracking',
      'Testing and witnessing coordination',
      'Systems fine-tuning support',
      'Commissioning defect close-out'

    ],

    experience:

      'Commissioning involvement across all seven building services disciplines, from commissioning planning through to testing, witnessing and fine-tuning.'

  },


  /* Compliance & Handover */

  handover: {

    tasks: [

      'CPU and CCC coordination',
      'Council inspection coordination',
      'O&M and as-built documentation',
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
