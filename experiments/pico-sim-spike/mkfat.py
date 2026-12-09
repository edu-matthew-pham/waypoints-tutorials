import sys, os, fs.osfs
from pyfatfs.PyFat import PyFat
from pyfatfs.PyFatFS import PyFatFS
out, code = sys.argv[1], sys.argv[2]
libs = sys.argv[3:]
if os.path.exists(out): os.remove(out)
open(out,'wb').write(b'\0'*1048576)
pf = PyFat(); pf.mkfs(out, fat_type=PyFat.FAT_TYPE_FAT12, size=1048576, sector_size=512, label="CIRCUITPY"); pf.close()
f = PyFatFS(out)
f.writebytes('/code.py', open(code,'rb').read())
f.makedir('/lib')
for lib in libs:
    name = os.path.basename(lib.rstrip('/'))
    f.makedir('/lib/'+name)
    for fn in sorted(os.listdir(lib)):
        if fn.endswith('.py'): f.writebytes(f'/lib/{name}/{fn}', open(os.path.join(lib,fn),'rb').read())
f.close()
print('ok', out)
