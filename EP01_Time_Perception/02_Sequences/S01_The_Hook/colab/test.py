import subprocess as s
for a in ['--use-angle=gl-egl','--use-angle=vulkan --enable-features=Vulkan','--use-angle=gl']:
    e=f'cd /content/hook && LD_LIBRARY_PATH=/usr/lib64-nvidia CHROME_ARGS="--no-sandbox {a}" PATH=/content/node/bin:$PATH timeout 150 node render.mjs only=30,300,560 s=2 out=/content/test q=0.92 force'
    print('==',a);print(s.getoutput(e)[-900:],flush=True)
print(s.getoutput('ls -la /content/test'))
