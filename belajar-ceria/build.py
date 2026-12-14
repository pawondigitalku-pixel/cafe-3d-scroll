# Builds index.html from src.html by embedding the Baloo 2 font (used when pages are rasterized to PNG/PDF).
import base64,sys
font=sys.argv[1]
b=base64.b64encode(open(font,'rb').read()).decode()
s=open('src.html',encoding='utf-8').read()
assert "/*FONT*/''" in s
open('index.html','w',encoding='utf-8').write(s.replace("/*FONT*/''","'"+b+"'"))
