// Copies the web app into www/ for the Android build.
const fs=require('fs');fs.mkdirSync('www',{recursive:true});
for(const f of ['index.html','manifest.json','icon-192.png','icon-512.png','apple-touch-icon.png'])fs.copyFileSync(f,'www/'+f);
