"""Read the supplied KiCad 10 board for the interactive map."""
import re, json, math, pathlib
text=pathlib.Path('../hardware/kicad/lithophane_lamp.kicad_pcb').read_text()
def parse(tokens):
    a=[]
    for t in tokens:
        if t==')':return a
        if t=='(':a.append(parse(tokens))
        elif t.startswith('"'):a.append(json.loads(t))
        else:a.append(t)
    return a
pcb=parse(iter(re.findall(r'"(?:[^"\\]|\\.)*"|[()]|[^\s()"]+',text)))[0]
def nodes(o,k):return [t for t in o if isinstance(t,list) and t[0]==k]
def tag(o,k,d=None):
    v=nodes(o,k)
    return v[0][1:] if v else d
def xy(v):return [round(float(v[0])-175,4),round(float(v[1])-67,4)]
edge=nodes(pcb,'gr_rect')[0]
assert tag(edge,'layer')[0]=='Edge.Cuts' and xy(tag(edge,'start'))==[0,0] and xy(tag(edge,'end'))==[70,50]
traces=[[xy(tag(t,'start')),xy(tag(t,'end')),tag(t,'layer')[0],tag(t,'net')[0],float(tag(t,'width')[0])] for t in nodes(pcb,'segment')]
vias=[xy(tag(t,'at')) for t in nodes(pcb,'via')]
pads=[];holes=[]
for f in nodes(pcb,'footprint'):
    key=next(t[2] for t in nodes(f,'property') if t[1]=='Reference')
    at=tag(f,'at');x,y=xy(at)
    a=math.radians(-float(at[2])) if len(at)>2 else 0
    for p in nodes(f,'pad'):
        u,v=map(float,tag(p,'at')[:2]);dia=float(tag(p,'drill')[0])
        pos=[round(x+u*math.cos(a)-v*math.sin(a),4),round(y+v*math.cos(a)+u*math.sin(a),4)]
        if key=='REF**':
            assert dia==2.1
            holes.append(pos)
        else:
            pads.append(dict(pos=pos,ref=key,id=p[1],drill=dia,net=tag(p,'net',[''])[0],width=float(tag(p,'size')[0])))
assert len(holes)==4 and len(traces)==60
pathlib.Path('board.json').write_text(json.dumps(dict(traces=traces,vias=vias,holes=holes,pads=pads),indent=1)+'\n')
