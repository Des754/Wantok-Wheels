P = 'src/app/(frontend)/import-guide/page.tsx'
s = open(P, newline='').read().replace('\r', '')

OLD = """        <div className="grid gap-3">
          {mistakes.map(([title, story]) => (
            <div key={title} className="border border-border rounded-lg p-4">
              <h3 className="font-semibold">{title}</h3>
              <p className="text-sm text-muted-foreground mt-1">
                <span className="font-medium text-foreground">Example: </span>
                {story}
              </p>
            </div>
          ))}
        </div>
"""

NEW = """        <ol className="grid gap-4">
          {mistakes.map(([title, story], i) => (
            <li key={title} className="flex gap-4 border border-border rounded-lg p-4 bg-card">
              <span className="shrink-0 h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                {i + 1}
              </span>
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  <span className="font-medium text-foreground">Example: </span>
                  {story}
                </p>
              </div>
            </li>
          ))}
        </ol>
"""

n = s.count(OLD)
if n != 1:
    print('NOT FOUND (%d matches)' % n)
    raise SystemExit(1)
open(P, 'w', newline='\n').write(s.replace(OLD, NEW))
print('patched', P)
print('done')