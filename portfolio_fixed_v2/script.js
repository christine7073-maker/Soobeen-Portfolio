/* Portfolio interactions — guarded so the same script works on index and contact pages. */
const projects = [
  {id:'caring', title:'Caring Inc.', year:'2024', subtitle: 'A self-renewing system of reciprocal exchange',
   description: `Caring Inc. reimagines the “deal” as an exchange of care, memory, and vulnerability rather than wealth or power.

Rooted in Jeong, everyday gestures of care become something that can be given, received, and circulated. Through participation, visitors exchange personally meaningful traces, creating a self-renewing cycle of emotional memory and connection.

What is traded is not an object, but an invisible energy — transforming the exhibition into a living archive of Jeong.`, materials:'Caring Inc., installation using found natural and manufactured objects, clear resin, paper, vinyl, steel, and led neon sign, 167 × 90 × 50 cm, 2024', 
    images:[
    'https://res.cloudinary.com/tlausvbd/image/upload/v1796151381/caring_main.jpg',
    'https://res.cloudinary.com/tlausvbd/image/upload/v1796151461/caring-02.jpg',
    'https://res.cloudinary.com/tlausvbd/image/upload/v1796151483/caring-03.jpg',
    'https://res.cloudinary.com/tlausvbd/image/upload/v1796152091/%E1%84%89%E1%85%A2%E1%84%8B%E1%85%AE_%E1%84%8F%E1%85%A6%E1%84%8B%E1%85%A5%E1%84%85%E1%85%B5%E1%86%BC.jpg'
   ]},

  {id:'hands', title:'Cocoon of the Essence: Weaved Hands', year:'2025', subtitle: 'Giving Form to the Unseen, Embodying Jeong through the Trace of a Hug', description:'Jeong takes physical form through the shape of a hug, preserved as an acrylic skin. Each peel holds emotional traces of intimate moments, compounded through hand touches, strokes, and gestures of care. The repeated act of delicately reinforcing these fragile skins echoes my grandmother’s mending of torn clothes, where accumulated time, labour, and gentle touch embody the caring heart of Jeong.', materials:'Cocoon of the Essence: Weaved Hands, acrylic skin, gauze, and polyvinyl acetate adhesive, dimensions variable (configuration shown: 165 × 530 × 6 cm), 2025', 
    images:['https://res.cloudinary.com/tlausvbd/image/upload/v1796151883/IMG_9766.jpg',
      'https://res.cloudinary.com/tlausvbd/image/upload/v1796158696/blue_%E1%84%8C%E1%85%A5%E1%86%BC%E1%84%86%E1%85%A7%E1%86%AB_%E1%84%83%E1%85%A5_%E1%84%86%E1%85%A5%E1%86%AB%E1%84%80%E1%85%A5.jpg',
      'https://res.cloudinary.com/tlausvbd/image/upload/v1796158719/yellow_%E1%84%8C%E1%85%A5%E1%86%BC%E1%84%86%E1%85%A7%E1%86%AB.jpg',
    'https://res.cloudinary.com/tlausvbd/image/upload/v1796155397/cocoon_blue_detail.jpg',
   'https://res.cloudinary.com/tlausvbd/image/upload/v1796151882/IMG_0605.jpg']},

     {id:'armour', title:'Armour', year:'2025', description:'As part of the Cocoon of the Essence series, this work explores the significance of the making process itself. Using foam adhesive to cast a raincoat frequently worn during the process and the shoes habitually left beside it, the artist transforms these everyday objects into sculptural forms. The work preserves traces of the gestures, routines and materials embedded in the act of making.', materials:'Armour, Foam adhesive, 160 x 51 x 31 cm, 2025', 
    images:['https://res.cloudinary.com/tlausvbd/image/upload/v1796167849/%E1%84%8B%E1%85%A1%E1%84%86%E1%85%A5_%E1%84%86%E1%85%A5%E1%84%85%E1%85%B5%E1%84%85%E1%85%A1%E1%86%BC_%E1%84%86%E1%85%A9%E1%86%B7_%E1%84%83%E1%85%B5%E1%84%90%E1%85%A6%E1%84%8B%E1%85%B5%E1%86%AF.jpg',
      'https://res.cloudinary.com/tlausvbd/image/upload/v1796158237/armor_%E1%84%83%E1%85%B5%E1%84%90%E1%85%A6%E1%84%8B%E1%85%B5%E1%86%AF.jpg',
      'https://res.cloudinary.com/tlausvbd/image/upload/v1796158453/armor.jpg',
      'https://res.cloudinary.com/tlausvbd/image/upload/v1796157897/%E1%84%83%E1%85%B5%E1%84%90%E1%85%A6%E1%84%8B%E1%85%B5%E1%86%AF_%E1%84%89%E1%85%A6%E1%84%85%E1%85%A9.jpg',
      'https://res.cloudinary.com/tlausvbd/image/upload/v1796157911/armor_%E1%84%83%E1%85%B5%E1%84%90%E1%85%A6%E1%84%8B%E1%85%B5%E1%86%AF%E1%84%80%E1%85%A1%E1%84%85%E1%85%A9.jpg'
    ]},

    {id:'Shoes', title:'Safety Shoes', year:'2025', description:'As part of the Cocoon of the Essence series, this work explores the significance of the making process itself. Using foam adhesive to cast a raincoat frequently worn during the process and the shoes habitually left beside it, the artist transforms these everyday objects into sculptural forms. The work preserves traces of the gestures, routines and materials embedded in the act of making.', materials:'Safety Shoes, Foam adhesive, 22 x 20 x 24 cm, 2025', 
    images:['https://res.cloudinary.com/tlausvbd/image/upload/v1796158062/%E1%84%89%E1%85%B5%E1%86%AB%E1%84%87%E1%85%A1%E1%86%AF.jpg',
      'https://res.cloudinary.com/tlausvbd/image/upload/v1796158790/IMG_9904.jpg'
    ]},

  {id:'cocoon', title:'Cocoon of the Essence: Hug', year:'2025', subtitle: 'Giving Form to the Unseen, Embodying Jeong through the Trace of a Hug', description:'Giving a body to the hug. Acrylic paint skins are peeled from a surface after an embrace, holding its residue and transforming an ephemeral gesture into a fragile, cocoon-like form. A hug transcends language, age, and gender, resonating with Jeong (情)—a subtle bond built through care and shared human connection. Drawing on Jung’s idea of the collective unconscious, I see Jeong as an invisible, fundamental layer connecting us. This work gives form to the intangible by capturing the afterglow of a hug as a delicate acrylic ‘peel’—holding traces of memory, touch, and emotional energy. Using my body as an imprint, I translate the invisible weight of feeling into a physical form.', materials:'Cocoon of the Essence: Hug, acrylic skin, gauze, and polyvinyl acetate adhesive, 54 × 135 × 2 cm, 2025', 
    images:['https://res.cloudinary.com/tlausvbd/image/upload/v1796155329/%E1%84%8B%E1%85%B5%E1%84%86%E1%85%B5%E1%84%8C%E1%85%B5_2026._11._15._%E1%84%8B%E1%85%A9%E1%84%92%E1%85%AE_5.50.jpg']},

  {id:'peel', title:'Heritage', year:'2024', description:'Inspired by the apple peels my father carefully prepared for me every morning, this work explores the everyday gestures through which care and affection are passed down within a family. Using the peels to form the artist\'s surname, Cha, the work preserves these fragile remnants in resin. A letter written by her father is also inscribed onto the peels using a heated tool, bringing together traces of his words and gestures of care in a lasting material form.', materials:'Materials: Foam board, LED light, steel stand · 195 × 55 × 55 cm', 
    images:['https://res.cloudinary.com/tlausvbd/image/upload/v1796156292/apple_cha_copy.png',
      'https://res.cloudinary.com/tlausvbd/image/upload/v1796156378/%E1%84%89%E1%85%A1%E1%84%80%E1%85%AA_%E1%84%80%E1%85%B3%E1%84%85%E1%85%B5%E1%86%B7%E1%84%8C%E1%85%A1_copy.jpg'
    ]},

  {id:'pangu', title:'Pangu in the Cave', year:'2024', description:'A site-specific light installation inspired by the myth of Pangu and Plato’s allegory of the cave, exploring the concept of Jeong through shared spaces and human connection. Created for a communal resting area, the installation aims to transform the space into an inviting environment where people can gather, rest and engage with one another. By bringing people together through light, the work seeks to encourage dialogue, interaction and a sense of belonging.', materials:'Pangu in the Cave, foam board, led light, and steel support, 195 × 55 × 55 cm, 2024', 
    images:['https://res.cloudinary.com/tlausvbd/image/upload/t_pangu_main/pangu_3_%E1%84%92%E1%85%A1%E1%86%B8%E1%84%8E%E1%85%A7%E1%84%8C%E1%85%B5%E1%86%AB%E1%84%80%E1%85%A5_%E1%84%8F%E1%85%B3%E1%84%80%E1%85%A6.jpg'
    ]},

  {id:'safe', title:'2007, Keep Safe', year:'2026', description:'A media collage inspired by a mother-of-pearl cabinet pattern made by the artist\'s grandfather for her. Combining the original pattern with his handwritten notes from 2007, the work builds up layers of images and text to evoke the accumulation of time, care and personal memory. Through this process, the artist translates the gestures of making and preserving into a visual form, reflecting on how affection can be carried and passed down through objects.', materials:'2007, Keep Safe, Media collage, layered digital imagery and handwritten text, 2026', 
    images:['https://res.cloudinary.com/tlausvbd/image/upload/f_auto,q_auto/2007_KeepSafe']},

  {id:'peels', title:'Peels Peels Peels Peels', year:'2024', description:'A sculptural installation that preserves the remnants of everyday acts of care. Apple peels, shrimp shells, chestnut shells and fish bones are encapsulated in resin cubes, transforming discarded organic remains into preserved objects. The work investigates how traces of care and affection, often left behind in ordinary gestures, can be collected, materialised and preserved.', materials:'Peels Peels Peels Peels, resin and organic materials, 20 × 20 × 20 cm, 2024', 
    images:['https://res.cloudinary.com/tlausvbd/image/upload/t_peelspeelspeels/IMG_0868_2.jpg', 'https://res.cloudinary.com/tlausvbd/image/upload/t_peelspeelspeels/IMG_0866_2.jpg']},

    {id:'chaos', title:'Chaos for Construction', year:'2025', subtitle: 'What Emerged When Play Became Unstable', description:'Jenga transforms cooperation into a cycle of balance, collapse, and rebuilding. Through interactive play, participants reveal how Jeong is shaped by shared experience, cultural habit, and repeated interaction. Jeong becomes not only a feeling, but a social code guiding how we connect and rebuild.', materials:'Chaos for Construction, acrylic and pencil on wood, 27 × 7.5 × 7.5 cm, 2024', 
    images:['https://res.cloudinary.com/tlausvbd/image/upload/v1796159424/%E1%84%8C%E1%85%A6%E1%86%AB%E1%84%80%E1%85%A1_%E1%84%87%E1%85%A6%E1%86%AB%E1%84%8E%E1%85%B5_%E1%84%8F%E1%85%A5%E1%86%AF%E1%84%85%E1%85%A5_%E1%84%92%E1%85%A1%E1%86%B8%E1%84%89%E1%85%A5%E1%86%BC.jpg',
      'https://res.cloudinary.com/tlausvbd/image/upload/v1796159514/%E1%84%8C%E1%85%A6%E1%86%AB%E1%84%80%E1%85%A1_%E1%84%87%E1%85%A6%E1%86%AB%E1%84%8E%E1%85%B5_still.jpg'
    ]},

  {id:'dance', title:'Let\'s Dance', year:'2024', description:'A participatory sculptural work that explores the complexity of human emotions through the structure of Jenga. Each face of the blocks features one of four different emotional dances. As participants play and rearrange the blocks, the dances become mixed and intertwined, creating an ever-changing visual composition. Like life itself, the work reflects how different emotions constantly intersect, overlap and shape our experiences.', materials:'Let\'s Dance, acrylic and pencil on wood, 27 × 7.5 × 7.5 cm, 2024', 
    images:['https://res.cloudinary.com/tlausvbd/image/upload/v1796155690/letsdance_%E1%84%86%E1%85%A9%E1%84%89%E1%85%A5%E1%84%85%E1%85%B5_%E1%84%8B%E1%85%B5%E1%84%86%E1%85%B5%E1%84%8C%E1%85%B5_copy.png',
      'https://res.cloudinary.com/tlausvbd/image/upload/v1796155679/singing_in_the_rain_copy.png',
      'https://res.cloudinary.com/tlausvbd/image/upload/v1796155697/%E1%84%8C%E1%85%A2%E1%84%8C%E1%85%B3%E1%84%83%E1%85%A2%E1%86%AB%E1%84%89%E1%85%B3_copy.png',
      'https://res.cloudinary.com/tlausvbd/image/upload/v1796155692/joker_jenga_copy.png',
      'https://res.cloudinary.com/tlausvbd/image/upload/v1796155687/%E1%84%86%E1%85%B5%E1%84%8F%E1%85%B5%E1%84%86%E1%85%B5%E1%84%82%E1%85%B5_copy.png'
    ]}

];

// Home slideshow
const slides = [...document.querySelectorAll('.hero-slide')];
if (slides.length > 1) {
  let slideIndex = 0;
  window.setInterval(() => {
    slides[slideIndex].classList.remove('is-visible');
    slideIndex = (slideIndex + 1) % slides.length;
    slides[slideIndex].classList.add('is-visible');
  }, 5000);
}


// Navigation / single-page sections
const pages = [...document.querySelectorAll('.page')];
const contactWrap = document.querySelector('.contact-wrap');
const contactTrigger = document.querySelector('.contact-trigger');
const mobileMenu = document.querySelector('.mobile-menu');
const menuToggle = document.querySelector('.menu-toggle');
const mobileContactTrigger = document.querySelector('.mobile-contact-trigger');
const mobileMenuClose = document.querySelector('.mobile-menu-close');
let contactTimer;
function closeContactPopover() {
  if (contactTimer) clearTimeout(contactTimer);
  contactWrap?.classList.remove('contact-hover');
  contactTrigger?.setAttribute('aria-expanded', 'false');
}
function revealContactPopover() {
  if (!contactWrap || !contactTrigger) return;
  if (contactTimer) clearTimeout(contactTimer);
  contactWrap.classList.add('contact-hover');
  contactTrigger.setAttribute('aria-expanded', 'true');
  contactTimer = window.setTimeout(closeContactPopover, 5000);
}
function closeMobileMenu() {
  mobileMenu?.classList.remove('open', 'contact-open');
  mobileMenu?.setAttribute('aria-hidden', 'true');
  menuToggle?.setAttribute('aria-expanded', 'false');
  mobileContactTrigger?.setAttribute('aria-expanded', 'false');
}
function closeProject() {
  const view = document.getElementById('projectView');
  if (!view) return;
  view.classList.remove('open');
  view.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
}
// Navigation / page switching
function setPage(name) {
  const target = document.getElementById(`${name}Page`);
  if (!target) return;

  pages.forEach(page => {
    page.classList.toggle('active', page === target);
  });

  document.querySelectorAll('[data-page]').forEach(link => {
    link.classList.toggle('active', link.dataset.page === name);
  });

  closeContactPopover();
  closeMobileMenu();
  closeProject();

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Navigation links
document.querySelectorAll('[data-page]').forEach(link => {
  link.addEventListener('click', event => {
    const name = link.dataset.page;

    if (!['home', 'work', 'about'].includes(name)) return;

    event.preventDefault();

    // If the target page exists here, switch directly.
    if (document.getElementById(`${name}Page`)) {
      setPage(name);
    } else {
      // If currently on contact.html, return to the requested page.
      window.location.href = `index.html#${name}`;
    }
  });
});

// Open the correct section when arriving from another page.
const initialPage = window.location.hash.replace('#', '');

if (['home', 'work', 'about'].includes(initialPage)) {
  setPage(initialPage);

  // Skip the intro animation when navigating directly to a section.
  const intro = document.querySelector('.intro');
  if (intro) {
    intro.style.display = 'none';
  }
}
// Mobile menu toggle and close
if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', () => {
    const open = !mobileMenu.classList.contains('open');
    mobileMenu.classList.toggle('open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  mobileContactTrigger?.addEventListener('click', (event) => {
  event.preventDefault();
  closeMobileMenu();
  window.location.assign('./contact.html');
});
}
mobileMenuClose?.addEventListener('click', closeMobileMenu);

// Project detail overlay
const workGrid = document.querySelector('.work-grid');
const view = document.getElementById('projectView');
if (workGrid && view) {
  const titleEl = view.querySelector('.project-title');
  const yearEl = view.querySelector('.project-year');
  const imagesEl = view.querySelector('.project-images');
  const subtitleEl = view.querySelector('.project-subtitle');
  const descEl = view.querySelector('.project-description');
  
  const materialsEl = view.querySelector('.project-materials');
  let current = 0;
  function showProject(index) {
    current = (index + projects.length) % projects.length;
    const project = projects[current];
    titleEl.textContent = project.title;
    yearEl.textContent = project.year;
    subtitleEl.textContent = project.subtitle || '';
   imagesEl.replaceChildren();

   const projectImages = project.images?.length
     ? project.images
     : project.image
       ? [project.image]
        : [];

   if (projectImages.length) {
      let currentImage = 0;

     const gallery = document.createElement('div');
     gallery.className = 'project-gallery';
  
      const image = document.createElement('img');
     image.className = 'gallery-image';

     const prevButton = document.createElement('button');
     prevButton.className = 'gallery-arrow gallery-prev';
     prevButton.innerHTML = '&#10094;';
     prevButton.setAttribute('aria-label', 'Previous image');

     const nextButton = document.createElement('button');
     nextButton.className = 'gallery-arrow gallery-next';
     nextButton.innerHTML = '&#10095;';
     nextButton.setAttribute('aria-label', 'Next image');

     const counter = document.createElement('span');
     counter.className = 'gallery-counter';

     function updateGallery() {
       image.src = projectImages[currentImage];
       image.alt = `${project.title} - Image ${currentImage + 1}`;
       counter.textContent = `${currentImage + 1} / ${projectImages.length}`;
     }

     prevButton.addEventListener('click', () => {
       currentImage = (currentImage - 1 + projectImages.length) % projectImages.length;
        updateGallery();
    });

     nextButton.addEventListener('click', () => {
       currentImage = (currentImage + 1) % projectImages.length;
       updateGallery();
     });

     gallery.append(image, prevButton, nextButton, counter);
     imagesEl.appendChild(gallery);

     updateGallery();

  } else {
    const placeholder = document.createElement('div');
    placeholder.className = `image-placeholder placeholder-${current === 3 ? 'one' : current === 4 ? 'two' : 'three'}`;
    placeholder.style.aspectRatio = '4 / 3';
    placeholder.textContent = 'Image to be added';
    imagesEl.appendChild(placeholder);
  }
  descEl.textContent = project.description;
  materialsEl.textContent = project.materials;
  view.classList.add('open');
  view.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
 }

  workGrid.addEventListener('click', event => {
    const card = event.target.closest('.work-card');
    if (!card || !workGrid.contains(card)) return;
    const index = projects.findIndex(project => project.id === card.dataset.project);
    if (index >= 0) showProject(index);
  });
  view.querySelector('.close-project')?.addEventListener('click', closeProject);
  document.getElementById('prevProject')?.addEventListener('click', () => showProject(current - 1));
  document.getElementById('nextProject')?.addEventListener('click', () => showProject(current + 1));
  view.addEventListener('click', event => { if (event.target === view) closeProject(); });
  document.addEventListener('keydown', event => {
    if (!view.classList.contains('open')) return;
    if (event.key === 'ArrowLeft') showProject(current - 1);
    if (event.key === 'ArrowRight') showProject(current + 1);
  });
}
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') { closeProject(); closeContactPopover(); closeMobileMenu(); }
});

const cursor = document.querySelector('.custom-cursor');

if (cursor) {
  document.addEventListener('mousemove', (e) => {
    cursor.style.left = `${e.clientX}px`;
    cursor.style.top = `${e.clientY}px`;
  });

  document.addEventListener('mousedown', () => {
    cursor.style.width = '6px';
    cursor.style.height = '6px';
  });

  document.addEventListener('mouseup', () => {
    cursor.style.width = '9px';
    cursor.style.height = '9px';
  });
}