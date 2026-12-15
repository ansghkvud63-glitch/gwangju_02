"""우려요 탭(설이네 마루)을 index.html에 넣는다. 다시 실행하면 표시 사이를 새 내용으로 바꾼다."""
import os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
p = sys.argv[1]
s = open(p, encoding='utf-8').read()
read = lambda n: open(os.path.join(HERE, n), encoding='utf-8').read()

def put(s, start, end, body, anchor):
    block = start + '\n' + body.rstrip('\n') + '\n' + end + '\n'
    if start in s:
        return re.sub(re.escape(start) + r'.*?' + re.escape(end) + r'\n', lambda m: block, s, count=1, flags=re.S)
    assert s.count(anchor) == 1, anchor
    return s.replace(anchor, block + anchor)

s = put(s, '<!-- brew:style -->', '<!-- /brew:style -->', '<style>\n' + read('style.css') + '</style>', '</head>')
s = put(s, '  <!-- brew:section -->', '  <!-- /brew:section -->', read('section.html'), '</main>')
import base64
def img(m):
    f = os.path.join(HERE, 'img', m.group(1))
    if not os.path.exists(f): return m.group(0)
    return "'data:image/png;base64," + base64.b64encode(open(f, 'rb').read()).decode() + "'"
game = re.sub(r"'@img/([\w.-]+)'", img, read('game.js'))
s = put(s, '<!-- brew:script -->', '<!-- /brew:script -->', '<script>\n' + game + '</script>', '</body>')

nav = '      <a href="#shop">데려가요</a>\n    </nav>'
if 'href="#brew">' not in s: # 12/15: 성윤이 메뉴 이름을 모여요로 바꿔도 다시 넣지 않게
    assert s.count(nav) == 1
    s = s.replace(nav, '      <a href="#shop">데려가요</a>\n      <a href="#brew">우려요</a>\n    </nav>')
old = "['story','day','goods','outro','walk','taste','shop'].forEach(function(k){ document.body.classList.toggle('view-' + k"
if old in s:
    s = s.replace(old, "['story','day','goods','outro','walk','taste','shop','brew'].forEach(function(k){ document.body.classList.toggle('view-' + k")
open(p, 'w', encoding='utf-8', newline='').write(s)
print('ok', len(s))
