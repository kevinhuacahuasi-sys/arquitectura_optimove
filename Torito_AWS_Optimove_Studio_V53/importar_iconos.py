import argparse, base64, json, re, pathlib, xml.etree.ElementTree as ET
p=argparse.ArgumentParser(description="Importar SVG autorizados a un catálogo local")
p.add_argument("carpeta"); p.add_argument("catalogo"); a=p.parse_args()
f=pathlib.Path(a.catalogo); d=json.loads(f.read_text(encoding="utf-8")); assets=d.setdefault("assets",{})
def norm(s): return re.sub(r"[^a-z0-9]+"," ",s.lower()).strip()
for path in sorted(pathlib.Path(a.carpeta).rglob("*.svg")):
 t=" "+norm(path.stem)+" "; matches=sorted(((len(norm(alias)),e["id"]) for e in d["entries"] for alias in e["aliases"] if " "+norm(alias)+" " in t), reverse=True)
 if not matches: continue
 key=matches[0][1]
 if key in assets: continue
 try:
  b=path.read_bytes(); s=b.decode("utf-8-sig"); root=ET.fromstring(b)
  if len(b)>250000 or root.tag.split("}")[-1]!="svg" or re.search(r"<!DOCTYPE|<!ENTITY|@import",s,re.I): continue
  for el in root.iter():
   if el.tag.split("}")[-1] in ("script","foreignObject","iframe","object","embed"): raise ValueError("contenido activo")
   for k,v in el.attrib.items():
    if k.split("}")[-1].lower().startswith("on") or (k.split("}")[-1] in ("href","src") and not v.startswith("#")): raise ValueError("referencia externa")
  if re.search(r"url\(\s*[\"']?(?!#)[^)]",s,re.I): continue
  assets[key]={"src":"data:image/svg+xml;base64,"+base64.b64encode(b).decode(),"name":path.name,"origin":"Archivo aportado por el usuario; procedencia no verificada"}
 except (ValueError,ET.ParseError,UnicodeDecodeError): continue
f.write_text(json.dumps(d,ensure_ascii=False,indent=2),encoding="utf-8"); print(f"{len(assets)} iconos disponibles. Revisar correspondencias y licencia antes de presentar.")
