from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route("/chat", methods=["POST"])
def chat():
    data = request.json
    pergunta = data.get("pergunta")
    resposta = f"Resposta simulada para: {pergunta}"
    return jsonify({"resposta": resposta})

@app.route("/upload", methods=["POST"])
def upload():
    arquivos = request.files.getlist("images")
    if len(arquivos) > 30:
        return jsonify({"erro": "Limite de 30 imagens atingido"}), 400
    return jsonify({"mensagem": "Imagens recebidas com sucesso!"})

if __name__ == "__main__":
    app.run(debug=True)
