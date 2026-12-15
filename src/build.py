"""Builds Learn Python for Data into index.html at the repo root.
Usage: python src/build.py        (Python 3, no packages needed)
Edit the parts in src/parts/, never index.html. After changing a lesson or the practice data, run
node src/tools/make_outputs.js <python with pandas 2> <python with pandas 3> first, so the outputs match the code."""
import base64, os
SRC = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(SRC)
P = os.path.join(SRC, 'parts')
def rd(*a):
    with open(os.path.join(*a), encoding='utf-8') as f: return f.read()
def b64(path, mime):
    with open(path, 'rb') as f: return 'data:%s;base64,%s' % (mime, base64.b64encode(f.read()).decode())
ICON_SVG = b64(os.path.join(SRC, 'brand', 'foster-bi-icon.svg'), 'image/svg+xml')
ICON_PNG = b64(os.path.join(SRC, 'brand', 'foster-bi-icon-64.png'), 'image/png')
CSS = rd(P, 'base.css') + '\n' + rd(P, 'lp.css')
FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
         '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans+Condensed:wght@500;600&family=IBM+Plex+Sans:wght@400;500;600&display=swap">')
SCRIPTS = ['lp_data.js', 'lp_lessons.js', 'lp_outputs.js', 'lp_xlsx.js', 'lp_own.js', 'lp_ui.js']
TITLE = 'Learn Python for Data'
DESC = 'Short Python lessons for data work, from your first variable to pipelines you can trust: steps to run, questions to check what you understood, and exercises.'
def main():
    body = rd(P, 'lp_body.html').replace('@@ICON@@', ICON_SVG)
    js = '\n'.join('<script>\n' + rd(P, s).replace('</script', '<\\/script') + '\n</script>' for s in SCRIPTS)
    html = ('<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n'
            '<title>%s</title>\n<meta name="description" content="%s">\n<link rel="icon" type="image/png" sizes="64x64" href="%s">\n<link rel="icon" type="image/svg+xml" sizes="any" href="%s">\n%s\n<style>\n%s</style>\n</head>\n<body>\n%s\n%s\n</body>\n</html>\n'
            % (TITLE, DESC, ICON_PNG, ICON_SVG, FONTS, CSS, body, js))
    with open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8', newline='\n') as f: f.write(html)
    nj = os.path.join(ROOT, '.nojekyll')
    if not os.path.exists(nj): open(nj, 'w').close()
    print('built index.html', len(html))
if __name__ == '__main__':
    main()
