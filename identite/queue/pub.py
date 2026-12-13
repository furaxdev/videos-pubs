#!/usr/bin/env python3
"""pub.py <dossier> : écrit publication.txt à partir de ressource.json (+ spec.json). Pas de mention IA générée."""
import json,sys
d=sys.argv[1];r=json.load(open(f"{d}/ressource.json"));s=json.load(open(f"{d}/spec.json"));m=r["mot"]
tags=" ".join("#"+t.replace(" ","").replace("-","") for t in r.get("tags",[]))+" #Tech #Dev"
open(f"{d}/publication.txt","w").write(f"""YOUTUBE (Shorts)
Titre : {r['titre'][:95]}
Description : {r['resume']} Commente {m} et je t'envoie la ressource en DM.
{tags} #Shorts

TIKTOK
{r['titre']}. Commente {m} 👇 {tags}

INSTAGRAM
{r['resume']} Commente {m} et je t'envoie la ressource en DM.
{tags}

DM : <url-du-site>/?q={m}
""")
