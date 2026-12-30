import subprocess as s,sys
p=s.Popen('rm -rf /content/hook/src && tar xzf /content/hook.tgz -C /content/hook && S=1 CRF=13 bash /content/hook/colab/full.sh',shell=True,stdout=s.PIPE,stderr=s.STDOUT,text=True)
for l in p.stdout: print(l,end='',flush=True)
print('exit',p.wait())
