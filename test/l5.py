from PIL import Image
o=Image.new('RGB',(2000,960))
for i,k in enumerate('fsb'):
    a=Image.open(f'shots/lk5-{k}.png'); s=1000/a.width; a=a.resize((1000,1000)); w=(760,480,760)[i]; o.paste(a.crop((500-w//2,20,500+w//2,980)),((0,760,1240)[i],0))
o.save('shots/l5.png')
