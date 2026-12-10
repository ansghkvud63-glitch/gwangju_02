"""'웹페이지 게임 수정' 자료를 권성윤/mvp에 한 번에 적용한다.

AXC_team7 폴더에서 실행:
    py "웹페이지 게임 수정/적용하기.py"

1. 이 폴더의 brew/ 파일(game.js · section.html · style.css · inject.py · README.md · img/)을 권성윤/mvp/brew/에 덮어쓴다.
2. 권성윤/mvp/brew/inject.py로 index.html에 합친다 (차 신선 · 오목눈이 · 달리는 설이 · 뒷모습 그림도 이때 index.html 안에 들어간다).
덮어쓰기 전 원래 파일은 권성윤/mvp/brew/_backup-날짜시간/ 에 남긴다.
"""
import os, shutil, subprocess, sys, time

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
MVP = os.path.join(ROOT, '권성윤', 'mvp')
DST = os.path.join(MVP, 'brew')
SRC = os.path.join(HERE, 'brew')
FILES = ['game.js', 'section.html', 'style.css', 'inject.py', 'README.md'] + ['img/' + f for f in sorted(os.listdir(os.path.join(SRC, 'img'))) if f.endswith('.png')]

if not os.path.exists(os.path.join(MVP, 'index.html')):
    sys.exit('권성윤/mvp/index.html을 찾지 못했어요. AXC_team7 저장소 안에서 실행해 주세요.')

backup = os.path.join(DST, '_backup-' + time.strftime('%Y%m%d-%H%M%S'))
for f in FILES:
    src, dst = os.path.join(SRC, f), os.path.join(DST, f)
    if os.path.exists(dst):
        os.makedirs(os.path.dirname(os.path.join(backup, f)), exist_ok=True)
        shutil.copy2(dst, os.path.join(backup, f))
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    shutil.copy2(src, dst)
    print('copied', f)
print('backup', backup)

r = subprocess.run([sys.executable, os.path.join(DST, 'inject.py'), os.path.join(MVP, 'index.html')])
if r.returncode:
    sys.exit('index.html 합치기에 실패했어요. 위 오류를 확인해 주세요.')
print('done: 권성윤/mvp/index.html 에 적용했어요. 확인 후 커밋 · 배포해 주세요.')
