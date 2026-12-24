#!/usr/bin/env python3
"""The Scarlet Devil Mansion's rooms, at the end of interiors.json.

Usage: python3 scripts/build_mansion.py
Run it after build_lost.py. The rules of the rooms are in src/shared/mansion.ts, the pictures in src/client/interiorart/mansion.ts.
"""
import json
from pathlib import Path

P = Path(__file__).resolve().parent.parent / "public/content/world/interiors.json"
D=[r for r in json.load(open(P)) if not r['id'].startswith('sdm_')]
def grid(w,h,wall):
    return [['#' if y<wall or y==h-1 or x in(0,w-1) else 'w' for x in range(w)] for y in range(h)]
def put(g,h,x0,x1,y0,y1,c):
    for y in range(y0,y1+1):
        for x in range(x0,x1+1): g[h-1-y][x]=c
def tiles(xs,y): return [{"x":x,"y":y} for x in xs]
def portal(i,xs,y,to,tx,ty,d,label): return {"id":i,"tiles":tiles(xs,y),"to":to,"toX":tx,"toY":ty,"dir":d,"label":label}
def npc(i,name,s,x,y,d,lines): return {"id":i,"name":name,"sprite":f"characters/{s}.png","dialogue":f"{s}.json","x":x,"y":y,"dir":d,"lines":lines}
def prop(i,s,x,y,who,facts,w=1,h=1): return {"id":i,"sprite":s,"x":x,"y":y,"w":w,"h":h,"blocks":True,"interact":{"speaker":who,"facts":facts}}
def room(i,title,sub,w,h,g,spawn,exits=[],props=[],portals=[],npcs=[],amb="hall"):
    return {"id":i,"title":title,"doorLabel":title.split(' (')[0],"subtitle":sub,"theme":"cafe","art":"mansion","width":w,"height":h,"spawn":{"x":spawn[0],"y":spawn[1]},"exitTiles":exits,"returnDoor":{"x":-33,"y":7},"layout":[''.join(r) for r in g],"props":props,"stations":[],"initialActivity":{"notes":[],"highScore":0,"highScoreBy":"","counter":0,"counterLabel":""},"portals":portals,"npcs":npcs,"ambient":amb}
# Hall
w,h=30,21; g=grid(w,h,4)
put(g,h,13,16,0,0,'D'); put(g,h,12,17,1,12,'R')
put(g,h,11,11,13,16,'X'); put(g,h,18,18,13,16,'X')
A="A Suit of Armour"
hall=room("sdm_hall","The Scarlet Devil Mansion (紅魔館)","Bigger inside · Please mind the maids",w,h,g,(14,2),tiles(range(13,17),0),
 [prop("arm_1","sdm_armour",1,13,A,["Fifteenth century. Nobody has worn it since, and it has been polished every day. It has worn *thin*.","It holds a halberd. Somebody has tied a duster to it."]),
  prop("arm_2","sdm_armour",28,13,A,["It was facing the other way this morning. The maids say so. The maids say a lot."]),
  prop("arm_3","sdm_armour",1,7,A,["There is a sparrow's nest in the helmet. Sakuya goes round it."]),
  prop("arm_4","sdm_armour",28,7,A,["“Property of nobody in particular. Do not feed.”"]),
  prop("clock","sdm_clock",7,16,"The Tall Clock",["It is right. Every other clock in the house is set by it, and it is set by Sakuya, who is set by nothing.","There is a second face behind the first. That one is for *her* time."]),
  prop("vase_1","sdm_vase",9,15,"A Vase",["The fourth this month. They are bought by the dozen."]),
  prop("vase_2","sdm_vase",20,15,"A Vase",["Roses, red. They were white on Monday, and Remilia does not take milk."])],
 [portal("gallery",[3,4],16,"sdm_gallery",3,5,2,"the Long Gallery"),portal("dining",[26,27],16,"sdm_dining",3,10,0,"the Dining Room")],
 [npc("in_remilia_hall","Remilia Scarlet","remilia",24,13,0,["You may look. You may not touch. You may bow.","The house is as big as I say it is. Sakuya sees to the rest.","There is a draught. Somebody has opened the gate. *Finally.*"]),
  npc("in_flandre_hall","Flandre Scarlet","flandre",24,13,0,["I'm upstairs! I'm allowed upstairs until I break something.","Is that vase new? Hold my hand. No, the other one. That one is for squeezing.","Do you want to play? Say yes, it's quicker."])])
# Gallery
w,h=44,12; g=grid(w,h,4); put(g,h,2,41,3,5,'R')
gal=room("sdm_gallery","The Long Gallery","Folded by the head maid · It is only as far as you are tall",w,h,g,(3,5),[],[],
 [portal("hall",[2,3],7,"sdm_hall",3,14,0,"the Hall"),portal("library",[21,22],7,"sdm_stacks",4,16,0,"the Library"),portal("kitchen",[40,41],7,"sdm_kitchen",16,7,0,"the Kitchen")],[],"library")
# Dining
w,h=28,17; g=grid(w,h,4); put(g,h,8,19,6,7,'T'); put(g,h,6,6,7,7,'X')
din=room("sdm_dining","The Dining Room","Dinner is at eight, or at breakfast",w,h,g,(3,10),[],
 [],[portal("hall",[3,4],12,"sdm_hall",26,14,0,"the Hall"),portal("kitchen",[24,25],12,"sdm_kitchen",3,7,0,"the Kitchen"),{**portal("chute",[21],12,"sdm_kitchen",11,7,0,"the Kitchen"),"shut":True}],
 [npc("in_remilia_dining","Remilia Scarlet","remilia",6,6,2,["Something red, Sakuya. Surprise me.","The table seats forty. I have never met thirty-nine people I would sit with.","It is a small appetite. It is a *refined* one."]),
  npc("in_sakuya_dining","Sakuya Izayoi","sakuya",5,9,0,["Dinner was ready before you were hungry.","If something under a dome is moving, it is fresh.","The kitchen has instructions. The kitchen cannot read."])])
# Kitchen
w,h=20,14; g=grid(w,h,4); put(g,h,6,11,4,5,'T')
kit=room("sdm_kitchen","The Kitchen","Ten maids, one pot",w,h,g,(3,7),[],
 [],[portal("dining",[2,3],9,"sdm_dining",24,10,0,"the Dining Room"),portal("gallery",[16,17],9,"sdm_gallery",40,5,1,"the Long Gallery"),{**portal("hatch",[9],9,"sdm_dining",11,4,3,"the Dumbwaiter"),"shut":True}],[],"hall")
# The stacks
w,h=36,24; g=grid(w,h,4); put(g,h,11,25,4,12,'R')
shelves=[]
B="A Bookcase"
BOOKS=[["“Wind”, in nine volumes. The ninth has gone."],["Seven copies of the same book. They do not agree with each other."],["It is alphabetical, in an alphabet nobody uses."],["“How to Leave a Library”. It has never been borrowed."]]
for k,(x,y) in enumerate([(3,14),(28,14),(3,6),(28,6)]):
    put(g,h,x,x+4,y,y,'X'); shelves.append(prop(f"case_{k+1}","stk_case",x,y,B,BOOKS[k],5))
lamps=[]
for k,(x,y) in enumerate([(10,13),(26,13),(10,3),(26,3)]):
    put(g,h,x,x,y,y,'X'); lamps.append(prop(f"lamp_{k+1}","stk_lamp",x,y,"A Lamp",["It burns without heat, and without anybody having asked it to."]))
put(g,h,17,18,14,14,'X')
stk=room("sdm_stacks","The Great Library (大図書館)","Silence, please · It has to land somewhere",w,h,g,(9,16),[],
 shelves+lamps+[prop("desk","stk_desk",17,14,"Patchouli's Desk",["Forty-one open books. She is reading all of them.","A small sign: “Whatever you were going to say, it is already in here.”"],2)],
 [portal("gallery",[4,5],19,"sdm_gallery",21,5,0,"the Long Gallery"),portal("hall",[9,10],19,"misty_lake_library",7,9,0,"the Reading Hall"),{**portal("crack",[31,32],19,"sdm_vault",3,5,0,"the Vault"),"shut":True}],
 [npc("in_patchouli_stacks","Patchouli Knowledge","patchouli",18,12,0,["Quietly. Things that are said in here stay in here.","*cough* It is not the dust. It is the *adjectives*.","If you must speak, speak in short words. They are easier to sweep."])],"library")
# The vault
w,h=16,12; g=grid(w,h,4); put(g,h,9,10,5,5,'X')
vau=room("sdm_vault","The Vault","Everything that anybody has said too much of",w,h,g,(3,5),[],
 [prop("tome","stk_tome",9,5,"A Book in Chains",["It is trying to tell you how it ends.","The chain is not to keep it in. It is to keep it *shut*.","Your name is in it. It is spelt correctly, which is worse."],2)],
 [portal("out",[2,3],7,"sdm_stacks",31,16,0,"the Library")],[],"library")
# The salon
w,h=26,17; g=grid(w,h,4); put(g,h,6,20,2,9,'R')
for x in (7,9,18,20): put(g,h,x,x,12,12,'X')
put(g,h,13,14,12,12,'X'); put(g,h,16,16,11,11,'X')
sal=room("sdm_salon","Her Ladyship's Salon","The future is served with milk",w,h,g,(4,10),[],
 [prop("throne","sis_throne",13,12,"A Chair",["It is too large for anybody who has ever sat in it.","There are three cushions on it, and a dictionary under those."],2),
  prop("tea","sis_tea",16,11,"A Tea Table",["The tea is red, and has been cold since Tuesday.","The leaves have settled into a small picture of somebody lying down."])],
 [portal("hall",[3,4],12,"sdm_hall",4,2,3,"the Hall")],
 [npc("in_remilia_salon","Remilia Scarlet","remilia",13,11,0,["I do not *guess*. I decide, and then I am right.","Fate is only manners. One does what is expected.","Do sit down. You will be sitting down in any case."])])
# The cellar
w,h=28,16; g=grid(w,h,4); put(g,h,7,21,2,9,'R')
put(g,h,13,15,6,6,'T'); put(g,h,25,25,7,7,'X'); put(g,h,24,25,2,3,'X')
cel=room("sdm_cellar","The Cellar (地下室)","Not locked in · Everybody else is locked out",w,h,g,(4,9),[],
 [prop("cake","sis_cake",13,6,"A Cake",["Four hundred and ninety-five candles. The icing is structural.","“HAPPY BIRTHDAY TO ME”, in the hand of somebody who has broken two spoons."],3),
  prop("eye","sis_eye",25,7,"Something on a Cushion",["Everything has an eye, a small hard place where it can be broken. This one is *yours*.","It looks at you. It would, it is yours."]),
  prop("bed","sis_bed",24,2,"A Bed",["There is a bear in it with no head, and a head with no bear. They have been introduced."],2)],
 [portal("hall",[3,4],11,"sdm_hall",24,2,3,"the Hall")],
 [npc("in_flandre_cellar","Flandre Scarlet","flandre",11,4,2,["It's my room! You can stay until it's not fun.","There were ten of us at the last party. Then there were nine. It was a *good* party.","That's your eye, over there. I haven't squeezed it. I *haven't*. You do it."])])
# Down to them, from the hall
for x in (4,5,24,25): hall["layout"][20]=hall["layout"][20][:x]+"w"+hall["layout"][20][x+1:]
hall["portals"]+=[portal("salon",[4,5],0,"sdm_salon",4,10,0,"Her Ladyship's Salon"),portal("cellar",[24,25],0,"sdm_cellar",4,9,0,"the Cellar")]
# The ballroom, at the top of them
w,h=34,18; g=grid(w,h,4)
put(g,h,26,26,13,13,'X')
bal=room("sdm_ballroom","The Ballroom","Dancing at midnight · It is always nearly midnight",w,h,g,(4,10),[],
 [prop("clock","bal_clock",26,13,"The Ballroom Clock",["It has struck eleven, and is thinking about it.","The hands turn quite easily. Somebody ought to have seen to that."])],
 [portal("hall",[3,4],13,"sdm_hall",14,14,0,"the Hall"),{**portal("window",list(range(13,22)),13,"sdm_over",20,12,2,"the Window"),"shut":True}],[],"hall")
# And what is outside its window
w,h=44,20; g=[['#' if y in(0,h-1) or x in(0,w-1) else 'w' for x in range(w)] for y in range(h)]
ovr=room("sdm_over","Over the Misty Lake (霧の湖)","Mind the water",w,h,g,(20,12),[],[],[{**portal("shore",[42],8,"outside",3,5,0,"the Far Shore"),"shut":True}],[],"roof")
hall["portals"].append(portal("ballroom",[14,15],16,"sdm_ballroom",4,11,0,"the Ballroom"))
# In the reading hall one of the bookcases stands ajar
for r in D:
    if r["id"]=="misty_lake_library": r["portals"]=[portal("stacks",[6,7],11,"sdm_stacks",9,16,0,"the Stacks")]
hall={**hall,"buildingId":"bldg_2"}
stk["art"]=vau["art"]="stacks"; sal["art"]=cel["art"]="sisters"; bal["art"]=ovr["art"]="ballroom"
D+= [hall,gal,din,kit,stk,vau,sal,cel,bal,ovr]
json.dump(D,open(P,'w'),ensure_ascii=False,indent=2); open(P,'a').write('\n')
