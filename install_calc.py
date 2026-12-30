P = 'src/app/(frontend)/import-guide/page.tsx'
s = open(P, newline='').read().replace('\r', '')

OLD_LIST = """        <ul className="list-disc pl-6 grid gap-2">
          <li>Buying first and looking for a broker after the ship has already sailed.</li>
          <li>Names that do not match across the invoice, the bill of lading and your TIN.</li>
          <li>Under-declaring the value to try to reduce duty.</li>
          <li>Forgetting that registration, insurance and inspection come after clearance.</li>
          <li>Leaving the vehicle at the wharf, where charges build up and the 30-day deadline runs.</li>
        </ul>
"""

NEW_LIST = """        <div className="grid gap-3">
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
        <p className="mt-3 text-xs text-muted-foreground">
          These stories are illustrative examples with invented names. They are not real customers.
        </p>
"""

OLD_ANCHOR = "export default function ImportGuidePage() {\n"

NEW_DATA = """const mistakes: [string, string][] = [
  [
    'Buying first and looking for a broker after the ship has already sailed.',
    'Joe paid a seller in Japan on a Monday and only phoned a broker once the ship was at sea. The broker found a document missing, and the car sat at the wharf while Joe chased it. A call to a broker before paying would have caught it.',
  ],
  [
    'Names that do not match across the invoice, the bill of lading and your TIN.',
    'The invoice said Mary K. Tau, the bill of lading said Mary Tau, and her TIN record said Marie Kila Tau. Clearance stalled until the three matched, and she paid wharf charges while the papers were reissued.',
  ],
  [
    'Under-declaring the value to try to reduce duty.',
    'A buyer asked his seller to write a lower price on the invoice to save on duty. The declaration was wrong, the goods were at risk of being seized, and he was the one responsible for it, not the seller or the broker. He saved nothing and risked losing the car.',
  ],
  [
    'Forgetting that registration, insurance and inspection come after clearance.',
    'Peter spent all his money on duty and clearance. When the car was released he had nothing left for CTP insurance, registration and the safety inspection, so it sat in his yard unregistered for a month because he could not legally drive it.',
  ],
  [
    'Leaving the vehicle at the wharf, where charges build up and the 30-day deadline runs.',
    'Ruth was told her car was ready for collection but she waited for her next payday. Wharf charges grew every day and the 30-day deadline came closer. She had to scramble to clear it in time, because a vehicle left uncleared for more than 30 days is forfeited to the State.',
  ],
]

"""

for old in (OLD_LIST, OLD_ANCHOR):
    n = s.count(old)
    if n != 1:
        print('NOT FOUND (%d matches) for:' % n)
        print(old[:100])
        raise SystemExit(1)

s = s.replace(OLD_LIST, NEW_LIST).replace(OLD_ANCHOR, NEW_DATA + OLD_ANCHOR)
open(P, 'w', newline='\n').write(s)
print('patched', P)
print('done')