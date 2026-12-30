"""Rode depois de trocar imagens em img/: python atualizar-imagens.py
Liga cada arquivo (20051-nome.jpg ou 20051.png) ao numero da Pokedex."""
import json,re
from pathlib import Path
raiz=Path(__file__).parent
mapa={}
for f in sorted((raiz/'img').rglob('*')):
    m=re.match(r'(\d{5})(?!\d)',f.name)
    if m and f.suffix.lower() in('.jpg','.jpeg','.png','.webp'): mapa.setdefault(m[1],f.relative_to(raiz).as_posix())
(raiz/'data/imagens.js').write_text('window.PCW=window.PCW||{};window.PCW.imagens='+json.dumps(mapa,ensure_ascii=False,indent=0)+';\n',encoding='utf-8')
dex=json.loads((raiz/'data/pokedex.js').read_text(encoding='utf-8').rstrip(';\n').split('.pokedex=',1)[1])
falta=[f"{p['id']} {p['name']}" for p in dex if str(p['id']) not in mapa]
print(len(mapa),'imagens ligadas;',len(falta),'Pokemon sem imagem:',', '.join(falta))
print('sem Pokemon:',set(mapa)-{str(p['id']) for p in dex} or 'nenhuma')
