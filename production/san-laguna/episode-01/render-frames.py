"""Render vector frames with system librsvg/cairo; no extra Python packages."""
import ctypes as C,sys,subprocess
from ctypes.util import find_library
from pathlib import Path
P=C.c_void_p; I=C.c_int; D=C.c_double
def lib(name):
    loc=find_library(name)
    if not loc: raise RuntimeError('Missing system library: '+name)
    return C.CDLL(loc)
r,c,g=lib('rsvg-2'),lib('cairo'),lib('gobject-2.0')
class Rect(C.Structure): _fields_=[('x',D),('y',D),('width',D),('height',D)]
def bind(l,n,a,b):
    f=getattr(l,n);f.argtypes=a;f.restype=b;return f
new=bind(r,'rsvg_handle_new_from_data',[C.c_char_p,C.c_size_t,P],P)
render=bind(r,'rsvg_handle_render_document',[P,P,C.POINTER(Rect),P],I)
unref=bind(g,'g_object_unref',[P],None)
surface=bind(c,'cairo_image_surface_create',[I,I,I],P)
create=bind(c,'cairo_create',[P],P)
destroy=bind(c,'cairo_destroy',[P],None)
destroy_surface=bind(c,'cairo_surface_destroy',[P],None)
flush=bind(c,'cairo_surface_flush',[P],None)
data=bind(c,'cairo_image_surface_get_data',[P],P)
setop=bind(c,'cairo_set_operator',[P,I],None)
paint=bind(c,'cairo_paint',[P],None)
if '--check' in sys.argv: sys.exit(0)
directory=Path(sys.argv[1]); a,b=map(int,sys.argv[2:4])
w,h=1080,1920;s=surface(0,w,h);ctx=create(s);rect=Rect(0,0,w,h)
def draw(i):
    svg=(directory/f'{i}.svg').read_bytes()
    handle=new(svg,len(svg),None)
    if not handle: raise RuntimeError(f'Invalid SVG {i}')
    try:
        setop(ctx,0);paint(ctx);setop(ctx,2)
        if not render(handle,ctx,C.byref(rect),None): raise RuntimeError(f'Render error {i}')
    finally: unref(handle)
    flush(s)
    return C.string_at(data(s),w*h*4)
out=directory/f'part-{a:04}.mp4'
cmd=['ffmpeg','-hide_banner','-loglevel','error','-y','-f','rawvideo','-pixel_format','bgra','-video_size','1080x1920','-framerate','30','-i','-','-an','-c:v','libx264','-preset','ultrafast','-crf','19','-pix_fmt','yuv420p','-threads','1','-g','60',str(out)]
p=subprocess.Popen(cmd,stdin=subprocess.PIPE)
try:
    for i in range(a,b):
        p.stdin.write(draw(i))
        if (i-a)%150==0: print(f'{a}: {i}/{b}',flush=True)
    p.stdin.close()
    if p.wait(): raise RuntimeError('ffmpeg failed')
finally:
    if p.poll() is None: p.kill();p.wait()
    destroy(ctx);destroy_surface(s)
