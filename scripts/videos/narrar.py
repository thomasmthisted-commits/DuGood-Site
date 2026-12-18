"""Gera a narração de um roteiro (uma faixa por fala) com a voz neural pt-BR da Microsoft (edge-tts).
Uso: python3 scripts/videos/narrar.py 01-primeiros-passos   (lê saida/<id>/falas.json, escrito por montar.mjs --falas)"""
import asyncio, json, ssl, subprocess, sys, pathlib
import edge_tts, edge_tts.communicate as com

# O proxy da rede pede o certificado dele (sem efeito fora daqui)
CA = pathlib.Path('/root/.ccr/ca-bundle.crt')
if CA.exists():
    com.SSL_CTX = ssl.create_default_context(cafile=str(CA))

VOZ = 'pt-BR-FranciscaNeural'
# Como a voz deve ler as marcas (só na fala; a legenda mantém a grafia certa). Conferido com reconhecimento de fala:
# "Stripe" sozinho sai "strip" e "DuGood", "dúgo de".
PRONUNCIA = {'Stripe': 'Stráip', 'DuGood': 'Dugúd'}

def falado(texto):
    for de, para in PRONUNCIA.items():
        texto = texto.replace(de, para)
    return texto
pasta = pathlib.Path(__file__).parent / 'saida' / sys.argv[1]
falas = json.loads((pasta / 'falas.json').read_text())

def duracao(arq):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(arq)]))

async def main():
    saida = {}
    for chave, texto in falas.items():
        arq = pasta / f'voz-{chave}.mp3'
        txt = arq.with_suffix('.txt')
        if not arq.exists() or not txt.exists() or txt.read_text() != falado(texto):
            await edge_tts.Communicate(falado(texto), VOZ, rate='+6%').save(str(arq))
            txt.write_text(falado(texto))
        saida[chave] = {'arquivo': arq.name, 'duracao': duracao(arq), 'texto': texto}
        print(chave, round(saida[chave]['duracao'], 2))
    (pasta / 'narracao.json').write_text(json.dumps(saida, ensure_ascii=False, indent=2))

asyncio.run(main())
