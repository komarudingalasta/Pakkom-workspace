import hashlib,json,pathlib
p=pathlib.Path(__file__).resolve().parent
files=['index.html','style.css','app.js','projects.js','security.js','manifest.json','icon-192.png','icon-512.png','update.js','recovery.html','recovery.js','sync-config.js','sync.js','boot.js','icons/firebase.svg','icons/google.svg','icons/github.svg','icons/drive.svg','icons/youtube.svg','sw.js']
(p/'version.json').write_text(json.dumps({'version':'1.5.0','files':{f:hashlib.sha256((p/f).read_bytes()).hexdigest() for f in files}},indent=2))
