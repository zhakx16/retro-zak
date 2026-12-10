(() => {
const css = `
*{box-sizing:border-box}html,body{margin:0;width:100%;height:100%;overflow:hidden;background:#10091a;color:#f8efff;font-family:Arial,Helvetica,sans-serif}body{user-select:none}
:root{--violet:#b78aff;--pink:#f4a8ee;--deep:#11091c;--muted:#c1aed0;--lime:#d9ff9b}
.room{position:relative;width:100vw;height:100svh;min-height:500px;overflow:hidden;background:radial-gradient(ellipse at 54% 42%,#5b3474 0,#29183c 32%,#100a19 72%);isolation:isolate}
.wall{position:absolute;inset:0 0 20%;background:linear-gradient(90deg,#130b20 0%,#28153a 28%,#1d112b 73%,#0c0713 100%);box-shadow:inset 0 -50px 70px #0009}
.wall:before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 19.8%,#ffffff04 20% 20.1%),radial-gradient(ellipse at 51% 46%,#a36ed022,transparent 54%)}
.poster{position:absolute;top:6%;width:12%;height:24%;border:7px solid #21152b;background:linear-gradient(145deg,#130c1d,#4b2767 48%,#11091b);box-shadow:0 10px 20px #0009;transform:rotate(-3deg)}.poster:after{content:attr(data-label);position:absolute;bottom:8%;left:5%;right:5%;text-align:center;color:#d5b7ef;font:clamp(7px,1vw,12px) monospace;letter-spacing:.12em}.poster.one{left:4%}.poster.three{right:4%;top:5%;height:23%;transform:rotate(4deg);background:linear-gradient(140deg,#170c27,#56306d,#12091c)}
.shelf{position:absolute;left:0;top:32%;width:26%;height:3%;background:linear-gradient(#50345d,#1a1024);box-shadow:0 12px 22px #000a}.books{position:absolute;left:3%;top:20%;height:13%;width:22%;display:flex;align-items:end;gap:4px}.book{width:10%;height:90%;background:linear-gradient(90deg,#24142e,#b07cc3 48%,#291634);box-shadow:3px 3px 7px #000;transform:rotate(-2deg)}.book:nth-child(2){height:75%;background:linear-gradient(90deg,#20122b,#684080)}.book:nth-child(3){height:100%;background:linear-gradient(90deg,#321b3c,#d09ad3)}.book:nth-child(4){height:83%;background:linear-gradient(90deg,#271632,#8252a0)}
.lamp{position:absolute;left:28%;top:19%;width:5%;height:18%;filter:drop-shadow(0 0 18px #b36aff88)}.lamp:before{content:"";position:absolute;bottom:0;left:35%;width:30%;height:68%;background:linear-gradient(90deg,#24112f,#b47add,#32133d);border-radius:30% 30% 5% 5%}.lamp:after{content:"";position:absolute;top:0;left:8%;width:84%;height:34%;border-radius:50%;background:radial-gradient(ellipse,#ffd5ff,#bc6bff 55%,#45205c);box-shadow:0 0 30px #b967ff}
.sofa-character{position:absolute;z-index:2;left:1%;bottom:7%;width:29%;height:43%;object-fit:contain;object-position:center bottom;filter:drop-shadow(0 12px 20px #000b);pointer-events:none}.floor{position:absolute;left:0;right:0;bottom:0;height:31%;background:linear-gradient(180deg,#251630,#100a16 75%);transform:perspective(500px) rotateX(3deg);transform-origin:bottom}.rug{position:absolute;left:12%;right:11%;bottom:4%;height:24%;border-radius:50%;background:repeating-linear-gradient(0deg,#392346 0 2px,#21152d 2px 6px);border:2px solid #5d3b70;box-shadow:0 8px 22px #000b}
.tv-stand{position:absolute;left:16%;top:71%;width:58%;height:16%;background:linear-gradient(90deg,#130d18,#302037 30%,#160e1b);border-top:5px solid #5d3d6d;box-shadow:0 18px 35px #000c;z-index:1}.stand-leg{position:absolute;bottom:-18%;width:5%;height:24%;background:linear-gradient(90deg,#0a0710,#493251,#100a15)}.stand-leg.left{left:9%}.stand-leg.right{right:9%}
.television{position:absolute;left:17%;top:15%;width:57%;height:59%;z-index:3;background:linear-gradient(145deg,#584369,#21172a 22%,#0d0912 75%);border:2px solid #9272a2;border-radius:26px 26px 35px 35px;padding:1.3%;box-shadow:0 30px 55px #000b,0 0 45px #b47aff22,inset 0 2px 3px #fff3;transform:perspective(1200px) rotateY(-2deg)}.tv-bezel{height:100%;border-radius:19px 19px 27px 27px;padding:2%;background:linear-gradient(145deg,#0b0710,#251532);border:1px solid #76558a;box-shadow:inset 0 0 18px #000}.tv-screen{height:100%;position:relative;overflow:hidden;border-radius:48% / 7%;border:2px solid #513566;background:radial-gradient(ellipse at 50% 44%,#321b4d,#0c0712 80%);box-shadow:inset 0 0 70px #000;display:flex;align-items:center;justify-content:center;text-align:center;padding:5%}.tv-screen:before{content:"";position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,#fff1 0 1px,transparent 1px 4px),radial-gradient(ellipse,transparent 45%,#000b 100%);z-index:4}.tv-screen:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#a76cff0a,transparent 50%,#dcaaff0a);pointer-events:none;z-index:3}.diary-browser{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;background:#141018;text-align:left}.diary-bar{height:9%;min-height:22px;display:flex;align-items:center;gap:8px;padding:0 3%;background:linear-gradient(#4a3856,#21182a);border-bottom:1px solid #9b78b2;color:#f0e4fa;font:clamp(6px,.75vw,10px) monospace;letter-spacing:.06em}.diary-light{width:6px;height:6px;border-radius:50%;background:#a8f0a6;box-shadow:0 0 7px #a8f0a6}.diary-address{flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;background:#160f1e;border:1px solid #765b87;border-radius:3px;padding:4px 7px}.diary-live{color:#d9ff9b;white-space:nowrap}.diary-frame{display:block;width:100%;height:91%;flex:1;border:0;background:#fff}.diary-fallback{position:absolute;bottom:2px;left:2%;right:2%;z-index:6;text-align:center;color:#eee;background:#1b1126dd;font:clamp(6px,.7vw,9px) monospace;padding:3px}.diary-fallback a{color:#e7b8ff;pointer-events:auto}
.tv-copy{position:relative;z-index:2;width:90%;animation:turnon .35s ease}.tv-copy .eyebrow{font:clamp(8px,1vw,12px) monospace;color:var(--pink);letter-spacing:.24em}.tv-copy h1{font-size:clamp(27px,5vw,68px);line-height:.9;letter-spacing:-.08em;margin:12px 0;text-shadow:0 0 22px #bd8aff66}.tv-copy h1 span{color:var(--violet)}.tv-copy p{font-size:clamp(10px,1.25vw,16px);line-height:1.55;color:#e2d4ee;max-width:600px;margin:0 auto}.tv-copy a{color:#e9b9ff;text-decoration:none;border-bottom:1px solid #b78aff;padding-bottom:2px;pointer-events:auto}.tv-copy a:hover{color:#fff;text-shadow:0 0 12px #d7a2ff}.tv-copy .small{font:clamp(8px,.9vw,11px) monospace;color:var(--lime);letter-spacing:.15em;margin-top:15px}.tv-brand{position:absolute;bottom:-7%;left:0;right:0;text-align:center;color:#bba6c7;font:9px monospace;letter-spacing:.3em}.tv-led{position:absolute;bottom:1.4%;right:5%;width:6px;height:6px;border-radius:50%;background:#ff456f;box-shadow:0 0 9px #ff456f}
.console-unit{position:absolute;right:4%;top:60%;width:22%;height:15%;z-index:5;background:linear-gradient(145deg,#c6c0cb,#726c7a 18%,#38313f 65%,#17121c);border-radius:12px 12px 18px 18px;box-shadow:0 22px 30px #000b,inset 0 2px 3px #fff8;transform:perspective(500px) rotateY(-8deg)}.console-top{position:absolute;inset:8% 9% 29%;border-radius:50% 50% 10px 10px;background:linear-gradient(145deg,#d3cdd5,#77717e 55%,#38323f);border:1px solid #514958;box-shadow:inset 0 4px 8px #fff7}.console-top:after{content:"";position:absolute;left:23%;top:20%;width:54%;height:58%;border-radius:50%;border:2px solid #4d4653;box-shadow:inset 0 0 8px #201b26}.disc-slot{position:absolute;left:14%;right:14%;top:37%;height:12%;border-radius:50%;background:#120d18;box-shadow:0 1px 3px #fff4;z-index:2;transition:.25s}.console-unit.open .disc-slot{height:24%;top:30%;box-shadow:0 0 20px #b37aff}.console-front{position:absolute;bottom:0;left:0;right:0;height:27%;border-radius:0 0 15px 15px;background:linear-gradient(#686171,#302b38);border-top:1px solid #d4c8dc55}.port{position:absolute;bottom:20%;left:18%;width:18%;height:35%;border:2px solid #29232f;border-radius:2px}.port.two{left:42%}.console-light{position:absolute;right:12%;bottom:27%;width:6px;height:6px;border-radius:50%;background:#83e5a1;box-shadow:0 0 9px #83e5a1}.console-label{position:absolute;bottom:4%;left:0;right:0;text-align:center;font:8px monospace;color:#c9c1ce;letter-spacing:.15em}
.disc-tray{position:absolute;right:3%;top:78%;width:32%;height:8%;z-index:6;display:flex;gap:2%;align-items:center;justify-content:center}.cd{width:18%;aspect-ratio:1;border-radius:50%;position:relative;cursor:grab;touch-action:none;border:1px solid #e2c9f5;background:radial-gradient(circle,#1c1128 0 8%,#e6d5f3 9% 11%,#4e3264 12% 25%,#d7c0e8 26% 28%,#7a5594 29% 67%,#e8d8f1 68% 70%,#352144 71%);box-shadow:0 7px 10px #000a,inset 0 2px 8px #fff7;transition:transform .2s,filter .2s;display:grid;place-items:center}.cd:after{content:attr(data-name);position:absolute;top:38%;left:15%;right:15%;text-align:center;font:clamp(6px,.7vw,9px) monospace;color:#fff;text-shadow:0 1px 3px #000;pointer-events:none}.cd:hover{transform:translateY(-8px) rotate(12deg);filter:brightness(1.2)}.cd.dragging{opacity:.4}.drag-ghost{position:fixed;z-index:99;pointer-events:none;width:85px;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,#1c1128 0 8%,#e6d5f3 9% 11%,#4e3264 12% 25%,#d7c0e8 26% 28%,#7a5594 29% 67%,#e8d8f1 68% 70%,#352144 71%);box-shadow:0 15px 30px #000b;transform:translate(-50%,-50%) rotate(20deg)}
.insert-hint{position:absolute;right:3%;top:94%;z-index:8;width:24%;text-align:center;font:9px monospace;color:#c8afd9;letter-spacing:.12em}
.controller{position:absolute;z-index:10;left:34%;bottom:-4%;width:31%;height:19%;filter:drop-shadow(0 12px 12px #000c);transform:rotate(-2deg)}.pad{position:absolute;inset:10% 5% 22%;background:linear-gradient(145deg,#aaa0b7,#50485e 28%,#211b2b 78%);border:2px solid #a99bb5;border-radius:45% 45% 38% 38% / 42% 42% 55% 55%;box-shadow:inset 0 4px 8px #fff6,inset 0 -9px 12px #0009}.grip{position:absolute;bottom:0;width:29%;height:67%;background:linear-gradient(120deg,#83788f,#292332 65%);border:1px solid #a99ab4;border-radius:20% 20% 48% 48%;z-index:-1}.grip.left{left:8%;transform:rotate(15deg)}.grip.right{right:8%;transform:rotate(-15deg)}.dpad{position:absolute;left:19%;top:30%;width:18%;height:42%}.dpad:before,.dpad:after{content:"";position:absolute;background:#201a29;border-radius:3px;box-shadow:0 1px 2px #fff5}.dpad:before{left:0;right:0;top:36%;height:28%}.dpad:after{top:0;bottom:0;left:36%;width:28%}.stick{position:absolute;top:62%;width:13%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 35% 30%,#81768c,#1b1622 70%);border:2px solid #aaa0b4;box-shadow:0 3px 5px #0009}.stick.left{left:37%}.stick.right{right:36%;top:27%}.buttons{position:absolute;right:18%;top:24%;width:22%;height:42%}.buttons i{position:absolute;width:27%;aspect-ratio:1;border-radius:50%;background:linear-gradient(145deg,#d8a2ed,#553b6b);border:1px solid #e3c6f3;box-shadow:0 2px 4px #0009}.buttons i:nth-child(1){left:36%;top:0}.buttons i:nth-child(2){right:0;top:36%}.buttons i:nth-child(3){left:36%;bottom:0}.buttons i:nth-child(4){left:0;top:36%}
.hand{position:absolute;z-index:9;bottom:-6%;width:18%;height:20%;background:linear-gradient(120deg,#8b5c4e,#c28c75 38%,#704536 83%);border-radius:50% 45% 22% 22%;box-shadow:inset 5px 4px 12px #f2c1a344,0 -8px 20px #0005}.hand.left{left:24%;transform:rotate(25deg)}.hand.right{right:24%;transform:rotate(-25deg)}.knee{position:absolute;z-index:7;bottom:-12%;width:26%;height:25%;border-radius:50% 50% 0 0;background:radial-gradient(ellipse at 50% 5%,#4d3a5a,#211a2b 66%,#100b15);filter:drop-shadow(0 -8px 14px #0009)}.knee.left{left:4%;transform:rotate(9deg)}.knee.right{right:3%;transform:rotate(-9deg)}
.snack-set{position:absolute;right:3.5%;bottom:2%;width:18%;height:25%;z-index:11;filter:drop-shadow(0 12px 13px #000b);pointer-events:auto}.snack-table{position:absolute;left:0;right:0;bottom:0;height:22%;border-radius:50%;background:linear-gradient(180deg,#8a6c9b,#352342 65%,#17101f);border:2px solid #a887b8;box-shadow:inset 0 4px 7px #fff4,0 7px 10px #0009}.snack-table:after{content:"";position:absolute;left:43%;top:65%;width:14%;height:90%;background:linear-gradient(90deg,#24172d,#6a4b7c,#21152b);transform:perspective(80px) rotateX(-8deg)}.soda-can{position:absolute;cursor:pointer;touch-action:manipulation;outline:none;left:12%;bottom:15%;width:31%;height:70%;border-radius:12% 12% 16% 16%;background:linear-gradient(90deg,#3c102b,#d22c57 22%,#7e1747 48%,#e75b78 70%,#54102f);border:1px solid #f7b4c4;box-shadow:inset 4px 0 5px #fff4,inset -5px 0 8px #160714}.soda-can:before{content:"";position:absolute;left:-2%;right:-2%;top:-3%;height:8%;border-radius:50%;background:linear-gradient(#f8f5fb,#77717e 45%,#d8d3df);border:1px solid #fff}.soda-can:after{content:"Z\A COLA";white-space:pre;position:absolute;inset:27% 0 auto;text-align:center;color:#fff2fa;font:bold clamp(7px,.9vw,12px)/1.15 Georgia,serif;letter-spacing:.04em;text-shadow:0 1px 5px #39051c}.can-tab{position:absolute;z-index:2;top:-2%;left:40%;width:20%;height:5%;border:1px solid #777;border-radius:50%;background:#ddd}.fries-carton{position:absolute;cursor:pointer;touch-action:manipulation;outline:none;right:7%;bottom:15%;width:48%;height:57%;clip-path:polygon(4% 18%,96% 18%,82% 100%,18% 100%);background:linear-gradient(90deg,#8b102f,#ed3158 48%,#9f143a);border:2px solid #ff8da7;box-shadow:inset 0 0 12px #4b071d}.fries-carton:after{content:"Z";position:absolute;left:0;right:0;bottom:16%;text-align:center;color:#ffe6ed;font:bold clamp(12px,1.6vw,20px) Georgia,serif;text-shadow:0 2px 4px #5c0b24}.fries{position:absolute;z-index:2;left:16%;top:0;width:68%;height:31%;display:flex;justify-content:center;gap:5%;transform:rotate(-2deg)}.fries i{display:block;width:17%;height:100%;border-radius:4px 4px 1px 1px;background:linear-gradient(90deg,#b76b20,#ffe08b 45%,#d68b30);border:1px solid #ffd27b;box-shadow:0 0 4px #ffc45a}.fries i:nth-child(2),.fries i:nth-child(4){height:88%;transform:translateY(5px) rotate(5deg)}.fries i:nth-child(3){height:108%;transform:rotate(-5deg)}.soda-can:focus-visible,.fries-carton:focus-visible{outline:2px solid #ffe2a8;outline-offset:4px}.snack-set .eaten{opacity:0;transform:translateY(22px) rotate(18deg);transition:opacity .25s,transform .25s}.snack-status{position:absolute;left:0;right:0;bottom:25%;text-align:center;color:#ffe7bd;font:8px monospace;letter-spacing:.08em;text-shadow:0 2px 5px #000;pointer-events:none}.snack-set .soda-can.sip{animation:canSip .42s ease}.snack-set .fries-carton.crunch{animation:friesCrunch .32s ease}@keyframes canSip{50%{transform:rotate(-13deg) translateY(-5px)}}@keyframes friesCrunch{25%{transform:rotate(5deg) scale(.96)}60%{transform:rotate(-4deg)}}@media(max-width:760px){.snack-set{right:1%;bottom:2%;width:27%;height:20%}}.room-title{position:absolute;left:3%;bottom:3%;z-index:12;color:#cbb4db;font:10px monospace;letter-spacing:.16em;text-shadow:0 2px 4px #000}.toast{position:absolute;left:50%;top:5%;transform:translateX(-50%);z-index:20;background:#1a1026dd;border:1px solid #a77aff88;padding:9px 14px;border-radius:20px;color:#e9dafa;font:10px monospace;letter-spacing:.12em;opacity:0;transition:opacity .3s;pointer-events:none}.toast.show{opacity:1}.eject{position:absolute;right:4%;top:76%;z-index:7;border:1px solid #d3b7e8;background:#241532;color:#f1e3ff;border-radius:5px;padding:6px 10px;font:9px monospace;cursor:pointer}
@keyframes turnon{from{opacity:.1;filter:blur(3px);transform:scale(.98)}to{opacity:1;filter:none;transform:scale(1)}}@keyframes tray{0%{transform:translateY(0)}50%{transform:translateY(13px)}100%{transform:translateY(0)}}
@media(max-width:760px){
.room{min-height:100svh;height:100svh;width:100vw}
.wall{bottom:22%}.floor{height:29%}
.television{left:4%;top:13%;width:91%;height:45%;padding:2%}
.tv-stand{left:8%;top:57%;width:75%;height:10%}
.console-unit{right:3%;top:62%;width:25%;height:12%}
.disc-tray{left:3%;right:auto;top:76%;width:58%;height:9%;gap:1%}
.cd{width:17%;max-width:58px}
.insert-hint{display:none}
.controller{left:25%;width:49%;height:17%;bottom:-2%}
.hand.left{left:13%;width:22%}.hand.right{right:13%;width:22%}
.knee{width:34%;height:19%}
.poster.one{left:2%;width:16%;height:15%;top:3%}
.poster.three{right:2%;width:17%;height:16%;top:3%}
.shelf{width:26%;top:24%}.books{top:13%;height:11%}
.lamp{left:29%;top:12%;height:13%}
.sofa-character{left:0;bottom:7%;width:30%;height:35%}
.snack-set{right:1%;bottom:3%;width:23%;height:19%}
.room-title{font-size:7px;bottom:1%}
.eject{right:4%;top:69%;padding:5px 7px;font-size:8px}
.tv-copy p{font-size:10px}
}
@media(max-width:390px){
.television{left:3%;width:94%;height:43%;top:14%}
.tv-stand{top:56%;height:9%}
.console-unit{top:61%;width:27%;height:11%}
.disc-tray{top:74%;width:61%}
.controller{left:22%;width:54%}
.snack-set{width:22%;height:17%}
.sofa-character{width:28%;height:31%}
.poster.one,.poster.three{height:13%}
}
@media(max-height:620px) and (min-width:761px){.television{top:10%;height:57%}.console-unit{top:58%}.disc-tray{top:76%}.controller{height:17%}}

/* richer lived-in room palette + dimensional first-person hands */
.room{background:radial-gradient(ellipse at 52% 37%,#8b5a88 0,#583b68 24%,#30243f 49%,#100d19 82%)}
.wall{background:linear-gradient(90deg,#241b2b 0%,#4c344d 22%,#3d3850 48%,#55404b 76%,#211b2b 100%)}
.wall:before{background:repeating-linear-gradient(90deg,transparent 0 19.8%,#f5d7ff09 20% 20.1%),radial-gradient(ellipse at 51% 46%,#f5b9d52b,transparent 54%),linear-gradient(180deg,#ffcf9d10,transparent 45%,#08050d55)}
.floor{background:linear-gradient(180deg,#59445c 0%,#3b2a43 32%,#21182b 78%,#120e19 100%)}
.rug{background:repeating-linear-gradient(0deg,#704b69 0 2px,#3d2948 2px 6px);border-color:#b17da4;box-shadow:0 8px 22px #000b, inset 0 0 30px #d7a0d022}
.poster{border-color:#49354d;background:linear-gradient(145deg,#171321,#a45e7b 48%,#29213b);box-shadow:0 10px 20px #0009,0 0 20px #d99ac522}
.poster.three{background:linear-gradient(140deg,#1c1728,#63818a,#34233e)}
.shelf{background:linear-gradient(#9a718b,#39283f);box-shadow:0 12px 22px #000a,0 2px 8px #e5b3d633}
.lamp{filter:drop-shadow(0 0 22px #ffbd8c99)}
.lamp:after{background:radial-gradient(ellipse,#fff0cb,#f5a7a2 55%,#70415e);box-shadow:0 0 30px #ffb58b}
.television{background:linear-gradient(145deg,#a48a9e,#30283b 22%,#0d0912 75%);border-color:#c4a6bb;box-shadow:0 30px 55px #000b,0 0 45px #e5a5cb2a,inset 0 2px 3px #fff5}
.tv-bezel{background:linear-gradient(145deg,#0b0710,#39273d);border-color:#9a789b}
.console-unit{background:linear-gradient(145deg,#e0d4d2,#91818e 18%,#504251 65%,#211924);box-shadow:0 22px 30px #000b,inset 0 2px 3px #fff9}
.console-top{background:linear-gradient(145deg,#f0e3e2,#a59aa5 55%,#514655)}
.console-front{background:linear-gradient(#948494,#39313f)}
.controller .pad{background:linear-gradient(145deg,#d2c6d4,#74687e 28%,#292333 78%);border-color:#d1c0d2;box-shadow:inset 0 4px 8px #fff9,inset 0 -9px 12px #0009}
.controller .grip{background:linear-gradient(120deg,#b8a6ba,#51475c 65%,#282130);border-color:#c6b5ca}
.hand{z-index:11;width:20%;height:23%;bottom:-4%;border-radius:46% 45% 23% 24%;background:
 radial-gradient(ellipse at 43% 17%,#f3c3a5 0 8%,transparent 28%),
 radial-gradient(ellipse at 70% 38%,#d7a087 0 12%,transparent 33%),
 radial-gradient(ellipse at 27% 58%,#bc806a 0 18%,transparent 42%),
 linear-gradient(112deg,#744637 0%,#bd8069 23%,#e0a58b 47%,#a96e5b 74%,#54352f 100%);
 border:1px solid #e7b49a66;
 box-shadow:inset 8px 5px 13px #f8c6a455,inset -8px -8px 14px #38202c77,0 -8px 22px #0007;
}
.hand.left{left:21%;transform:rotate(22deg)}
.hand.right{right:21%;transform:rotate(-22deg)}
.hand:before{content:"";position:absolute;top:9%;left:34%;width:23%;height:46%;border-radius:48% 48% 42% 42%;background:linear-gradient(90deg,#9a6252,#e6ad91 42%,#a76e5b);box-shadow:inset 2px 1px 4px #ffdbc255,0 2px 3px #4a2b30;transform:rotate(-7deg)}
.hand:after{content:"";position:absolute;top:24%;left:58%;width:19%;height:36%;border-radius:50%;background:linear-gradient(90deg,#8b574a,#d99c81 48%,#78483e);box-shadow:inset 2px 1px 4px #ffdbc244;transform:rotate(22deg)}
.knee{background:radial-gradient(ellipse at 50% 5%,#68506a,#35263e 66%,#17111e);box-shadow:inset 0 7px 15px #b78ba322;filter:drop-shadow(0 -8px 14px #0009)}
`;
const pages = {
home:['WELCOME TO ZAKVISION','HELLO, I’M <span>ZAK.</span>','A developer, chess player, basketball player, and collector of beautiful distractions. A human trying to find the meaning of the game while still learning the controls.','INSERT A CD TO EXPLORE'],
about:['DISC 01 / CHARACTER FILE','THE PLAYER <span>BEHIND THE SCREEN.</span>','I build things with code, think in too many directions, and find stories in films, books, music, and ordinary life. Part curiosity, part chaos. Still under development.','DEVELOPER · CHESS PLAYER · FILM ENJOYER'],
quests:['DISC 02 / ACTIVE QUESTS','IN THE <span>MAKING.</span>','Digital experiments. Little worlds. Creative projects. Linux, Rust, web development, chess, basketball, and a suspicious number of unfinished ideas.','MAIN QUEST: MAKE SOMETHING THAT MATTERS'],
library:['DISC 03 / THE ARCHIVE','READING <span>ROOM.</span>','The shelves are being arranged. Philosophy, fiction, comics, films, notes, and other things that make the world feel a little stranger.','LOCKED & UNDER CONSTRUCTION'],
links:['DISC 04 / OUTSIDE SIGNAL','FIND ME <span>ELSEWHERE.</span>','<a href="https://github.com/zhakx16" target="_blank" rel="noopener noreferrer">GITHUB ↗</a>　<a href="https://open.spotify.com/user/31lxj7la6lrcjqymdm2g3teqzi4a" target="_blank" rel="noopener noreferrer">SPOTIFY ↗</a>　<a href="https://linktr.ee/zaklord" target="_blank" rel="noopener noreferrer">LINKTREE ↗</a><br><a href="https://passportdex.com/zakk" target="_blank" rel="noopener noreferrer">PASSPORTDEX ↗</a>　<a href="https://instagram.com/elf_zak" target="_blank" rel="noopener noreferrer">INSTAGRAM ↗</a>','THANKS FOR TUNING IN'],
youtube:['DISC 05 / VIDEO CHANNEL','MY <span>YOUTUBE.</span>','Videos, experiments, and whatever I feel like putting into the world. <a href="https://www.youtube.com/@Zackanti" target="_blank" rel="noopener noreferrer">OPEN MY FILM DIARY ↗</a>','YOUTUBE · ZAK_LORD']
};
const channelCss = `
.channel-ui{position:absolute;inset:0;z-index:2;overflow:auto;background:radial-gradient(ellipse at 50% 0%,#3c2055,#110b18 72%);color:#f8efff;text-align:left;padding:0 5%;font-family:Arial,sans-serif;scrollbar-width:thin;scrollbar-color:#79539a #160e20}
.channel-top{height:13%;min-height:26px;display:flex;align-items:center;gap:8px;border-bottom:1px solid #76558a;color:#f7eaff;font:700 clamp(7px,.9vw,11px) monospace;letter-spacing:.16em}
.yt-mark{display:grid;place-items:center;width:22px;height:15px;border-radius:5px;background:#f22;color:white;font-size:9px;letter-spacing:0}.channel-live{margin-left:auto;color:#d9ff9b;font-size:clamp(6px,.65vw,8px)}
.channel-hero{display:flex;align-items:center;gap:4%;padding:8% 2% 5%;border-bottom:1px solid #76558a}.channel-avatar{flex:0 0 24%;aspect-ratio:1;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 35% 25%,#e8c7ff,#9a5bd0 40%,#301744 76%);border:2px solid #e0baff;box-shadow:0 0 24px #b66aff77;color:#fff;font:bold clamp(28px,5vw,58px) Georgia;text-shadow:0 2px 12px #411d5d}.channel-meta{min-width:0}.channel-kicker{font:clamp(6px,.7vw,9px) monospace;letter-spacing:.18em;color:#e5a9f4}.channel-meta h2{font-size:clamp(20px,3.3vw,40px);margin:5px 0;letter-spacing:-.06em}.channel-meta p{font-size:clamp(8px,1vw,12px);line-height:1.4;color:#d7c6e4;margin:5px 0}.channel-stats{font:clamp(6px,.65vw,8px) monospace;color:#b9a3c9;letter-spacing:.1em;margin-top:8px}
.channel-actions{display:flex;gap:9px;justify-content:center;padding:6% 0 5%;flex-wrap:wrap}.channel-button{display:inline-flex;align-items:center;justify-content:center;padding:9px 13px;border-radius:4px;border:1px solid #bd8ce2;color:#f4e8ff;text-decoration:none;font:700 clamp(7px,.75vw,10px) monospace;letter-spacing:.08em;background:#291839}.channel-button.primary{background:#ed2e48;border-color:#ff8b9b;color:white}.channel-button:hover{filter:brightness(1.2);transform:translateY(-1px)}
.channel-note{display:flex;align-items:flex-start;gap:10px;background:#ffffff0a;border:1px solid #8b6ba244;border-radius:5px;padding:10px;margin:0 0 4%}.note-dot{width:7px;height:7px;flex:0 0 7px;border-radius:50%;background:#d9ff9b;box-shadow:0 0 8px #d9ff9b;margin-top:3px}.channel-note b{font:700 clamp(7px,.7vw,9px) monospace;color:#d9ff9b;letter-spacing:.12em}.channel-note p{font-size:clamp(7px,.75vw,10px);line-height:1.4;color:#cbb9d9;margin:4px 0 0}.channel-footer{text-align:center;color:#9e87b1;font:clamp(6px,.6vw,8px) monospace;letter-spacing:.12em;padding-bottom:10px}
.video-shell{padding:3% 0 2%;width:100%}.video-heading{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:2%;font:700 clamp(7px,.75vw,10px) monospace;letter-spacing:.1em;color:#e8d8f5}.video-heading span:last-child{color:#d9ff9b;font-weight:400}.video-frame{width:100%;aspect-ratio:16/9;border:1px solid #a77acb;border-radius:5px;background:#050308;box-shadow:0 0 18px #a35be955;display:block}.video-caption{display:flex;justify-content:space-between;align-items:center;gap:8px;padding-top:2%;color:#d8c5e8;font:clamp(6px,.7vw,9px) monospace}.video-caption a{color:#efc6ff;text-decoration:none}.video-caption a:hover{color:white}
.video-playlist{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;padding:2% 0 4%}.video-choice{display:flex;align-items:center;gap:7px;min-width:0;text-align:left;padding:5px;border:1px solid #73518a;border-radius:4px;background:#241631;color:#eadcf5;cursor:pointer;font:clamp(6px,.68vw,9px) monospace;transition:.18s}.video-choice:hover,.video-choice.active{border-color:#e4b6ff;background:#422454;box-shadow:0 0 10px #b77be955}.video-choice img{width:42%;aspect-ratio:16/9;object-fit:cover;border-radius:2px;background:#09060d}.video-choice span{min-width:0}.video-choice b{display:block;color:#fff;font-size:1.05em;margin-bottom:3px}.video-choice small{color:#bda8ce;font-size:.9em}
@media(max-width:760px){.video-playlist{gap:5px}.video-choice{padding:4px;gap:5px}.video-choice img{width:38%}}
@media(max-width:760px){.video-shell{padding:4% 0}.video-heading{margin-bottom:3%}.video-caption{padding-top:3%}}
@media(max-width:760px){.channel-ui{padding:0 4%}.channel-hero{padding:9% 1% 6%}.channel-actions{padding:7% 0}.channel-button{padding:8px 9px}}
`;
/* Flat 2D, lived-in room: warm realistic palette, snacks on the left */
const roomCss = `
.room{background:#2e2620}
.wall{background:linear-gradient(180deg,#d8c09c 0%,#c9ab7f 55%,#a9855f 100%);box-shadow:inset 0 -14px 0 #8a6a4a,inset 0 -40px 60px #0003}
.wall:before{background:repeating-linear-gradient(90deg,transparent 0 19.8%,#00000014 20% 20.12%),radial-gradient(circle at 30% 32%,#ffdfae30,transparent 46%)}
.floor{background-color:#77552f;background-image:linear-gradient(rgba(0,0,0,0),rgba(0,0,0,.28)),repeating-linear-gradient(90deg,#7d5734 0 52px,#684628 52px 54px);transform:none;box-shadow:inset 0 10px 18px #0007}
.rug{background:#9d4a3a;border-color:#7e392d;box-shadow:inset 0 0 0 6px #c96f4a30,inset 0 0 0 12px #e0b1841f,1px 2px 0 #0005}
.poster{border-color:#4a3524;box-shadow:2px 3px 0 #0006;transform:none}
.poster.one{background:linear-gradient(180deg,#31555e 0 52%,#d97757 52% 76%,#28352e 76%)}
.poster.three{background:linear-gradient(180deg,#c9a227 0 45%,#8a3324 45% 78%,#31402c 78%)}
.shelf{background:#6e4c2c;box-shadow:0 3px 0 #4c331d}
.book{transform:none;box-shadow:1px 0 0 #0006}
.book:nth-child(1){background:#8c3b2e}
.book:nth-child(2){background:#2f5d5a;height:80%}
.book:nth-child(3){background:#c9a227}
.book:nth-child(4){background:#5d7038;height:85%}
.lamp:before{background:#5d4630}
.lamp:after{background:radial-gradient(circle,#fff3d0,#ffca7a 55%,#b97e3c);box-shadow:0 0 16px #ffca7a55}
.string-lights{position:absolute;top:0;left:0;right:0;height:20px;z-index:1;pointer-events:none;opacity:.95;animation:bulbGlow 3.2s ease-in-out infinite alternate}
.string-lights:before{content:"";position:absolute;top:3px;left:0;right:0;height:2px;background:#3a2f28}
.string-lights:after{content:"";position:absolute;inset:0;background-image:radial-gradient(circle,#ffd9a0 0 3px,transparent 4px);background-size:48px 20px;background-repeat:repeat-x;background-position:6px 12px}
@keyframes bulbGlow{from{opacity:.75}to{opacity:1}}
.window{position:absolute;right:19%;top:4%;width:13%;height:21%;z-index:1;border:6px solid #5d4630;background:linear-gradient(180deg,#f2c185 0%,#e08a5f 52%,#6e5a52 78%,#4a4238 100%);box-shadow:2px 3px 0 #0005}
.window:before{content:"";position:absolute;top:0;bottom:0;left:50%;width:5px;margin-left:-2px;background:#5d4630}
.window:after{content:"";position:absolute;left:0;right:0;top:48%;height:5px;background:#5d4630}
.window .sun{position:absolute;left:16%;top:14%;width:22%;aspect-ratio:1;border-radius:50%;background:#ffe9b8}
.clock{position:absolute;left:46.5%;top:3.5%;width:5%;min-width:34px;aspect-ratio:1;z-index:1;border-radius:50%;background:#f3ead8;border:5px solid #4a3826;box-shadow:2px 2px 0 #0005}
.clock:before{content:"";position:absolute;left:50%;bottom:50%;width:4px;height:26%;margin-left:-2px;background:#3a2f28;transform-origin:50% 100%;transform:rotate(305deg)}
.clock:after{content:"";position:absolute;left:50%;bottom:50%;width:3px;height:36%;margin-left:-1px;background:#3a2f28;transform-origin:50% 100%;transform:rotate(58deg)}
.clock i{position:absolute;left:50%;bottom:50%;width:2px;height:42%;margin-left:-1px;background:#b03a2a;transform-origin:50% 100%;animation:clockTick 60s linear infinite}
@keyframes clockTick{to{transform:rotate(360deg)}}
.plant{position:absolute;right:2.5%;bottom:3%;width:6.5%;height:17%;min-width:44px;z-index:2;pointer-events:none}
.plant .pot{position:absolute;left:18%;right:18%;bottom:0;height:34%;background:#a4573f;border-radius:4px 4px 8px 8px;box-shadow:inset 0 4px 0 #7e3f2c}
.plant .leaf{position:absolute;bottom:28%;left:50%;width:34%;height:58%;margin-left:-17%;border-radius:60% 60% 8px 8px;background:#5d8a52;transform-origin:50% 100%;animation:plantSway 5s ease-in-out infinite alternate}
.plant .leaf.b{background:#4f7d4a;transform:rotate(-28deg);animation-delay:-1.5s}
.plant .leaf.c{background:#6da35c;transform:rotate(26deg);animation-delay:-3s}
@keyframes plantSway{from{rotate:-2deg}to{rotate:2.5deg}}
.tv-stand{background:#5d4630;border-top-color:#7d5f3d;box-shadow:0 3px 0 #3c2b19}
.television{background:#403c38;border-color:#211d1a;border-radius:12px;transform:none;box-shadow:3px 5px 0 #0006}
.tv-screen{background:radial-gradient(ellipse at 50% 44%,#2e2a24,#171310 82%)}
.tv-copy h1 span{color:#e08a4c}
.console-unit{background:#8f8b92;border-radius:8px;transform:none;box-shadow:2px 3px 0 #0006}
.cd{box-shadow:1px 2px 0 #0007}
.controller{filter:none}
.pad{background:linear-gradient(180deg,#8a847c,#6f6a72)}
.knee{background:linear-gradient(180deg,#47626f,#2f4753);box-shadow:inset 0 5px 10px #ffffff22;filter:none}
.hand{filter:none}
.snack-set{left:3.5%;right:auto;bottom:2%;filter:drop-shadow(0 3px 4px #0008)}
.snack-table{background:#6e4c2c;border-color:#8a6a44;border-radius:10px}
.room-title{top:2.5%;bottom:auto;left:3%;color:#5d4630;text-shadow:none}
.toast{background:#3a2c1eec;border-color:#a8825f;color:#f3e5cf}
.eject{background:#3a2c1e;border-color:#8a6a44;color:#f3e5cf}
.channel-ui{background:#241d18;scrollbar-color:#8a6a44 #241d18}
.channel-avatar{background:#8c3b2e;border-color:#e0b184;box-shadow:none}
@media(max-width:760px){
.snack-set{left:2%;right:auto;bottom:2%;width:27%;height:20%}
.window{right:17%;width:16%;height:17%;border-width:4px}
.clock{left:44%;width:9%;min-width:30px}
.plant{right:2%;bottom:2%;width:10%;height:13%}
.room-title{top:2%;left:2%}
}
`;
document.head.insertAdjacentHTML('beforeend','<style>'+css+channelCss+roomCss+'</style>');
document.body.innerHTML = `
<main class="room">
<div class="wall"></div><div class="string-lights"></div><div class="window"><i class="sun"></i></div><div class="clock"><i></i></div><div class="poster one" data-label="EVANGELION"></div><div class="poster three" data-label="MANGA ARCHIVE"></div><div class="plant"><i class="leaf a"></i><i class="leaf b"></i><i class="leaf c"></i><div class="pot"></div></div>
<div class="books"><i class="book"></i><i class="book"></i><i class="book"></i><i class="book"></i></div><div class="lamp"></div><div class="shelf"></div>
<div class="floor"></div><div class="rug"></div><div class="tv-stand"><i class="stand-leg left"></i><i class="stand-leg right"></i></div>
<section class="television"><div class="tv-bezel"><div class="tv-screen" id="tv-screen"></div></div><div class="tv-brand">SONY · TRINITRON</div><i class="tv-led"></i></section>
<section class="console-unit" id="console"><div class="console-top"></div><div class="disc-slot" id="slot"></div><div class="console-front"><i class="port"></i><i class="port two"></i><i class="console-light"></i><div class="console-label">PLAYSTATION · DISC DRIVE</div></div></section>
<button class="eject" id="eject">EJECT ⏏</button>
<div class="disc-tray" id="disc-tray">
<div class="cd" data-disc="about" data-name="ABOUT" role="button" aria-label="Hold and insert About CD"></div>
<div class="cd" data-disc="quests" data-name="QUESTS" role="button" aria-label="Hold and insert Quests CD"></div>
<div class="cd" data-disc="library" data-name="LIBRARY" role="button" aria-label="Hold and insert Library CD"></div>
<div class="cd" data-disc="links" data-name="LINKS" role="button" aria-label="Hold and insert Links CD"></div>\n<div class="cd" data-disc="youtube" data-name="FILMS" role="button" aria-label="Hold and insert YouTube CD"></div>
</div>
<div class="insert-hint">HOLD A CD · DRAG IT TO THE CONSOLE</div>
<div class="knee left"></div><div class="knee right"></div><div class="hand left"></div><div class="hand right"></div>
<div class="controller"><div class="grip left"></div><div class="grip right"></div><div class="pad"><div class="dpad"></div><div class="stick left"></div><div class="stick right"></div><div class="buttons"><i></i><i></i><i></i><i></i></div></div></div>
<div class="snack-set" aria-label="Interactive soda and fries">
<div class="soda-can" role="button" tabindex="0" aria-label="Drink soda"><i class="can-tab"></i></div>
<div class="fries-carton" role="button" tabindex="0" aria-label="Eat fries"><div class="fries"><i></i><i></i><i></i><i></i><i></i></div></div>
<div class="snack-table"></div><div class="snack-status" id="snack-status" aria-live="polite">TAP TO EAT / DRINK</div></div>
<div class="room-title">ZAK LORD’S ROOM · PLAYER 001</div><div class="toast" id="toast">DISC INSERTED</div>
</main>`;
const screen=document.getElementById('tv-screen'), consoleUnit=document.getElementById('console'), toast=document.getElementById('toast');

let activeGhost=null, pointerId=null;

const snackStatus=document.getElementById('snack-status');
const soda=document.querySelector('.soda-can'), friesBox=document.querySelector('.fries-carton');
let audioCtx=null, sips=0, bites=0;
function sound(kind){
 const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
 audioCtx=audioCtx||new AC();if(audioCtx.state==='suspended')audioCtx.resume();
 const t=audioCtx.currentTime;
 if(kind==='sip'){
  const osc=audioCtx.createOscillator(),gain=audioCtx.createGain();
  osc.type='sine';osc.frequency.setValueAtTime(520,t);osc.frequency.exponentialRampToValueAtTime(260,t+.22);
  gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(.12,t+.025);gain.gain.exponentialRampToValueAtTime(.0001,t+.28);
  osc.connect(gain);gain.connect(audioCtx.destination);osc.start(t);osc.stop(t+.29);
  const fizz=audioCtx.createBufferSource(),filter=audioCtx.createBiquadFilter(),fg=audioCtx.createGain();
  const buf=audioCtx.createBuffer(1,audioCtx.sampleRate*.18,audioCtx.sampleRate),data=buf.getChannelData(0);
  for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*Math.exp(-i/(data.length*.28));
  fizz.buffer=buf;filter.type='highpass';filter.frequency.value=2800;fg.gain.setValueAtTime(.035,t);fg.gain.exponentialRampToValueAtTime(.0001,t+.18);fizz.connect(filter);filter.connect(fg);fg.connect(audioCtx.destination);fizz.start(t);fizz.stop(t+.18);
 }else{
  const duration=.16,src=audioCtx.createBufferSource(),filter=audioCtx.createBiquadFilter(),gain=audioCtx.createGain();
  const buf=audioCtx.createBuffer(1,audioCtx.sampleRate*duration,audioCtx.sampleRate),data=buf.getChannelData(0);
  for(let i=0;i<data.length;i++){const env=Math.pow(1-i/data.length,1.8);data[i]=(Math.random()*2-1)*env*(i%170<24?1:.45);}
  src.buffer=buf;filter.type='bandpass';filter.frequency.value=1500;filter.Q.value=.7;
  gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(.22,t+.012);gain.gain.exponentialRampToValueAtTime(.0001,t+duration);
  src.connect(filter);filter.connect(gain);gain.connect(audioCtx.destination);src.start(t);src.stop(t+duration);
  const pop=audioCtx.createOscillator(),pg=audioCtx.createGain();pop.type='triangle';pop.frequency.setValueAtTime(180,t);pop.frequency.exponentialRampToValueAtTime(70,t+.07);pg.gain.setValueAtTime(.07,t);pg.gain.exponentialRampToValueAtTime(.0001,t+.08);pop.connect(pg);pg.connect(audioCtx.destination);pop.start(t);pop.stop(t+.08);
 }
}
function drink(){if(sips>=4){snackStatus.textContent='CAN IS EMPTY';return;}sips++;sound('sip');soda.classList.remove('sip');void soda.offsetWidth;soda.classList.add('sip');snackStatus.textContent=sips===4?'SODA FINISHED':'SIP '+sips+'/4';if(sips===4)soda.style.filter='grayscale(.75)';}
function eat(){const stick=friesBox.querySelector('.fries i:not(.eaten)');if(!stick){snackStatus.textContent='FRIES FINISHED';return;}bites++;sound('crunch');friesBox.classList.remove('crunch');void friesBox.offsetWidth;friesBox.classList.add('crunch');stick.classList.add('eaten');snackStatus.textContent=friesBox.querySelectorAll('.fries i:not(.eaten)').length===0?'FRIES FINISHED':'CRUNCH '+bites+'/5';}
soda.addEventListener('click',drink);soda.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();drink();}});
friesBox.addEventListener('click',eat);friesBox.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();eat();}});

function render(key){
const p=pages[key];
if(key==='youtube'){
screen.innerHTML='<div class="channel-ui"><header class="channel-top"><span class="yt-mark">▶</span><span>YOUTUBE</span><span class="channel-live">ZAKVISION / CHANNEL 05</span></header><section class="channel-hero"><div class="channel-avatar">Z</div><div class="channel-meta"><div class="channel-kicker">YOUR VIDEO COLLECTION</div><h2>@Zackanti</h2><p>Pick a video. It plays right here on the TV.</p><div class="channel-stats">5 VIDEOS · ZAK LORD</div></div></section><section class="video-shell"><div class="video-heading"><span id="now-playing-label">NOW PLAYING · VIDEO 01</span><span>TV PLAYER</span></div><iframe id="zak-video-player" class="video-frame" src="https://www.youtube-nocookie.com/embed/0_41HJHunyY?rel=0" title="Zak Lord YouTube video" loading="eager" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe><div class="video-caption"><span id="video-id-label">0_41HJHunyY</span><a id="video-open-link" href="https://youtu.be/0_41HJHunyY" target="_blank" rel="noopener noreferrer">OPEN ON YOUTUBE ↗</a></div></section><div class="video-heading"><span>YOUR VIDEO SHELF</span><span>SELECT TO PLAY</span></div><section class="video-playlist"><button class="video-choice active" data-video="0_41HJHunyY" data-number="01"><img src="https://i.ytimg.com/vi/0_41HJHunyY/hqdefault.jpg" alt=""><span><b>VIDEO 01</b><small>PLAY FEATURED</small></span></button><button class="video-choice" data-video="dT5vhY6UIrg" data-number="02"><img src="https://i.ytimg.com/vi/dT5vhY6UIrg/hqdefault.jpg" alt=""><span><b>VIDEO 02</b><small>PLAY VIDEO</small></span></button><button class="video-choice" data-video="x-FB62sgcNU" data-number="03"><img src="https://i.ytimg.com/vi/x-FB62sgcNU/hqdefault.jpg" alt=""><span><b>VIDEO 03</b><small>PLAY VIDEO</small></span></button><button class="video-choice" data-video="nsAXwxt0yiY" data-number="04"><img src="https://i.ytimg.com/vi/nsAXwxt0yiY/hqdefault.jpg" alt=""><span><b>VIDEO 04</b><small>PLAY VIDEO</small></span></button><button class="video-choice" data-video="rTdpUgDlNr4" data-number="05"><img src="https://i.ytimg.com/vi/rTdpUgDlNr4/hqdefault.jpg" alt=""><span><b>VIDEO 05</b><small>PLAY VIDEO</small></span></button></section><section class="channel-actions"><a class="channel-button primary" href="https://www.youtube.com/@Zackanti/videos" target="_blank" rel="noopener noreferrer">MORE VIDEOS ↗</a></section><footer class="channel-footer">PRESS EJECT TO RETURN HOME</footer></div>';
document.querySelectorAll('.video-choice').forEach(choice=>choice.addEventListener('click',()=>{const id=choice.dataset.video;const number=choice.dataset.number;const player=document.getElementById('zak-video-player');player.src='https://www.youtube-nocookie.com/embed/'+id+'?rel=0';player.title='Zak Lord YouTube video '+number;document.getElementById('now-playing-label').textContent='NOW PLAYING · VIDEO '+number;document.getElementById('video-id-label').textContent=id;document.getElementById('video-open-link').href='https://youtu.be/'+id;document.querySelectorAll('.video-choice').forEach(item=>item.classList.toggle('active',item===choice));}));}else{
screen.innerHTML='<div class="tv-copy"><div class="eyebrow">'+p[0]+'</div><h1>'+p[1]+'</h1><p>'+p[2]+'</p><div class="small">'+p[3]+'</div></div>';
}
consoleUnit.classList.add('open');consoleUnit.style.animation='tray .45s ease';
setTimeout(()=>{consoleUnit.classList.remove('open');consoleUnit.style.animation='';},650);
toast.textContent=key==='home'?'WELCOME BACK':key.toUpperCase()+' DISC INSERTED';toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),1500);
}
function insert(key){render(key);const cd=document.querySelector('.cd[data-disc="'+key+'"]');if(cd)cd.animate([{transform:'translateY(-15px) rotate(0)'},{transform:'translateY(0) rotate(360deg)'}],{duration:500,easing:'ease-out'});}
document.querySelectorAll('.cd').forEach(cd=>{
cd.addEventListener('pointerdown',e=>{e.preventDefault();pointerId=e.pointerId;cd.classList.add('dragging');activeGhost=cd.cloneNode(true);activeGhost.className='drag-ghost';activeGhost.style.left=e.clientX+'px';activeGhost.style.top=e.clientY+'px';document.body.appendChild(activeGhost);cd.setPointerCapture(e.pointerId);});
cd.addEventListener('pointermove',e=>{if(!activeGhost||e.pointerId!==pointerId)return;activeGhost.style.left=e.clientX+'px';activeGhost.style.top=e.clientY+'px';});
cd.addEventListener('pointerup',e=>{if(e.pointerId!==pointerId)return;const target=document.elementFromPoint(e.clientX,e.clientY);const dropped=target&&(target.closest('#console')||target.closest('#slot'));if(dropped||Math.hypot(e.clientX-(cd.getBoundingClientRect().left+cd.offsetWidth/2),e.clientY-(cd.getBoundingClientRect().top+cd.offsetHeight/2))<24)insert(cd.dataset.disc);cd.classList.remove('dragging');if(activeGhost)activeGhost.remove();activeGhost=null;pointerId=null;});
cd.addEventListener('pointercancel',()=>{cd.classList.remove('dragging');if(activeGhost)activeGhost.remove();activeGhost=null;pointerId=null;});
});
document.getElementById('eject').addEventListener('click',()=>render('home'));
render('home');
})();