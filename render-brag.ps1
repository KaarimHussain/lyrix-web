$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$tmp = Join-Path $root 'brag-render-temp'
$font = 'C\:/Windows/Fonts/segoeuib.ttf'
New-Item -ItemType Directory -Force -Path $tmp | Out-Null

function Render-Scene {
  param([string]$Name, [string]$Source, [string]$Filter)
  $output = Join-Path $tmp "$Name.mp4"
  & ffmpeg -y -loop 1 -i $Source -t 4.4 -filter_complex $Filter -map '[v]' -r 30 -c:v libx264 -pix_fmt yuv420p -movflags +faststart $output
  if ($LASTEXITCODE -ne 0) { throw "Failed to render $Name" }
}

$paper = '0xFCFAF4'
$ink = '0x292724'
$green = '0x278B5A'

Render-Scene '01-promise' (Join-Path $root 'public/images/lyrix-landscape.png') "[0:v]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,eq=brightness=0.24:saturation=0.25,fade=t=in:st=0:d=0.45,fade=t=out:st=3.9:d=0.5,drawbox=x=120:y=110:w=1680:h=860:color=$paper@0.95:t=fill,drawbox=x=340:y=670:w=1240:h=120:color=0x4385F5@0.14:t=fill,drawbox=x=340:y=670:w=1240:h=120:color=0x4385F5@0.75:t=2,drawtext=fontfile='$font':text='VISUAL EDITING.':fontcolor=${ink}:fontsize=94:x=(w-text_w)/2:y=270,drawtext=fontfile='$font':text='NATIVE NEXT.JS.':fontcolor=${green}:fontsize=94:x=(w-text_w)/2:y=385,drawtext=fontfile='$font':text='A visual CMS that stays in your stack.':fontcolor=0x716D67:fontsize=30:x=(w-text_w)/2:y=535,drawtext=fontfile='$font':text='VISUAL EDITOR':fontcolor=0x2F6EDC:fontsize=29:x=410:y=715,drawtext=fontfile='$font':text='Your React blocks, on a real page canvas.':fontcolor=${ink}:fontsize=31:x=410:y=755[v]"

Render-Scene '02-registry' (Join-Path $root 'public/images/lyrix-coast.webp') "[0:v]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,eq=brightness=-0.15:saturation=0.5,fade=t=in:st=0:d=0.45,fade=t=out:st=3.9:d=0.5,drawbox=x=150:y=130:w=1620:h=820:color=$paper@0.96:t=fill,drawtext=fontfile='$font':text='YOUR COMPONENTS. YOUR CANVAS.':fontcolor=${ink}:fontsize=55:x=215:y=190,drawbox=x=220:y=330:w=520:h=440:color=0xF2F6FF@1:t=fill,drawbox=x=790:y=330:w=920:h=440:color=0xFFFDF9@1:t=fill,drawbox=x=790:y=330:w=920:h=440:color=0x278B5A@0.45:t=2,drawtext=fontfile='$font':text='BLOCK REGISTRY':fontcolor=0x5D6874:fontsize=25:x=265:y=380,drawtext=fontfile='$font':text='Hero':fontcolor=${ink}:fontsize=38:x=285:y=470,drawtext=fontfile='$font':text='Feature Card':fontcolor=0x2F6EDC:fontsize=38:x=285:y=560,drawtext=fontfile='$font':text='CTA':fontcolor=${ink}:fontsize=38:x=285:y=650,drawtext=fontfile='$font':text='FEATURE CARD':fontcolor=${green}:fontsize=23:x=850:y=395,drawbox=x=850:y=455:w=790:h=180:color=0xE8F7F0@1:t=fill,drawtext=fontfile='$font':text='Design freely.':fontcolor=${ink}:fontsize=52:x=900:y=500,drawtext=fontfile='$font':text='Keep the component contract.':fontcolor=0x716D67:fontsize=28:x=900:y=575[v]"

Render-Scene '03-render' (Join-Path $root 'public/images/lyrix-forest.webp') "[0:v]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,eq=brightness=-0.08:saturation=0.7,fade=t=in:st=0:d=0.45,fade=t=out:st=3.9:d=0.5,drawbox=x=150:y=135:w=1620:h=810:color=0x151C19@0.88:t=fill,drawtext=fontfile='$font':text='COMPOSE VISUALLY.':fontcolor=0xFCFAF4:fontsize=76:x=(w-text_w)/2:y=205,drawtext=fontfile='$font':text='RENDER NATIVELY.':fontcolor=0x83D9AF:fontsize=76:x=(w-text_w)/2:y=305,drawbox=x=320:y=490:w=590:h=200:color=0x5E43C8@0.4:t=fill,drawbox=x=1010:y=490:w=590:h=200:color=0x278B5A@0.4:t=fill,drawtext=fontfile='$font':text='LYRIX AI':fontcolor=0xE7DDFF:fontsize=30:x=370:y=545,drawtext=fontfile='$font':text='Structured blocks':fontcolor=0xFCFAF4:fontsize=39:x=370:y=605,drawtext=fontfile='$font':text='RENDERER':fontcolor=0xB8F0D2:fontsize=30:x=1060:y=545,drawtext=fontfile='$font':text='Your Next.js app':fontcolor=0xFCFAF4:fontsize=39:x=1060:y=605,drawtext=fontfile='$font':text='No proprietary output. No handoff.':fontcolor=0xD4DDD8:fontsize=29:x=(w-text_w)/2:y=790[v]"

Render-Scene '04-system' (Join-Path $root 'public/images/lyrix-dusk.webp') "[0:v]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,eq=brightness=-0.22:saturation=0.4,fade=t=in:st=0:d=0.45,fade=t=out:st=3.9:d=0.5,drawbox=x=110:y=105:w=1700:h=870:color=$paper@0.96:t=fill,drawtext=fontfile='$font':text='THE LYRIX SYSTEM':fontcolor=${ink}:fontsize=65:x=(w-text_w)/2:y=165,drawbox=x=270:y=320:w=420:h=150:color=0x4385F5@0.17:t=fill,drawbox=x=750:y=320:w=420:h=150:color=0x8257E5@0.17:t=fill,drawbox=x=1230:y=320:w=420:h=150:color=0x2FA36B@0.17:t=fill,drawbox=x=270:y=550:w=420:h=150:color=0xE5A02F@0.19:t=fill,drawbox=x=750:y=550:w=420:h=150:color=0x64748B@0.18:t=fill,drawbox=x=1230:y=550:w=420:h=150:color=0xE5677E@0.18:t=fill,drawtext=fontfile='$font':text='Visual Editor':fontcolor=0x2F6EDC:fontsize=34:x=315:y=380,drawtext=fontfile='$font':text='Lyrix AI':fontcolor=0x6C41CE:fontsize=34:x=795:y=380,drawtext=fontfile='$font':text='Renderer':fontcolor=0x207A4C:fontsize=34:x=1275:y=380,drawtext=fontfile='$font':text='Plugin Engine':fontcolor=0xA96A10:fontsize=34:x=315:y=610,drawtext=fontfile='$font':text='Team Sync':fontcolor=0x475569:fontsize=34:x=795:y=610,drawtext=fontfile='$font':text='Studio':fontcolor=0xBF3F5B:fontsize=34:x=1275:y=610,drawtext=fontfile='$font':text='One visual system. Your stack.':fontcolor=0x716D67:fontsize=32:x=(w-text_w)/2:y=800[v]"

Render-Scene '05-outro' (Join-Path $root 'public/images/lyrix-landscape.png') "[0:v]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,eq=brightness=-0.18:saturation=0.45,fade=t=in:st=0:d=0.5,drawbox=x=0:y=0:w=1920:h=1080:color=0x101511@0.78:t=fill,drawbox=x=700:y=250:w=520:h=220:color=0x278B5A@0.18:t=fill,drawtext=fontfile='$font':text='LYRIX':fontcolor=0xFCFAF4:fontsize=104:x=(w-text_w)/2:y=295,drawtext=fontfile='$font':text='BUILD VISUALLY. KEEP EVERYTHING.':fontcolor=0x9CE0B8:fontsize=42:x=(w-text_w)/2:y=570,drawtext=fontfile='$font':text='Open-source visual publishing for Next.js':fontcolor=0xD5DED9:fontsize=29:x=(w-text_w)/2:y=650,drawtext=fontfile='$font':text='lyrix.dev':fontcolor=0xFCFAF4:fontsize=26:x=(w-text_w)/2:y=820,fade=t=out:st=3.9:d=0.5[v]"

$scenes = 1..5 | ForEach-Object { "file '$($tmp.Replace('\\','/') + '/' + ('{0:D2}' -f $_) + @('-promise','-registry','-render','-system','-outro')[$_ - 1] + '.mp4')'" }
$concat = Join-Path $tmp 'scenes.txt'
[System.IO.File]::WriteAllLines($concat, $scenes)
& ffmpeg -y -f concat -safe 0 -i $concat -f lavfi -i anullsrc=r=48000:cl=stereo -shortest -c:v libx264 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart (Join-Path $root 'brag.mp4')
if ($LASTEXITCODE -ne 0) { throw 'Failed to combine launch reel.' }
