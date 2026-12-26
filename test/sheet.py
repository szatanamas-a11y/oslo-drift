import sys;from PIL import Image
o=sys.argv[1];im=[Image.open(f).convert('RGB') for f in sys.argv[2:]];h=max(i.height for i in im);W=sum(i.width for i in im)
s=Image.new('RGB',(W,h));x=0
for i in im:s.paste(i,(x,0));x+=i.width
s.save(o)
