"""Injecao de falha de rede repetivel (baseline A132), conferencia de links do protocolo familiar.

Equivalente gratuito ao toxiproxy para a superficie de rede deste repo,
que e o verificador de links e o drill: servidor HTTP local descartavel
simula latencia, corte de conexao e timeout, provando retry com limite,
timeout no limite declarado e degradacao visivel nomeada. A pagina do
produto nao faz rede; quem fala com a rede e a ferramenta de conferencia.

Uso: python3 scripts/falha-rede-check.py
"""
from __future__ import annotations
import http.server, socket, sys, threading, time
import urllib.error, urllib.request

TENTATIVAS_MAX = 3

class FalhaDeRedeVisivel(RuntimeError):
    """Degradacao visivel: a falha chega nomeada a quem chamou."""

class Manipulador(http.server.BaseHTTPRequestHandler):
    cortes_restantes = 2
    def log_message(self, *args):
        pass
    def do_GET(self):
        if self.path == "/alerta-com-latencia":
            time.sleep(0.3)  # toxic de latencia simulado
            corpo = b'{"ok": true, "via": "latencia"}'
        elif self.path == "/ligacao-cortada":
            if Manipulador.cortes_restantes > 0:
                Manipulador.cortes_restantes -= 1
                self.connection.shutdown(socket.SHUT_RDWR)
                self.connection.close()
                return
            corpo = b'{"ok": true, "via": "apos_corte"}'
        elif self.path == "/numero-que-nao-atende":
            time.sleep(3)  # alem do timeout declarado do cliente
            corpo = b'{"ok": true, "via": "tarde_demais"}'
        else:
            self.send_response(404); self.end_headers(); return
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(corpo)))
        self.end_headers()
        self.wfile.write(corpo)

def buscar_com_retry(url: str, timeout: float) -> bytes:
    """Retry com limite; esgotado, falha visivel. So loopback local."""
    if not url.startswith("http://127.0.0.1:"):
        raise FalhaDeRedeVisivel(f"URL fora da allowlist local: {url}")
    ultimo = None
    for tentativa in range(1, TENTATIVAS_MAX + 1):
        abridor = urllib.request.OpenerDirector()
        abridor.add_handler(urllib.request.HTTPHandler())
        abridor.add_handler(urllib.request.HTTPDefaultErrorHandler())
        abridor.add_handler(urllib.request.HTTPErrorProcessor())
        try:
            with abridor.open(url, timeout=timeout) as resp:
                return resp.read()
        except (urllib.error.URLError, TimeoutError, ConnectionError, OSError) as erro:
            ultimo = erro
            if tentativa < TENTATIVAS_MAX:
                time.sleep(0.1 * tentativa)
    raise FalhaDeRedeVisivel(f"sem resposta apos {TENTATIVAS_MAX} tentativas: {ultimo}")

def main() -> int:
    servidor = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Manipulador)
    porta = servidor.server_address[1]
    threading.Thread(target=servidor.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{porta}"
    falhas = []
    try:
        if b"latencia" not in buscar_com_retry(base + "/alerta-com-latencia", timeout=2):
            falhas.append("latencia dentro do limite nao entregou")
        if b"apos_corte" not in buscar_com_retry(base + "/ligacao-cortada", timeout=2):
            falhas.append("corte nao foi superado pelo retry limitado")
        inicio = time.monotonic()
        try:
            buscar_com_retry(base + "/numero-que-nao-atende", timeout=0.45)
            falhas.append("timeout nao estourou")
        except FalhaDeRedeVisivel:
            if time.monotonic() - inicio > 5:
                falhas.append("timeout demorou demais para falhar visivel")
    finally:
        servidor.shutdown(); servidor.server_close()
    if falhas:
        for f in falhas: print("ERRO: " + f)
        return 1
    print("APROVADO: simula latencia, corte e timeout; retry limitado e degradacao visivel provados.")
    return 0

if __name__ == "__main__":
    sys.exit(main())
