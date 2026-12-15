"""swieotcha-mvp 홈페이지 방문 · 행동 대시보드를 만든다.

쓰는 법 (권성윤/dashboard 폴더에서):
    py build_dashboard.py            # 지난 30일
    py build_dashboard.py 7          # 지난 7일

- Vercel CLI(`npx vercel api`)로 Web Analytics 숫자를 받아 dashboard.html 하나로 만든다.
- 로그인 정보는 Vercel CLI가 알아서 쓴다. 이 스크립트는 토큰을 읽거나 저장하지 않는다.
- 행동 기록은 홈페이지(권성윤/mvp/index.html)가 '/click/이름' 페이지 방문으로 남긴 것이다.
"""
import datetime as dt
import json
import os
import subprocess
import sys
import urllib.parse

HERE = os.path.dirname(os.path.abspath(__file__))
MVP = os.path.join(HERE, '..', 'mvp')          # .vercel/project.json 이 있는 곳
PROJECT = 'swieotcha-mvp'
BUY = ['/click/buy-green', '/click/buy-fermented', '/click/buy-gift']


def api(path):
    if os.name == 'nt':   # npx.cmd는 cmd.exe를 거쳐서 '&'가 든 주소는 따옴표로 감싸야 해요
        cmd = 'npx.cmd --yes vercel api "' + path + '"'
    else:
        cmd = ['npx', '--yes', 'vercel', 'api', path]
    out = subprocess.run(cmd, cwd=MVP, capture_output=True, text=True, encoding='utf-8', errors='replace')
    t = out.stdout
    if '{' not in t:
        raise SystemExit('Vercel API 응답이 없어요. `npx vercel login` 상태를 확인해 주세요.\n' + (out.stderr or '')[-400:])
    return json.loads(t[t.index('{'):])


def main():
    days = int(sys.argv[1]) if len(sys.argv) > 1 else 30
    team = json.load(open(os.path.join(MVP, '.vercel', 'project.json'), encoding='utf-8'))['orgId']
    kst = dt.timezone(dt.timedelta(hours=9))
    now = dt.datetime.now(kst)
    start = (now - dt.timedelta(days=days - 1)).replace(hour=0, minute=0, second=0, microsecond=0)
    base = {
        'environment': 'production', 'projectId': PROJECT, 'teamId': team, 'tz': 'Asia/Seoul',
        'from': start.astimezone(dt.timezone.utc).strftime('%Y-%m-%dT%H:%M:%S.000Z'),
        'to': now.astimezone(dt.timezone.utc).strftime('%Y-%m-%dT%H:%M:%S.999Z'),
    }

    def q(kind, flt=None, **extra):
        p = dict(base, filter=json.dumps(flt or {}), **extra)
        return api('/web-analytics/v2/' + kind + '?' + urllib.parse.urlencode(p))

    home = {'path': {'values': ['/'], 'operator': 'eq'}}
    buy = {'path': {'values': BUY, 'operator': 'eq'}}
    data = {
        'project': PROJECT,
        'from': start.strftime('%Y-%m-%d'), 'to': now.strftime('%Y-%m-%d'),
        'built': now.strftime('%Y-%m-%d %H:%M'), 'days': days,
        'paths': q('stats', limit=250, type='path')['data'],
        'visitors': q('overview', home),
        'buyers': q('overview', buy),
        'dailyVisit': q('timeseries', home)['data']['groups']['all'],
        'dailyBuy': q('timeseries', buy)['data']['groups']['all'],
        'referrer': q('stats', home, limit=50, type='referrer')['data'],
        'device': q('stats', home, limit=20, type='device_type')['data'],
        'os': q('stats', home, limit=20, type='os_name')['data'],
    }
    for k in ('visitors', 'buyers'):
        data[k] = {'total': data[k].get('total', 0), 'devices': data[k].get('devices', 0)}

    tpl = open(os.path.join(HERE, 'template.html'), encoding='utf-8').read()
    html = tpl.replace('/*__DATA__*/null', json.dumps(data, ensure_ascii=False))
    out = os.path.join(HERE, 'dashboard.html')
    open(out, 'w', encoding='utf-8').write(html)
    print('dashboard.html 만들었어요:', data['from'], '~', data['to'],
          '| 방문자', data['visitors']['devices'], '| 판매처로 간 사람', data['buyers']['devices'])


if __name__ == '__main__':
    main()
