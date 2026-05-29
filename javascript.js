// O dicionário com os textos de simulação
const dadosModulos = {
    drones: `>> [SISTEMA INICIADO]: Módulo Drone Ativo...<br>
             >> [VARREDURA]: Analisando coordenadas geo-espaciais.<br><br>
             <strong>RESULTADO BIO-ECONÔMICO:</strong><br>
             Aplicações cirúrgicas via laser geraram decréscimo de <strong>30% em defensivos químicos</strong>. Desperdício zero detectado na sub-bacia regional.`,
             
    iot:    `>> [SISTEMA INICIADO]: Módulo IoT Ativo...<br>
             >> [TELEMETRIA]: Conectado a 1.250 sensores de subsolo.<br><br>
             <strong>RESULTADO BIO-ECONÔMICO:</strong><br>
             Ajuste automático de fluxo hídrico ativado. Economia consolidada de <strong>40% de recursos hídricos</strong> potáveis através de gotejamento seletivo.`,
             
    ia:     `>> [SISTEMA INICIADO]: Inteligência Artificial Ativa...<br>
             >> [PREVISÃO QUANTICA]: Processando históricos e dados de satélites.<br><br>
             <strong>RESULTADO BIO-ECONÔMICO:</strong><br>
             Identificação precoce de fitopatologias estruturais. Ganho de eficiência projetado em <strong>+15% na produtividade volumétrica</strong> da safra.`
};

// Captura todos os botões que têm a classe 'mod-btn'
const botoes = document.querySelectorAll('.mod-btn');
const monitor = document.getElementById('monitorTexto');

// Adiciona a função de clique em cada botão
botoes.forEach(botao => {
    botao.addEventListener('click', function() {
        
        // Remove o visual verde ativo de todos os botões
        botoes.forEach(b => b.classList.remove('active'));
        
        // Coloca o visual ativo apenas no botão que acabou de ser clicado
        this.classList.add('active');
        
        // Descobre qual módulo foi clicado (drones, iot ou ia)
        const moduloClicado = this.getAttribute('data-mod');
        
        // Altera o texto do monitor simulando um carregamento rápido
        monitor.innerHTML = `<span style="color: #00e5ff;">Processando dados logísticos da biosfera...</span>`;
        
        setTimeout(() => {
            monitor.innerHTML = dadosModulos[moduloClicado];
        }, 200);
    });
});

// Força o sistema a iniciar mostrando os dados do Drone de forma automática
if(botoes.length > 0) {
    monitor.innerHTML = dadosModulos['drones'];
}