import json, re, sys
src, out = sys.argv[1], sys.argv[2]
rows = [x for x in json.load(open(src)) if x[1] == 'CA']
QC_REGIONS = {'Abitibi-Témiscamingue','Bas-Saint-Laurent','Capitale-Nationale','Centre-du-Québec','Chaudière-Appalaches','Côte-Nord','Estrie','Gaspésie-Îles-de-la-Madeleine','Lanaudière','Laurentides','Laval','Mauricie','Montérégie','Nord-du-Québec','Outaouais','Saguenay–Lac-Saint-Jean','Saguenay-Lac-Saint-Jean'}
bad = re.compile(r'\b(county|regional district|region|division no|district|municipality|census|unorganized)\b', re.I)
keep, dropped = [], []
for name, _, prov, lat, lng in rows:
    if bad.search(name) or (name in QC_REGIONS and name != 'Laval'):
        dropped.append(f'{name} ({prov})'); continue
    keep.append((name, prov, round(float(lat), 3), round(float(lng), 3)))
keep.sort(key=lambda r: (r[1], r[0]))
with open(out, 'w') as f:
    f.write('// Generated from the country-state-city npm package (v3.2.1), whose city data comes from\n')
    f.write('// https://github.com/dr5hn/countries-states-cities-database (ODbL 1.0).\n')
    f.write('// Regions, counties and districts are filtered out. Regenerate rather than hand-edit.\n')
    f.write('// [name, province code, latitude, longitude]\n')
    f.write('export const CANADIAN_CITY_ROWS: ReadonlyArray<readonly [string, string, number, number]> = [\n')
    for r in keep:
        f.write(f'  [{json.dumps(r[0], ensure_ascii=False)}, {json.dumps(r[1])}, {r[2]}, {r[3]}],\n')
    f.write('];\n')
print(len(keep), 'kept;', len(dropped), 'dropped:', '; '.join(dropped))
