const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:820,height:312},deviceScaleFactor:2});
await p.goto('file://'+__dirname+'/kor-facebook-cover.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
await p.screenshot({path:__dirname+'/../../assets/social/kor-facebook-cover.png'});await b.close()})()
