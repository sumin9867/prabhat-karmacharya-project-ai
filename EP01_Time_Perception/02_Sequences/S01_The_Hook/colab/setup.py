# runs on the Colab machine: Chrome + Node + this project
import subprocess as s,os
def r(c):
    p=s.run(c,shell=True,capture_output=True,text=True);print('$',c[:90],'->',p.returncode,(p.stdout+p.stderr)[-500:] if p.returncode else '',flush=True)
os.makedirs('/content/hook',exist_ok=True)
r('tar xzf /content/hook.tgz -C /content/hook')
r('which google-chrome || (cd /tmp && wget -q https://dl.google.com/linux/direct/google-chrome-stable_current_amd64.deb && apt-get -qq update && apt-get -qq install -y ./google-chrome-stable_current_amd64.deb)')
r('test -x /content/node/bin/node || (mkdir -p /content/node && wget -qO- https://nodejs.org/dist/v22.14.0/node-v22.14.0-linux-x64.tar.xz | tar xJ --strip-components=1 -C /content/node)')
r('cd /content/hook && PATH=/content/node/bin:$PATH npm ci --no-audit --no-fund')
r('mkdir -p /usr/share/glvnd/egl_vendor.d; ls /usr/share/glvnd/egl_vendor.d/*nvidia* || echo \'{"file_format_version":"1.0.0","ICD":{"library_path":"libEGL_nvidia.so.0"}}\' > /usr/share/glvnd/egl_vendor.d/10_nvidia.json')
print(s.getoutput('nvidia-smi --query-gpu=name,memory.total,driver_version --format=csv,noheader; google-chrome --version; /content/node/bin/node -v; ffmpeg -version | head -1; nproc; free -g | sed -n 2p; df -h /content | tail -1; ls /usr/lib64-nvidia | grep -iE "egl|glx|vulkan" | head'))
