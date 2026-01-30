<script>
// 1. Database Completa (43 Itens)
const players = [
    {pos:"GL", n:"Victor Robles", g:94, id:"890400003"}, {pos:"GL", n:"Gianluca Gori", g:92, id:"890400005"},
    {pos:"GL", n:"Neil Morris", g:92, id:"890400006"}, {pos:"GL", n:"Sam Alonso", g:91, id:"890400022"},
    {pos:"GL", n:"W. Poirreaux", g:88, id:"890400023"}, {pos:"GL", n:"I. Narimán", g:90, id:"890400024"},
    {pos:"ZG", n:"Marcus Jagger", g:93, id:"890400027"}, {pos:"ZG", n:"Ken Hughes", g:94, id:"890400009"},
    {pos:"ZG", n:"R. Skonderoviç", g:91, id:"890400028"}, {pos:"ZG", n:"M. Carlinhos", g:93, id:"890400007"},
    {pos:"ZG", n:"Brian de Wit", g:91, id:"890400008"}, {pos:"ZG", n:"Chipi Guzmán", g:90, id:"890400025"},
    {pos:"ZG", n:"M. Panjaitani", g:86, id:"890400031"}, {pos:"LD", n:"Adam Kamiński", g:93, id:"890400020"},
    {pos:"LD", n:"S. McHennicks", g:87, id:"890400029"}, {pos:"LE", n:"N. Ganjavi", g:92, id:"890400026"},
    {pos:"LE", n:"Kloter Zhelino", g:92, id:"890400030"}, {pos:"VL", n:"Airton Junior", g:92, id:"890400010"},
    {pos:"VL", n:"V. Bakambi", g:91, id:"890400037"}, {pos:"VL", n:"Jean Battiston", g:94, id:"890400004"},
    {pos:"VL", n:"R. Chavo Pietro", g:93, id:"890400038"}, {pos:"VL", n:"Max Mineiro", g:92, id:"890400012"},
    {pos:"VL", n:"H. Ayala", g:91, id:"890400036"}, {pos:"VL", n:"Ko Sun-hyuk", g:91, id:"890400013"},
    {pos:"MO", n:"Angel Medina", g:93, id:"890400011"}, {pos:"MO", n:"Uwe Zieler", g:93, id:"890400019"},
    {pos:"MO", n:"Sam Häyhäänen", g:91, id:"890400035"}, {pos:"MO", n:"J. L. González", g:89, id:"890400034"},
    {pos:"MO", n:"Raj Ramunajan", g:88, id:"890400033"}, {pos:"PE", n:"George Willems", g:92, id:"890400021"},
    {pos:"PE", n:"Rivazildo", g:94, id:"890400001"}, {pos:"PE", n:"Saladin", g:89, id:"890400032"},
    {pos:"PD", n:"Lázaro", g:92, id:"890400042"}, {pos:"PD", n:"Diego Cardenas", g:92, id:"890400017"},
    {pos:"PD", n:"Nkembi", g:92, id:"890400041"}, {pos:"PD", n:"Zuca Tigrão", g:94, id:"890400015"},
    {pos:"PD", n:"Andrea Crimi", g:92, id:"890400018"}, {pos:"AT", n:"Zé Rato", g:96, id:"634800001"},
    {pos:"AT", n:"Julian Barreto", g:93, id:"890400016"}, {pos:"AT", n:"Yuri Çalişkan", g:93, id:"890400040"},
    {pos:"AT", n:"Paco Yupanqui", g:87, id:"890400043"}, {pos:"AT", n:"Xao Shuan", g:88, id:"890400039"},
    {pos:"ZG", n:"T. Gislason", g:90, id:"890400044"}
];

// 2. Navegação e UI
document.querySelectorAll('.nav-item').forEach(btn => {
    btn.onclick = () => {
        document.querySelectorAll('.nav-item, .page').forEach(el => el.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(btn.dataset.page).classList.add('active');
    };
});

document.getElementById('menuBtn').onclick = () => document.getElementById('sidebar').classList.toggle('collapsed');

// 3. Renderizar Tabela
const renderTable = (data) => {
    const body = document.getElementById('playerTableBody');
    body.innerHTML = data.map(p => `
        <tr>
            <td><span style="color:var(--s);font-weight:800">${p.pos}</span></td>
            <td><b>${p.n}</b></td>
            <td style="color:var(--p)">${p.g}</td>
            <td style="font-family:monospace">${p.id}</td>
            <td><button class="copy-btn" onclick="copyId('${p.id}')">Copiars</button></td>
        </tr>
    `).join('');
};

const copyId = (id) => {
    navigator.clipboard.writeText(id);
    const nt = document.getElementById('notification');
    nt.style.display = 'block';
    setTimeout(() => nt.style.display='none', 2000);
};

// 4. Busca
document.getElementById('dbSearch').oninput = (e) => {
    const val = e.target.value.toLowerCase();
    renderTable(players.filter(p => p.n.toLowerCase().includes(val) || p.id.includes(val)));
};

// 5. Conversor 120x120
const dropArea = document.getElementById('dropArea');
const fInput = document.getElementById('fileInput');

dropArea.onclick = () => fInput.click();

fInput.onchange = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
            const cvs = document.getElementById('hiddenCanvas');
            const ctx = cvs.getContext('2d');
            ctx.clearRect(0,0,120,120);
            ctx.drawImage(img, 0, 0, 120, 120);
            cvs.toBlob(blob => {
                const link = document.createElement('a');
                link.href = URL.createObjectURL(blob);
                link.download = `face_120x120.webp`;
                link.click();
            }, 'image/webp');
        };
        img.src = event.target.result;
    };
    reader.readAsDataURL(file);
};

// 6. Canvas Background
const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');
let pts = [];
function initC(){
    canvas.width = window.innerWidth; canvas.height = window.innerHeight;
    pts = Array.from({length:50}, () => ({x:Math.random()*canvas.width, y:Math.random()*canvas.height, s:Math.random()*2, vx:Math.random()*0.5-0.25, vy:Math.random()*0.5-0.25}));
}
function animC(){
    ctx.clearRect(0,0,canvas.width, canvas.height);
    ctx.fillStyle = "rgba(0,255,163,0.3)";
    pts.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if(p.x<0 || p.x>canvas.width) p.vx*=-1;
        if(p.y<0 || p.y>canvas.height) p.vy*=-1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, Math.PI*2); ctx.fill();
    });
    requestAnimationFrame(animC);
}
initC(); animC(); renderTable(players);
</script>
