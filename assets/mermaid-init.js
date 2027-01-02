const lib = document.currentScript.dataset.lib;
const blocks = [...document.querySelectorAll('.diagram')].map((figure) => ({ figure, code: figure.textContent.trim() }));
let loading;
const load = () => (loading ??= new Promise((resolve, reject) => {
const s = document.createElement('script');
s.src = lib;
s.onload = resolve;
s.onerror = reject;
document.head.append(s);
}));
function color(name) {
const probe = document.createElement('i');
probe.style.color = `var(${name})`;
document.body.append(probe);
const value = getComputedStyle(probe).color;
probe.remove();
const c = document.createElement('canvas').getContext('2d');
c.fillStyle = value;
c.fillRect(0, 0, 1, 1);
return `#${[...c.getImageData(0, 0, 1, 1).data].slice(0, 3).map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}
let run = 0;
async function draw() {
const id = ++run;
try { await load(); } catch { return; }
const [paper, well, ink, line, accent] = ['--soft', '--quote', '--h', '--t2', '--mark'].map(color);
mermaid.initialize({
startOnLoad: false, theme: 'base', fontFamily: getComputedStyle(document.body).fontFamily,
themeVariables: {
background: well, primaryColor: paper, primaryTextColor: ink, primaryBorderColor: line, secondaryColor: well, tertiaryColor: well,
lineColor: line, textColor: ink, noteBkgColor: well, noteTextColor: ink, noteBorderColor: line, edgeLabelBackground: well,
actorBkg: paper, actorTextColor: ink, actorBorder: line, signalColor: line, signalTextColor: ink, labelBoxBkgColor: paper, labelTextColor: ink, loopTextColor: ink,
sectionBkgColor: paper, altSectionBkgColor: well, sectionBkgColor2: paper, gridColor: line, taskBkgColor: line, taskBorderColor: line, taskTextColor: paper, taskTextLightColor: paper,
taskTextOutsideColor: ink, taskTextDarkColor: ink, activeTaskBkgColor: accent, activeTaskBorderColor: accent, doneTaskBkgColor: line, doneTaskBorderColor: line, critBkgColor: line, critBorderColor: accent, titleColor: ink,
},
});
for (const [i, { figure, code }] of blocks.entries()) {
try {
const { svg } = await mermaid.render(`diagram-${id}-${i}`, code);
if (id !== run) return;
figure.innerHTML = svg;
} catch (e) { console.warn('mermaid', e); }
}
}
const seen = new IntersectionObserver((entries) => {
if (!entries.some((e) => e.isIntersecting)) return;
seen.disconnect();
draw();
document.addEventListener('themechange', draw);
}, { rootMargin: '600px' });
for (const { figure } of blocks) seen.observe(figure);
