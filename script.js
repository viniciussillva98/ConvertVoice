const text = document.getElementById('text');             // Obtém o elemento textarea pelo ID
const upload = document.getElementById('upload');         // Obtém o elemento de upload de arquivo pelo ID
const voice = document.getElementById('voice');           // Obtém o elemento de seleção de voz pelo ID
const listenBtn = document.getElementById('listen-btn');  // Obtém o botão de reprodução pelo ID
const saveBtn = document.getElementById('save-btn');      // Obtém o botão de salvamento pelo ID   



//CONFIGURAÇÕES PARA ESCOLHER A VOZ E FALAR O TEXTO
const speak = new SpeechSynthesisUtterance(); // Cria uma nova instância de SpeechSynthesisUtterance para síntese de voz
let voicesAll = []; // Array para armazenar as vozes disponíveis

const attValues = () => {
    voicesAll = window.speechSynthesis.getVoices(); // Obtém as vozes disponíveis no navegador

    speak.voice = voicesAll[19]; // Define a voz padrão como a voz na posição 19 do array de vozes (pode ser ajustada conforme necessário)
    //console.log(voicesAll); // Exibe as vozes disponíveis no console para depuração

    voicesAll.forEach((voices, index) => {
        const option = document.createElement('option'); // Cria um novo elemento de opção para cada voz
        option.value = index; // Define o valor da opção como o índice da voz
        option.textContent = voices.name; // Define o texto da opção como o nome da voz
        voice.appendChild(option); // Adiciona a opção à lista de vozes
    });
}

window.speechSynthesis.onvoiceschanged = attValues; // Chama a função attValues quando as vozes disponíveis mudarem

voice.addEventListener('change', () => {
    speak.voice = voicesAll[voice.value]; // Atualiza a voz selecionada com base na opção escolhida
});

listenBtn.addEventListener('click', () => {
    speak.text = text.value; // Define o texto a ser falado como o valor do textarea
    window.speechSynthesis.cancel(); // Cancela fala atual
    window.speechSynthesis.speak(speak); // Inicia a síntese de voz para falar o texto
});


//CONFIGURAÇÕES PARA DALOWNLOAD DO ÁUDIO
saveBtn.addEventListener('click', () => {
    const saveText = text.value; // Obtém o texto do textarea

    const blob = new Blob([saveText], { type: 'text/plain' }); // Cria um Blob com o texto para download

    const url = URL.createObjectURL(blob); // Cria uma URL para o Blob

    const a = document.createElement('a'); // Cria um elemento de link

    a.href = url; // Define o href do link para a URL do Blob
    a.download = 'text.txt'; // Define o nome do arquivo para download
    a.click(); // Simula um clique no link para iniciar o download

    URL.revokeObjectURL(url); // Libera a URL do Blob após o download
});


//CONFIGURAÇÕES PARA UPLOAD DE ARQUIVO
upload.addEventListener('change', (event) => {
    const file = event.target.files[0]; // Obtém o primeiro arquivo selecionado

    if (file) {
        const reader = new FileReader(); // Cria um novo FileReader para ler o arquivo
        reader.onload = (e) => {
            text.value = e.target.result; // Define o conteúdo do arquivo como o valor do textarea
        };
        reader.readAsText(file); // Lê o arquivo como texto
    }
});