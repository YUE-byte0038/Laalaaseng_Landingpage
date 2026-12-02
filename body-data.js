import { createMedia } from './media.js';

// Layout metrics and copy from the existing desktop and mobile Figma long pages.
const layouts = [
  { width: 1280, height: 7589, nodes: [
    {"id":"611:1567","name":"结尾","p":-1,"type":"FRAME","box":[-3,7289,1283,300],"bg":"#49261d"},
    {"id":"179:185","name":"Hero","p":0,"type":"FRAME","box":[3,-720,1280,720],"clip":1,"asset":"body-179-185.webp"},
    {"id":"179:186","name":"Headline文案","p":0,"type":"FRAME","box":[443,-80,400,348]},
    {"id":"179:187","name":"Ready to Stop Searching?","p":2,"type":"TEXT","box":[-300,-24,1000,315],"bg":"#fffdf9","text":"Ready to Stop Searching?","size":60,"weight":500,"align":"CENTER","vertical":"CENTER","line":{"unit":"PERCENT","value":110.00000238418579},"space":{"unit":"PERCENT","value":-1}},
    {"id":"179:193","name":"Get a launch alert when SPINWORK goes live on Kickstarter.","p":2,"type":"TEXT","box":[-13,201,425,22],"bg":"#fffdf9","text":"Get a launch alert when SPINWORK goes live on Kickstarter.","size":18,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-1}},
    {"id":"611:1575","name":"Frame 1","p":2,"type":"FRAME","box":[-7,243,619,44]},
    {"id":"611:1576","name":"button按键","p":5,"type":"FRAME","box":[0,56,412.821,44],"bg":"#fe5000","r":18},
    {"id":"611:1577","name":"Sign Up","p":6,"type":"TEXT","box":[153,4,107,36],"bg":"#fffdf9","text":"Sign  Up","size":30,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-2}},
    {"id":"611:1578","name":"邮件","p":5,"type":"FRAME","box":[0,0,412.667,44],"bg":"#ffffff","r":18},
    {"id":"611:1579","name":"Enter your email","p":8,"type":"TEXT","box":[25,11,159,22],"opacity":0.30000001192092896,"bg":"#575757","text":"Enter your email","size":18,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-1}},
    {"id":"179:58","name":"Intro section痛点共鸣","p":-1,"type":"FRAME","box":[250,0,1030,826],"border":["#0000001a",[0,0,0,1],"INSIDE"]},
    {"id":"179:59","name":"Content","p":10,"type":"FRAME","box":[32,32,966,264]},
    {"id":"179:60","name":"Does This Look Familiar ?","p":11,"type":"TEXT","box":[0,0,419,132],"bg":"#000000","text":"Does This \nLook Familiar ?","size":60,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":110.00000238418579},"space":{"unit":"PERCENT","value":-1}},
    {"id":"179:61","name":"Searching. Digging. Stopping halfway because one critical part is missing. Sound familiar? Every missing screw. Every misplaced tool. Every interruption. Breaks your creative momentum. The real problem isn't clutter. It's losing focus.","p":11,"type":"TEXT","box":[451,0,515,264],"bg":"#575757","text":"Searching.\nDigging.\nStopping halfway because one critical part is missing.\nSound familiar?\n\nEvery missing screw. Every misplaced tool. Every interruption.\n\nBreaks your creative momentum.\nThe real problem isn't clutter.\nIt's losing focus.","size":18,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-1}},
    {"id":"179:62","name":"IMG","p":10,"type":"FRAME","box":[32,326,966,500],"clip":1,"asset":"body-179-62.webp"},
    {"id":"179:67","name":"Intro section解决方案","p":-1,"type":"FRAME","box":[250,826,1030,902],"border":["#0000001a",[0,0,0,1],"INSIDE"]},
    {"id":"179:68","name":"Content","p":15,"type":"FRAME","box":[32,32,966,308]},
    {"id":"179:69","name":"A Better Workflow Starts with a Spin.","p":16,"type":"TEXT","box":[0,0,419,264],"bg":"#000000","text":"A Better Workflow Starts \nwith a Spin.","size":60,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":110.00000238418579},"space":{"unit":"PERCENT","value":-1}},
    {"id":"179:70","name":"With one simple rotation, the parts you need come directly to you. No digging. No guessing. No wasted time. Just: Spin.  Find.  Done.","p":16,"type":"TEXT","box":[451,0,515,308],"bg":"#575757","text":"With one simple rotation, the parts you need come directly to you.\n\nNo digging.\nNo guessing.\nNo wasted time.\n\nJust:\n\nSpin. \nFind. \nDone.","size":18,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-1}},
    {"id":"179:71","name":"IMG","p":15,"type":"FRAME","box":[32,370,966,500],"clip":1,"asset":"body-179-71.webp"},
    {"id":"179:76","name":"Strategy section核心卖点01","p":-1,"type":"FRAME","box":[250,1728,1030,690],"border":["#0000001a",[1,0,0,1],"INSIDE"]},
    {"id":"179:77","name":"Header","p":20,"type":"FRAME","box":[32,32,966,624.205]},
    {"id":"179:78","name":"Title","p":21,"type":"FRAME","box":[0,0,467,264]},
    {"id":"179:79","name":"Brand Strategy","p":22,"type":"TEXT","box":[0,0,353,264],"text":"01  \nOne Spin. Instant Access.","size":60,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":110.00000238418579},"space":{"unit":"PERCENT","value":-1},"spans":[{"text":"01","size":60,"weight":500,"color":"#fe5000","decoration":"NONE","space":{"unit":"PERCENT","value":-1}},{"text":"  \nOne Spin. Instant Access.","size":60,"weight":500,"color":"#000000","decoration":"NONE","space":{"unit":"PERCENT","value":-1}}]},
    {"id":"179:80","name":"Content","p":21,"type":"FRAME","box":[499,0,467,624.205]},
    {"id":"179:81","name":"Turn every project from \"Where is it?\" to \"Let's do this.\"","p":24,"type":"TEXT","box":[0,0,467,110],"bg":"#575757","text":"Turn every project from\n\n\"Where is it?\"\nto\n\"Let's do this.\"","size":18,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-1}},
    {"id":"179:82","name":"Image","p":24,"type":"RECTANGLE","box":[0,142,467,482.205],"asset":"body-179-82.webp"},
    {"id":"179:83","name":"Strategy section核心卖点02","p":-1,"type":"FRAME","box":[250,2418,1030,712],"border":["#0000001a",[1,0,0,1],"INSIDE"]},
    {"id":"179:84","name":"Header","p":27,"type":"FRAME","box":[32,32,966,646.205]},
    {"id":"179:85","name":"Title","p":28,"type":"FRAME","box":[0,0,467,330]},
    {"id":"179:86","name":"Brand Strategy","p":29,"type":"TEXT","box":[0,0,353,330],"text":"02  \nSee Everything\nat \na Glance.","size":60,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":110.00000238418579},"space":{"unit":"PERCENT","value":-1},"spans":[{"text":"02","size":60,"weight":500,"color":"#fe5000","decoration":"NONE","space":{"unit":"PERCENT","value":-1}},{"text":"  \nSee Everything\nat \na Glance.","size":60,"weight":500,"color":"#000000","decoration":"NONE","space":{"unit":"PERCENT","value":-1}}]},
    {"id":"179:87","name":"Content","p":28,"type":"FRAME","box":[499,0,467,646.205]},
    {"id":"179:88","name":"Visible storage. No digging. No guesswork. Everything exactly where you expect it.","p":31,"type":"TEXT","box":[0,0,467,132],"bg":"#575757","text":"Visible storage.\n\nNo digging. No guesswork.\n\nEverything exactly where you expect it.","size":18,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-1}},
    {"id":"179:89","name":"Image","p":31,"type":"RECTANGLE","box":[0,164,467,482.205],"asset":"body-179-89.webp"},
    {"id":"179:90","name":"Strategy section核心卖点03","p":-1,"type":"FRAME","box":[250,3130,1030,734],"border":["#0000001a",[1,0,0,1],"INSIDE"]},
    {"id":"179:91","name":"Header","p":34,"type":"FRAME","box":[32,32,966,668.205]},
    {"id":"179:92","name":"Title","p":35,"type":"FRAME","box":[0,0,467,330]},
    {"id":"179:93","name":"Brand Strategy","p":36,"type":"TEXT","box":[0,0,353,330],"text":"03  \nBuilt \nAround \nYour Workflow.","size":60,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":110.00000238418579},"space":{"unit":"PERCENT","value":-1},"spans":[{"text":"03","size":60,"weight":500,"color":"#fe5000","decoration":"NONE","space":{"unit":"PERCENT","value":-1}},{"text":"  \nBuilt \nAround \nYour Workflow.","size":60,"weight":500,"color":"#000000","decoration":"NONE","space":{"unit":"PERCENT","value":-1}}]},
    {"id":"179:94","name":"Content","p":35,"type":"FRAME","box":[499,0,467,668.205]},
    {"id":"179:95","name":"Modular.  Flexible.  Expandable. Organize your workspace your way.","p":38,"type":"TEXT","box":[0,0,467,154],"bg":"#575757","text":"Modular. \nFlexible. \nExpandable.\n\nOrganize your workspace your way.","size":18,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-1}},
    {"id":"179:96","name":"Image","p":38,"type":"RECTANGLE","box":[0,186,467,482.205],"asset":"body-179-96.webp"},
    {"id":"179:97","name":"Personality Section产品原型","p":-1,"type":"FRAME","box":[250,4795,1030,1075],"border":["#0000001a",[1,0,0,1],"INSIDE"]},
    {"id":"179:98","name":"Header","p":41,"type":"FRAME","box":[32,32,966,230]},
    {"id":"179:99","name":"Title","p":42,"type":"FRAME","box":[0,0,467,132]},
    {"id":"179:100","name":"Prototype Story","p":43,"type":"TEXT","box":[0,0,267,132],"bg":"#000000","text":"Prototype\nStory","size":60,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":110.00000238418579},"space":{"unit":"PERCENT","value":-1}},
    {"id":"179:101","name":"Number","p":43,"type":"FRAME","box":[271,0,196,132]},
    {"id":"179:102","name":"Text","p":42,"type":"FRAME","box":[499,0,467,198]},
    {"id":"179:103","name":"More than a year of development. 120+ hours of prototype printing. 17 major design iterations. Every rotation. Every connector. Every detail refined for daily use.","p":46,"type":"TEXT","box":[0,0,467,198],"bg":"#575757","text":"More than a year of development.\n\n120+ hours of prototype printing.\n\n17 major design iterations.\n\nEvery rotation. \nEvery connector. Every detail refined for daily use.","size":18,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-1}},
    {"id":"179:104","name":"IMG","p":41,"type":"FRAME","box":[32,292,966,500],"clip":1,"asset":"body-179-104.webp","video":1},
    {"id":"179:105","name":"Diagram 4","p":41,"type":"FRAME","box":[32,822,966,253]},
    {"id":"179:106","name":"Section header","p":49,"type":"FRAME","box":[0,0,966,26]},
    {"id":"179:107","name":"Iterating the Prototype","p":50,"type":"TEXT","box":[0,0,219,26],"bg":"#000000","text":"Iterating the Prototype","size":22,"weight":600,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-1}},
    {"id":"179:108","name":"Grid","p":49,"type":"FRAME","box":[0,36,966,187]},
    {"id":"179:109","name":"Row 1","p":52,"type":"FRAME","box":[0,0,966,187]},
    {"id":"179:110","name":"Item 1","p":53,"type":"FRAME","box":[0,0,311.333,187]},
    {"id":"179:111","name":"IMG","p":54,"type":"FRAME","box":[0,0,311,161],"clip":1,"asset":"body-179-111.webp"},
    {"id":"179:112","name":"Label","p":54,"type":"FRAME","box":[0,171,311.333,16]},
    {"id":"179:113","name":"Form & Structure Exploration","p":56,"type":"TEXT","box":[0,0,169,16],"bg":"#000000","text":"Form & Structure Exploration","size":13,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-1}},
    {"id":"179:114","name":"Item 2","p":53,"type":"FRAME","box":[327.333,0,311.333,187]},
    {"id":"179:115","name":"IMG","p":58,"type":"FRAME","box":[0,0,311,161],"clip":1,"asset":"body-179-115.webp"},
    {"id":"179:116","name":"Label","p":58,"type":"FRAME","box":[0,171,311.333,16]},
    {"id":"179:117","name":"Mold Development for Components","p":60,"type":"TEXT","box":[0,0,209,16],"bg":"#000000","text":"Mold Development for Components","size":13,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-1}},
    {"id":"179:118","name":"Item 3","p":53,"type":"FRAME","box":[654.667,0,311.333,187]},
    {"id":"179:119","name":"IMG","p":62,"type":"FRAME","box":[0,0,311,161],"clip":1,"asset":"body-179-119.webp"},
    {"id":"179:120","name":"Label","p":62,"type":"FRAME","box":[0,171,311.333,16]},
    {"id":"179:121","name":"Material Testing","p":64,"type":"TEXT","box":[0,0,90,16],"bg":"#000000","text":"Material Testing","size":13,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-1}},
    {"id":"179:122","name":"Art Direction Section使用场景","p":-1,"type":"FRAME","box":[250,3864,1030,899.725],"border":["#0000001a",[1,0,0,1],"INSIDE"]},
    {"id":"179:123","name":"Header","p":66,"type":"FRAME","box":[0,0,1030,152]},
    {"id":"179:124","name":"Title","p":67,"type":"FRAME","box":[32,20,966,132]},
    {"id":"179:125","name":"Built for Creators","p":68,"type":"TEXT","box":[0,0,234,132],"bg":"#000000","text":"Built for \nCreators","size":60,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":110.00000238418579},"space":{"unit":"PERCENT","value":-1}},
    {"id":"179:126","name":"Number","p":68,"type":"FRAME","box":[238,0,728,132]},
    {"id":"179:127","name":"Photo grid","p":66,"type":"FRAME","box":[0,217,1030,682.725]},
    {"id":"179:128","name":"Row 1","p":71,"type":"FRAME","box":[32,0,966,321.363]},
    {"id":"179:129","name":"Image 1","p":72,"type":"FRAME","box":[0,0,467,321.363]},
    {"id":"179:130","name":"Image 1","p":73,"type":"FRAME","box":[0,0,467,295.363],"asset":"body-179-130.webp"},
    {"id":"179:131","name":"Description","p":73,"type":"FRAME","box":[0,305.363,467,16]},
    {"id":"179:132","name":"3D Printing & Engineering","p":75,"type":"TEXT","box":[0,0,467,16],"bg":"#000000","text":"3D Printing & Engineering","size":13,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-1}},
    {"id":"179:133","name":"Image 2","p":72,"type":"FRAME","box":[499,0,467,321.363]},
    {"id":"179:134","name":"Image 2","p":77,"type":"FRAME","box":[0,0,467,295.363],"asset":"body-179-134.webp"},
    {"id":"179:135","name":"Description","p":77,"type":"FRAME","box":[0,305.363,467,16]},
    {"id":"179:136","name":"LEGO Building","p":79,"type":"TEXT","box":[0,0,467,16],"bg":"#000000","text":"LEGO Building","size":13,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-1}},
    {"id":"179:137","name":"Row 2","p":71,"type":"FRAME","box":[32,361.363,966,321.363]},
    {"id":"179:138","name":"Image 1","p":81,"type":"FRAME","box":[0,0,467,321.363]},
    {"id":"179:139","name":"Image 1","p":82,"type":"FRAME","box":[0,0,467,295.363],"asset":"body-179-139.webp"},
    {"id":"179:140","name":"Description","p":82,"type":"FRAME","box":[0,305.363,467,16]},
    {"id":"179:141","name":"Jewelry Making","p":84,"type":"TEXT","box":[0,0,467,16],"bg":"#000000","text":"Jewelry Making","size":13,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-1}},
    {"id":"179:142","name":"Image 2","p":81,"type":"FRAME","box":[499,0,467,321.363]},
    {"id":"179:143","name":"Image 2","p":86,"type":"FRAME","box":[0,0,467,295.363],"asset":"body-179-143.webp"},
    {"id":"179:144","name":"Description","p":86,"type":"FRAME","box":[0,305.363,467,16]},
    {"id":"179:145","name":"Woodworking","p":88,"type":"TEXT","box":[0,0,467,16],"bg":"#000000","text":"Woodworking","size":13,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-1}},
    {"id":"179:170","name":"Table of contents福利","p":-1,"type":"FRAME","box":[250,5870,1030,699],"clip":1,"border":["#0000001a",[1,0,0,1],"INSIDE"]},
    {"id":"179:171","name":"Join Early. Get More.","p":90,"type":"TEXT","box":[32,32,280,132],"bg":"#000000","text":"Join Early. \nGet More.","size":60,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":110.00000238418579},"space":{"unit":"PERCENT","value":-1}},
    {"id":"611:1545","name":"Content","p":90,"type":"FRAME","box":[532,32,466,626]},
    {"id":"611:1547","name":"Image","p":92,"type":"RECTANGLE","box":[0,0,466,626],"asset":"body-611-1547.webp"},
    {"id":"179:172","name":"List","p":-1,"type":"FRAME","box":[282,6238,466,266]},
    {"id":"179:173","name":"List 1","p":94,"type":"FRAME","box":[0,0,466,36]},
    {"id":"179:174","name":"Subscribers will receive:","p":95,"type":"TEXT","box":[0,0,312,36],"bg":"#000000","text":"Subscribers will receive:","size":30,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-2}},
    {"id":"179:175","name":"List 2","p":94,"type":"FRAME","box":[0,46,466,36]},
    {"id":"179:176","name":"01 Kickstarter launch reminder","p":97,"type":"TEXT","box":[0,0,404,36],"text":"01 Kickstarter launch reminder","size":30,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-2},"spans":[{"text":"01","size":30,"weight":500,"color":"#575757","decoration":"NONE","space":{"unit":"PERCENT","value":-2}},{"text":" Kickstarter launch reminder","size":30,"weight":500,"color":"#000000","decoration":"NONE","space":{"unit":"PERCENT","value":-2}}]},
    {"id":"179:177","name":"List 3","p":94,"type":"FRAME","box":[0,92,466,36]},
    {"id":"179:178","name":"02 Super Early Bird Price","p":99,"type":"TEXT","box":[0,0,321,36],"text":"02 Super Early Bird Price","size":30,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-2},"spans":[{"text":"02","size":30,"weight":500,"color":"#575757","decoration":"NONE","space":{"unit":"PERCENT","value":-2}},{"text":" Super Early Bird Price","size":30,"weight":500,"color":"#000000","decoration":"NONE","space":{"unit":"PERCENT","value":-2}}]},
    {"id":"179:179","name":"List 4","p":94,"type":"FRAME","box":[0,138,466,36]},
    {"id":"179:180","name":"03 Exclusive launch rewards","p":101,"type":"TEXT","box":[0,0,367,36],"text":"03 Exclusive launch rewards","size":30,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-2},"spans":[{"text":"03","size":30,"weight":500,"color":"#575757","decoration":"NONE","space":{"unit":"PERCENT","value":-2}},{"text":" Exclusive launch rewards","size":30,"weight":500,"color":"#000000","decoration":"NONE","space":{"unit":"PERCENT","value":-2}}]},
    {"id":"179:181","name":"List 5","p":94,"type":"FRAME","box":[0,184,466,36]},
    {"id":"179:182","name":"04 Behind-the-scenes updates","p":103,"type":"TEXT","box":[0,0,411,36],"text":"04 Behind-the-scenes updates","size":30,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-2},"spans":[{"text":"04","size":30,"weight":500,"color":"#575757","decoration":"NONE","space":{"unit":"PERCENT","value":-2}},{"text":" Behind-the-scenes updates","size":30,"weight":500,"color":"#000000","decoration":"NONE","space":{"unit":"PERCENT","value":-2}}]},
    {"id":"179:183","name":"List 6","p":94,"type":"FRAME","box":[0,230,466,36]},
    {"id":"179:184","name":"05 First access before the public","p":105,"type":"TEXT","box":[0,0,427,36],"text":"05 First access before the public","size":30,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-2},"spans":[{"text":"05","size":30,"weight":500,"color":"#575757","decoration":"NONE","space":{"unit":"PERCENT","value":-2}},{"text":" First access before the public","size":30,"weight":500,"color":"#000000","decoration":"NONE","space":{"unit":"PERCENT","value":-2}}]}
  ] },
  { width: 375, height: 6892, nodes: [
    {"id":"56:2085","name":"Intro section痛点共鸣","p":-1,"type":"FRAME","box":[0,22,375,1364]},
    {"id":"56:2086","name":"Content","p":0,"type":"FRAME","box":[20,32,335,312]},
    {"id":"56:2087","name":"Does This Look Familiar?","p":1,"type":"TEXT","box":[0,0,335,33],"bg":"#000000","text":"Does This Look Familiar?","size":30,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":110.00000238418579},"space":{"unit":"PERCENT","value":-1}},
    {"id":"56:2088","name":"Searching. Digging. Stopping halfway because one critical part is missing. Sound familiar? Every missing screw. Every misplaced tool. Every interruption. Breaks your creative momentum. The real problem isn't clutter. It's losing focus.","p":1,"type":"TEXT","box":[0,65,335,247],"bg":"#575757","text":"Searching.\nDigging.\nStopping halfway because one critical part is missing.\nSound familiar?\n\nEvery missing screw. Every misplaced tool. Every interruption.\n\nBreaks your creative momentum.\nThe real problem isn't clutter.\nIt's losing focus.","size":16,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":0}},
    {"id":"60:319","name":"IMG","p":0,"type":"FRAME","box":[20,374,335,243],"clip":1,"asset":"body-60-319.webp"},
    {"id":"60:325","name":"Content","p":0,"type":"FRAME","box":[20,647,335,364]},
    {"id":"60:326","name":"A Better Workflow Starts with a Spin.","p":5,"type":"TEXT","box":[0,0,335,66],"bg":"#000000","text":"A Better Workflow \nStarts with a Spin.","size":30,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":110.00000238418579},"space":{"unit":"PERCENT","value":-1}},
    {"id":"60:327","name":"With one simple rotation, the parts you need come directly to you. No digging. No guessing. No wasted time. Just: Spin.  Find.  Done.","p":5,"type":"TEXT","box":[0,98,335,266],"bg":"#575757","text":"With one simple rotation, the parts you need come directly to you.\n\nNo digging.\nNo guessing.\nNo wasted time.\n\nJust:\n\nSpin.\n Find.\n Done.","size":16,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":0}},
    {"id":"60:328","name":"IMG","p":0,"type":"FRAME","box":[20,1041,335,243],"clip":1,"asset":"body-60-328.webp"},
    {"id":"56:2104","name":"Strategy section核心卖点01","p":-1,"type":"FRAME","box":[0,1386,375,662.907],"border":["#0000001a",[1,0,0,0],"INSIDE"]},
    {"id":"56:2105","name":"Header","p":9,"type":"FRAME","box":[20,32,335,550.907]},
    {"id":"56:2106","name":"Title","p":10,"type":"FRAME","box":[0,0,335,66]},
    {"id":"56:2107","name":"Brand Strategy","p":11,"type":"TEXT","box":[0,0,335,66],"text":"01  One Spin. \nInstant Access.","size":30,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":110.00000238418579},"space":{"unit":"PERCENT","value":-1},"spans":[{"text":"01","size":30,"weight":500,"color":"#fe5000","decoration":"NONE","space":{"unit":"PERCENT","value":-1}},{"text":"  One Spin. \nInstant Access.","size":30,"weight":500,"color":"#000000","decoration":"NONE","space":{"unit":"PERCENT","value":-1}}]},
    {"id":"56:2108","name":"Content","p":10,"type":"FRAME","box":[0,78,335,472.907]},
    {"id":"56:2109","name":"Turn every project from \"Where is it?\" to \"Let's do this.\"","p":13,"type":"TEXT","box":[0,0,335,95],"bg":"#575757","text":"Turn every project from\n\n\"Where is it?\"\nto\n\"Let's do this.\"","size":16,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":0}},
    {"id":"56:2110","name":"Image","p":13,"type":"RECTANGLE","box":[0,127,335,345.907],"asset":"body-56-2110.webp"},
    {"id":"60:350","name":"Strategy section核心卖点02","p":-1,"type":"FRAME","box":[0,2048.907,375,681.907],"border":["#0000001a",[1,0,0,0],"INSIDE"]},
    {"id":"60:351","name":"Header","p":16,"type":"FRAME","box":[20,32,335,569.907]},
    {"id":"60:352","name":"Title","p":17,"type":"FRAME","box":[0,0,335,66]},
    {"id":"60:353","name":"Brand Strategy","p":18,"type":"TEXT","box":[0,0,335,66],"text":"02  See Everything \nat a Glance.","size":30,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":110.00000238418579},"space":{"unit":"PERCENT","value":-1},"spans":[{"text":"02","size":30,"weight":500,"color":"#fe5000","decoration":"NONE","space":{"unit":"PERCENT","value":-1}},{"text":"  See Everything \nat a Glance.","size":30,"weight":500,"color":"#000000","decoration":"NONE","space":{"unit":"PERCENT","value":-1}}]},
    {"id":"60:354","name":"Content","p":17,"type":"FRAME","box":[0,78,335,491.907]},
    {"id":"60:355","name":"Visible storage. No digging. No guesswork. Everything exactly where you expect it.","p":20,"type":"TEXT","box":[0,0,335,114],"bg":"#575757","text":"Visible storage.\n\nNo digging. No guesswork.\n\nEverything exactly where you expect it.","size":16,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":0}},
    {"id":"60:356","name":"Image","p":20,"type":"RECTANGLE","box":[0,146,335,345.907],"asset":"body-60-356.webp"},
    {"id":"60:334","name":"Strategy section核心卖点03","p":-1,"type":"FRAME","box":[0,2730.814,375,700.907],"border":["#0000001a",[1,0,0,0],"INSIDE"]},
    {"id":"60:335","name":"Header","p":23,"type":"FRAME","box":[20,32,335,588.907]},
    {"id":"60:336","name":"Title","p":24,"type":"FRAME","box":[0,0,335,66]},
    {"id":"60:337","name":"Brand Strategy","p":25,"type":"TEXT","box":[0,0,335,66],"text":"03  Built Around \nYour Workflow.","size":30,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":110.00000238418579},"space":{"unit":"PERCENT","value":-1},"spans":[{"text":"03","size":30,"weight":500,"color":"#fe5000","decoration":"NONE","space":{"unit":"PERCENT","value":-1}},{"text":"  Built Around \nYour Workflow.","size":30,"weight":500,"color":"#000000","decoration":"NONE","space":{"unit":"PERCENT","value":-1}}]},
    {"id":"60:338","name":"Content","p":24,"type":"FRAME","box":[0,78,335,510.907]},
    {"id":"60:339","name":"Modular.  Flexible.  Expandable. Organize your workspace your way.","p":27,"type":"TEXT","box":[0,0,335,133],"bg":"#575757","text":"Modular. \nFlexible. \nExpandable.\n\nOrganize your workspace your way.","size":16,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":0}},
    {"id":"60:340","name":"Image","p":27,"type":"RECTANGLE","box":[0,165,335,345.907],"asset":"body-60-340.webp"},
    {"id":"56:2364","name":"Art Direction Section","p":-1,"type":"FRAME","box":[0,3431.721,375,1190]},
    {"id":"56:2365","name":"Header","p":30,"type":"FRAME","box":[0,0,375,56],"border":["#0000001a",[1,0,0,0],"INSIDE"]},
    {"id":"56:2366","name":"Title","p":31,"type":"FRAME","box":[20,20,335,36]},
    {"id":"56:2367","name":"Built for Creators","p":32,"type":"TEXT","box":[0,3,227,33],"bg":"#000000","text":"Built for Creators","size":30,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":110.00000238418579},"space":{"unit":"PERCENT","value":-1}},
    {"id":"56:2368","name":"Number","p":32,"type":"FRAME","box":[231,0,104,36]},
    {"id":"56:2370","name":"Photo grid","p":30,"type":"FRAME","box":[0,88,375,1102]},
    {"id":"56:2371","name":"Row 1","p":35,"type":"FRAME","box":[20,0,335,515]},
    {"id":"56:2372","name":"Image 1","p":36,"type":"FRAME","box":[0,0,335,238]},
    {"id":"56:2373","name":"Image 1","p":37,"type":"FRAME","box":[0,0,335,212],"asset":"body-56-2373.webp"},
    {"id":"56:2374","name":"Description","p":37,"type":"FRAME","box":[0,222,335,16]},
    {"id":"56:2375","name":"3D Printing & Engineering","p":39,"type":"TEXT","box":[0,0,335,16],"bg":"#000000","text":"3D Printing & Engineering","size":13,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-1}},
    {"id":"56:2377","name":"Image 2","p":36,"type":"FRAME","box":[0,278,335,237]},
    {"id":"56:2378","name":"Image 2","p":41,"type":"FRAME","box":[0,0,335,211],"asset":"body-56-2378.webp"},
    {"id":"56:2379","name":"Description","p":41,"type":"FRAME","box":[0,221,335,16]},
    {"id":"56:2380","name":"LEGO Building","p":43,"type":"TEXT","box":[0,0,335,16],"bg":"#000000","text":"LEGO Building","size":13,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-1}},
    {"id":"56:2382","name":"Row 2","p":35,"type":"FRAME","box":[20,555,335,547]},
    {"id":"56:2383","name":"Image 1","p":45,"type":"FRAME","box":[0,0,335,237]},
    {"id":"56:2384","name":"Image 1","p":46,"type":"FRAME","box":[0,0,335,211],"asset":"body-56-2384.webp"},
    {"id":"56:2385","name":"Description","p":46,"type":"FRAME","box":[0,221,335,16]},
    {"id":"56:2386","name":"Jewelry Making","p":48,"type":"TEXT","box":[0,0,335,16],"bg":"#000000","text":"Jewelry Making","size":13,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-1}},
    {"id":"56:2388","name":"Image 2","p":45,"type":"FRAME","box":[0,277,335,237]},
    {"id":"56:2389","name":"Image 2","p":50,"type":"FRAME","box":[0,0,335,211],"asset":"body-56-2389.webp"},
    {"id":"56:2390","name":"Description","p":50,"type":"FRAME","box":[0,221,335,16]},
    {"id":"56:2391","name":"Woodworking","p":52,"type":"TEXT","box":[0,0,335,16],"bg":"#000000","text":"Woodworking","size":13,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-1}},
    {"id":"56:2112","name":"Personality Section","p":-1,"type":"FRAME","box":[0,4621.721,375,1244],"border":["#0000001a",[1,0,0,0],"INSIDE"]},
    {"id":"56:2113","name":"Header","p":54,"type":"FRAME","box":[20,32,335,216]},
    {"id":"56:2114","name":"Title","p":55,"type":"FRAME","box":[0,0,335,33]},
    {"id":"56:2115","name":"Prototype Story","p":56,"type":"TEXT","box":[0,0,212,33],"bg":"#000000","text":"Prototype Story","size":30,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":110.00000238418579},"space":{"unit":"PERCENT","value":-1}},
    {"id":"56:2116","name":"Number","p":56,"type":"FRAME","box":[216,0,119,33]},
    {"id":"56:2117","name":"Text","p":55,"type":"FRAME","box":[0,45,335,171]},
    {"id":"56:2118","name":"More than a year of development. 120+ hours of prototype printing. 17 major design iterations. Every rotation. Every connector. Every detail refined for daily use.","p":59,"type":"TEXT","box":[0,0,335,171],"bg":"#575757","text":"More than a year of development.\n\n120+ hours of prototype printing.\n\n17 major design iterations.\n\nEvery rotation. Every connector. Every detail refined for daily use.","size":16,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":0}},
    {"id":"56:2119","name":"IMG","p":54,"type":"FRAME","box":[20,278,335,243.441],"clip":1,"asset":"body-56-2119.webp","video":1},
    {"id":"60:465","name":"Diagram 4","p":54,"type":"FRAME","box":[20,551.441,335,665]},
    {"id":"60:466","name":"Section header","p":62,"type":"FRAME","box":[0,0,335,26]},
    {"id":"60:467","name":"Iterating the Prototype","p":63,"type":"TEXT","box":[0,0,219,26],"bg":"#000000","text":"Iterating the Prototype","size":22,"weight":600,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-1}},
    {"id":"60:468","name":"Grid","p":62,"type":"FRAME","box":[0,36,335,629]},
    {"id":"60:469","name":"Row 1","p":65,"type":"FRAME","box":[0,0,335,629]},
    {"id":"60:470","name":"Item 1","p":66,"type":"FRAME","box":[0,0,335,199]},
    {"id":"60:471","name":"IMG","p":67,"type":"FRAME","box":[0,0,335,173],"clip":1,"asset":"body-60-471.webp"},
    {"id":"60:472","name":"Label","p":67,"type":"FRAME","box":[0,183,335,16]},
    {"id":"60:476","name":"Form & Structure Exploration","p":69,"type":"TEXT","box":[0,0,169,16],"bg":"#000000","text":"Form & Structure Exploration","size":13,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-1}},
    {"id":"60:477","name":"Item 2","p":66,"type":"FRAME","box":[0,215,335,199]},
    {"id":"60:478","name":"IMG","p":71,"type":"FRAME","box":[0,0,335,173],"clip":1,"asset":"body-60-478.webp"},
    {"id":"60:479","name":"Label","p":71,"type":"FRAME","box":[0,183,335,16]},
    {"id":"60:483","name":"Mold Development for Components","p":73,"type":"TEXT","box":[0,0,209,16],"bg":"#000000","text":"Mold Development for Components","size":13,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-1}},
    {"id":"60:484","name":"Item 3","p":66,"type":"FRAME","box":[0,430,335,199]},
    {"id":"60:485","name":"IMG","p":75,"type":"FRAME","box":[0,0,335,173],"clip":1,"asset":"body-60-485.webp"},
    {"id":"60:486","name":"Label","p":75,"type":"FRAME","box":[0,183,335,16]},
    {"id":"60:490","name":"Material Testing","p":77,"type":"TEXT","box":[0,0,90,16],"bg":"#000000","text":"Material Testing","size":13,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-1}},
    {"id":"56:2089","name":"Table of contents","p":-1,"type":"FRAME","box":[0,5865.721,375,627],"clip":1,"border":["#0000001a",[1,0,0,0],"INSIDE"]},
    {"id":"56:2090","name":"Join Early. Get More.","p":79,"type":"TEXT","box":[20,32,335,58],"bg":"#000000","text":"Join Early. \nGet More.","size":24,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-2}},
    {"id":"611:1581","name":"Item 3","p":79,"type":"FRAME","box":[20,120,335,173]},
    {"id":"611:1582","name":"IMG","p":81,"type":"FRAME","box":[0,0,335,173],"clip":1,"asset":"body-611-1582.webp"},
    {"id":"56:2091","name":"List","p":79,"type":"FRAME","box":[20,323,335,224]},
    {"id":"56:2092","name":"List 1","p":83,"type":"FRAME","box":[0,0,335,29]},
    {"id":"56:2093","name":"Subscribers will receive:","p":84,"type":"TEXT","box":[0,0,250,29],"bg":"#ffffff","text":"Subscribers will receive:","size":24,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-2}},
    {"id":"56:2094","name":"List 2","p":83,"type":"FRAME","box":[0,39,335,29]},
    {"id":"56:2095","name":"01 Kickstarter launch reminder","p":86,"type":"TEXT","box":[0,0,323,29],"text":"01 Kickstarter launch reminder","size":24,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-2},"spans":[{"text":"01","size":24,"weight":500,"color":"#575757","decoration":"NONE","space":{"unit":"PERCENT","value":-2}},{"text":" Kickstarter launch reminder","size":24,"weight":500,"color":"#000000","decoration":"NONE","space":{"unit":"PERCENT","value":-2}}]},
    {"id":"56:2096","name":"List 3","p":83,"type":"FRAME","box":[0,78,335,29]},
    {"id":"56:2097","name":"02 Super Early Bird Price","p":88,"type":"TEXT","box":[0,0,257,29],"text":"02 Super Early Bird Price","size":24,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-2},"spans":[{"text":"02","size":24,"weight":500,"color":"#575757","decoration":"NONE","space":{"unit":"PERCENT","value":-2}},{"text":" Super Early Bird Price","size":24,"weight":500,"color":"#000000","decoration":"NONE","space":{"unit":"PERCENT","value":-2}}]},
    {"id":"56:2098","name":"List 4","p":83,"type":"FRAME","box":[0,117,335,29]},
    {"id":"56:2099","name":"03 Exclusive launch rewards","p":90,"type":"TEXT","box":[0,0,294,29],"text":"03 Exclusive launch rewards","size":24,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-2},"spans":[{"text":"03","size":24,"weight":500,"color":"#575757","decoration":"NONE","space":{"unit":"PERCENT","value":-2}},{"text":" Exclusive launch rewards","size":24,"weight":500,"color":"#000000","decoration":"NONE","space":{"unit":"PERCENT","value":-2}}]},
    {"id":"56:2100","name":"List 5","p":83,"type":"FRAME","box":[0,156,335,29]},
    {"id":"56:2101","name":"04 Behind-the-scenes updates","p":92,"type":"TEXT","box":[0,0,329,29],"text":"04 Behind-the-scenes updates","size":24,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-2},"spans":[{"text":"04","size":24,"weight":500,"color":"#575757","decoration":"NONE","space":{"unit":"PERCENT","value":-2}},{"text":" Behind-the-scenes updates","size":24,"weight":500,"color":"#000000","decoration":"NONE","space":{"unit":"PERCENT","value":-2}}]},
    {"id":"56:2102","name":"List 6","p":83,"type":"FRAME","box":[0,195,335,29]},
    {"id":"56:2103","name":"05 First access before the public","p":94,"type":"TEXT","box":[0,0,342,29],"text":"05 First access before the public","size":24,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-2},"spans":[{"text":"05","size":24,"weight":500,"color":"#575757","decoration":"NONE","space":{"unit":"PERCENT","value":-2}},{"text":" First access before the public","size":24,"weight":500,"color":"#000000","decoration":"NONE","space":{"unit":"PERCENT","value":-2}}]},
    {"id":"61:619","name":"尾页","p":-1,"type":"FRAME","box":[0,6492.721,375,426]},
    {"id":"61:595","name":"Hero","p":96,"type":"FRAME","box":[0,-48,375,255],"clip":1,"asset":"body-61-595.webp"},
    {"id":"61:605","name":"邮件","p":96,"type":"FRAME","box":[0,205.279,375,150]},
    {"id":"61:606","name":"div","p":98,"type":"FRAME","box":[0,0,375,191],"bg":"#49261d"},
    {"id":"611:1677","name":"Ready to Stop Searching?","p":99,"type":"TEXT","box":[52,19,272,29],"bg":"#ffffff","text":"Ready to Stop Searching?","size":24,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-2}},
    {"id":"611:1681","name":"Get a launch alert when SPINWORK goes live on Kickstarter.","p":99,"type":"TEXT","box":[32,55,304,16],"bg":"#ffffff","text":"Get a launch alert when SPINWORK goes live on Kickstarter.","size":13,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-1}},
    {"id":"61:613","name":"Frame 3","p":98,"type":"FRAME","box":[76,94,223,54]},
    {"id":"61:614","name":"邮件","p":102,"type":"FRAME","box":[0,1,223,28],"bg":"#ffffff","r":18},
    {"id":"61:615","name":"Enter your email","p":103,"type":"TEXT","box":[38,5,159,19],"opacity":0.30000001192092896,"bg":"#575757","text":"Enter your email","size":16,"weight":500,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":0}},
    {"id":"61:616","name":"button按键","p":102,"type":"FRAME","box":[0,40,223,28],"bg":"#fe5000","r":18},
    {"id":"61:617","name":"Sign Up","p":102,"type":"TEXT","box":[78,45,54,18],"bg":"#fffdf9","text":"Sign  Up","size":15,"weight":700,"align":"LEFT","vertical":"CENTER","line":{"unit":"PERCENT","value":120.00000476837158},"space":{"unit":"PERCENT","value":-1}}
  ] }
];

const observers = new WeakMap();
const footers = {
  desktop: { root: '611:1567', title: '179:187', description: '179:193', email: '611:1579', button: '611:1577' },
  mobile: { root: '61:619', panel: '61:605', title: '611:1677', description: '611:1681', email: '61:615', button: '61:617' },
};
const footerLabels = new Set(Object.values(footers).flatMap(({ email, button }) => [email, button]));
const fieldId = (device, id) => 'body-' + device + '-' + id.replace(':', '-');

export function listBodyFields() {
  return layouts.flatMap((layout, index) => {
    const device = index === 0 ? 'desktop' : 'mobile';
    const groups = new Map();
    for (const node of layout.nodes) {
      if (!node.asset && node.type !== 'TEXT') continue;
      let root = node;
      while (root.p >= 0) root = layout.nodes[root.p];
      const names = {
        'Art Direction Section': '使用场景',
        'Personality Section': '产品原型',
        'Table of contents': '福利',
        'List': '福利',
        '结尾': '页尾',
        '尾页': '页尾',
      };
      const section = names[root.name] ?? root.name.replace(/^(Intro section|Strategy section|Personality Section|Art Direction Section|Table of contents)/, '');
      if (!groups.has(section)) groups.set(section, { y: root.box[1], fields: [] });
      const { fields } = groups.get(section);
      const id = fieldId(device, node.id);
      const text = footerLabels.has(node.id) ? node.name : node.text?.replaceAll('\u2028', '\n');
      const label = node.asset
        ? (node.video ? '原型制作媒体' : '图片 ' + (fields.filter(field => field.type === 'media').length + 1))
        : (node.name.length > 36 ? node.name.slice(0, 35) + '…' : node.name);
      fields.push(node.asset
        ? { id, device, section, label, type: 'media', value: { kind: 'image', src: 'assets/' + node.asset } }
        : { id, device, section, label, type: 'text', value: text });
    }
    return Array.from(groups.values()).sort((a, b) => a.y - b.y).flatMap(group => group.fields);
  });
}

function px(value) {
  return value + 'px';
}

function measure(value) {
  if (!value || value.unit === 'AUTO') return '';
  return value.unit === 'PERCENT' ? value.value + '%' : px(value.value);
}

function applyBox(element, node) {
  const [left, top, width, height] = node.box;
  const style = element.style;
  Object.assign(style, {
    position: 'absolute', left: px(left), top: px(top),
    width: px(width), height: px(height), margin: '0', boxSizing: 'border-box',
    transformOrigin: '0 0',
  });
  if (node.opacity !== undefined) style.opacity = node.opacity;
  if (node.clip) style.overflow = 'hidden';
  if (node.r) style.borderRadius = px(node.r);
  if (node.transform) style.transform = 'matrix(' + [...node.transform, 0, 0].join(',') + ')';
  if (node.border) {
    const [color, [topWidth, rightWidth, bottomWidth, leftWidth]] = node.border;
    const strokes = [[0, topWidth], [-rightWidth, 0], [0, -bottomWidth], [leftWidth, 0]];
    style.boxShadow = strokes.filter(([x,y]) => x || y)
      .map(([x,y]) => 'inset ' + px(x) + ' ' + px(y) + ' 0 ' + color).join(', ');
  }
}

function setType(style, node) {
  if (node.size) style.fontSize = px(node.size);
  if (node.weight) style.fontWeight = node.weight;
  if (node.space?.unit === 'PERCENT') style.letterSpacing = (node.space.value / 100) + 'em';
  if (node.space?.unit === 'PIXELS') style.letterSpacing = px(node.space.value);
}

function setText(element, node, value = node.text.replaceAll('\u2028', '\n')) {
  const style = element.style;
  style.color = node.bg || '#1d1d1b';
  if (node.family) style.fontFamily = node.family;
  style.display = 'grid';
  style.alignContent = {TOP:'start', CENTER:'center', BOTTOM:'end'}[node.vertical] || 'start';
  style.whiteSpace = 'pre-wrap';
  style.lineHeight = measure(node.line) || '1.25';
  style.textAlign = (node.align === 'JUSTIFIED' ? 'justify' : node.align?.toLowerCase()) || 'left';
  setType(style, node);
  const line = document.createElement('span');
  let spans = node.spans;
  if (spans && value !== node.text.replaceAll('\u2028', '\n')) {
    const [first, second] = spans;
    spans = second && value.startsWith(first.text)
      ? [first, { ...second, text: value.slice(first.text.length) }]
      : [{ ...spans.at(-1), text: value }];
  }
  if (!spans) {
    line.textContent = value;
  } else {
    for (const span of spans) {
      const link = span.href && /^(https?:|mailto:)/i.test(span.href);
      const part = document.createElement(link ? 'a' : 'span');
      if (link) part.href = span.href;
      part.textContent = span.text.replaceAll('\u2028', '\n');
      if (span.color) part.style.color = span.color;
      if (span.decoration === 'UNDERLINE') part.style.textDecoration = 'underline';
      if (span.decoration === 'STRIKETHROUGH') part.style.textDecoration = 'line-through';
      setType(part.style, span);
      line.append(part);
    }
  }
  element.append(line);
}

function buildFooter(layout, device, settings, values) {
  const footer = document.createElement('footer');
  footer.className = 'landing-footer';

  function addEditable(tag, nodeId) {
    const element = document.createElement(tag);
    const id = fieldId(device, nodeId);
    const source = layout.nodes.find(node => node.id === nodeId);
    const text = values[id] ?? (footerLabels.has(nodeId) ? source.name : source.text);
    element.dataset.editableId = id;
    if (tag === 'input') element.placeholder = text;
    else element.textContent = text;
    return element;
  }

  const form = document.createElement('form');
  form.dataset.previewForm = '';

  const email = addEditable('input', settings.email);
  email.className = 'hero-signup-email';
  email.type = 'email';
  email.name = 'email';
  email.autocomplete = 'email';
  email.required = true;
  email.setAttribute('aria-label', 'Email address');

  const button = addEditable('button', settings.button);
  button.className = 'hero-signup-button';
  button.type = 'submit';

  form.append(email, button);
  footer.append(addEditable('h2', settings.title), addEditable('p', settings.description), form);
  return footer;
}

const rollingBenefitIds = new Set([
  '179:176', '179:178', '179:180', '179:182', '179:184',
  '56:2095', '56:2097', '56:2099', '56:2101', '56:2103',
]);

function addBenefitRoll(element) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const parts = Array.from(element.firstElementChild.children);
  if (parts.length === 0 || parts.some(part => part.tagName !== 'SPAN')) return;
  const tracks = [];
  const segmenter = new Intl.Segmenter();
  const text = element.textContent;
  for (const part of parts) {
    const words = part.textContent.split(/(\s+)/);
    part.replaceChildren();
    for (const word of words) {
      if (!word.trim()) {
        part.append(word);
        continue;
      }
      const group = document.createElement('span');
      group.className = 'benefit-roll-word';
      for (const { segment } of segmenter.segment(word)) {
        const window = document.createElement('span');
        window.className = 'benefit-roll-window';
        const track = document.createElement('span');
        track.className = 'benefit-roll-track';
        track.textContent = segment;
        const duplicate = document.createElement('span');
        duplicate.textContent = segment;
        track.append(duplicate);
        window.append(track);
        group.append(window);
        tracks.push(track);
      }
      part.append(group);
    }
  }
  element.firstElementChild.classList.add('benefit-roll-line');
  element.firstElementChild.setAttribute('aria-hidden', 'true');
  const readable = document.createElement('span');
  readable.className = 'visually-hidden';
  readable.textContent = text;
  element.append(readable);

  function roll(offset = 0, requested = false) {
    if (motion.matches && !requested) return;
    tracks.forEach((track, index) => {
      track.getAnimations().forEach(animation => animation.cancel());
      track.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-100%)' }], {
        duration: 380, delay: offset + Math.min(index * 24, 480), easing: 'cubic-bezier(.2,.75,.25,1)',
      });
    });
  }
  element.addEventListener('benefit-preview', event => roll(event.detail.delay, event.detail.requested));
  element.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'touch') roll();
  });
  element.addEventListener('pointerup', event => {
    if (event.pointerType === 'touch') roll();
  });
}

function buildLayer(node, layout, value) {
  if (node.type === 'TEXT') {
    const heading = node.size >= (layout.width > 500 ? 60 : 24) && !node.spans;
    const element = document.createElement(heading ? 'h2' : 'p');
    setText(element, node, value);
    if (rollingBenefitIds.has(node.id)) addBenefitRoll(element);
    return element;
  }
  const layer = document.createElement(node.p === -1 ? 'section' : 'div');
  if (node.bg) layer.style.backgroundColor = node.bg;
  if (node.asset) {
    const original = 'assets/' + node.asset;
    const manual = value?.kind === 'video' && value.src === 'assets/spinwork-landing-original.mp4';
    const media = createMedia(value ?? { src: original, kind: 'image' }, {
      alt: node.video ? 'SPINWORK prototype demonstration' : '',
      lazy: true,
      manual,
    });
    Object.assign(media.style, { display: 'block', width: '100%', height: '100%', objectFit: value?.src && value.src !== original ? 'cover' : 'fill' });
    if (manual) Object.assign(media.style, { objectFit: 'contain', background: '#111' });
    layer.append(media);
  }
  return layer;
}

function observeBodyReveals(frame, candidates) {
  const preview = new URLSearchParams(location.search).get('reveal') === 'demo';
  if (preview) frame.dataset.revealPreview = '';

  const visibility = new IntersectionObserver((entries, observer) => {
    const entering = entries.filter(entry => entry.isIntersecting).sort((a, b) =>
      a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left
    );
    const counts = new Map();
    for (const { target } of entering) {
      const section = target.closest('section');
      const index = counts.get(section) ?? 0;
      counts.set(section, index + 1);
      target.style.setProperty('--reveal-delay', Math.min(index * 85, 170) + 'ms');
      target.classList.add('is-revealed');
      observer.unobserve(target);
    }
  }, { rootMargin: '0px 0px -20px 0px', threshold: .02 });

  for (const element of candidates) {
    if (element.getBoundingClientRect().top < innerHeight) continue;
    element.classList.add('body-reveal');
    visibility.observe(element);
  }
  return visibility;
}

export function mountSections(host, isMobile, values = {}, preview = false) {
  const device = isMobile ? 'mobile' : 'desktop';
  const originalLayout = layouts[isMobile ? 1 : 0];
  let layout = originalLayout;
  const mobileVideo = values['body-mobile-60-319'];
  if (isMobile && mobileVideo?.kind === 'video' && mobileVideo.src === 'assets/spinwork-landing-original.mp4') {
    const photo = originalLayout.nodes.find(node => node.id === '60:319');
    const section = originalLayout.nodes[photo.p];
    const videoHeight = photo.box[2] * 1440 / 2562;
    const difference = photo.box[3] - videoHeight;
    const bottom = photo.box[1] + photo.box[3];
    const sectionBottom = section.box[1] + section.box[3];
    layout = { ...originalLayout, height: originalLayout.height - difference,
      nodes: originalLayout.nodes.map(node => {
        const [x, y, w, h] = node.box;
        if (node === photo) return { ...node, box: [x, y, w, videoHeight] };
        if (node === section) return { ...node, box: [x, y, w, h - difference] };
        if ((node.p === photo.p && y >= bottom) || (node.p === -1 && y >= sectionBottom)) {
          return { ...node, box: [x, y - difference, w, h] };
        }
        return node;
      }),
    };
  }
  observers.get(host)?.disconnect();
  const footer = footers[device];
  const footerRoot = layout.nodes.find(node => node.id === footer.root);
  const panel = footer.panel && layout.nodes.find(node => node.id === footer.panel);
  const stageHeight = footerRoot.box[1] + (panel ? panel.box[1] : 0);
  const frame = document.createElement('div');
  frame.className = 'landing-body-frame';
  frame.style.aspectRatio = layout.width + ' / ' + stageHeight;
  const stage = document.createElement('div');
  Object.assign(stage.style, {
    position: 'absolute', inset: '0 auto auto 0',
    width: px(layout.width), height: px(layout.height),
    background: '#fff', color: '#1d1d1b',
    fontFamily: '"Rethink Sans", Arial, sans-serif', transformOrigin: '0 0',
  });

  const elements = [];
  const revealCandidates = [];
  layout.nodes.forEach((node, index) => {
    const parent = node.p < 0 ? stage : elements[node.p];
    if (!parent || (layout.nodes[node.p] === footerRoot && !node.asset)) return;
    const id = fieldId(device, node.id);
    const element = buildLayer(node, layout, values[id]);
    element.dataset.nodeId = node.id;
    if (node.type === 'TEXT' || node.asset) element.dataset.editableId = id;
    applyBox(element, node);
    elements[index] = element;
    parent.append(element);
    if (node.type === 'TEXT' && !rollingBenefitIds.has(node.id)) {
      revealCandidates.push(element);
    } else if (node.asset && layout.nodes[node.p] !== footerRoot && element.firstElementChild?.tagName === 'IMG') {
      element.classList.add('body-reveal-image');
      revealCandidates.push(element);
    }
  });
  frame.append(stage);
  host.replaceChildren(frame, buildFooter(layout, device, footer, values));
  const scale = width => { stage.style.transform = 'scale(' + width / layout.width + ')'; };
  scale(host.clientWidth);
  const revealObserver = observeBodyReveals(frame, revealCandidates);
  const observer = new ResizeObserver(([entry]) => scale(entry.contentRect.width));
  observer.observe(host);
  const benefits = preview ? elements.filter(element => rollingBenefitIds.has(element.dataset.nodeId)) : [];
  const previewObserver = benefits.length ? new IntersectionObserver((entries, visibility) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      visibility.unobserve(entry.target);
      if (entry.target.hasAttribute('data-benefit-replay')) continue;
      entry.target.dispatchEvent(new CustomEvent('benefit-preview', { detail: { delay: benefits.indexOf(entry.target) * 90 } }));
    }
  }, { threshold: 0.75 }) : null;
  for (const benefit of benefits) previewObserver.observe(benefit);
  observers.set(host, { disconnect() {
    observer.disconnect();
    previewObserver?.disconnect();
    revealObserver?.disconnect();
  } });
}
