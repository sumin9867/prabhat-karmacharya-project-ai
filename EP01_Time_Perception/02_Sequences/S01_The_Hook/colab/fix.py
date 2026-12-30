# re-render only the classroom frames (200-290) with the corrected blackboard, then encode all 658 frames again
import subprocess as s
p=s.Popen('rm -rf /content/hook/src && tar xzf /content/hook.tgz -C /content/hook && rm -f /content/frames_1/f_0{200..290}.png && S=1 CRF=13 bash /content/hook/colab/full.sh',shell=True,executable='/bin/bash',stdout=s.PIPE,stderr=s.STDOUT,text=True)
for l in p.stdout: print(l,end='',flush=True)
print('exit',p.wait())
