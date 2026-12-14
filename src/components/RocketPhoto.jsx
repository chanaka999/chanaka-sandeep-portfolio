import React, { useEffect, useRef } from 'react';

// On scroll, the person in the hero photo crumbles into dust from the
// legs upward, the dust gathers into a small paper rocket, and the
// rocket travels down the page like a guide while the sections load —
// forming a thin rotating dust ring around Projects on the way.
// Scrolling back up reverses everything.
// Dust is person-only: a bitmap of the cutout silhouette plus colours,
// pre-sampled from chanaka-cutout.png (90x120 grid) and embedded below,
// so no canvas pixel reading is needed (works from file://).
// Regenerate PERSON_BITMAP_B64 / PERSON_COLORS_B64 if the photo changes.
const COLS = 90;
const ROWS = 120;
const PERSON_BITMAP_B64 = 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfgAAAAAAAAAAAAD+BwAAAAAAAAAAAP4/AAAAAAAAAAAA/P8BAAAAAAAAAADw/wcAAAAAAAAAAOD/HwAAAAAAAAAAgP//AAAAAAAAAAAA/v8DAAAAAAAAAAD4/w8AAAAAAAAAAOD/PwAAAAAAAAAAgP//AAAAAAAAAAAA/v8DAAAAAAAAAAD4/w8AAAAAAAAAAOD/fwAAAAAAAAAAwP//AwAAAAAAAAAA//8PAAAAAAAAAAD8/z8AAAAAAAAAAPD/fwAAAAAAAAAAwP//AQAAAAAAAAAA/v8DAAAAAAAAAADw/wcAAAAAAAAAAMD/HwAAAAAAAAAAAP5/AAAAAAAAAAAA+P8BAAAAAAAAAADg/wMAAAAAAAAAAID/HwAAAAAAAAAAAP5/AAAAAAAAAAAA+P8DAAAAAAAAAADw/w8AAAAAAAAAAOD//wAAAAAAAAAA4P//DwAAAAAAAADw////AAAAAAAAAPD///8PAAAAAAAA8P////8AAAAAAADw/////w8AAAAAAOD//////wAAAAAAwP//////AwAAAAAA//////8fAAAAAAD+//////8AAAAAAPz//////wMAAAAA8P//////HwAAAADg//////9/AAAAAMD///////8DAAAAAP///////w8AAAAA/P//////fwAAAAD4////////AQAAAOD///////8HAAAAgP///////z8AAAAA/////////wAAAAD8////////AwAAAPD///////8PAAAAwP///////z8AAACA/////////wEAAAD+////////BwAAAPj///////8fAAAA4H///////38AAACA//n///+f/wEAAAD/4////3/+BwAAAPyP//////kfAAAA8D/+////x38AAADAf/j///8f/wMAAAD/8f///3/8DwAAAPzH/////+E/AAAA8B/+////g/8AAADAP/j///8P/gMAAAD/4P///z/4DwAAAPzD/////8E/AAAA+A//////B/8AAADgf/z///8f/gMAAID/8f///3/4DwAAAP7H/////+E/AAAA8B//////j/8AAADAf/z///8//gMAAAD/8f/////4BwAAAPzH/////+MfAAAA8B//////j38AAADA//7///8//wMAAAD/9//////8BwAAAPyf//////sfAAAA8D/+////438AAACA//j///+P/wEAAAD84////3/+BwAAAODH//////kfAAAAgB//////xx8AAAAAfPz///8fHwAAAADw8/////9+AAAAAIDv//////sBAAAAAL7/////7wMAAAAA+P//////DwAAAADg//////8/AAAAAAD///////8AAAAAAPz//////wcAAAAA4P//////DwAAAACA//////8fAAAAAAD8/////x8AAAAAAPD/////fwAAAAAAgP//////AQAAAAAA/v////8DAAAAAAD4/////w8AAAAAAOD/////HwAAAAAAgP////9/AAAAAAAA/v////8BAAAAAAD4/////wMAAAAAAMD/////DwAAAAAAAP////8/AAAAAAAA+P////8AAAAAAADg/3///wMAAAAAAID///3/DwAAAAAAAP7/9/8fAAAA';
const PERSON_COLORS_B64 = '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wdj/xdv/xtz/yt//wdX8l6nZjqHTorfotsr3ssLtucz4ybHG3Ytt65x46Zh47J9+7Jly45eC0sXdtMfwpbfhqsHvqMHwprvrq8LuqsHqqcPtsMr4s8z7wNb/utT/tNH9sdH/n7rklarNyd7/1+7/xtz/x93/xtz/vdf/u9X+wtn/x9z/vNP9qcDussv7s8v/s8v9ssv9sMX1s8Hvx97/zrG85Ipo7J187Jl05aCOzc3pssbvqbnhtcn3tsv8tMn7vdP/v9X/vdX/tM76t9H8vNT/vNP/vNP/utH9ts/7rsj2qMTxn7XdorbRzeH/2vD/y+D/w9n+yd7/yN7/wtn/vNP+vNL/xNn/xdr/xtv/zOH/w9j/xNn/x9z/xNr/u8/9t8v3v9b/zq265Ytq452LxsjosMPstsbsvNH9us//uM79wdb/wtf/wtj/xNr/wdj/vdX/vdX/wtf/v9X/vNP+uc/8tcv4sMf1p8HutMrp4PX/z+T/zeH/xdn+zeP/wtj9xtv/xtz/uM77wNb/xtv/x9v/zOH/y+D/wtb/w9f/x9z/yN7/xNj/uc77wNn/z7nLxsbhuM34u8/6vdT/vNL+v9T/xdr/xtv/w9j/w9j/wdf/vdX/vNT+vdX/xtv/w9n/vdT/wNX/vNP+tcz3tMr0tMvrqMLY2Oz/2Oz/0uX/zeH/xdr+y+D/u9L6xtv/y9//vNP+vdT/xdr/w9r/xtr/y+D/yNz/vdL/wNX/w9j/xNn/xNn/xdn/t9H3vdb4w9f+v9X/v9T/wdf/x9z/xtv/wtf/wtf/wtf/wdb/wtf/wdX/wNb/x9z/xdv/wNb/x9v/xtv/uM/2u9L2uM/yvNXxqLvO0+f/3PD/0eX/1Oj/y9//x9z/wtj9vdX9xNr/yd3/wtj/v9b/wdr/w9n/w9n/xNn/y9//yN3/wtf/vdT/vNL/v9P/u9H/t8vuw9n5utH7vNP/xNn/x93/xdv/w9j/wtf/wdf/wdb/wNb/wtf/wNX/wNX/yNz/x9z/v9X7zOD/xtz/u9L3w9j7v9X5udHwssff5ff/0+f/y+D/0+f/yt//yt//u9L7w9n/w9n/x9z/w9r/wNn/wtn/wNn/wdj/w9j/w9j/x9z/yt//y9//x9v/v9P/uc77xtv/y+H/wNf/yN7/x93/xdr/w9n/w9r/wtf/wNb/wdb/wdf/udH8ts/7t9H8x9z/zeP/u9H40ub/x9z/vdT5yN3+wdb6utL0wNj3rb/U1+n/1+z/0ub/yN3/y9//zOH/xdr/vNP7xdr/xNr/xtv/wNn/wtn/wtn/wdj/wNf/wdf/w9j/wdb/wdb/yd7/0eT/wtj/vNL9x9z/y+D/u9P9xt3/xNv/w9r/wdj/wdr/v9j/v9X/wNX/xdv/v9b/tM76rsj2u9P90+f/u9L6zuP/yt/+wNX6yd//wdf6vdT3utL0t83q0uH84PX/z+X/zuP/x9v/xdr+zOH/vNP5vdT9xNr/xtv/xdr/wNn/wNn/wdj/wdj/wNf/wNf/wtb/wdf/vdT+vdP+yd7/xNr/wtf+x93/xtv/ts35t9H7w9r/wdr/vNf/wNn/v9n/wNX/v9T/xtv/x9z/v9T+w9n/tcz4yN3/vdT8x93+yt/+wNb6yd39wtf6vdX3utP2w9r5s8XY1ef/1Oj/zuP/y+D/xdv/vdP8yN7/u9H4xNr/xtv/xtv/xtr/xdv/wtn/wtj/wdj/wNf/wNf/wtb/wdb/wdX/vdP+w9j/xtv/yN3/1Oj/x9z/wdf/udH7uNL7wNr/u9X+wNf/wNf/wNf/wNb/wtj/zOH/utH6xdv/y+D/xNn/vNP7wNf7yN3+u9H3xdn6wtf6wNf5vNP2wNX0vc/m4fb/zuP/zeH/yd7/xtv/tsv4tsz5w9j/yt7/yd3/xtv/x9z/x9v/xNr/w9r/w9n/wdj/wdf/wtb/wdX/wNX/v9T+vNP9xtv/y9//0eT/yN3/vdX/wNf/vdT/wNf/vdX/wNb/wdf/v9b/wdb/vNP8xtz/wtf/uc750+j/v9T7utH5wNX7wNT4tsrxwtf6w9f7wNb6v9X2wNX1yd78sMLX2Oj/3vD/zOD/zOH/xdz/xNn/uM35sMb1yN3/zOD/yt//yd3/ydz/xtr/xdr/x9r/xNr/wtn/wNf/wdX/wNX/vdP/vNL+us/+xdr/zuP/zOD/yNz/utL9wdj/wtj/wtj/w9j/yN3/yt3/yNz/x9v/xtr/xdr/yd3/tcr2y9//u9H4s8r0vNP7ssfutcrwwdb6w9j8vdT4wdf4wtb2xdr7s8fg2en/2Or/yt7/yt//x93/wtf/us/7ssj3xNr/zOH/x9z/xtv/yd3/xtr/x9v/yNz/x9v/wtj/wdf/wdb/v9T/u9H/vNL+u8/9wNX/zN3/ydz/x9z/wNX/xdr/xNn/w9j/xdr/y9//zeH/yt7/y97/zN//y9//zuP/yd3/xNn/wdb/tMr0tcv1q8HquM31wNb6xdr9v9T4w9f6wdX1wdX4wNTx2e3/yt//yt//zOH/x93/v9X/uc37scf3wtn/xNr/wtj/x9z/yN3/yNv/yd3/yd3/xtv/wdj/wdf/wdb/vdP+u9H9vNL+v9T+vdP+xdb8ytz6yt7/vdX/xtv/xtv/w9j/xNn/yNz/zOH/yt7/yN3/yt7/yNz/0eX/z+P/wNX/wtf/tMrysMXuqb/puc/5wdf/x9z/wNT4xNn8wNX4xNj5zOH/uMjbzNz72ez/x9z/v9X+x9z/xtz/vNP9t838qMLyuNL9x93/yd//xdv/xdr/yt7/y+D/yt7/xtv/wdj/wtf/wdb/vNP+u9H/u9H9vdP+wNX/w9T6wtbvyd39wdf/x9z/x9z/xNr/xNn/y9//xtv/x9v/xNn/xNj/w9j/yt7/yd3/v9X/vNP8s8jxqsDppbrlvNT9wdj+yN3/wNT4yNz/wNb5x9z6y+D/vM7jzN3+0uX/yt7/v9X/tsz7wNb/vdT/tc76pb/tpsHvttL/ssz7wNb/wtj/y+P/zOP/yt//xtv/wtj/wtj/wNb/vNT+v9X/us/8u9H9wNb/xtn+y9//xtv/wdf/x9z/x9z/xdv/xtv/y+D/x9v/yNv/xNn/wNb/v9X/v9b/wtj/t833ssjxtMryorfepLrlu9P8wtj/yd3/wNX6zOH/w9j5xNr3vNP0wNLoyt7/yt7/yNz/xNn/tsz5uMz6uM/9ts37rsTyo73tpMH2u9b/w9n/yd//zeT/zOH/yd3/xtr/xNn/w9j/wtj/utL9wtf/v9T/t8z7u9L+zuH/zeH/xdr/vdT+xtz/xtz/xtv/xtz/yd7/x9v/x9z/xNr/wdb/v9X/vdX/wtj/rsTsqcDpobfdjqPKp73pudH6yN3/yt7/xdn9x9z9uc3yv9Tyus/yyd34z+b/yd3/xtr/xNj/t8z5uM38s8n4r8f4qcDwoLvst9L/xN3/xNv/z+T/zOP/y9//yNz/xNn/w9j/xNn/xNn/u9L8v9X/xdn/vdT/tsz70eH/0uX/yNz/us77v9X/x93/x9z/xdr/y97/x9r/xtv/xNv/wdj/wNb/vNP+wNb/tMnyscbvn7Xbj6bLp8HsuM/9xNn/wdb9uc/2vdP2us70wNX1us/01uj/xtfyzuX/x9v/xNj/w9j/uc76tsz5ssn3sMb3prvtpsDvv9j/udT/yeD/zeH/y+D/yNz/w9j/vdX+wdb/xNn/xtv/v9T+vNL9xNj/wNX/u9P+z+D/1OX/yNv/u9H9vdP/xNr/x9z/wtf/x9v/w9r/xdr/xdv/wtn/wNb/us/+uc/8tsv1scfstcrwmLDUnLbgqsP0tsz7tMn2wdb9us/0wNT6vdH1uc/22ev/s8HVzN76x93/xdn/w9f/wtX/vdP/tcv4s8n5rsP0oLXnnbXkudT/udT/wdr/yd//yd7/w9n/udH+uM/7wdf/wtj/yN3/xdn/uM38wtf/v9X/ts79y9//yt3/wtT/us/8wtj/xdv/xtz/w9f/xdn/xdr/xdr/w9n/wdf/v9T/us/+tcr3ssfuscbrssjslarPk6vbrcX6tsz7tcv3xtv/tcnwxtr/uMvvvdL52+z/tcPVydz9wNX/wtf/xNf/v9P/vNT/t836tMn5scb4nrHjhZrHsMz8tNL/ttP/u9b/udL/vNP/sMj6uM7+xNn/wtf/yNv/xtv/u9H9uc/+wdj/u9P/ydz/zt7/xtj/uc/8xNr/xdr/xdr/uM7+u9L/wNb/utH/utH/vdP/wNX/uc/8scfxscbrscbrs8nukKXKiqLRrcX6sMj4vNP9w9j/tcnwyt3/s8bswtb81uj/t8XZ0eX/wNT7us/+xdj/vdP+udH+t8/+s8j4s8j9n7Xmqsb3stH/sc3/rcn8tMz9tc79ssr7wdf/x9v/wtj/xdr/xdr/wdb/uc/+us/+v9X/z+D/0uP/w9b/uc/7wtj/xNv/wtj/scn5tMr8r8f5scr7tc79u9T/wdf/ssjxqsLnr8bpr8Xpt870j6PGf5XAqML5scn5wNf/us/5us/3ydz/r8PsyNz/y9/5tsXa1uv/yd3/tcr6w9j/u9H/tc38t9H/r8j4ssr/nrfrsc//sM3/qsf7utT/s8z8tc78xNv/x9v/wtn/wtn/xNn/w9j/v9T/u9H/uM79ydz/yNz/v9P9u9L9v9b/utT/vdX/rsf2s8v8r8j5sMn6t8//vNP/wNb/sMftqcLlqsLmrcPns8nupL3ys8n6vdX+t8z4xNn/wdb6scbvzOD/wdbvtsjdxtr71ev/y+D/uc/6vdT/vNP/tM37t8/+r8n6rsr/pcb7r83/r8z/vNf/ssz7uNL/xdz/xdv/w9r/wtn/wtn/w9n/v9T/v9P/utL9xtf8wtf2w9j+wdf/xNv/t9P/udT/scn4tc79utP/t8//u9X/u9T/v9X/s8z1q8Pmq8LmscjtrsPpmrTkscv7tcz4u9H9xtr/us/2t8z2yNz9us7qu9Hox9r81er/zeP/xdv/ssr5vNL/scr5s8v7uNH/n7rrqMb4s9L/uNT/udb/sc37u9X/xdz/xNv/xNr/w9r/v9j/wNn/wNf/vdP/vNT+wNT4us/wyN3/w9n/xdv/wNf/ttH/r8n3rcf1vdf/wdj/w9r/t8/+utT/tc/6rsXprcPots30qb/flLDarsr/scv7wdb/wtf+utH3vNL3xdn5tcvrw9jyydz/1uv/zeH/y+H/uM/7uM79scn5scr6wtz/pL3pscz8ttb/v9r/tdP/ss37vdX/xNv/xNv/xNv/xNv/vdj/v9b/wdj/vdT+utL8xtz/zOD/xNj/wdf/xdz/xNn/utT/tM38qsTvrsf3u9T/udL/ssv7utT/u9b/r8XqrcLnts3yp7vbqsX5s8z7wdf/u9L4wdf9wdX5wtb3tsruxdn4yt//z+X/wdb8x9v/x9r/s8n5sMj5scr5wNr/tNT/uNj/v9r/ss/9tM79vNX/wtn/w9r/w9r/xNv/wdj/v9b/v9j/wNf/utL8zOH/y+D/wdX+vNL+w9z/wtn/w9r/u9P/tMv5qsLtsMn5qsT1rsb2ts/9s879q8XurcHms8jussbrorvrtc/9udH8utT6w9f8y9z9u8/0t8zvxtv7t8ney+D/y+D/yt7/yNz/ytz/uMz6qsT1s8z+rcX0udT7w+P/vdr/u9f/ss39t9H/wNb/wdj/wNn/w9r/xdv/w9n/v9X/v9b/vdf/u9X+zOH/z+T/xtr/tcr5w9n/wtv/wNf/wdj/u9L+r8bxsMf1sMj4ssj4scv6rcf4rsf2sMXqscXqu8/2n7jkutb/sMv4w9r/xtn7zNz9tsnvvdP3xNn6uMnh0eb/yt//yNz/xdj/w9b/xNj/rsTytc7/qcLwvNT8xuP/v9r/uNT/s879utP/v9f/wNn/wNn/w9n/w9r/xNr/wNb/w9n/v9b/u9P91OX/0+b/yNz/tMj2v9X/xdz/wNX/wNb/wNf/tsz5r8Tvs8n5ssr5ssv7scn6r8j4scjwt8zxtMfsr8n+tM/8u9H6zN3/x9r8wdT6wdT5xtr9uMrk1er/yt//xtr/wtX/wdX/x9v/vNL8q8X3qMHxxuT/v9v/tdH/ts/+u9X/wNf/v9n/wdj/w9n/xNr/xtr/w9n/wtn/xtz/utL9yd3/zuH/x9v/tcr5uM76wtj/wNX/wdX/w9j/vdT/scfysMbxtcv6s8v6ssz6r8n4r8jyuc/0rsj4tM38uc72zuH/wNT4vNL3wdX7xdr9tsrk1ev/yt7/x9z/wtf/wNX/vdP+w9j/r8T0xeP/vdv/tM/+uNL/vNb/wdj/v9n/wNn/w9n/xdr/xtr/xdr/wNn/xdz/w9r/zeD/0+b/x9v/u9H9uM75utH7wdf/vdT/vdT/vNP+tsz5sMXvtcv2tsz5tcv6ssr5scr2tcrvnrfgtMv5zN3/ydz/wtb6xtr+w9j8wtj4usvm1+3/zN//x9v/wdb/vNP9uM76u9L9t834x+T/u9X/ttL/u9b/wtv/w93/wdv/w9r/xNr/xNr/xtr/x9r/w9r/xNr/xNr/z+P/zeH/v9T7uM77vdX/utL7u9L8wNf/uM77tcv3uc/7tMr2scfwt8z7t835tsz5tM35vNT8kafSu9P81eX/zN//yt7/xNn8wtb6wtf4ucvm2O3/yd3/xNn/wdb/vdT9vNT9vdT+vNP8ts/7y+b/udL/utP/wNn/wtv/wtv/wtv/xdr/xdr/xdr/xtv/x9r/xNr/w9r/xNr/xtr/xNn/wNX+uM/7vNP+wdf/vNP9u9L7v9b/vNT+u9P9uM77scbvtcr0uM75t876ts37v9b/sMPkzeT/z+D/x9v+xdn8x9v/xtv/v9X0uMrkxNn42O7/yt7/xtv/wdf/wNb/u9L8uM75xNv/vNb/yOP/t9L/u9b/wdr/xN3/wtv/xdv/x9v/yNv/x9v/xNv/x9r/xtr/xdr/xNv/zN//ytz1y97+wNb/wtn/wNX/wNb/vNT9u9P8v9X/wdf/vNP/tcv2ssfttsz3uM38uM36vNP/tcbq1Oj/zuH/yd3/ydz/zN//w9f8utHvucrgw9b21uv/yd3/xNn/v9X+wNb/vdT+tsz4xNz/tcrxv9b/w93/utT/wNn/w9z/xN3/xNr/xNr/xtv/x9z/x9v/xdv/x9r/x9r/x9v/xdr/x9r8xdn0x9v+wtf/wtn/w9n/v9X/u9L9vdT+utH7u9H8wNb/udH7ssjwtMryuM74uc75utH9tMnutMnu1en/zuH/x9v+yNz/zd7/wtb6u9HwuMrgxNX21ev/yd7/xdr/wdb/wNX/wdb/t875v9f/us72v9b8wtv/v9b/wtv/xN3/xdz/wNf/w9r/xtz/x9v/yNv/x9r/yNv/xtr/w9r/v9X+yt7/1eb/y97/v9X+v9X+xNr/wtn/vdX+u9H9vNL9u9H8u9L8vNP9tMn0scftuM70us/5uc/6uM71uMzw0eb/yNz/xNj8y97/yt3/v9T4vNLxucvhvdHx0ej/x93/xtv/wdb/wdX/wdX/v9T7u9L+t832vdX9xN3/v9j/xNv/yd//w9r/vNT/w9r/x9v/yNz/x9v/xtr/yNr/xNr/wtn/wNb/zt//2en/0uH/wdb/v9b/wtj/w9n/wdf/wdb/u9H8uc77utH7us/6t8z2s8fut8zyus/5u9P8w9n/u871zuT/yNz/y97/zt//x9r/v9T4v9X0uMrgzuj/xtz/xtv/w9f/wNT/v9T+wdX+u9H8s8n1vdX9w9z/xNv/yuD/x9z/xNr/wtn/xNv/yNz/yNz/yNz/yNv/yNv/xNn/wdj/u9L6w9f8yd3/yNz/vdT9wdf/w9n/wtj/wNb/vdP9v9X9uM77tsz5uc/6t8z2tMjvt8zxudH2v9b+yN7/s8bnvNH6zOD/yt3/z+D/zN3/w9f8wdX5wtj3ucndz+b/xdv/xNn/xNn/v9T+vNL8vNP9vdT+rsXwwtn/xt3/zOP/xt3/wtn/w9z/xdz/xNv/xtz/yNz/ytz/ydz/yNv/w9r/wdf/u9H7yNz/0+f/yt7/vNL7wNb/wdf/w9n/wdf/v9X+vdT9vNP9t836s8n2tsv1tcvvt8zyus/1wNf8yN7/tsnvxNr/y9//y97/y9//yd3/xdn9wdf7xNr6ucre1Of/x9v/xdr/xNr/wdb/u9L8u9L8wNb/scfyzef/xt3/w9r/wdj/xNv/xdz/w9r/wtv/xtv/yNv/ydz/ydz/yNz/xNr/wdj+vdT9x9r/zeD/y97/vNP5wtf/w9j/w9j/wNX+vNL7u9L7u9L7u9H8uM36s8j1tcv0t8vvuc/1v9X6xtv/uM310eb/zuP/y97/y9//yd3/xdr+vdX5xdv61un/0eD/0eH/yNz/w9j/vNP8utH6wNf/tsv1zej/vNf/wdj/w9z/xN3/wtv/w9z/x97/yt3/x9z/ydz/ydz/yNz/xtv/wtj/v9T9ydz/2Oj/0uP/wtf+w9n/xNn/xNn/wdf/vdT9vNP8us/6uM35us/8uMz5tcr3tszwt83xvNP3vdT8tcr21+v/zuH/zeD/y9//yNz/w9j8vdT5wNLv2uz/z+D/0uH/yt7/x9v/wdb/u9L7utL9tcrxyuX/w9r/xt3/yuD/z+X/y+H/w9z/xt3/yt7/yNz/yd3/yd3/yNz/yNz/xNr/v9X9yNz/zeP/xtz/wdb9w9j/wtj/xNr/wdj/u9P8u9P7uc/5vNL8v9T9u9L7uc/6t873udH1utH0u9L3w9n/yuD/xdn/xdr+x9z/xtz/wtj7v9X5wNLv1uf/ytv90+T/0+X/0+X/0+H/zN3/zd7/zt//wdLxsMbq2vH/2en/2er/1uj/2Or/3+7/4e//2Or/yt//x9v/yNz/yd3/yd3/yNv/xtv/wtj/yNz/y+D/xNn/vNP8xdr/xdv/w9n/wdj/vdT8uc/6ts34uc/6vNP8wNX8wNf7wtj7wdX5wdT5u9L3xNn/us70zuT/xtr/w9n+xtz/yN3/vdT4uM/1w9f4qrvW2u3/2uv/3u3/3ez/2Ob/3ur/zt7/1OT/0uP/zeT/o7jdxtr+4/X/4O7/6ff/5PH/1+j/yd3+u9P9vNT+xtr/yNz/yt3/yt3/yd3/yd7/x9z/yt//xNn1xdn6vNP9vNL9xtv/yd//w9n/wtj+xtv/yd3/yt3/yNz/yNz/yNz9ytv9ydr+yNv9x9r8yN3/0eD/1+b/2+j/3uz/2en/1eT/yNn9xNj8xdj43O//1en/3Oz/2ej/3+z/0d//0uH/1+b/0eH/v9X+ornhv9Py2ez/tMvovdX7uNP/rcn6tM/+v9j/y9//x9z/w9n/yd3/yt3/yt7/yNz/xdn+y9381ef/xdv/xNn/uM/6utL8xNr/xNn/vdP8wdX8xtr+ydz+z+D/1OT/zt//0d//zt7/x9r7w9T0tMfu2On/2ef/4+7/5vD/4+7/4Ov/1+X/z+D/vc7r1+v/2Oz/3ez/4Ov/4Oz/zd3/2eb/1uX/yt3/tcz2IFJtOXOfCEt4JV2Hrcjv1ur/5vb/3e3/yd7/v9X/utH7vdP9xNn/xdv/w9n/wtf9zN//yt3/u9L6xdn+y9//v9X7ssn1s8n1vdP5v9X4utL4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EENaAzhLACk8ACU2AB4pEDg+DzdBDjU9EDVBFDlHFThHFDZFEzVEEDVDEzlJFDlMEj5PD0RTEUVYCz9SBjpNATZHAC9DAC09ACg4AC4+ADJBADBAAC4/ADNEBDZJBTpNBztOCj5SCz5VDkBXEEVaD0NYDkBXDD9WD0NbCDxRACo5ACQ0ACAtFzpDETlBDjZAEjdFEzhHFDlHEzhGEDVBCjI8ASo2ACMvACIuACM1ACY5ASs9Ai5BAC0/ACY7ABUnAAQTABckACo6ACw+AzRGBjdJBjtLBDlJATZGADZFATdHBDlJBTpKBDpKCj9SDkNWDENWAC1AACc4ACMzAB4qGTtGEztHEDdBETZEETZEFDdFEzhGEzpHFjtIFjtKG0BOIkRTIkRVGkVSEkFQCjhJAiw6ABkrAAUXAAAKAAAFAA4dACAyAS09BTZGDD1NEUVVFElZFUpaFkpaEEVVDkFVD0RVDkRXD0ZYATNGACc4ACc3ACIyAB0oGj1IGEFNETZEETZDDjVAEDVBEzhFFTpHFDlGFThFETRDCS48BSc1ASMyACIsAB4rABolABIeAAgXAAQUAAAKABEhACEvACQzAy47CTNDCDNGBTVGCDpLEEBREUNTD0NXEEVZEkZaBjdLACY5ACg6ACMuACEsEjo/FDtAEThADDU/CTA5DDQ6DDQ+BSw3ACMtACMrACUsACUsACYtACYuACMrABwpABQiAAkYAAQUAAALAA8eACIwAig3Aio4Bis7DDRHED5PE0BSCj5PBjtLCD9RD0NXCjNIACY7Ayk9ACUyACEoAB0lCC8yDDY4CzM2CzQ5CjM5CTI2By45Ayo1AikyAyoyASkwACcuACcuACUtACQsABomABAdAAgXAAIQAAAHAAkZAB4uAyg4BSo5Bik5BSo6Byw8DzVFF0hYGkpcF0dXETpMAyg6Aig4ACYyACEmACAnABsjBjAyCTAzCDA1CjI1CzQ2CC81AyowASgvACYtACcuACYtASgvACYtACIpABgjAAoYAAQTAAAJAwMFAAkXABsqACUyAyo3Byw6DjA/DDJACS48Cy09FTdIGDpKBCk4BCk3ACYwACEoACEnACEpACAoBiwtBy80CTI0CDAzCjM1Bi4wASktAyoyAikwACcuACctACYtACQsAB0mABQeAAkXAAIQAAAEAAkVABkoASQuBCw1Bis4Bis6CS49CzA/DjNADjA/CSw7Bis6ASgzACMrACQrACAnACQsAiIqEC80CC8zCjI0CzA0Bi0wAyotACgsASgvACcuACUsACYtACQrACMqAB4oABUhAAkVAAEOAAAFAAgRABYiACErBCw0CC86CS48Cy48Cy49Cy4+Ci89DDI+BCs2ACQsACQrACIpAB4mACErABshEi4zBSwuCS4yBCwwBCkuBigtASgrACctACYtACctACYsACMqACEoABokABEdAAUSAAAGAAAFAAYMABMdAB4oAyo1Bi04CC06Ci88CzA/CzA+DC8+Byw3ACUtACUrACEoACAnABslABkk';

export default function RocketPhoto({ src, alt }) {
  const wrapRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const img = imgRef.current;
    if (!wrap || !img) return;
    const canvas = document.createElement('canvas');
    canvas.style.cssText =
      'position:fixed;inset:0;width:100vw;height:100vh;z-index:30;pointer-events:none;display:none;';
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    // 3D metallic cursor the dust becomes.
    const cursorImg = new Image();
    cursorImg.src = src.replace('chanaka-photo.png', 'cursor-3d.png');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Person-only dust: bitmap says which grid cells are the person,
    // colours follow in the same order. Soft round sprite per colour bucket.
    const decode = (b64) => {
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return bytes;
    };
    const bitmap = decode(PERSON_BITMAP_B64);
    const colorBytes = decode(PERSON_COLORS_B64);

    const sprites = [];
    for (let r = 0; r < 8; r++) {
      for (let g = 0; g < 8; g++) {
        for (let b = 0; b < 8; b++) {
          const c = document.createElement('canvas');
          c.width = 32;
          c.height = 32;
          const cctx = c.getContext('2d');
          const grad = cctx.createRadialGradient(16, 16, 0, 16, 16, 16);
          const col = `${r * 36},${g * 36},${b * 36}`;
          grad.addColorStop(0, `rgba(${col},1)`);
          grad.addColorStop(0.4, `rgba(${col},0.85)`);
          grad.addColorStop(1, `rgba(${col},0)`);
          cctx.fillStyle = grad;
          cctx.fillRect(0, 0, 32, 32);
          sprites.push(c);
        }
      }
    }
    const spriteFor = (r, g, b) =>
      sprites[((r >> 5) << 6) | ((g >> 5) << 3) | (b >> 5)];

    // Random point in a mouse-pointer shape: dust gathers into the cursor
    // silhouette, with some dust along the outline so it reads clearly.
    const CURSOR = [
      [0.32, 0.06], // tip
      [0.72, 0.46], // right wing
      [0.52, 0.52], // notch
      [0.62, 0.88], // tail bottom right
      [0.5, 0.95], // tail bottom
      [0.42, 0.58], // tail inner
      [0.3, 0.74], // left bottom
    ];
    const planePoint = () => {
      if (Math.random() < 0.3) {
        const i = Math.floor(Math.random() * CURSOR.length);
        const a = CURSOR[i];
        const b = CURSOR[(i + 1) % CURSOR.length];
        const t = Math.random();
        return [
          a[0] + t * (b[0] - a[0]) + (Math.random() - 0.5) * 0.015,
          a[1] + t * (b[1] - a[1]) + (Math.random() - 0.5) * 0.015,
        ];
      }
      // fan triangles from the tip
      const tris = [
        [CURSOR[0], CURSOR[1], CURSOR[2]],
        [CURSOR[0], CURSOR[2], CURSOR[3]],
        [CURSOR[0], CURSOR[3], CURSOR[4]],
        [CURSOR[0], CURSOR[4], CURSOR[5]],
        [CURSOR[0], CURSOR[5], CURSOR[6]],
      ];
      const pick = Math.random();
      const tri =
        pick < 0.36 ? tris[0]
        : pick < 0.55 ? tris[1]
        : pick < 0.66 ? tris[2]
        : pick < 0.78 ? tris[3]
        : tris[4];
      let r1 = Math.random();
      let r2 = Math.random();
      if (r1 + r2 > 1) { r1 = 1 - r1; r2 = 1 - r2; }
      return [
        tri[0][0] + r1 * (tri[1][0] - tri[0][0]) + r2 * (tri[2][0] - tri[0][0]),
        tri[0][1] + r1 * (tri[1][1] - tri[0][1]) + r2 * (tri[2][1] - tri[0][1]),
      ];
    };

    const clamp01 = (x) => Math.min(1, Math.max(0, x));
    const particles = [];
    let colorIdx = 0;
    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        const idx = row * COLS + col;
        if (!(bitmap[idx >> 3] & (1 << (idx & 7)))) continue;
        const i = colorIdx * 3;
        colorIdx++;
        const u = (col + 0.5) / COLS;
        const v = (row + 0.5) / ROWS;
        const target = planePoint();
        const mixc = (a, b, k) => a + (b - a) * k;
        const skyAmt = clamp01(target[0] * 1.4);
        const pinkAmt = clamp01((target[0] - 0.45) * 1.6 + (target[1] - 0.55) * 0.9);
        const cursorSprite = spriteFor(
          Math.round(mixc(mixc(0, 140, skyAmt), 235, pinkAmt)),
          Math.round(mixc(mixc(175, 205, skyAmt), 70, pinkAmt)),
          Math.round(mixc(mixc(195, 245, skyAmt), 175, pinkAmt))
        );
        particles.push({
          u,
          v,
          sprite: spriteFor(colorBytes[i], colorBytes[i + 1], colorBytes[i + 2]),
          cursorSprite,
          scatterX: (Math.random() - 0.5) * 95 + (u - 0.5) * 45,
          scatterY: -16 - Math.random() * 105 + (v - 0.5) * 35,
          target,
          ringAngle: Math.random() * Math.PI * 2,
          ringRadius: 0.94 + Math.random() * 0.13,
          phase: Math.random() * Math.PI * 2,
          // Crumble starts at the legs and moves up the body.
          delay: (1 - v) * 0.38 + Math.random() * 0.05,
        });
      }
    }

    let raf = 0;
    let smoothY = window.scrollY;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
    };
    resize();
    window.addEventListener('resize', resize);

    const easeOut = (x) => 1 - Math.pow(1 - x, 3);
    const easeInOut = (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
    const lerp = (a, b, t) => a + (b - a) * t;

    // The rocket's path down the page: a gentle S-curve across the screen.
    const pathAt = (t, vw, vh) => [
      vw * (0.5 + 0.3 * Math.sin(t * Math.PI * 2.6 + 0.41)),
      vh * (0.6 + 0.07 * Math.sin(t * Math.PI * 5.2)),
    ];

    const draw = (time) => {
      raf = requestAnimationFrame(draw);
      smoothY += (window.scrollY - smoothY) * (0.2 + Math.min(0.35, Math.abs(window.scrollY - smoothY) / 3000));
      if (Math.abs(window.scrollY - smoothY) < 0.05) smoothY = window.scrollY;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const docH = document.documentElement.scrollHeight;
      const pinDist = vw >= 1024 ? vh * 1.2 : 700;
      const formP = reduced ? 0 : clamp01(smoothY / pinDist);
      const travelRange = Math.max(1, docH - vh - pinDist);
      const travelP = reduced ? 0 : clamp01((smoothY - pinDist) / travelRange);
      const endAlpha = 1 - clamp01((travelP - 0.96) / 0.04);

      if (reduced) {
        img.style.opacity = String(1 - clamp01(window.scrollY / 450));
      }

      if (formP <= 0.001 || endAlpha <= 0.01) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        canvas.style.display = 'none';
        if (!reduced && formP <= 0.001) {
          img.style.opacity = '1';
          img.style.webkitMaskImage = '';
          img.style.maskImage = '';
        }
        return;
      }
      canvas.style.display = 'block';

      // Ring stage: dust forms a thin rotating ring around Projects.
      const projects = document.getElementById('projects');
      let ringAmt = 0;
      if (projects) {
        const ringScroll = projects.offsetTop - vh * 0.3;
        ringAmt = easeInOut(clamp01(1 - Math.abs(smoothY - ringScroll) / (vh * 0.95)));
      }
      const ringCX = vw / 2;
      const ringCY = vh * 0.52;
      const ringR = Math.min(vw, vh) * 0.27;
      const ringSpin = time * 0.000045 + travelP * 2.2;

      // Photo box + object-cover mapping, so dust starts where the person is.
      const rect = wrap.getBoundingClientRect();
      const natW = img.naturalWidth || 864;
      const natH = img.naturalHeight || 1152;
      const scale = Math.max(rect.width / natW, rect.height / natH);
      const dispW = natW * scale;
      const dispH = natH * scale;
      const offX = rect.left + (rect.width - dispW) / 2;
      const offY = rect.top; // object-top
      const homeSpacing = dispW / COLS;

      // The photo itself crumbles from the legs upward: a mask erodes the
      // solid photo from the bottom, in sync with the dust starting there.
      if (!reduced) {
        const frontV = 1 - clamp01(formP / 0.38);
        const frontBox = clamp01((frontV * dispH) / rect.height);
        if (frontBox >= 0.999) {
          img.style.opacity = '1';
          img.style.webkitMaskImage = '';
          img.style.maskImage = '';
        } else if (frontBox <= 0.001) {
          img.style.opacity = '0';
        } else {
          img.style.opacity = '1';
          const mask = `linear-gradient(to bottom, black ${Math.max(0, frontBox * 100 - 4)}%, transparent ${frontBox * 100 + 5}%)`;
          img.style.webkitMaskImage = mask;
          img.style.maskImage = mask;
        }
      }

      // Rocket centre and heading.
      const start = pathAt(0, vw, vh);
      let centerX;
      let centerY;
      let heading;
      if (travelP > 0) {
        const pos = pathAt(travelP, vw, vh);
        const ahead = pathAt(Math.min(1, travelP + 0.004), vw, vh);
        const behind = pathAt(Math.max(0, travelP - 0.004), vw, vh);
        centerX = pos[0];
        centerY = pos[1];
        const journeyHeading = Math.atan2(0.5 + Math.abs(ahead[1] - behind[1]) / vw, (ahead[0] - behind[0]) / vw);
        heading = lerp(0.66, journeyHeading, clamp01(travelP * 6));
      } else {
        const t = easeInOut(formP);
        centerX = lerp(rect.left + rect.width / 2, start[0], t);
        centerY = lerp(rect.top + rect.height * 0.5, start[1], t);
        heading = 0.66;
      }
      const rocketScale = (0.75 + 0.25 * formP) * (1 - 0.3 * clamp01((travelP - 0.96) / 0.04));
      const rocketW = Math.min(vw * 0.34, 380) * rocketScale;
      const rocketH = rocketW * 0.78;
      const guideAngle = Math.max(-0.35, Math.min(0.35, (heading - Math.PI / 2) * 0.25));
      const cosH = Math.cos(guideAngle);
      const sinH = Math.sin(guideAngle);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, vw, vh);

      // Once the dust has gathered, it becomes a solid mouse pointer:
      // the plane fades in as the dust fades out, and dissolves back into
      // dust for the ring stage and on scroll up.
      const guideAlpha =
        easeInOut(clamp01((formP - 0.94) / 0.06)) * (1 - ringAmt) * endAlpha;
      const dustFade = 1 - guideAlpha;

      for (const pt of particles) {
        const local = clamp01((formP - pt.delay) / (1 - pt.delay));
        const s = easeOut(clamp01((local - 0.05) / 0.4));
        const f = easeInOut(clamp01((formP - 0.66 - pt.delay * 0.08) / 0.24));
        const dust = s * (1 - f);
        const flow = dust * (1 - f) * (1 - f) + ringAmt * (1 - ringAmt) * 2.2;

        const homeX = offX + pt.u * dispW;
        const homeY = offY + pt.v * dispH;
        const flowX = Math.sin(homeY * 0.008 + time * 0.0011 + pt.phase) * 14 * flow
          + Math.sin(time * 0.0018 + pt.phase) * (5 * dust + 1.1 * f);
        const flowY = Math.cos(homeX * 0.008 + time * 0.0009 + pt.phase) * 12 * flow
          + Math.cos(time * 0.0015 + pt.phase * 1.7) * (5 * dust + 1.1 * f);
        const scatX = homeX + pt.scatterX * s + flowX;
        const scatY = homeY + pt.scatterY * s + flowY;

        const dx = (pt.target[0] - 0.5) * rocketW;
        const dy = (pt.target[1] - 0.5) * rocketH;
        let targX = centerX + dx * cosH - dy * sinH;
        let targY = centerY + dx * sinH + dy * cosH;

        if (ringAmt > 0.001) {
          const a = pt.ringAngle + ringSpin;
          const rr = ringR * pt.ringRadius;
          targX = lerp(targX, ringCX + Math.cos(a) * rr, ringAmt);
          targY = lerp(targY, ringCY + Math.sin(a) * rr * 0.92, ringAmt);
        }

        const x = lerp(scatX, targX, f);
        const y = lerp(scatY, targY, f);
        const size = lerp(lerp(homeSpacing * 1.45, 5.2, s), 3.4, f) * (1 - guideAlpha * 0.6);
        const flicker = 0.78 + 0.22 * Math.sin(time * 0.004 + pt.phase);
        const fadeIn = clamp01(local / 0.1);
        ctx.globalAlpha = endAlpha * fadeIn * dustFade * (1 - 0.1 * dust)
          * (1 - ringAmt * 0.3)
          * lerp(1, flicker, Math.max(dust, ringAmt * 0.7));
        const baseAlpha = ctx.globalAlpha;
        if (f < 0.98) {
          ctx.globalAlpha = baseAlpha * (1 - f);
          ctx.drawImage(pt.sprite, x - size / 2, y - size / 2, size, size);
        }
        if (f > 0.02) {
          ctx.globalAlpha = baseAlpha * f;
          ctx.drawImage(pt.cursorSprite, x - size / 2, y - size / 2, size, size);
        }
      }

      if (guideAlpha > 0.01) {
        const bob = Math.sin(time * 0.002) * 4 * clamp01(travelP * 6);
        if (cursorImg.complete && cursorImg.naturalWidth > 0) {
          ctx.save();
          ctx.globalAlpha = guideAlpha;
          ctx.translate(centerX, centerY + bob);
          ctx.rotate(guideAngle);
          const ch = rocketH * 0.82;
          const cw = ch * (cursorImg.naturalWidth / cursorImg.naturalHeight);
          ctx.shadowColor = 'rgba(70,50,90,0.35)';
          ctx.shadowBlur = 24;
          ctx.shadowOffsetY = 10;
          ctx.drawImage(cursorImg, -cw / 2, -ch / 2, cw, ch);
          ctx.restore();
        } else {
        ctx.save();
        ctx.globalAlpha = guideAlpha;
        ctx.translate(centerX, centerY + bob);
        ctx.rotate(guideAngle);
        ctx.scale(rocketW, rocketH);
        ctx.translate(-0.5, -0.5);
        const cursorPath = () => {
          ctx.beginPath();
          ctx.moveTo(CURSOR[0][0], CURSOR[0][1]);
          for (let i = 1; i < CURSOR.length; i++) {
            ctx.lineTo(CURSOR[i][0], CURSOR[i][1]);
          }
          ctx.closePath();
        };
        // soft shadow
        ctx.save();
        ctx.translate(0.02, 0.035);
        cursorPath();
        ctx.fillStyle = 'rgba(90,70,50,0.2)';
        ctx.fill();
        ctx.restore();
        // solid white pointer with dark outline, like a real mouse cursor
        cursorPath();
        const cursorGrad = ctx.createLinearGradient(0.25, 0.2, 0.7, 0.8);
        cursorGrad.addColorStop(0, '#ffffff');
        cursorGrad.addColorStop(1, '#ece5d8');
        ctx.fillStyle = cursorGrad;
        ctx.fill();
        ctx.strokeStyle = '#1c1917';
        ctx.lineWidth = 2.4 / rocketW;
        ctx.lineJoin = 'round';
        ctx.stroke();
        ctx.restore();
        }

        // click ripple at the cursor tip while it guides down the page
        const tipX = centerX + ((CURSOR[0][0] - 0.5) * rocketW) * Math.cos(guideAngle)
          - ((CURSOR[0][1] - 0.5) * rocketH) * Math.sin(guideAngle);
        const tipY = centerY + bob + ((CURSOR[0][0] - 0.5) * rocketW) * Math.sin(guideAngle)
          + ((CURSOR[0][1] - 0.5) * rocketH) * Math.cos(guideAngle);
        for (let k = 0; k < 2; k++) {
          const phase = ((time * 0.00045) + k * 0.5) % 1;
          ctx.beginPath();
          ctx.arc(tipX, tipY, 6 + phase * 30, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(124,58,237,${(1 - phase) * 0.35 * guideAlpha})`;
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      canvas.remove();
    };
  }, []);

  return (
    <div ref={wrapRef} className="relative aspect-[3/4] lg:aspect-auto lg:h-full overflow-hidden">
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className="absolute inset-0 w-full h-full object-cover object-top"
      />
    </div>
  );
}
