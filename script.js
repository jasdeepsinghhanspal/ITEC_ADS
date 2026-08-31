const courses=[
['💻','Full Stack Development','Frontend to backend web development.'],
['📊','Data Analytics','Turn data into useful insights.'],
['🎨','Graphics Design','Professional visual and digital design.'],
['📣','Digital Marketing','SEO, social media, ads and growth.'],
['🤖','AI / UI / UX','AI concepts and user-focused design.'],
['☁️','Cloud Computing','Cloud fundamentals and deployment.'],
['⚙️','DevOps','CI/CD, automation and containers.'],
['🌐','Networking','Networks and infrastructure fundamentals.'],
['☕','Spring Boot','Java applications and REST APIs.'],
['🔧','Hibernate','ORM and database integration.'],
['📱','Android Development','Build Android mobile applications.'],
['🟢','Kotlin','Modern application development with Kotlin.'],
['🦋','Flutter','Cross-platform mobile applications.'],
['⚛️','React Native','Mobile apps using React Native.'],
['🛡️','Ethical Hacking','Cybersecurity concepts and safe practices.'],
['🐧','Linux','Linux commands and system concepts.'],
['📐','AutoCAD','2D and 3D technical drafting.'],
['🏗️','3ds Max','3D models, scenes and visual design.'],
['🎬','Video Editing','Editing and professional content workflows.'],
['🧠','Personality Development','Communication and interview confidence.']
];
const grid=document.getElementById('coursesGrid');
courses.forEach(c=>{
 const el=document.createElement('article'); el.className='course';
 el.innerHTML=`<div class="icon">${c[0]}</div><h3>${c[1]}</h3><p>${c[2]}</p><span class="arrow">→</span>`;
 el.onclick=()=>openCourseModal(c);
 grid.appendChild(el);
});
document.getElementById('year').textContent=new Date().getFullYear();
document.getElementById('menu').onclick=()=>{const n=document.getElementById('nav');n.style.display=n.style.display==='flex'?'none':'flex';n.style.position='absolute';n.style.top='76px';n.style.left='0';n.style.right='0';n.style.padding='20px';n.style.background='#fff';n.style.flexDirection='column';n.style.boxShadow='0 15px 30px #102a5c18'};

const courseModal=document.getElementById('courseModal'),modalIcon=document.getElementById('modalIcon'),modalTitle=document.getElementById('modalTitle'),modalDescription=document.getElementById('modalDescription'),modalFocus=document.getElementById('modalFocus');
const courseFocus={"Full Stack Development":"Frontend + backend web development","Data Analytics":"Data analysis and business insights","Graphics Design":"Creative design and visual communication","Digital Marketing":"SEO, social media and online growth","AI / UI / UX":"AI concepts and user-centered design","Cloud Computing":"Cloud fundamentals and deployment","DevOps":"CI/CD, automation and containers","Networking":"Networks and infrastructure","Spring Boot":"Java backend and REST APIs","Hibernate":"Java ORM and database integration","Android Development":"Android application development","Kotlin":"Modern Kotlin application development","Flutter":"Cross-platform mobile development","React Native":"Cross-platform React mobile apps","Ethical Hacking":"Cybersecurity concepts and safe practices","Linux":"Linux administration and commands","AutoCAD":"2D and 3D technical drafting","3ds Max":"3D modeling, scenes and visualization","Video Editing":"Professional video content workflows","Personality Development":"Communication and interview confidence"};
function openCourseModal(c){modalIcon.textContent=c[0];modalTitle.textContent=c[1];modalDescription.textContent=c[2];modalFocus.textContent=courseFocus[c[1]]||'Practical career skills';courseModal.classList.add('open');courseModal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'}
function closeCourseModal(){courseModal.classList.remove('open');courseModal.setAttribute('aria-hidden','true');document.body.style.overflow=''}
document.querySelectorAll('[data-close-modal]').forEach(el=>el.addEventListener('click',closeCourseModal));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&courseModal.classList.contains('open'))closeCourseModal()});
