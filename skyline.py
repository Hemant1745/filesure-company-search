"""Original vector illustration of a waterfront and arched gateway."""
def draw():
    svg=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 650 310" stroke="#408e87" stroke-width="1.1" fill="#e6f6f2" stroke-linejoin="round">']
    add=svg.append
    def box(x,y,w,h):
        add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}"/>')
    def path(d):
        add(f'<path d="{d}"/>')
    add('<g opacity=".52">')
    for x,y in [(95,127),(273,62),(478,113),(579,49)]:
        path(f'M{x} {y}h14q8 -15 21 -9q16 -24 35 2q12 -4 19 7h15')
    for x,h,w in [(0,53,53),(60,85,44),(105,119,40),(144,79,63),(179,165,45),(223,143,37),(258,105,44),(305,84,68),(400,126,55),(457,97,46),(508,187,51),(562,149,43),(606,100,46)]:
        y=260-h
        box(x+5,y-6,w-10,6)
        box(x,y,w,h)
        for yp in range(y+6,260,8):
            path(f'M{x+4} {yp}h{w-8}')
        for xp in range(x+5,x+w-2,7):
            path(f'M{xp} {y}v{h}')
    add('</g>')
    for x,y,w in [(134,162,44),(206,140,56),(536,163,42),(582,144,54)]:
        box(x+5,y-5,w-10,5)
        box(x,y,w,260-y)
        for i in range(x+5,x+w-3,6):
            path(f'M{i} {y+5}V260')
    for x in [30,72,111,160,190,250,489,527,565,610,647]:
        path(f'M{x-29} 260v-16q3 -15 14 -11q3 -24 20 -15q12 -1 14 17q18 -2 15 25Z')
    add('<g transform="translate(268 0)">')
    box(0,152,214,108)
    for x in [9,166]:
        box(x,136,39,119)
        for i in range(x+4,x+38,11):
            for y in [157,195,230]:
                path(f'M{i} {y}v-17q4 -10 8 0v17Z')
    box(54,102,106,158)
    for i in range(59,155,9):
        path(f'M{i} 104v-8l3 -6l3 6v8')
    for y in [104,110,131,137,155]:
        box(53,y,108,3)
    for i in range(62,154,10):
        box(i,118,6,7)
    for i in range(61,155,8):
        path(f'M{i} 154v-8q3 -8 6 0v8Z')
    for i in (0,6):
        path(f'M{69+i} 260V211Q{69+i} 185 107 {166+i}Q{145-i} 185 {145-i} 211V260Z')
    for x in [3,49,165,211]:
        y=66 if x in [49,165] else 116
        add(f'<g transform="translate({x} {y})">')
        path('M0 -23v12M-11 1Q-12 -6 0 -13Q12 -6 11 1Z')
        box(-10,1,20,21)
        for i in [-7,-1,5]:
            box(i,5,3,13)
        box(-12,0,24,3)
        box(-14,21,28,4)
        box(-10,25,20,235-y)
        for i in [-6,-2,2,6]:
            path(f'M{i} 29V{247-y}')
        for i in [34,82,222-y,236-y]:
            box(-11,i,22,4)
        add('</g>')
    add('</g>')
    box(0,260,650,6)
    for i in range(35):
        path(f'M{i*83%640} {272+i*13%36}h{16+i*7%78}')
    for x,y in [(233,63),(202,41),(468,81),(493,60),(119,88)]:
        path(f'M{x} {y}q7 -1 10 5q4 -7 11 -7')
    return ''.join(svg)+'</svg>'
