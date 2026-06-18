const bttn = document.querySelectorAll('#btn, #btm, #btl, #btk, #btj, #bti, #bth, #btg, #bte');
let vdx = true;
let cnt = 0;
const cmbVctr = [
    ['#btn', '#btm', '#btl'], 
    ['#btk', '#btj', '#bti'], 
    ['#bth', '#btg', '#bte'], 
    ['#btn', '#btk', '#bth'], 
    ['#btm', '#btj', '#btg'], 
    ['#btl', '#bti', '#bte'], 
    ['#btn', '#btj', '#bte'], 
    ['#btl', '#btj', '#bth']  
];
function blkBrd() {
    bttn.forEach(botao => {
        botao.disabled = true;
    });
}
function vrfVctr() {
    for(let cmb of cmbVctr){
        const p1 = document.querySelector(cmb[0]);
        const p2 = document.querySelector(cmb[1]);
        const p3 = document.querySelector(cmb[2]);

        if (p1.classList.contains('xmrk') && p2.classList.contains('xmrk') && p3.classList.contains('xmrk')) {
            alert("O Jogador vermelho venceu!, e o azul burro perdeu");
            blkBrd();
            return true;
        }
        if (p1.classList.contains('omrk') && p2.classList.contains('omrk') && p3.classList.contains('omrk')) {
            alert("O Jogador azul venceu!, e o vermelho burro perdeu");
            blkBrd(); 
            return true;
        }
    }
    return false;
} 
function rstrGm() {
    bttn.forEach(botao => {
        botao.classList.remove('xmrk' , 'omrk');
    botao.disabled = false;
    });
    vdx = true;
    cnt = 0;
}
bttn.forEach(item => {
    item.addEventListener('click', function() {
        if (vdx) {
            this.classList.add("xmrk");   
        } else {
            this.classList.add("omrk"); 
        }
        this.disabled = true;
        vdx = !vdx;
        cnt++;
    const smnWn = vrfVctr(); 
    if (cnt === 9 && !smnWn) {
        alert("O azul e o vermelho são burros,fizeram um empate.");
    }
    });
});

