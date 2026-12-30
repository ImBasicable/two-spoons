import glob,os,re
# ONLY=ALL builds everything with the checking tools. ONLY=key builds just that new place (other new places are left out) into tmp/<key>.html, with the checking tools inside
only=os.environ.get('ONLY','');dev=os.environ.get('DEV','')
out=open('src/00-head.html',encoding='utf-8').read()
for f in sorted(f.replace('\\','/') for f in glob.glob('src/[1-9]*.js')):
    m=re.search(r'-(?:p|w)-(\w+)\.js$',f)
    if only not in('','ALL') and m and m[1]!=only: continue
    out+=open(f,encoding='utf-8').read().rstrip()+'\n'
out+="title();requestAnimationFrame(frame);\n"
if only:
    out+=open('tools/dev.js',encoding='utf-8').read()
    for f in sorted(glob.glob('src/play/*.js')):
        if os.path.basename(f) in('00-first.js',only+'.js') or only=='ALL': out+=open(f,encoding='utf-8').read()+'\n'
    out+=dev+'\n'
out+="</script>\n</body>\n</html>\n"
name='two-spoons.html'
if only: os.makedirs('tmp',exist_ok=True);name='tmp/'+os.environ.get('OUT',only)+'.html'
open(name,'w',encoding='utf-8',newline='\n').write(out);print(len(out),'bytes')
