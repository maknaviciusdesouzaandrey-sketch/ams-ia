async function enviarPergunta() {
    const pergunta = document.getElementById("pergunta").value;
    const res = await fetch("http://127.0.0.1:5000/chat", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({pergunta})
    });
    const data = await res.json();
    document.getElementById("resposta").innerText = data.resposta;
}

async function enviarImagens() {
    const files = document.getElementById("imagens").files;
    const formData = new FormData();
    for (let i = 0; i < files.length; i++) {
        formData.append("images", files[i]);
    }

    const res = await fetch("http://127.0.0.1:5000/upload", {
        method: "POST",
        body: formData
    });

    const data = await res.json();
    alert(JSON.stringify(data));
}
