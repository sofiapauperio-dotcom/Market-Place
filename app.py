import os
import logging
from flask import Flask, render_template
from werkzeug.middleware.proxy_fix import ProxyFix

# Configurar logging
logging.basicConfig(level=logging.DEBUG)

# Criar a aplicação
app = Flask(__name__)
app.secret_key = os.environ.get("SESSION_SECRET", "dev-secret-key-change-in-production")
app.wsgi_app = ProxyFix(app.wsgi_app, x_proto=1, x_host=1)

@app.route('/')
def index():
    """Página principal do marketplace"""
    return render_template('index.html')

@app.route('/carrinho')
def carrinho():
    """Página do carrinho de compras"""
    return render_template('carrinho.html')

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
