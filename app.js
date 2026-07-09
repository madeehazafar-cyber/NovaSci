window.addEventListener('load',()=>setTimeout(()=>document.getElementById('splash')?.remove(),3100));
const roles=[
{title:'Article Writers',type:'Content',icon:'✍',desc:'Write clear, exciting science articles students actually want to read.',tasks:['Explain science topics in simple language','Draft short and long articles','Fact-check sources before publishing']},
{title:'Quiz Creators',type:'Learning',icon:'?',desc:'Create fun quizzes that help students test what they learned.',tasks:['Write multiple-choice questions','Create answer explanations','Build topic-based quiz sets']},
{title:'Science Researchers',type:'Research',icon:'🔬',desc:'Find accurate science ideas, facts, studies, and opportunities for content.',tasks:['Research topics and sources','Summarize complex ideas','Support writers and quiz creators']},
{title:'Video & Reel Creators',type:'Media',icon:'▶',desc:'Make short-form science videos, including lip-sync trends and educational reels.',tasks:['Create TikTok/Reels concepts','Record lip-sync or voiceover videos','Turn science ideas into quick hooks']},
{title:'Graphic Designers',type:'Design',icon:'◆',desc:'Design posts, carousels, thumbnails, diagrams, and brand visuals.',tasks:['Make social graphics','Design science diagrams','Keep visuals aligned with NovaSci branding']},
{title:'Social Media Managers',type:'Media',icon:'#',desc:'Plan posts, captions, hashtags, comments, and community engagement.',tasks:['Schedule posts','Write captions','Reply to comments and track engagement']},
{title:'Website Helpers',type:'Tech',icon:'⌘',desc:'Help improve the NovaSci website experience, pages, and content flow.',tasks:['Test website pages','Suggest improvements','Help organize content and UI sections']},
{title:'Outreach Team',type:'Community',icon:'↗',desc:'Reach students, clubs, schools, and creators who may want to collaborate.',tasks:['Message potential collaborators','Share application links','Help build partnerships']},
{title:'Student Ambassadors',type:'Community',icon:'★',desc:'Represent NovaSci in your school or online community.',tasks:['Promote NovaSci','Invite students to join','Share feedback from your community']}
];
const faqs=[['Do I need experience?','No. NovaSci is open to students with curiosity, creativity, and consistency.'],['Is this paid?','This is a student-led founding team opportunity. You can build experience, portfolio work, leadership, and certificates.'],['Can I apply for more than one role?','Yes. Pick your main role in the form, then mention other interests in your skills section.'],['How much time does it take?','Start small. Consistent weekly contribution matters more than doing everything.']];
const grid=document.getElementById('rolesGrid'),filters=document.getElementById('filters'),search=document.getElementById('search'),roleSelect=document.getElementById('roleSelect'),dialog=document.getElementById('roleDialog'),toast=document.getElementById('toast');
let active='All',currentRole=null;
const types=['All',...new Set(roles.map(r=>r.type))];
function showToast(msg){toast.textContent=msg;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2200)}
function renderFilters(){filters.innerHTML=types.map(t=>`<button class="filter ${t===active?'active':''}" data-filter="${t}">${t}</button>`).join('')}
function renderRoles(){const q=search.value.toLowerCase();const list=roles.filter(r=>(active==='All'||r.type===active)&&[r.title,r.type,r.desc,...r.tasks].join(' ').toLowerCase().includes(q));grid.innerHTML=list.map((r,i)=>`<article class="role-card"><div class="role-top"><div class="role-icon">${r.icon}</div><span class="badge">${r.type}</span></div><h3>${r.title}</h3><p>${r.desc}</p><div class="card-actions"><button class="primary" data-apply="${i}">Apply</button><button class="ghost" data-detail="${i}">Details</button></div></article>`).join('')||'<p>No roles found. Try another search.</p>'}
function fillRoleSelect(){roleSelect.innerHTML=roles.map(r=>`<option>${r.title}</option>`).join('')}
function openRole(index){currentRole=roles[index];document.getElementById('modalType').textContent=currentRole.type;document.getElementById('modalTitle').textContent=currentRole.title;document.getElementById('modalDesc').textContent=currentRole.desc;document.getElementById('modalTasks').innerHTML=currentRole.tasks.map(t=>`<li>${t}</li>`).join('');dialog.showModal()}
function go(route){document.querySelectorAll('.nav-link').forEach(b=>b.classList.toggle('active',b.dataset.route===route));['apply','team','faq'].forEach(id=>document.getElementById(id).classList.toggle('hidden-section',id!==route));if(route==='home'){['apply','team','faq'].forEach(id=>document.getElementById(id).classList.add('hidden-section'));window.scrollTo({top:0,behavior:'smooth'})}else document.getElementById(route).scrollIntoView({behavior:'smooth',block:'start'})}
function renderFaq(){document.getElementById('faqList').innerHTML=faqs.map(([q,a])=>`<div class="faq-item"><button class="faq-question">${q}<span>+</span></button><div class="faq-answer">${a}</div></div>`).join('')}
renderFilters();renderRoles();fillRoleSelect();renderFaq();
filters.addEventListener('click',e=>{if(!e.target.matches('.filter'))return;active=e.target.dataset.filter;renderFilters();renderRoles()});
search.addEventListener('input',renderRoles);
grid.addEventListener('click',e=>{const detail=e.target.dataset.detail,apply=e.target.dataset.apply;if(detail!==undefined)openRole(detail);if(apply!==undefined){roleSelect.value=roles[apply].title;go('apply')}});
document.body.addEventListener('click',e=>{const route=e.target.dataset.route;if(route)go(route)});
document.getElementById('closeDialog').onclick=()=>dialog.close();
document.getElementById('modalApply').onclick=()=>{if(currentRole)roleSelect.value=currentRole.title;dialog.close();go('apply')};
document.getElementById('modalShare').onclick=async()=>{await navigator.clipboard.writeText(`NovaSci role: ${currentRole.title}`);showToast('Role copied')};
document.getElementById('copyInvite').onclick=async()=>{await navigator.clipboard.writeText(location.href);showToast('Invite link copied')};
document.getElementById('clearForm').onclick=()=>document.getElementById('applyForm').reset();
document.getElementById('applyForm').addEventListener('submit',e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.target).entries());localStorage.setItem('novasciApplication',JSON.stringify({...data,date:new Date().toLocaleString()}));const card=document.getElementById('submissionCard');card.hidden=false;card.innerHTML=`<strong>Application saved!</strong><br>${data.name}, you applied for <strong>${data.role}</strong>. Send your real application link in your bio/DM flow when ready.`;showToast('Application submitted')});
document.getElementById('faqList').addEventListener('click',e=>{const btn=e.target.closest('.faq-question');if(!btn)return;btn.parentElement.classList.toggle('open')});
const saved=localStorage.getItem('novasciApplication');if(saved){const data=JSON.parse(saved);const card=document.getElementById('submissionCard');card.hidden=false;card.innerHTML=`<strong>Saved draft/application:</strong><br>${data.name} · ${data.role} · ${data.date||''}`}

