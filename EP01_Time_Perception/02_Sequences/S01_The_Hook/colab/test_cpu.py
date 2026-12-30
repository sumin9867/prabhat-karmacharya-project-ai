import subprocess as s
e='cd /content/hook && CHROME_ARGS="--no-sandbox --use-angle=swiftshader --enable-unsafe-swiftshader" PATH=/content/node/bin:$PATH timeout 400 node render.mjs only=30,300,560,561,562 s=2 out=/content/test q=0.95 force'
print(s.getoutput(e)[-1200:],flush=True);print(s.getoutput('ls -la /content/test; nproc; free -g | sed -n 2p'))
