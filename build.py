import glob
out=open('src/00-head.html',encoding='utf-8').read()
for f in sorted(glob.glob('src/[1-9]*.js')): out+=open(f,encoding='utf-8').read().rstrip()+'\n'
out+="title();requestAnimationFrame(frame);\n</script>\n</body>\n</html>\n"
open('two-spoons.html','w',encoding='utf-8',newline='\n').write(out);print(len(out),'bytes')
