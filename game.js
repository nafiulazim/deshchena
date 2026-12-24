(function(){
"use strict";
var CFG = window.HOL_CONFIG || {}, DIV = window.DIVISIONS;
var $ = function(id){ return document.getElementById(id); };
var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function ls(k,v){ try{ if(v===undefined) return localStorage.getItem(k); localStorage.setItem(k,v); }catch(e){ return null; } }

/* ---------------- words ---------------- */
var T = {
 en:{title:"Deshchena", sub:"Let's know our desh!", streak:"Score", best:"Your best", vs:"vs",
   hint:"You have 3 lives. Keyboard: ↑ higher, ↓ lower, Enter for next. Photos from Wikimedia Commons.",
   correct:"Correct!", wrong:"Not quite.", yourStreak:"Your score", newBest:"New personal best!", again:"Play again", cdHint:"12 seconds per question", quick:"⚡ Quick!", quickFirst:"⚡ Quick! Any 3 answers under 3 seconds = +1 bonus", quickBonus:"⚡ 3 fast answers! +1 bonus", yourDist:"📍 Your district",
   chalBanner:function(n,s){return "⚔️ "+n+" scored "+s+". Can you beat it?";}, chalSub:"Same questions, same order.", aFriend:"A friend", acceptChal:"⚔️ Accept the challenge", copyChal:"🔗 Copy challenge link", chalNote:"Friends who open your link get your exact questions ⚔️", chalCopied:"Challenge link copied! Paste it anywhere.",
   chalWin:function(me,n,s){return "🎉 You "+me+" · "+n+" "+s+". You win!";}, chalLose:function(me,n,s){return "You "+me+" · "+n+" "+s+". "+n+" wins this time. Try again?";}, chalTie:function(me,n){return "🤝 You "+me+" · "+n+" "+me+". It's a tie!";}, cdGo:"Go!", shareBtn:"Share my score", nudgeBest:"🔥 New record! Show your friends.", nudgeGreat:"🔥 Great score! Show your friends.", nudgeTop:function(p){return "🏆 You beat "+p+"% of today's players. Show them!";}, nudgeDefault:"Your picture is ready. Challenge a friend!", shareWA:"WhatsApp", shareFB:"Facebook", imgSaved:"Picture saved! Post it anywhere. The text is copied too.", copied:"Copied! Paste it anywhere to share.", shareFact:"Share this fact", shareMsg:function(s,grid,dist,ti){return "I'm a "+ti[0]+" "+ti[1]+" on Deshchena 🇧🇩 ("+s+" point"+(s===1?"":"s")+(dist?" for "+dist:"")+")\n"+grid+"\nWhat's your title? 👉";}, factMsg:"Did you know? 🇧🇩",
   post:"Put your name on the leaderboard", playingAs:function(n,d){return "Playing as <b>"+n+"</b> · "+d;}, lockHint:"Choose carefully: your nickname and district stay the same on this device.", nick:"Nickname", pickDist:"Your district", save:"Save score", saving:"Saving…",
   saved:function(n){return "Saved! Look for "+n+" on the board.";}, autoSaved:function(n){return "✅ Saved to this week's board as "+n;}, addName:"✏️ Add my name to the leaderboard", formHead:"Put your name on this week's board", bigHead:function(r){return "🎉 You're #"+r+" this week so far! Add your name to the board";}, saveErr:"Couldn't save just now. Check your internet and tap \"Try again\".", tryAgain:"Try again",
   short:"Use at least 2 letters or numbers.", rude:"Please pick a friendlier nickname.", needDist:"Pick your district.",
   board:"Leaderboard",
   mystDistrict:"❓ Mystery district", mystEvent:"❓ Mystery event", mystWordD:"the mystery district", mystWordE:"The mystery event", mystLand:"❓ Mystery landmark", mystWordL:"the mystery landmark", x2:"✖️2 points", mtime:"⏱ 20 seconds for this one", revealed:"🔓 Revealed!",
   celTitle:function(e,n){return e+" You're now a "+n+"!";}, celStreak5:"🔥 5 in a row!", celStreak10:"⚡ 10 in a row! Unstoppable!", celStreakN:function(n){return "🔥 "+n+" in a row!";}, celMile:function(n){return "🎉 "+n+" points!";},
   celDiv:function(d){return "🏅 "+d+" complete!";}, celPass:function(n){return "🛂 "+n+" of 64 districts discovered!";}, celPassAll:"🇧🇩 Desh Explorer! All 64 districts discovered!",
   soClose:function(n,tt){return "😮 So close! Just "+n+" more for "+tt;},
   passTitle:"🛂 My Passport", passLink:function(n){var l=64-n; return l<=0 ? "🛂 Passport complete: all 64 districts!" : l<=10 ? "🛂 Only "+l+(l===1?" district":" districts")+" left!" : "🛂 My passport: "+l+" to go";}, distsPlayed:function(tot,n,ban){return n>=64 ? (ban ? "<span>🇧🇩 <b>"+num(tot)+"</b> players</span>" : "<span>🇧🇩 <b>"+num(tot)+"</b> players from <b>all 64 districts</b> 🎉</span>") : "<span>🇧🇩 <b>"+tot+"</b> players</span>"+( n>0 ? " <span>· <b>"+n+"</b> districts on the map.</span> <span>Is yours next?</span>" : "");}, passHint:"🛂 Every district you get right earns a passport stamp. Can you collect all 64?", passCount:function(n){return n+" of 64 districts discovered";}, passDivs:function(n){return n+" of 8 divisions complete";},
   passNew:function(k,n){var l=64-n, tail = l<=0 ? "Passport complete!" : l+" to go"; return k>0 ? "🛂 +"+k+" new district"+(k===1?"":"s")+"! "+tail : "🛂 "+(l<=0 ? tail : l+(l===1?" district":" districts")+" to go");}, passOpen:"Open passport", passBack:"← Back", passHow:"Get a district question right to stamp it. 🥇 A mystery win makes it gold. Tap a division to open it, and a stamp to read a fact.", how1:"🛂 Answer a district question correctly → that district gets a stamp.", how2:"🥇 Guess a mystery district right → its stamp turns gold.", how3:"👆 Tap a stamp to read a fact.", goldCount:function(n){return n+"/64 gold";}, goldNew:function(n){return "🥇 Gold stamp: "+n+"!";}, goldAll:"🥇 Desh Master! All 64 stamps are gold!", passBadge:function(n){return "🛂 "+n+" of 64 districts discovered";}, you:"You", toTop10:function(n){return "Get "+n+" more to reach the top 10!";}, youRank:function(r){return "You're #"+r;}, betterPct:function(p){return "📊 Your best is better than "+p+"% of players";}, copy:"© 2026 Deshchena",
   dares:["Can you beat me? 👀","Your turn 😏","Bet you didn't know this 🤔","Tag someone from your district 📍","Think you know Bangladesh? 🇧🇩"],
   badgeTitle:function(t){return "🎉 New title: "+t;}, badgeRecord:"🔥 New personal record", badgeTop10:"🏆 Top 10 this week", badgeStreak:function(n){return "🔥 "+n+"-day streak!";}, badgeMile:function(n){return "🏅 "+n+"-day streak!";}, mileLine:function(n){return "🏅 New badge: "+n+" days in a row!";}, spMile:function(n){return "🏅 "+n+" days in a row! New badge";}, meStreak:function(n){return "🔥 "+n+"-day streak";}, meFirst:function(d,g){return "🏆 "+d+" is 1st"+(g>0?", "+g+" pts ahead":"");}, meBehind:function(d,r,g,l){return d+": "+ord(r)+" · "+g+" pts behind No. 1 "+l;}, meNotIn:function(d){return d+" isn't in this week's race yet";}, spMileShield:function(n){return "🏅 "+n+" days in a row! New badge + a 🛡️ shield";}, spUsed:function(n){return "🛡️ "+n+" days in a row! A shield saved your streak";}, spEarned:function(n){return "🔥 "+n+" days in a row! You earned a 🛡️ shield";},
   statsSum:function(p,a,b){return p+" played · avg "+a+" · best 🔥"+b;}, seeMore:"See more ›", passBtn:"Passport", keyPlayed:"Played", keyPerfect:"10/10", fzUsed:"🛡️ A shield saved your streak!", fzEarned:function(n){return "🧊 You earned a streak freeze ("+n+"/2). It saves your streak if you miss a day.";}, fzHave:function(n){return n>0 ? "🛡️ Shields: "+n+"/2 · A shield saves your streak if you miss a day" : "🛡️ Play 7 days in a row to earn a shield. It saves your streak if you miss a day";}, statsTitle:"📊 Your stats", stPlayed:"Played", stAvg:"Average", stPerfect:"Perfect 10s", stBest:"Best streak", stMonth:"This month", badgePerfect:"💯 Perfect 10!",
   factLabel:"🤯 I just learned", factLabelDyk:"💡 Did you know?", boardNote:"Best scores from Play now. Weekly boards restart every Monday.", today:"Today", week:"This week", all:"All time", districts:"Districts", emptyWeek:"No scores yet this week. Your name could be #1!", joinBoard:"⭐ Play and save your name to be on this list!", lbTitle:"🏆 This week's best players", newMonday:"Updates live · Starts fresh every Monday", howRank:"How districts are ranked", newStamp:"✨ New stamp", youTag:"you", distHow:"How it works: we take the 5 best players from each district this week and add up their scores. The district with the most points wins. If a district has fewer than 5 players, the empty places count as 0. So every new player helps their district. If two districts have the same points, the one that got there first goes higher. Bring your friends!", bestEver:function(n,d,s){return "👑 Best score ever: "+n+" · "+d+" · "+s;}, recTitle:function(s){return "👑 All-time record: "+s;}, freshMon:"New weekly race starts every Monday!", fbWin:"📣 Will your district win? Follow on Facebook", myDistLine:function(d,r){return "🗺️ Your district "+d+" is "+ord(r)+" this week. Bring friends from "+d+"!";}, myDistRank:function(d,r){return "🗺️ Your district "+d+" is "+r;}, bringFriends:function(d){return "Bring friends from "+d+"!";}, myDistNoneMain:function(d){return "🗺️ No one from "+d+" has played this week yet";}, beFirst:"Be the first!", myDistNone:function(d){return "🗺️ No one from "+d+" has played this week yet. Be the first!";}, topPct:function(p){return "You're in the top "+p+"% this week! 💪";}, newChance:"Every game is a new chance. Try again! 💪", topDistrict:function(d){return "🏆 Top district so far this week: "+d;}, lbTitlePrev:"🏆 Last week's champions", tabMonth:"This month", mTitle:function(m){return "👑 "+m+" champion race";}, mTitlePrev:function(m){return "👑 "+m+" champion";}, mEmpty:"No scores yet this month. Your name could be #1!", mHow:"Best score of the whole month wins. The champion is announced on our Facebook Page on the 1st.", mEnds:function(f){return "⏳ Month ends in "+f;}, mPrevNote:"🆕 A new month has started. Play now to be this month's champion!", cdDays:function(d){return d+(d===1?" day":" days");}, tabPlayers:"Players", tabDistricts:"Districts", dlTitle:"🏆 This week's district league", dlTitlePrev:"🏆 Last week's final district table", ptsShort:" pts", slotsLeft:function(n){return n+(n===1?" place left":" places left");}, slotsFull:"full", dHow:"Points = each district's 5 best players added up. Every new player helps! Same points? The district that got there first goes higher.", tieTag:"tie", tieWith:function(n){return "tie with #"+n;}, notPlayed:function(n){return n+(n===1?" district":" districts")+" in this week's race. Is yours in?";}, dEmpty:"No district has played yet this week. Yours could be #1!", prevTop5:"Last week's final top 5", prevTop5D:"Last week's final top 5 districts", newWeek:"🆕 A new week has started. Play now to be this week's #1!", lastWinner:function(d){return "🥇 Last week's winning district: "+d;}, lastTopDistrict:function(d){return "🥇 Last week's top district: "+d;}, fbFollow:"Follow for daily quizzes", cTitle:"🎉 Victory Day Contest", cSub:"🎁 Top 3 win mobile recharge", cAll:"Must do all 3 to win:", cS1:"1. Play and add your name to the leaderboard", cS1End:"1. Add your name to the leaderboard above ✏️", cS1Done:function(n){return "1. Name saved: "+n+" ✓";}, cS2:"2. Comment your name, district and score on our contest post", cS3:"3. Follow our Facebook Page", cEnds:"⏰ 16–18 Dec only, ends 11:59 pm (BD time)", cMore:"Play as many times as you like. Your best score counts.", cBtn:"👉 Comment & follow", cRes:"🏆 Victory Day Contest results: 19 December, 9 pm, on our Facebook page", cDaily:"Daily Challenge scores don't count for the contest. Tap Play more to enter.", cResBtn:"Follow our Facebook Page", thxT:"🏆 Victory Day Contest winners are on our Facebook Page", thxS:"Thanks for playing! Come back every day for a new Daily Challenge. The district league restarts every Monday.", thxBtn:"See winners & follow", tabContest:"🎉 Contest", cLbN:["Only scores from 16–18 Dec count. To win, you must also comment on our contest post and ","follow our Page","."], cLbFN:["The contest has ended. Winners are announced on ","our Facebook Page"," on 19 Dec at 9 pm."], cLeft:function(f){return "⏳ Ends in "+f;}, cLbFinal:"🏁 Final standings (16–18 Dec)", cLbFinalNote:"The contest has ended. Winners are announced on our Facebook Page on 19 Dec at 9 pm.", cLbTitle:"🎉 Victory Day Contest: best scores", cLbNote:"Only scores from 16–18 Dec count. To win, you must also comment on our contest post and follow our Page.", cLbEmpty:"No contest scores yet. Play now and be #1!", fbWeekly:"🏆 Weekly winner announced every Monday on our Facebook Page", fbShort:"Follow us on Facebook", winBtn:"🏆 Last week's winners announced! See on Facebook", winLb:"🏆 Last week's winners are on our Facebook Page", cdFmt:function(h,m){return h>0 ? h+"h"+(m ? " "+m+"m" : "") : m+"m";}, cdEnds:function(f){return "⏳ Week ends in "+f;}, cdFinal:function(f){return "⏳ Final hours! "+f+" left";}, cdLeadP:function(n,s){return " · "+n+" leads with "+s+"!";}, cdLeadD:function(d,x){return x>0 ? " · "+d+" leads by "+x+" pts!" : " · "+d+" is ahead on a tie!";}, cdHome:function(f){return "⏳ This week's district league ends in "+f+". Play for your district!";}, cdHomeFinal:function(f){return "⏳ This week's district league: final hours! "+f+" left";}, chalDistBtn:function(d){return "🗺️ Challenge friends from "+d;}, distShareMsg:function(d,r,s){return r===1 ? "🏆 "+d+" is #1 in Deshchena's district league this week! I scored "+s+". Help us stay on top 👉" : r ? "🗺️ "+d+" is #"+r+" in Deshchena's district league this week. I scored "+s+", help us climb! 👉" : "🗺️ Let's put "+d+" on Deshchena's district league! I scored "+s+". Play for our district 👉";}, recordBan:function(old){return "👑 New all-time record! The old record was "+old+".";}, recordShare:"👑 Share the record", recordClaim:"Save your name below to claim it!", recordMsg:function(s){return "👑 New all-time Deshchena record: "+s+"! Can you beat it? 👉";},
   empty:"No scores yet today. Be the first!", emptyAll:"No scores yet. Be the first!", lbErr:"The leaderboard is taking a break. Your game still works.",
   distPts:function(p,n){return p+" point"+(p===1?"":"s")+" · "+n+" player"+(n===1?"":"s");}, source:"Facts: BBS Census 2022, Banglapedia and other trusted sources · Photos: Wikimedia Commons",
   titles:[["🐣","Notun Manush","Everyone starts somewhere. Welcome!"],["🛺","Rickshaw Rider","You know your way around the main roads."],["🚌","Bus Conductor","You know every stop in the country!"],["☕","Tea-stall Expert","You win every tea-stall argument about Bangladesh."],["📝","BCS Ready","The BCS exam should be scared of you."],["📚","Walking Banglapedia","Nobody knows the desh like you do."],["🧓","Para's Murubbi","Even the elders come to you for answers now."],["🗺️","Living Map of Bangladesh","You are the map."],["👑","Legend of the Desh","People will tell stories about this score."]], toNext:function(n,tt){return n+" more to become "+tt;}, beat:function(p){return "Better than "+p+"% of today's players";}, lang:"বাংলা",
   lives:"Lives", dyk:"Did you know?", next:"Next question", results:"See my results", combo:"Combo", sound:"Sound", on:"on", off:"off",
   lostLife:"You lost a life.",
   introEyebrow:"A quiz game about Bangladesh", introTitle:"More or less?",
   introLede:"<span>Two choices. One tap.</span><span class=\"hl\">Bangladesh might surprise you.</span>", exQ:"More or fewer people?", exUnk:"?", meta:"3 lives · a fun fact after every answer", perkLine:"No sign-up · Learn a fun fact with every answer", timeUp:"Time's up!",
   s1t:"Compare", s1d:"See two places or events side by side, with one number shown.",
   s2t:"Guess", s2d:"Tap More or Less (or Earlier or Later). You have 3 lives.",
   s3t:"Learn", s3d:"After each answer, read a short fact about what you just saw.",
   topicsL:"Topics", startBtn:"Play now", tryDaily:"🗓️ Try today's Daily Challenge", playFree:"Play now", playBest:function(n){return "Beat your best ("+n+")";}, playFor:function(d){return "Play for "+d;}, startCap:"Keep going until you lose 3 lives", newCap:"Free · No sign-up · 3 lives", dailyIntro:"or try today's 10 questions", dTitle:"Daily Challenge", dSame:"Same 10 questions for all. Beat your friends!", dStreak:function(n){return n+(n===1?" day":" days")+" in a row, keep it going!";}, dStreakN:function(n){return n+(n===1?" day":" days")+" in a row";}, dRisk:function(n){return "Play today or your "+n+"-day streak resets at midnight!";}, dDoneT:function(s){return "Done today: "+s+"/10";}, dDoneS:"Come back tomorrow!", leaveQ:"Leave this game?", leaveSub:"Your score so far won't be saved.", leaveYes:"Leave", leaveNo:"Keep playing", home:"Go to home page", dailyBtn:function(n){return "Daily challenge #"+n;}, dailyDone:function(s){return "Today's challenge done: "+s+"/10";}, dailySub:"Same 10 questions for everyone today. One try.", streakDays:function(n){return n+(n===1?" day":" days")+" in a row";}, qOf:function(i){return "Question "+i+" of 10";}, dailyTitle:function(n){return "Daily challenge #"+n;}, nextIn:function(h,m){return "Next challenge in "+h+"h "+m+"m";}, endless:"Play more", seeResult:"See today's result", dailyMsg:function(n,s,grid,st){return "Deshchena Daily Challenge 🇧🇩 "+s+"/10"+"\n"+grid+"\n"+(s>=6 ? "Same 10 questions today. Can you beat me? 👉" : "Today's 10 questions were tricky. Try them! 👉");}, dChalHi:function(s){return "🔥 "+s+"/10! Can your friends beat you?";}, dChalLo:"Tricky today! See how your friends do.", chalFriends:"Challenge friends",
   fBanner:function(n,s){return "🗓️ "+n+" scored "+s+"/10 on today's challenge. Can you beat it?";},
   fBannerAnon:"🗓️ A friend challenged you to today's 10 questions!",
   fBannerDone:function(n,s,m){return "🗓️ "+n+" scored "+s+"/10. You scored "+m+"/10 today.";},
   fBannerOld:function(n,s,y){return "🗓️ "+n+"'s challenge was "+(y?"yesterday":"earlier")+" ("+s+"/10). Play today's and send "+n+" a score to beat!";},
   fFriend:"your friend", playDaily:"Play today's challenge",
   vsWin:function(n,a,b){return "🎉 You beat "+n+"! "+a+" vs "+b;}, vsTie:function(n,a){return "🤝 Tie with "+n+"! "+a+" vs "+a;}, vsLose:function(n,a,b){return n.charAt(0).toUpperCase()+n.slice(1)+" wins today: "+b+" vs "+a+". Rematch tomorrow?";},
   btnWin:function(n){return "Tell "+n+" you won";}, btnTie:function(n){return "Send "+n+" a rematch";}, btnLose:function(n){return "Challenge "+n+" again";}, btnOld:function(n){return "Challenge "+n;},
   msgWin:function(a,b){return "I beat your "+b+"/10 with "+a+"/10 today 😎 Rematch tomorrow?";}, msgTie:function(a){return "We tied at "+a+"/10 😅 Rematch tomorrow?";}, msgLose:function(a,b){return "You won today ("+b+" vs "+a+") 😤 Rematch tomorrow!";}, dDare:function(s){return s>=6 ? "Can you beat "+s+"/10? 👀" : "Can you do better? 👀";}, streakLine:function(n,b){return n===1 ? "🔥 Day 1 streak! Come back tomorrow for day 2" : "🔥 "+n+" days in a row · Best: "+b;}, streakNew:"Play again tomorrow to make it 2 days in a row 🔥", startNote:"Free. No sign-up. Works in Bangla and English.",
   topicNames:["District population","District area","Crowding","Divisions","History"], online:"playing right now", total:"players so far", colPlayer:"Player", colDistrict:"District", colScore:"Best", colPlayers:"Players", colPoints:"Avg.", fewTag:"new", inviteMore:function(d){return "📣 "+d+" has fewer than 3 players today. Invite friends from "+d+" to lock in your rank!";}, needThree:"No district scores yet today. Be the first!", fairNote:"Ranked fairly: each player's best score counts once, and districts with only 1-2 players are pulled toward the average until more people from there play.", learned:function(n){return "What you discovered: "+n+" place"+(n===1?"":"s")+" & event"+(n===1?"":"s");}, showMore:function(n){return "Show "+n+" more";}, fAll:function(n){return "All ("+n+")";}, fMissed:function(n){return "Missed ("+n+")";},
   milestone:function(n){return n+" correct! Keep going!";}, correctCount:"Correct answers"},
 bn:{title:"দেশচেনা", sub:"চলো, দেশটা চিনি!", streak:"স্কোর", best:"আপনার সেরা", vs:"বনাম",
   hint:"আপনার ৩টি জীবন। কিবোর্ডে: ↑ বেশি, ↓ কম, Enter পরের প্রশ্ন। ছবি: উইকিমিডিয়া কমন্স।",
   correct:"সঠিক!", wrong:"হয়নি।", yourStreak:"আপনার স্কোর", newBest:"নতুন ব্যক্তিগত রেকর্ড!", again:"আবার খেলুন", cdHint:"প্রতি প্রশ্নে ১২ সেকেন্ড", quick:"⚡ দ্রুত!", quickFirst:"⚡ দ্রুত! ৩ সেকেন্ডের মধ্যে যেকোনো ৩টি উত্তরে +১ বোনাস", quickBonus:"⚡ ৩টি দ্রুত উত্তর! +১ বোনাস", yourDist:"📍 আপনার জেলা",
   chalBanner:function(n,s){return "⚔️ "+n+" পেয়েছেন "+num(s)+"। আপনি কি হারাতে পারবেন?";}, chalSub:"একই প্রশ্ন, একই ক্রমে।", aFriend:"একজন বন্ধু", acceptChal:"⚔️ চ্যালেঞ্জ নিন", copyChal:"🔗 চ্যালেঞ্জ লিংক কপি করুন", chalNote:"আপনার লিংক খুললে বন্ধুরা ঠিক আপনার প্রশ্নগুলোই পাবে ⚔️", chalCopied:"চ্যালেঞ্জ লিংক কপি হয়েছে! যেকোনো জায়গায় পেস্ট করুন।",
   chalWin:function(me,n,s){return "🎉 আপনি "+num(me)+" · "+n+" "+num(s)+"। আপনি জিতেছেন!";}, chalLose:function(me,n,s){return "আপনি "+num(me)+" · "+n+" "+num(s)+"। এবার "+n+" জিতেছেন। আবার চেষ্টা করবেন?";}, chalTie:function(me,n){return "🤝 আপনি "+num(me)+" · "+n+" "+num(me)+"। সমান সমান!";}, cdGo:"শুরু!", shareBtn:"স্কোর শেয়ার করুন", nudgeBest:"🔥 নতুন রেকর্ড! বন্ধুদের দেখান।", nudgeGreat:"🔥 দারুণ স্কোর! বন্ধুদের দেখান।", nudgeTop:function(p){return "🏆 আজকের "+num(p)+"% খেলোয়াড়কে হারিয়েছেন। দেখিয়ে দিন!";}, nudgeDefault:"আপনার ছবি তৈরি। বন্ধুকে চ্যালেঞ্জ দিন!", shareWA:"হোয়াটসঅ্যাপ", shareFB:"ফেসবুক", imgSaved:"ছবি সেভ হয়েছে! যেকোনো জায়গায় পোস্ট করুন। লেখাটিও কপি হয়েছে।", copied:"কপি হয়েছে! যেকোনো জায়গায় পেস্ট করে শেয়ার করুন।", shareFact:"তথ্যটি শেয়ার করুন", shareMsg:function(s,grid,dist,ti){return "দেশচেনায় আমি "+ti[0]+" "+ti[1]+" 🇧🇩 ("+(dist?bnGen(dist)+" হয়ে ":"")+num(s)+" পয়েন্ট)\n"+grid+"\nআপনার উপাধি কী? 👉";}, factMsg:"জানেন কি? 🇧🇩",
   post:"লিডারবোর্ডে আপনার নাম দিন", playingAs:function(n,d){return "খেলছেন <b>"+n+"</b> নামে · "+d;}, lockHint:"ভেবে বেছে নিন: এই ডিভাইসে আপনার ডাকনাম ও জেলা একই থাকবে।", nick:"ডাকনাম", pickDist:"আপনার জেলা", save:"স্কোর সেভ করুন", saving:"সেভ হচ্ছে…",
   saved:function(n){return "সেভ হয়েছে! বোর্ডে "+n+" খুঁজুন।";}, autoSaved:function(n){return "✅ "+n+" নামে এই সপ্তাহের বোর্ডে সেভ হয়েছে";}, addName:"✏️ লিডারবোর্ডে আমার নাম দিন", formHead:"এই সপ্তাহের বোর্ডে আপনার নাম দিন", bigHead:function(r){return "🎉 এখন পর্যন্ত এই সপ্তাহে আপনি "+num(r)+" নম্বরে! বোর্ডে নাম দিন";}, saveErr:"এই মুহূর্তে সেভ হয়নি। ইন্টারনেট দেখে \"আবার চেষ্টা করুন\" চাপুন।", tryAgain:"আবার চেষ্টা করুন",
   short:"অন্তত ২টি অক্ষর বা সংখ্যা দিন।", rude:"অন্য একটি ভদ্র নাম দিন।", needDist:"আপনার জেলা বেছে নিন।",
   board:"লিডারবোর্ড",
   mystDistrict:"❓ রহস্য জেলা", mystEvent:"❓ রহস্য ঘটনা", mystWordD:"রহস্য জেলা", mystWordE:"রহস্য ঘটনা", mystLand:"❓ রহস্য স্থাপনা", mystWordL:"রহস্য স্থাপনা", x2:"✖️২ পয়েন্ট", mtime:"⏱ এই প্রশ্নে ২০ সেকেন্ড", revealed:"🔓 রহস্য উন্মোচিত!",
   celTitle:function(e,n){return e+" আপনি এখন "+n+"!";}, celStreak5:"🔥 টানা ৫টি সঠিক!", celStreak10:"⚡ টানা ১০টি! আপনাকে থামানো যাচ্ছে না!", celStreakN:function(n){return "🔥 টানা "+num(n)+"টি সঠিক!";}, celMile:function(n){return "🎉 "+num(n)+" পয়েন্ট!";},
   celDiv:function(d){return "🏅 "+d+" সম্পূর্ণ!";}, celPass:function(n){return "🛂 ৬৪টির মধ্যে "+num(n)+"টি জেলা আবিষ্কার!";}, celPassAll:"🇧🇩 দেশ অভিযাত্রী! ৬৪টি জেলাই আবিষ্কার করেছেন!",
   soClose:function(n,tt){return "😮 প্রায় হয়ে গেছে! "+tt+" হতে আর মাত্র "+num(n)+" পয়েন্ট";},
   passTitle:"🛂 আমার পাসপোর্ট", passLink:function(n){var l=64-n; return l<=0 ? "🛂 পাসপোর্ট পূর্ণ: ৬৪টি জেলাই সংগ্রহ!" : l<=10 ? "🛂 আর মাত্র "+num(l)+"টি জেলা বাকি!" : "🛂 পাসপোর্ট: আর "+num(l)+"টি জেলা বাকি";}, distsPlayed:function(tot,n,ban){return n>=64 ? (ban ? "<span>🇧🇩 <b>"+num(tot)+"</b> জন খেলোয়াড়</span>" : "<span>🇧🇩 <b>৬৪ জেলার "+num(tot)+"</b> জন খেলোয়াড় 🎉</span>") : "<span>🇧🇩 <b>"+num(tot)+"</b> জন খেলোয়াড়</span>"+( n>0 ? " <span>· <b>"+num(n)+"</b>টি জেলা ম্যাপে।</span> <span>আপনার জেলা কি পরের?</span>" : "");}, passHint:"🛂 জেলার প্রতিটি সঠিক উত্তরে পাসপোর্টে একটি সিল পড়ে। ৬৪টি জেলাই সংগ্রহ করতে পারবেন?", passCount:function(n){return "৬৪টির মধ্যে "+num(n)+"টি জেলা আবিষ্কৃত";}, passDivs:function(n){return "৮টির মধ্যে "+num(n)+"টি বিভাগ সম্পূর্ণ";},
   passNew:function(k,n){var l=64-n, tail = l<=0 ? "পাসপোর্ট পূর্ণ!" : "আর "+num(l)+"টি বাকি"; return k>0 ? "🛂 +"+num(k)+"টি নতুন জেলা! "+tail : "🛂 "+(l<=0 ? tail : "আর "+num(l)+"টি জেলা বাকি");}, passOpen:"পাসপোর্ট দেখুন", passBack:"← ফিরে যান", passHow:"জেলার প্রশ্নে সঠিক উত্তর দিলে সিল পড়বে। 🥇 রহস্য জেলা ঠিক ধরলে সিল সোনালি হবে। বিভাগে ট্যাপ করে খুলুন, সিলে ট্যাপ করে তথ্য পড়ুন।", how1:"🛂 কোনো জেলার প্রশ্নের সঠিক উত্তর দিলে → সেই জেলায় সিল পড়বে।", how2:"🥇 রহস্য জেলা ঠিক ধরলে → সিলটি সোনালি হবে।", how3:"👆 সিলে ট্যাপ করে তথ্য পড়ুন।", goldCount:function(n){return num(n)+"/৬৪ সোনালি";}, goldNew:function(n){return "🥇 সোনালি সিল: "+n+"!";}, goldAll:"🥇 দেশ মাস্টার! ৬৪টি সিলই সোনালি!", passBadge:function(n){return "🛂 ৬৪টির মধ্যে "+num(n)+"টি জেলা আবিষ্কার";}, you:"আপনি", toTop10:function(n){return "সেরা ১০-এ যেতে আর "+num(n)+" পয়েন্ট!";}, youRank:function(r){return "আপনি #"+num(r);}, betterPct:function(p){return "📊 আপনার সেরা স্কোর "+num(p)+"% খেলোয়াড়ের চেয়ে ভালো";}, copy:"© ২০২৬ দেশচেনা",
   dares:["আপনি কি পারবেন? 👀","এবার আপনার পালা 😏","বাজি, এটা আপনি জানতেন না 🤔","আপনার জেলার কাউকে ট্যাগ করুন 📍","বাংলাদেশকে চেনেন তো? 🇧🇩"],
   badgeTitle:function(t){return "🎉 নতুন উপাধি: "+t;}, badgeRecord:"🔥 নতুন ব্যক্তিগত রেকর্ড", badgeTop10:"🏆 এই সপ্তাহের সেরা ১০-এ", badgeStreak:function(n){return "🔥 টানা "+num(n)+" দিন!";}, badgeMile:function(n){return "🏅 টানা "+num(n)+" দিন!";}, mileLine:function(n){return "🏅 নতুন ব্যাজ: টানা "+num(n)+" দিন!";}, spMile:function(n){return "🏅 টানা "+num(n)+" দিন! নতুন ব্যাজ";}, meStreak:function(n){return "🔥 টানা "+num(n)+" দিন";}, meFirst:function(d,g){return "🏆 "+d+" ১ নম্বরে"+(g>0?", "+num(g)+" পয়েন্ট এগিয়ে":"");}, meBehind:function(d,r,g,l){return d+": "+num(r)+" নম্বরে · ১ নম্বর "+l+" থেকে "+num(g)+" পয়েন্ট পিছিয়ে";}, meNotIn:function(d){return d+" এখনো এই সপ্তাহের লড়াইয়ে নেই";}, spMileShield:function(n){return "🏅 টানা "+num(n)+" দিন! নতুন ব্যাজ + একটি 🛡️ রক্ষাকবচ";}, spUsed:function(n){return "🛡️ টানা "+num(n)+" দিন! রক্ষাকবচ আপনার স্ট্রিক বাঁচিয়েছে";}, spEarned:function(n){return "🔥 টানা "+num(n)+" দিন! আপনি একটি 🛡️ রক্ষাকবচ পেয়েছেন";},
   statsSum:function(p,a,b){return num(p)+" দিন খেলেছেন · গড় "+NF("bn-BD",{maximumFractionDigits:1}).format(a)+" · সেরা 🔥"+num(b);}, seeMore:"আরও দেখুন ›", passBtn:"পাসপোর্ট", keyPlayed:"খেলেছেন", keyPerfect:"১০/১০", fzUsed:"🛡️ রক্ষাকবচ আপনার স্ট্রিক বাঁচিয়েছে!", fzEarned:function(n){return "🧊 আপনি একটি স্ট্রিক ফ্রিজ পেয়েছেন ("+num(n)+"/২)। একদিন বাদ গেলে এটা আপনার স্ট্রিক বাঁচাবে।";}, fzHave:function(n){return n>0 ? "🛡️ রক্ষাকবচ: "+num(n)+"/২ · একদিন বাদ গেলে স্ট্রিক বাঁচাবে" : "🛡️ টানা ৭ দিন খেললে একটি রক্ষাকবচ পাবেন। একদিন বাদ গেলে এটা স্ট্রিক বাঁচাবে";}, statsTitle:"📊 আপনার পরিসংখ্যান", stPlayed:"খেলেছেন", stAvg:"গড় স্কোর", stPerfect:"১০/১০ পেয়েছেন", stBest:"সেরা স্ট্রিক", stMonth:"এই মাস", badgePerfect:"💯 ১০-এ ১০!",
   factLabel:"🤯 আজ জানলাম", factLabelDyk:"💡 জানেন কি?", boardNote:"শুধু “খেলুন” মোডের সেরা স্কোর। সাপ্তাহিক বোর্ড প্রতি সোমবার নতুন করে শুরু হয়।", today:"আজ", week:"এই সপ্তাহ", all:"সর্বকালের", districts:"জেলা", emptyWeek:"এই সপ্তাহে এখনো কোনো স্কোর নেই। ১ নম্বরে আপনার নাম থাকতে পারে!", joinBoard:"⭐ খেলুন আর নাম সেভ করে এই তালিকায় আসুন!", lbTitle:"🏆 এই সপ্তাহের সেরা খেলোয়াড়", newMonday:"সাথে সাথে আপডেট হয় · প্রতি সোমবার নতুন করে শুরু", howRank:"জেলার র‍্যাংক কীভাবে ঠিক হয়", newStamp:"✨ নতুন স্ট্যাম্প", youTag:"আপনি", distHow:"কীভাবে গোনা হয়: এই সপ্তাহে প্রতিটি জেলার সেরা ৫ জন খেলোয়াড়ের স্কোর যোগ করা হয়। যে জেলার পয়েন্ট সবচেয়ে বেশি, সেটিই সেরা জেলা। কোনো জেলায় ৫ জনের কম খেলোয়াড় থাকলে খালি জায়গাগুলো ০ ধরা হয়। তাই প্রত্যেক নতুন খেলোয়াড় তার জেলাকে এগিয়ে দেয়। দুই জেলার পয়েন্ট সমান হলে যে জেলা আগে পৌঁছেছে, সেটি উপরে থাকে। বন্ধুদেরও খেলতে বলুন!", bestEver:function(n,d,s){return "👑 সর্বকালের সেরা স্কোর: "+n+" · "+d+" · "+num(s);}, recTitle:function(s){return "👑 সর্বকালের রেকর্ড: "+num(s);}, freshMon:"প্রতি সোমবার শুরু হয় নতুন সাপ্তাহিক লড়াই!", fbWin:"📣 আপনার জেলা কি জিতবে? ফেসবুকে ফলো করুন", myDistLine:function(d,r){return "🗺️ আপনার জেলা "+d+" এই সপ্তাহে "+ord(r)+"। "+bnGen(d)+" বন্ধুদেরও খেলতে বলুন!";}, myDistRank:function(d,r){return "🗺️ আপনার জেলা "+d+" এই সপ্তাহে "+r;}, bringFriends:function(d){return bnGen(d)+" বন্ধুদেরও খেলতে বলুন!";}, myDistNoneMain:function(d){return "🗺️ এই সপ্তাহে "+bnGen(d)+" কেউ এখনো খেলেনি";}, beFirst:"প্রথম হোন!", myDistNone:function(d){return "🗺️ এই সপ্তাহে "+bnGen(d)+" কেউ এখনো খেলেনি। প্রথম হোন!";}, topPct:function(p){return "এই সপ্তাহে আপনি সেরা "+num(p)+"%-এর মধ্যে! 💪";}, newChance:"প্রতিটি খেলাই নতুন সুযোগ। আবার চেষ্টা করুন! 💪", topDistrict:function(d){return "🏆 এই সপ্তাহে এখন পর্যন্ত সেরা জেলা: "+d;}, lbTitlePrev:"🏆 গত সপ্তাহের চ্যাম্পিয়ন", tabMonth:"এই মাস", mTitle:function(m){return "👑 "+m+" মাসের চ্যাম্পিয়ন লড়াই";}, mTitlePrev:function(m){return "👑 "+m+" মাসের চ্যাম্পিয়ন";}, mEmpty:"এই মাসে এখনো কোনো স্কোর নেই। ১ নম্বরে আপনার নাম থাকতে পারে!", mHow:"পুরো মাসের সেরা স্কোর যার, সে-ই চ্যাম্পিয়ন। প্রতি মাসের ১ তারিখে আমাদের ফেসবুক পেজে চ্যাম্পিয়নের নাম ঘোষণা হয়।", mEnds:function(f){return "⏳ মাস শেষ হতে বাকি "+f;}, mPrevNote:"🆕 নতুন মাস শুরু হয়েছে। এখনই খেলে এই মাসের চ্যাম্পিয়ন হোন!", cdDays:function(d){return num(d)+" দিন";}, tabPlayers:"খেলোয়াড়", tabDistricts:"জেলা", dlTitle:"🏆 এই সপ্তাহের জেলা লিগ", dlTitlePrev:"🏆 গত সপ্তাহের চূড়ান্ত জেলা তালিকা", ptsShort:" পয়েন্ট", slotsLeft:function(n){return "আর "+num(n)+"টি জায়গা খালি";}, slotsFull:"পূর্ণ", dHow:"পয়েন্ট = প্রতিটি জেলার সেরা ৫ জনের স্কোর যোগফল। প্রত্যেক নতুন খেলোয়াড় জেলাকে এগিয়ে দেয়! পয়েন্ট সমান হলে যে জেলা আগে পৌঁছেছে, সেটি উপরে থাকে।", tieTag:"সমান", tieWith:function(n){return num(n)+" নং-এর সমান";}, notPlayed:function(n){return "এই সপ্তাহের লড়াইয়ে "+num(n)+"টি জেলা। আপনার জেলা আছে তো?";}, dEmpty:"এই সপ্তাহে এখনো কোনো জেলা খেলেনি। আপনার জেলা ১ নম্বর হতে পারে!", prevTop5:"গত সপ্তাহের চূড়ান্ত সেরা ৫", prevTop5D:"গত সপ্তাহের চূড়ান্ত সেরা ৫ জেলা", newWeek:"🆕 নতুন সপ্তাহ শুরু হয়েছে। এখনই খেলে এই সপ্তাহের ১ নম্বর হোন!", lastWinner:function(d){return "🥇 গত সপ্তাহের বিজয়ী জেলা: "+d;}, lastTopDistrict:function(d){return "🥇 গত সপ্তাহের সেরা জেলা: "+d;}, fbFollow:"রোজ কুইজ পেতে ফলো করুন", cTitle:"🎉 বিজয় দিবস প্রতিযোগিতা", cSub:"🎁 সেরা ৩ জন পাবেন মোবাইল রিচার্জ", cAll:"জিততে ৩টিই করতেই হবে:", cS1:"১. খেলুন, তারপর লিডারবোর্ডে নাম দিন", cS1End:"১. উপরে লিডারবোর্ডে নাম দিন ✏️", cS1Done:function(n){return "১. নাম সেভ হয়েছে: "+n+" ✓";}, cS2:"২. পোস্টে নাম, জেলা আর স্কোর কমেন্ট করুন", cS3:"৩. আমাদের ফেসবুক পেজ ফলো করুন", cEnds:"⏰ শুধু ১৬–১৮ ডিসেম্বর, শেষ রাত ১১:৫৯", cMore:"যতবার খুশি খেলুন, সেরা স্কোরটাই গণ্য হবে।", cBtn:"👉 কমেন্ট ও ফলো করুন", cRes:"🏆 বিজয় দিবস প্রতিযোগিতার ফলাফল ১৯ ডিসেম্বর রাত ৯টায়, আমাদের ফেসবুক পেজে", cDaily:"ডেইলি চ্যালেঞ্জের স্কোর প্রতিযোগিতায় গণ্য হবে না। অংশ নিতে “আরও খেলুন” চাপুন।", cResBtn:"ফেসবুক পেজ ফলো করুন", thxT:"🏆 বিজয় দিবস প্রতিযোগিতার বিজয়ীরা আমাদের ফেসবুক পেজে", thxS:"খেলার জন্য ধন্যবাদ! রোজ এসে নতুন ডেইলি চ্যালেঞ্জ খেলুন। জেলা লিগ প্রতি সোমবার নতুন করে শুরু হয়।", thxBtn:"বিজয়ী দেখুন ও ফলো করুন", tabContest:"🎉 প্রতিযোগিতা", cLbN:["শুধু ১৬–১৮ ডিসেম্বরের স্কোর গণ্য হবে। জিততে হলে পোস্টে কমেন্ট আর ","পেজ ফলোও"," করতে হবে।"], cLbFN:["প্রতিযোগিতা শেষ। বিজয়ীদের নাম ১৯ ডিসেম্বর রাত ৯টায় ","আমাদের ফেসবুক পেজে"," ঘোষণা হবে।"], cLeft:function(f){return "⏳ শেষ হতে বাকি "+f;}, cLbFinal:"🏁 চূড়ান্ত তালিকা (১৬–১৮ ডিসেম্বর)", cLbFinalNote:"প্রতিযোগিতা শেষ। বিজয়ীদের নাম ১৯ ডিসেম্বর রাত ৯টায় আমাদের ফেসবুক পেজে ঘোষণা হবে।", cLbTitle:"🎉 বিজয় দিবস প্রতিযোগিতা: সেরা স্কোর", cLbNote:"শুধু ১৬–১৮ ডিসেম্বরের স্কোর গণ্য হবে। জিততে হলে পোস্টে কমেন্ট আর পেজ ফলোও করতে হবে।", cLbEmpty:"এখনো কোনো প্রতিযোগিতার স্কোর নেই। এখনই খেলে ১ নম্বর হোন!", fbWeekly:"🏆 প্রতি সোমবার সাপ্তাহিক বিজয়ী ঘোষণা হয় আমাদের ফেসবুক পেজে", fbShort:"ফেসবুকে ফলো করুন", winBtn:"🏆 গত সপ্তাহের বিজয়ীদের নাম ঘোষণা হয়েছে! ফেসবুকে দেখুন", winLb:"🏆 গত সপ্তাহের বিজয়ীরা আমাদের ফেসবুক পেজে", cdFmt:function(h,m){return h>0 ? num(h)+" ঘণ্টা"+(m ? " "+num(m)+" মিনিট" : "") : num(m)+" মিনিট";}, cdEnds:function(f){return "⏳ সপ্তাহ শেষ হতে বাকি "+f;}, cdFinal:function(f){return "⏳ শেষ মুহূর্ত! বাকি মাত্র "+f;}, cdLeadP:function(n,s){return " · "+n+" এগিয়ে, "+num(s)+" পয়েন্ট!";}, cdLeadD:function(d,x){return x>0 ? " · "+d+" এগিয়ে "+num(x)+" পয়েন্টে!" : " · সমান পয়েন্টে এগিয়ে "+d+"!";}, cdHome:function(f){return "⏳ এই সপ্তাহের জেলা লিগ শেষ হতে বাকি "+f+"। নিজের জেলার জন্য খেলুন!";}, cdHomeFinal:function(f){return "⏳ এই সপ্তাহের জেলা লিগ: শেষ মুহূর্ত! বাকি মাত্র "+f;}, chalDistBtn:function(d){return "🗺️ "+bnGen(d)+" বন্ধুদের চ্যালেঞ্জ করুন";}, distShareMsg:function(d,r,s){return r===1 ? "🏆 দেশচেনার জেলা লিগে এই সপ্তাহে "+d+" ১ নম্বরে! আমার স্কোর "+num(s)+"। টপে ধরে রাখতে খেলুন 👉" : r ? "🗺️ দেশচেনার জেলা লিগে এই সপ্তাহে "+d+" "+num(r)+" নম্বরে। আমার স্কোর "+num(s)+", জেলাকে উপরে তুলতে খেলুন! 👉" : "🗺️ দেশচেনার জেলা লিগে "+d+"-কে তুলি চলুন! আমার স্কোর "+num(s)+"। নিজের জেলার জন্য খেলুন 👉";}, recordBan:function(old){return "👑 সর্বকালের নতুন রেকর্ড! আগের রেকর্ড ছিল "+num(old)+"।";}, recordShare:"👑 রেকর্ড শেয়ার করুন", recordClaim:"রেকর্ডটা নিজের নামে করতে নিচে নাম সেভ করুন!", recordMsg:function(s){return "👑 দেশচেনায় সর্বকালের নতুন রেকর্ড: "+num(s)+"! কেউ ভাঙতে পারবেন? 👉";},
   empty:"আজ এখনো কোনো স্কোর নেই। প্রথম হোন!", emptyAll:"এখনো কোনো স্কোর নেই। প্রথম হোন!", lbErr:"লিডারবোর্ড এখন বিশ্রামে। খেলা চলবে।",
   distPts:function(p,n){return num(p)+" পয়েন্ট · "+num(n)+" জন খেলোয়াড়";}, source:"তথ্য: বিবিএস জনশুমারি ২০২২, বাংলাপিডিয়া ও অন্যান্য নির্ভরযোগ্য সূত্র · ছবি: উইকিমিডিয়া কমন্স",
   titles:[["🐣","নতুন মানুষ","সবাই কোথাও না কোথাও থেকে শুরু করে। স্বাগতম!"],["🛺","রিকশার যাত্রী","বড় রাস্তাগুলো আপনার চেনা।"],["🚌","বাসের কন্ডাক্টর","দেশের প্রতিটি স্টপ আপনার চেনা!"],["☕","চায়ের দোকানের বিশেষজ্ঞ","বাংলাদেশ নিয়ে চায়ের দোকানের সব তর্কে আপনিই জেতেন।"],["📝","বিসিএস রেডি","বিসিএস পরীক্ষাই আপনাকে ভয় পাবে।"],["📚","চলন্ত বাংলাপিডিয়া","দেশকে আপনার মতো কেউ চেনে না।"],["🧓","পাড়ার মুরুব্বি","এখন মুরুব্বিরাও উত্তরের জন্য আপনার কাছে আসেন।"],["🗺️","বাংলাদেশের জীবন্ত মানচিত্র","আপনিই তো মানচিত্র।"],["👑","দেশের কিংবদন্তি","এই স্কোর নিয়ে মানুষ গল্প করবে।"]], toNext:function(n,tt){return tt+" হতে আর "+num(n)+" পয়েন্ট";}, beat:function(p){return "আজকের "+num(p)+"% খেলোয়াড়ের চেয়ে এগিয়ে";}, lang:"English",
   lives:"জীবন", dyk:"জানেন কি?", next:"পরের প্রশ্ন", results:"ফলাফল দেখুন", combo:"কম্বো", sound:"শব্দ", on:"চালু", off:"বন্ধ",
   lostLife:"একটি জীবন গেল।",
   introEyebrow:"বাংলাদেশ নিয়ে একটি কুইজ খেলা", introTitle:"বেশি না কম?",
   introLede:"<span>দুটি বিকল্প, এক ট্যাপ।</span><span class=\"hl\">বাংলাদেশ আপনাকে অবাক করতে পারে।</span>", exQ:"মানুষ বেশি না কম?", exUnk:"?", meta:"৩টি জীবন · প্রতি উত্তরে একটি মজার তথ্য", perkLine:"সাইন-আপ নেই · প্রতি উত্তরে একটি মজার তথ্য", timeUp:"সময় শেষ!",
   s1t:"তুলনা করুন", s1d:"দুটি জায়গা বা ঘটনা পাশাপাশি দেখুন, একটির সংখ্যা দেওয়া থাকবে।",
   s2t:"অনুমান করুন", s2d:"বেশি না কম (বা আগে না পরে) বেছে নিন। আপনার ৩টি জীবন।",
   s3t:"জানুন", s3d:"প্রতিটি উত্তরের পর একটি ছোট তথ্য পড়ুন।",
   topicsL:"বিষয়", startBtn:"খেলুন", tryDaily:"🗓️ এবার আজকের চ্যালেঞ্জ খেলুন", playFree:"এখনই খেলুন", playBest:function(n){return "নিজের রেকর্ড ("+num(n)+") ভাঙুন";}, playFor:function(d){return bnGen(d)+" হয়ে খেলুন";}, startCap:"৩টি জীবন শেষ না হওয়া পর্যন্ত খেলুন", newCap:"ফ্রি · সাইন-আপ লাগে না · ৩টি জীবন", dailyIntro:"অথবা আজকের ১০টি প্রশ্ন খেলুন", dTitle:"আজকের চ্যালেঞ্জ", dSame:"সবার জন্য একই ১০ প্রশ্ন। বন্ধুদের হারান!", dStreak:function(n){return "টানা "+num(n)+" দিন, চালিয়ে যান!";}, dStreakN:function(n){return "টানা "+num(n)+" দিন";}, dRisk:function(n){return "আজ খেলুন, নইলে রাত ১২টায় আপনার টানা "+num(n)+" দিন শূন্য হয়ে যাবে!";}, dDoneT:function(s){return "আজ শেষ: "+num(s)+"/১০";}, dDoneS:"কাল আবার আসুন!", leaveQ:"খেলা ছেড়ে যাবেন?", leaveSub:"এখন পর্যন্ত পাওয়া স্কোর সেভ হবে না।", leaveYes:"ছেড়ে যান", leaveNo:"খেলা চালিয়ে যান", home:"হোম পেজে যান", dailyBtn:function(n){return "দৈনিক চ্যালেঞ্জ #"+num(n);}, dailyDone:function(s){return "আজকের চ্যালেঞ্জ শেষ: "+num(s)+"/১০";}, dailySub:"আজ সবার জন্য একই ১০টি প্রশ্ন। একবারই খেলা যাবে।", streakDays:function(n){return "টানা "+num(n)+" দিন";}, qOf:function(i){return "প্রশ্ন "+num(i)+"/১০";}, dailyTitle:function(n){return "দৈনিক চ্যালেঞ্জ #"+num(n);}, nextIn:function(h,m){return "পরের চ্যালেঞ্জ "+num(h)+" ঘণ্টা "+num(m)+" মিনিট পর";}, endless:"আরও খেলুন", seeResult:"আজকের ফলাফল দেখুন", dailyMsg:function(n,s,grid,st){return "দেশচেনা ডেইলি চ্যালেঞ্জ 🇧🇩 "+num(s)+"/১০"+"\n"+grid+"\n"+(s>=6 ? "আজ সবার জন্য একই ১০টি প্রশ্ন। আমাকে হারাতে পারবেন? 👉" : "আজকের ১০টি প্রশ্ন বেশ কঠিন। আপনিও চেষ্টা করুন! 👉");}, dChalHi:function(s){return "🔥 "+num(s)+"/১০! বন্ধুরা কি আপনাকে হারাতে পারবে?";}, dChalLo:"আজ বেশ কঠিন! দেখুন বন্ধুরা কেমন করে।", chalFriends:"বন্ধুদের চ্যালেঞ্জ করুন",
   fBanner:function(n,s){return "🗓️ "+n+" আজকের চ্যালেঞ্জে "+num(s)+"/১০ পেয়েছেন। হারাতে পারবেন?";},
   fBannerAnon:"🗓️ এক বন্ধু আপনাকে আজকের ১০টি প্রশ্নে চ্যালেঞ্জ করেছেন!",
   fBannerDone:function(n,s,m){return "🗓️ "+n+" পেয়েছেন "+num(s)+"/১০, আপনি আজ পেয়েছেন "+num(m)+"/১০।";},
   fBannerOld:function(n,s,y){return "🗓️ "+n+"-এর চ্যালেঞ্জ ছিল "+(y?"গতকালের":"আগের")+" ("+num(s)+"/১০)। আজকেরটা খেলুন, "+n+"-কে হারানোর স্কোর পাঠান!";},
   fFriend:"আপনার বন্ধু", playDaily:"আজকের চ্যালেঞ্জ খেলুন",
   vsWin:function(n,a,b){return "🎉 আপনি "+n+"-কে হারিয়েছেন! "+num(a)+" বনাম "+num(b);}, vsTie:function(n,a){return "🤝 "+n+"-এর সাথে সমান! "+num(a)+" বনাম "+num(a);}, vsLose:function(n,a,b){return "আজ "+n+" জিতেছেন: "+num(b)+" বনাম "+num(a)+"। কাল আবার?";},
   btnWin:function(n){return n+"-কে জানান আপনি জিতেছেন";}, btnTie:function(n){return n+"-কে রিম্যাচ পাঠান";}, btnLose:function(n){return n+"-কে আবার চ্যালেঞ্জ করুন";}, btnOld:function(n){return n+"-কে চ্যালেঞ্জ করুন";},
   msgWin:function(a,b){return "আজ তোমার "+num(b)+"/১০ হারালাম "+num(a)+"/১০ দিয়ে 😎 কাল আবার?";}, msgTie:function(a){return "আমরা দুজনেই "+num(a)+"/১০ 😅 কাল আবার?";}, msgLose:function(a,b){return "আজ তুমি জিতেছ ("+num(b)+" বনাম "+num(a)+") 😤 কাল দেখা হবে!";}, dDare:function(s){return s>=6 ? num(s)+"/১০ হারাতে পারবেন? 👀" : "আপনি কি আরও ভালো পারবেন? 👀";}, streakLine:function(n,b){return n===1 ? "🔥 প্রথম দিন! কাল এসে ২ দিন করুন" : "🔥 টানা "+num(n)+" দিন · সেরা: "+num(b);}, streakNew:"কাল আবার খেলুন, টানা ২ দিন হবে 🔥", startNote:"বিনামূল্যে। কোনো সাইন-আপ লাগবে না। বাংলা ও ইংরেজিতে।",
   topicNames:["জেলার জনসংখ্যা","জেলার আয়তন","জনঘনত্ব","বিভাগ","ইতিহাস"], online:"জন এখন খেলছেন", total:"জন এ পর্যন্ত খেলেছেন", colPlayer:"খেলোয়াড়", colDistrict:"জেলা", colScore:"সেরা", colPlayers:"খেলোয়াড়", colPoints:"গড় স্কোর", fewTag:"নতুন", inviteMore:function(d){return "📣 আজ "+bnLoc(d)+" ৩ জনের কম খেলোয়াড়। র‍্যাঙ্ক পাকা করতে "+bnGen(d)+" বন্ধুদের ডাকুন!";}, needThree:"আজ এখনো কোনো জেলার স্কোর নেই। প্রথম হোন!", fairNote:"ন্যায্যভাবে সাজানো: প্রত্যেক খেলোয়াড়ের সেরা স্কোর একবারই গোনা হয়, আর ১-২ জন খেলোয়াড়ের জেলার গড় বেশি মানুষ না খেলা পর্যন্ত সামগ্রিক গড়ের দিকে টানা থাকে।", learned:function(n){return "এই খেলায় যা জানলেন: "+num(n)+"টি জায়গা ও ঘটনা";}, showMore:function(n){return "আরও "+num(n)+"টি দেখুন";}, fAll:function(n){return "সব ("+num(n)+")";}, fMissed:function(n){return "ভুল হয়েছে ("+num(n)+")";},
   milestone:function(n){return num(n)+"টি সঠিক! চালিয়ে যান!";}, correctCount:"সঠিক উত্তর"}
};
var lang = ls("bd.lang") || "en";
function t(k){ return T[lang][k]; }
/* iPhone Safari ignores the "bn-BD" locale and keeps 0-9, so Bangla digits are written in by hand */
var BN_DIG = "০১২৩৪৫৬৭৮৯";
function NF(loc, o){ var f = new Intl.NumberFormat(loc, o);
  return {format: function(v){ var s = f.format(v); return /^bn/.test(loc) ? s.replace(/[0-9]/g, function(d){ return BN_DIG[+d]; }) : s; }}; }
function num(v, year){
  var loc = lang==="bn" ? "bn-BD" : "en-IN";
  return NF(loc, year ? {useGrouping:false} : {maximumFractionDigits:0}).format(v);
}

/* ---------------- decks ---------------- */
function districtItems(field){
  return window.DISTRICTS.map(function(d){
    return {en:d[0], bn:d[1], den:DIV[d[2]][0], dbn:DIV[d[2]][1], v:d[field], wiki:d[5], d:d};
  });
}
var HSRC = {"Tagore wins the Nobel Prize":"NobelPrize.org","Bangladesh joins the United Nations":"United Nations","First One-Day International":"ICC","Bangladesh plays its first Test match":"ICC","Bangladesh wins the Under-19 World Cup":"ICC","Bangladesh's Sundarbans becomes World Heritage":"UNESCO","21 February becomes International Mother Language Day":"UNESCO","Jamuna Bridge opens":"Bangladesh Bridge Authority","Padma Bridge opens to road traffic":"Bangladesh Bridge Authority","Karnaphuli Tunnel opens":"Bangladesh Bridge Authority","First communications satellite launched":"Bangladesh Satellite Company"};
var SRC_BN = {"ESPNcricinfo":"ইএসপিএনক্রিকইনফো","Ramsar Convention":"রামসার কনভেনশন","Bangladesh Forest Department":"বাংলাদেশ বন অধিদপ্তর","Bangladesh Forest Department (tiger survey 2023–24)":"বাংলাদেশ বন অধিদপ্তর (বাঘ জরিপ ২০২৩–২৪)","RSSSF":"আরএসএসএসএফ (ফুটবল পরিসংখ্যান আর্কাইভ)","Prothom Alo":"প্রথম আলো","Olympedia":"অলিম্পেডিয়া","Roads and Highways Department":"সড়ক ও জনপথ অধিদপ্তর","Dhaka Transport Coordination Authority":"ঢাকা পরিবহন সমন্বয় কর্তৃপক্ষ","Cox's Bazar District (gov.bd)":"কক্সবাজার জেলা প্রশাসন (gov.bd)","Banglapedia":"বাংলাপিডিয়া","Encyclopaedia Britannica":"এনসাইক্লোপিডিয়া ব্রিটানিকা","Banglapedia; International Astronomical Union":"বাংলাপিডিয়া; আন্তর্জাতিক জ্যোতির্বিজ্ঞান ইউনিয়ন","Bangladesh Bridge Authority":"বাংলাদেশ সেতু কর্তৃপক্ষ","UNESCO":"ইউনেস্কো","ICC":"আইসিসি","SAARC":"সার্ক","United Nations":"জাতিসংঘ","NobelPrize.org":"নোবেল প্রাইজ (NobelPrize.org)","Bangla Academy":"বাংলা একাডেমি","Asian Cricket Council":"এশিয়ান ক্রিকেট কাউন্সিল","DMTCL":"ঢাকা ম্যাস ট্রানজিট কোম্পানি (ডিএমটিসিএল)","Bangladesh Satellite Company":"বাংলাদেশ স্যাটেলাইট কোম্পানি"};
var SRC_X = {"IUCN Bangladesh": "আইইউসিএন বাংলাদেশ", "Wildlife Conservation Society": "ওয়াইল্ডলাইফ কনজারভেশন সোসাইটি", "Bangladesh Bureau of Statistics": "বাংলাদেশ পরিসংখ্যান ব্যুরো", "Bangladesh Wheat and Maize Research Institute": "বাংলাদেশ গম ও ভুট্টা গবেষণা ইনস্টিটিউট", "Department of Fisheries": "মৎস্য অধিদপ্তর", "Bangladesh Tea Board": "বাংলাদেশ চা বোর্ড", "FAO": "জাতিসংঘের খাদ্য ও কৃষি সংস্থা (এফএও)", "Department of Agricultural Extension": "কৃষি সম্প্রসারণ অধিদপ্তর", "Bangladesh Meteorological Department": "বাংলাদেশ আবহাওয়া অধিদপ্তর", "Roads and Highways Department": "সড়ক ও জনপথ অধিদপ্তর", "RAJUK": "রাজউক", "Bridges Division": "সেতু বিভাগ", "Bangladesh Railway": "বাংলাদেশ রেলওয়ে", "UK Office for National Statistics": "যুক্তরাজ্যের জাতীয় পরিসংখ্যান দপ্তর", "World Bank": "বিশ্বব্যাংক", "Nepal National Statistics Office": "নেপালের জাতীয় পরিসংখ্যান দপ্তর", "BBS Census 2022": "বিবিএস জনশুমারি ২০২২", "Banglapedia": "বাংলাপিডিয়া", "Encyclopaedia Britannica": "এনসাইক্লোপিডিয়া ব্রিটানিকা", "Ramsar Convention": "রামসার কনভেনশন", "Bangladesh Forest Department": "বাংলাদেশ বন অধিদপ্তর", "ESPNcricinfo": "ইএসপিএনক্রিকইনফো"};
Object.keys(SRC_X).forEach(function(k){ if(!SRC_BN[k]) SRC_BN[k] = SRC_X[k]; });
function srcText(it, dk){ if(dk.src) return dk.src[lang]; if(dk.itemSrc) return lang==="bn" ? (SRC_BN[it.src]||it.src) : it.src; if(dk.id==="land" || dk.id==="park" || dk.id==="ppl") return lang==="bn" ? (SRC_BN[it.src]||it.src) : it.src; if(dk.year) return lang==="bn" ? (SRC_BN[it.src]||it.src) : it.src; return lang==="bn" ? "বিবিএস জনশুমারি ২০২২, জাতীয় প্রতিবেদন" : "BBS Census 2022, National Report"; }
/* Bangla case endings: ঢাকা → ঢাকার / ঢাকায়, সিলেট → সিলেটের / সিলেটে */
function bnVowelEnd(s){ return /[\u09BE-\u09CC\u0985-\u0994\u09D7]$/.test(s) || /[০-৯]$/.test(s); }
function bnGen(s){ s = String(s); if(/<\/em>$/.test(s)){ var inner = s.replace(/<\/?em>/g,""); return "<em>"+bnGen(inner)+"</em>"; } return /[০-৯)\]A-Za-z0-9]$/.test(s) ? s+"-এর" : /[ওং]$/.test(s) ? s+"য়ের" : s + (bnVowelEnd(s) ? "র" : "ের"); }
function bnLoc(s){ s = String(s); if(/<\/em>$/.test(s)){ var inner = s.replace(/<\/?em>/g,""); return "<em>"+bnLoc(inner)+"</em>"; } return /[০-৯)\]A-Za-z0-9]$/.test(s) ? s+"-এ" : s + (/[ওং]$/.test(s) ? "য়ে" : /[\u09BE\u09C7\u09CB]$/.test(s) ? "য়" : bnVowelEnd(s) ? "তে" : "ে"); }
var DECKS = [
 {id:"pop", min:1.3, items:districtItems(4),
  label:{en:"District · population", bn:"জেলা · জনসংখ্যা"}, unit:{en:"people", bn:"জন"},
  hi:{en:"More", bn:"বেশি"}, lo:{en:"Fewer", bn:"কম"},
  q:{en:function(x,y,a){return "Does <em>"+x+"</em> have more or fewer people than "+a+"?";}, bn:function(x,y,a){return bnGen(a)+" তুলনায় "+bnLoc("<em>"+x+"</em>")+" মানুষ বেশি না কম?";}}},
 {id:"area", min:1.3, items:districtItems(3), fmt:function(v){ return "≈ "+num(v); },
  label:{en:"District · area", bn:"জেলা · আয়তন"}, unit:{en:"km²", bn:"বর্গ কিমি"},
  hi:{en:"Bigger", bn:"বড়"}, lo:{en:"Smaller", bn:"ছোট"},
  q:{en:function(x,y,a){return "Is <em>"+x+"</em> bigger or smaller than "+a+"?";}, bn:function(x,y,a){return bnGen(a)+" তুলনায় <em>"+x+"</em> আয়তনে বড় না ছোট?";}}},
 {id:"dens", min:1.3, items:window.DISTRICTS.map(function(d){ return {en:d[0], bn:d[1], den:DIV[d[2]][0], dbn:DIV[d[2]][1], v:d[6], wiki:d[5], d:d}; }),
  label:{en:"District · crowding", bn:"জেলা · জনঘনত্ব"}, unit:{en:"people per km²", bn:"জন/বর্গ কিমি"},
  hi:{en:"More crowded", bn:"বেশি ঘন"}, lo:{en:"Less crowded", bn:"কম ঘন"},
  q:{en:function(x,y,a){return "Is <em>"+x+"</em> more or less crowded than "+a+"?";}, bn:function(x,y,a){return bnGen(a)+" তুলনায় "+bnLoc("<em>"+x+"</em>")+" জনঘনত্ব বেশি না কম?";}}},
 {id:"div", min:1.3, items:Object.keys(DIV).map(function(k){
    var ds = window.DISTRICTS.filter(function(d){ return d[2]===k; });
    return {en:DIV[k][0], bn:DIV[k][1], den:ds.length+" districts", dbn:NF("bn-BD").format(ds.length)+"টি জেলা", v:ds.reduce(function(a,d){ return a+d[4]; },0),
      wiki:DIV[k][0].replace("Chattogram","Chittagong").replace("Barishal","Barisal"), div:k, n:ds.length};
  }),
  label:{en:"Division · population", bn:"বিভাগ · জনসংখ্যা"}, unit:{en:"people", bn:"জন"},
  hi:{en:"More", bn:"বেশি"}, lo:{en:"Fewer", bn:"কম"},
  q:{en:function(x,y,a){return "Does <em>"+x+"</em> have more or fewer people than "+a+"?";}, bn:function(x,y,a){return bnGen(a)+" তুলনায় "+bnLoc("<em>"+x+"</em>")+" মানুষ বেশি না কম?";}}},
 {id:"year", year:true, min:1, minGap:5, items:window.HISTORY.filter(function(h){ return (window.SPORTS_FROM_HISTORY||[]).indexOf(h[0])<0; }).map(function(h){ return {en:h[0], bn:h[1], den:h[2], dbn:h[3], v:h[4], wiki:h[5], src:h[6]||HSRC[h[0]]||"Banglapedia"}; }),
  label:{en:"History", bn:"ইতিহাস"}, unit:{en:"",bn:""},
  hi:{en:"Later", bn:"পরে"}, lo:{en:"Earlier", bn:"আগে"},
  q:{en:function(x,y){return "<em>"+x+"</em>: earlier or later than "+num(y,true)+"?";}, bn:function(x,y){return "<em>"+x+"</em>: "+num(y,true)+" সালের আগে না পরে?";}}},
 {id:"land", min:1.4, items:window.LANDMARKS.map(function(l){ return {en:l[0], bn:l[1], den:l[2], dbn:l[3], v:l[4], wiki:l[5], src:l[6], fact:[l[7],l[8]]}; }),
  fmt:function(v){ var km = v/1000, o = {maximumFractionDigits: km>=10 ? 0 : 2}; return lang==="bn" ? NF("bn-BD",o).format(km) : NF("en-US",o).format(km); },
  label:{en:"Landmarks · length", bn:"স্থাপনা · দৈর্ঘ্য"}, unit:{en:"km", bn:"কিমি"},
  hi:{en:"Longer", bn:"বেশি লম্বা"}, lo:{en:"Shorter", bn:"কম লম্বা"},
  q:{en:function(x,y,a){return "Is <em>"+x+"</em> longer or shorter than "+a+"?";}, bn:function(x,y,a){return bnGen(a)+" তুলনায় <em>"+x+"</em> দৈর্ঘ্যে বেশি না কম?";}}},
 {id:"sport", year:true, min:1, minGap:5, easyGap:12,
  items:window.SPORTS.map(function(s){ return {en:s[0], bn:s[1], den:s[2], dbn:s[3], v:s[4], wiki:s[5], src:s[6], fact:[s[7],s[8]]}; })
    .concat(window.HISTORY.filter(function(h){ return (window.SPORTS_FROM_HISTORY||[]).indexOf(h[0])>=0; }).map(function(h){ return {en:h[0], bn:h[1], den:h[2], dbn:h[3], v:h[4], wiki:h[5], src:h[6]||HSRC[h[0]]||"ICC"}; })),
  label:{en:"Sports", bn:"খেলাধুলা"}, unit:{en:"",bn:""},
  hi:{en:"Later", bn:"পরে"}, lo:{en:"Earlier", bn:"আগে"},
  q:{en:function(x,y){return "<em>"+x+"</em>: earlier or later than "+num(y,true)+"?";}, bn:function(x,y){return "<em>"+x+"</em>: "+num(y,true)+" সালের আগে না পরে?";}}}
];

/* Census decks: one per indicator, all about districts (BBS Census 2022) */
var CENSUS_DEF = [
 {id:"internet", easyGap:20, minGap:10, label:{en:"District · internet use", bn:"জেলা · ইন্টারনেট ব্যবহার"}, unit:{en:"% of people", bn:"% মানুষ"},
  what:{en:"internet use", bn:"ইন্টারনেট ব্যবহারে"}, hi:{en:"More", bn:"বেশি"}, lo:{en:"Fewer", bn:"কম"},
  q:{en:function(x,y,a){return "Do more or fewer people use the internet in <em>"+x+"</em> than in "+a+"?";}, bn:function(x,y,a){return bnGen(a)+" তুলনায় "+bnLoc("<em>"+x+"</em>")+" ইন্টারনেট ব্যবহারকারী বেশি না কম?";}}},
 {id:"remit", easyGap:15, minGap:10, label:{en:"District · money from abroad", bn:"জেলা · প্রবাসী আয়"}, unit:{en:"% of homes", bn:"% পরিবার"},
  what:{en:"homes receiving money from abroad", bn:"প্রবাসী আয় পাওয়া পরিবারের হারে"}, hi:{en:"More", bn:"বেশি"}, lo:{en:"Fewer", bn:"কম"},
  q:{en:function(x,y,a){return "Do more or fewer homes in <em>"+x+"</em> get money from abroad than in "+a+"?";}, bn:function(x,y,a){return bnGen(a)+" তুলনায় "+bnLoc("<em>"+x+"</em>")+" প্রবাসী আয় পাওয়া পরিবার বেশি না কম?";}}},
 {id:"cleanfuel", easyGap:25, minGap:10, label:{en:"District · clean cooking fuel", bn:"জেলা · পরিচ্ছন্ন রান্নার জ্বালানি"}, unit:{en:"% of people", bn:"% মানুষ"},
  what:{en:"cooking with clean fuel (gas, electricity and similar)", bn:"পরিচ্ছন্ন জ্বালানিতে (গ্যাস, বিদ্যুৎ ইত্যাদি) রান্নায়"}, hi:{en:"More", bn:"বেশি"}, lo:{en:"Fewer", bn:"কম"},
  q:{en:function(x,y,a){return "Do more or fewer people cook with gas or electricity in <em>"+x+"</em> than in "+a+"?";}, bn:function(x,y,a){return bnGen(a)+" তুলনায় "+bnLoc("<em>"+x+"</em>")+" গ্যাস বা বিদ্যুতে রান্না করা মানুষ বেশি না কম?";}}},
 {id:"mobile", easyGap:15, minGap:10, label:{en:"District · mobile phones", bn:"জেলা · মোবাইল ফোন"}, unit:{en:"% own one", bn:"% মানুষের আছে"},
  what:{en:"mobile phone ownership", bn:"মোবাইল ফোনের মালিকানায়"}, hi:{en:"More", bn:"বেশি"}, lo:{en:"Fewer", bn:"কম"},
  q:{en:function(x,y,a){return "Do more or fewer people own a mobile phone in <em>"+x+"</em> than in "+a+"?";}, bn:function(x,y,a){return bnGen(a)+" তুলনায় "+bnLoc("<em>"+x+"</em>")+" মোবাইল ফোন থাকা মানুষ বেশি না কম?";}}}
];
CENSUS_DEF.forEach(function(c){
  c.gap = true; c.census = true; c.min = 1;
  c.src = {en:"BBS Census 2022, National Report", bn:"বিবিএস জনশুমারি ২০২২, জাতীয় প্রতিবেদন"};
  c.fmt = function(v){ return NF(lang==="bn"?"bn-BD":"en-US",{minimumFractionDigits:1, maximumFractionDigits:1}).format(v); };
  c.items = window.DISTRICTS.map(function(d){ return {en:d[0], bn:d[1], den:DIV[d[2]][0], dbn:DIV[d[2]][1], v:window.CENSUS[c.id][d[0]], wiki:d[5], d:d}; });
  DECKS.push(c);
});
/* Nature areas: added last so the positions of older decks (used in challenge links) never change */
DECKS.push({id:"park", min:1.4, items:window.NATURE_AREAS.map(function(l){ return {en:l[0], bn:l[1], den:l[2], dbn:l[3], v:l[4], wiki:l[5], src:l[6], fact:[l[7],l[8]]}; }),
  fmt:function(v){ var o = {maximumFractionDigits: v<100 ? 1 : 0}; return lang==="bn" ? NF("bn-BD",o).format(v) : NF("en-US",o).format(v); },
  label:{en:"Nature · area", bn:"প্রকৃতি · আয়তন"}, unit:{en:"km²", bn:"বর্গ কিমি"},
  hi:{en:"Bigger", bn:"বড়"}, lo:{en:"Smaller", bn:"ছোট"},
  q:{en:function(x,y,a){return "Is <em>"+x+"</em> bigger or smaller than "+a+"?";}, bn:function(x,y,a){return bnGen(a)+" তুলনায় <em>"+x+"</em> আয়তনে বড় না ছোট?";}}});

/* Influential figures: added last so older challenge links keep working */
DECKS.push({id:"ppl", min:1, items:window.PEOPLE.map(function(l){ return {en:l[0], bn:l[1], den:l[2], dbn:l[3], v:l[4], wiki:l[5], src:l[6], fact:[l[7],l[8]]}; }),
  fmt:function(v){ return num(v,true); },
  label:{en:"People · born", bn:"ব্যক্তিত্ব · জন্ম"}, unit:{en:"",bn:""},
  hi:{en:"Later", bn:"পরে"}, lo:{en:"Earlier", bn:"আগে"},
  q:{en:function(x,y,a){return "Was <em>"+x+"</em> born earlier or later than "+a+"?";}, bn:function(x,y,a){return "<em>"+x+"</em> কি "+bnGen(a)+" আগে জন্মেছেন, না পরে?";}}});

/* ===== New topics (Nov 2026): added last so older challenge links keep working ===== */
function bigNum(v){ // 39,100,000 -> "39 million" / "৩.৯ কোটি"
  if(lang==="bn"){ if(v<1e6) return NF("bn-BD").format(Math.round(v)); if(v>=1e7) return NF("bn-BD",{maximumFractionDigits:1}).format(v/1e7)+" কোটি"; if(v>=1e5) return NF("bn-BD",{maximumFractionDigits:1}).format(v/1e5)+" লাখ"; return NF("bn-BD").format(Math.round(v)); }
  if(v>=1e6) return NF("en-US",{maximumFractionDigits: v>=1e8?0:v>=2e7?0:1}).format(v/1e6)+" million"; return NF("en-US").format(Math.round(v)); }
function sig3(v){ if(v<1000) return Math.round(v); var p = Math.pow(10, Math.floor(Math.log10(v))-2); return Math.round(v/p)*p; }
function xItems(arr, unit){ return arr.map(function(l){ return {en:l[0], bn:l[1], den:l[2], dbn:l[3], v:l[4], src:l[5], fact:(l[6]?[l[6],l[7]]:null), u:(l[8]?{en:l[8],bn:l[9]}:unit||null)}; }); }
var Q_MORE = {en:function(x,y,a){return "<em>"+x+"</em>: more or fewer than "+a+"?";}, bn:function(x,y,a){return "<em>"+x+"</em> কি "+bnGen(a)+" চেয়ে বেশি, না কম?";}};
DECKS.push({id:"wild", min:1.4, itemSrc:true, items:xItems(window.WILDLIFE),
  fmt:function(v){ return (v>=1000?"≈ ":"")+num(v); },
  label:{en:"Wildlife · how many", bn:"বন্যপ্রাণী · কতগুলো"}, unit:{en:"",bn:""},
  hi:{en:"More", bn:"বেশি"}, lo:{en:"Fewer", bn:"কম"},
  q:{en:function(x,y,a){ var lc=function(s){ return /^Irrawaddy/.test(s) ? s : s.charAt(0).toLowerCase()+s.slice(1); }; return "Are there more or fewer <em>"+lc(x)+"</em> than "+lc(a)+"?";}, bn:Q_MORE.bn}});
DECKS.push({id:"farm", min:1.4, itemSrc:true, items:xItems(window.FARMING, {en:"tonnes", bn:"টন"}),
  fmt:function(v){ return "≈ "+bigNum(sig3(v)); },
  label:{en:"Food & farming · a year's harvest", bn:"খাদ্য ও কৃষি · বছরের উৎপাদন"}, unit:{en:"",bn:""},
  hi:{en:"More", bn:"বেশি"}, lo:{en:"Less", bn:"কম"},
  q:{en:function(x,y,a){return "In a year, does Bangladesh produce more or less <em>"+x.toLowerCase().replace("(ilish)","(ilish)")+"</em> than "+a.toLowerCase()+"?";}, bn:function(x,y,a){return "বছরে বাংলাদেশে "+bnGen(a)+" চেয়ে <em>"+x+"</em> উৎপাদন বেশি, না কম?";}}});
DECKS.push({id:"cric", min:1.3, sameUnit:true, itemSrc:true, items:xItems(window.CRICKET),
  label:{en:"Cricket · career records", bn:"ক্রিকেট · ক্যারিয়ারের রেকর্ড"}, unit:{en:"",bn:""},
  hi:{en:"More", bn:"বেশি"}, lo:{en:"Fewer", bn:"কম"}, q:Q_MORE});
DECKS.push({id:"trav", min:1.3, items:window.TRAVEL.map(function(l){ return {en:l[0], bn:l[1], den:l[2], dbn:l[3], v:l[4]}; }),
  src:{en:"Straight-line distance, worked out from map coordinates", bn:"মানচিত্রের স্থানাঙ্ক থেকে হিসাব করা সোজা দূরত্ব"},
  fmt:function(v){ return "≈ "+num(Math.round(v/10)*10); },
  label:{en:"Travel · distance from Dhaka", bn:"ভ্রমণ · ঢাকা থেকে দূরত্ব"}, unit:{en:"km", bn:"কিমি"},
  hi:{en:"Farther", bn:"বেশি দূরে"}, lo:{en:"Closer", bn:"বেশি কাছে"},
  q:{en:function(x,y,a){return "In a straight line, is <em>"+x+"</em> farther from Dhaka than "+a+", or closer?";}, bn:function(x,y,a){return "সোজা পথে ঢাকা থেকে "+bnGen(a)+" চেয়ে <em>"+x+"</em> বেশি দূরে, না বেশি কাছে?";}}});
DECKS.push({id:"rain", min:1.3, itemSrc:true, items:xItems(window.RAINFALL),
  fmt:function(v){ return "≈ "+num(Math.round(v/10)*10); },
  label:{en:"Weather · rain in a year", bn:"আবহাওয়া · বছরের বৃষ্টি"}, unit:{en:"mm", bn:"মিমি"},
  hi:{en:"More rain", bn:"বেশি বৃষ্টি"}, lo:{en:"Less rain", bn:"কম বৃষ্টি"},
  q:{en:function(x,y,a){return "Does <em>"+x+"</em> get more or less rain in a year than "+a+"?";}, bn:function(x,y,a){return "বছরে "+bnGen(a)+" চেয়ে "+bnLoc("<em>"+x+"</em>")+" বৃষ্টি বেশি, না কম?";}}});
DECKS.push({id:"build", year:true, min:1, minGap:5, easyGap:30, itemSrc:true, items:xItems(window.STRUCTURES),
  label:{en:"Big structures · opened", bn:"বড় স্থাপনা · চালুর বছর"}, unit:{en:"",bn:""},
  hi:{en:"Later", bn:"পরে"}, lo:{en:"Earlier", bn:"আগে"},
  q:{en:function(x,y){return "<em>"+x+"</em>: earlier or later than "+num(y,true)+"?";}, bn:function(x,y){return "<em>"+x+"</em>: "+num(y,true)+" সালের আগে না পরে?";}}});
function divSum(k, f){ return window.DISTRICTS.filter(function(d){ return d[2]===k; }).reduce(function(a,d){ return a+d[f]; },0); }
function bdPlaces(f){ return ["dhaka","ctg","syl","rang"].map(function(k){ return {en:DIV[k][0], bn:DIV[k][1], den:"Census 2022", dbn:"জনশুমারি ২০২২", v:divSum(k,f), src:"BBS Census 2022", bd:1}; })
  .concat(window.DISTRICTS.filter(function(d){ return d[0]==="Dhaka"; }).map(function(d){ return {en:"Dhaka District", bn:"ঢাকা জেলা", den:"Census 2022", dbn:"জনশুমারি ২০২২", v:d[f], src:"BBS Census 2022", bd:1}; })); }
function worldItems(arr){ return arr.map(function(l){ return {en:l[0], bn:l[1], den:l[2], dbn:l[3], v:l[4], src:l[5], bd:l[6]}; }); }
DECKS.push({id:"bdwa", min:1.1, mix:true, itemSrc:true, items:worldItems(window.WORLD_AREA).concat(bdPlaces(3)),
  fmt:function(v){ return "≈ "+num(sig3(v)); },
  label:{en:"Bangladesh vs the world · area", bn:"বাংলাদেশ বনাম বিশ্ব · আয়তন"}, unit:{en:"km²", bn:"বর্গ কিমি"},
  hi:{en:"Bigger", bn:"বড়"}, lo:{en:"Smaller", bn:"ছোট"},
  q:{en:function(x,y,a){return "Is <em>"+x+"</em> bigger or smaller than "+a+"?";}, bn:function(x,y,a){return bnGen(a)+" তুলনায় <em>"+x+"</em> আয়তনে বড় না ছোট?";}}});
DECKS.push({id:"bdwp", min:1.2, mix:true, itemSrc:true, items:worldItems(window.WORLD_POP).concat(bdPlaces(4)),
  fmt:function(v){ return "≈ "+bigNum(v>=1e7 ? Math.round(v/1e6)*1e6 : Math.round(v/1e5)*1e5); },
  label:{en:"Bangladesh vs the world · people", bn:"বাংলাদেশ বনাম বিশ্ব · জনসংখ্যা"}, unit:{en:"people", bn:"জন"},
  hi:{en:"More", bn:"বেশি"}, lo:{en:"Fewer", bn:"কম"},
  q:{en:function(x,y,a){return "Does <em>"+x+"</em> have more or fewer people than "+a+"?";}, bn:function(x,y,a){return bnGen(a)+" তুলনায় "+bnLoc("<em>"+x+"</em>")+" মানুষ বেশি না কম?";}}});
var NEW_DECKS = {wild:1, farm:1, cric:1, trav:1, rain:1, build:1, bdwa:1, bdwp:1};

/* ---------------- helpers ---------------- */
function esc(s){ return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];}); }
function pick(a){ return a[Math.floor(Math.random()*a.length)]; }
function name(it){ return it[lang]; }
function desc(it){ return lang==="bn" ? it.dbn : it.den; }
function nfmt(it, d){ return d.fmt ? d.fmt(it.v) : num(it.v, d.year); }
function unitOf(it, d){ return (it.u && it.u[lang]) || d.unit[lang]; }
function val(it, d){ var u = unitOf(it, d); return nfmt(it, d) + (u ? ' <small>'+u+'</small>' : ''); }
function valText(it, d){ var u = unitOf(it, d); return nfmt(it, d) + (u ? ' '+u : ''); }

/* ---------------- photos ---------------- */
var photoCache = {};
var photoDone = {};
function knownNoPhoto(a,b){ var ta = a && a.wiki, tb = b && b.wiki; var ka = !ta ? false : (ta in photoDone ? photoDone[ta] : undefined), kb = !tb ? false : (tb in photoDone ? photoDone[tb] : undefined); if(ka===undefined || kb===undefined) return false; return !(ka && kb && ka.src!==kb.src); }
function photo(it){
  var title = it.wiki; if(!title) return Promise.resolve(null);
  if(photoCache[title]) return photoCache[title];
  var p = fetch("https://en.wikipedia.org/api/rest_v1/page/summary/"+encodeURIComponent(title.replace(/ /g,"_")))
    .then(function(r){ if(!r.ok) throw 0; return r.json(); })
    .then(function(s){
      var img = (s.originalimage && s.originalimage.source) || (s.thumbnail && s.thumbnail.source);
      if(!img) return null;
      var m = img.match(/\/commons\/(?:thumb\/)?[0-9a-f]\/[0-9a-f]{2}\/([^\/]+)/); if(!m) return null;
      var file = decodeURIComponent(m[1]);
      if(/\.svg$/i.test(file) && /(map|locator|location)/i.test(file)) return null; // skip plain locator maps
      return fetch("https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=640&titles=File:"+encodeURIComponent(file))
        .then(function(r){ if(!r.ok) throw 0; return r.json(); })
        .then(function(j){
          var pages = j && j.query && j.query.pages; if(!pages) return null;
          var pg = pages[Object.keys(pages)[0]], ii = pg && pg.imageinfo && pg.imageinfo[0]; if(!ii) return null;
          var md = ii.extmetadata || {}, lic = md.LicenseShortName && md.LicenseShortName.value || "";
          if(!lic || (md.NonFree && String(md.NonFree.value).toLowerCase()==="true")) return null;
          var artist = (md.Artist && md.Artist.value || "").replace(/<[^>]*>/g,"").replace(/\s+/g," ").trim();
          artist = artist.split(/\s+(?:This work|This file|Own work|Licen[cs]ed|Photo by|\(|-\s)/i)[0].trim(); if(artist.length>32) artist = artist.slice(0,30).trim()+"…";
          return {src: ii.thumburl || ii.url, page: ii.descriptionurl, credit:(artist?artist+" · ":"")+lic};
        });
    }).catch(function(){ return null; });
  p.then(function(v){ photoDone[title] = v || false; }); photoCache[title] = p; return p;
}
function preload(it){ photo(it).then(function(ph){ if(ph){ var i = new Image(); i.src = ph.src; } }); }
function fillPair(a, b){
  // show photos only when BOTH places have one, so the two cards always look the same
  Promise.all([photo(a), photo(b)]).then(function(r){
    var ok = r[0] && r[1] && r[0].src !== r[1].src;
    [["phL",a,r[0]],["phR",b,r[1]]].forEach(function(x){
      var el = document.getElementById(x[0]); if(!el) return;
      if(!ok){ el.classList.add("none"); var bd = document.querySelector(".board"); if(bd && !bd.classList.contains("nophoto")) bd.classList.add("nophoto-late"); return; }
      putPhoto(el, x[1], x[2]);
    });
    setTimeout(eqPh, 60);
  });
}
function fitPhotos(){
  var L = document.getElementById("phL"), R = document.getElementById("phR");
  if(!L || !R || L.classList.contains("none") || R.classList.contains("none")) return;
  L.style.height = R.style.height = "";
  var h = Math.min(L.getBoundingClientRect().height, R.getBoundingClientRect().height);
  if(h < 40){ L.classList.add("none"); R.classList.add("none"); return; }
  L.style.height = R.style.height = h+"px";
  // The question and answer buttons always come first: if a card can't show everything, the photos shrink,
  // and if they would get too small, they are hidden for this question.
  for(var k=0; k<3; k++){
    var deficit = 0;
    document.querySelectorAll(".board .card").forEach(function(c){ deficit = Math.max(deficit, c.scrollHeight - c.clientHeight); });
    if(deficit <= 1) return;
    h = h - deficit - 6;
    if(h < 70){ L.style.height = R.style.height = ""; L.classList.add("none"); R.classList.add("none"); return; }
    L.style.height = R.style.height = h+"px";
  }
}
/* Second safety layer: if a card still can't show everything, tighten the layout step by step
   (fit1: hide the small grey subtitle, fit2: slightly smaller text, fit3: tighter spacing). */
function cardsOverflow(){ var d = 0; document.querySelectorAll(".board .card").forEach(function(c){ d = Math.max(d, c.scrollHeight - c.clientHeight); }); return d > 1; }
function fitBoard(){
  var b = document.body; b.classList.remove("fit1","fit2","fit3","fit4");
  if(!b.classList.contains("playing") || !document.querySelector(".board")) return;
  ["fit1","fit2","fit3","fit4"].forEach(function(c){ if(cardsOverflow()) b.classList.add(c); });
  if(b.classList.contains("fit4")){ var nb = $("next"); if(nb){ var r = nb.getBoundingClientRect(); if(r.bottom > innerHeight) nb.scrollIntoView({block:"end"}); } }
}
function eqPh(){ document.body.classList.remove("fit1","fit2","fit3","fit4"); fitPhotos(); fitBoard(); }
window.addEventListener("resize", function(){ var vv = window.visualViewport; if(vv && vv.scale > 1.02) return; setTimeout(eqPh, 150); });
function putPhoto(el, it, ph){
  el.insertAdjacentHTML("beforeend",'<img alt="'+esc(name(it))+'" src="'+esc(ph.src)+'"><a class="credit" href="'+esc(ph.page)+'" target="_blank" rel="noopener">'+(lang==="bn"?"ছবি: ":"Photo: ")+esc(ph.credit)+'</a>');
  var img = el.querySelector("img");
  img.addEventListener("load", function(){ el.classList.add("loaded"); setTimeout(eqPh, 30); });
  img.addEventListener("error", function(){ Array.prototype.forEach.call(document.querySelectorAll(".card .ph"), function(p){ p.classList.add("none"); }); });
}
function fillPhoto(it, slot){
  photo(it).then(function(ph){
    var el = document.getElementById(slot); if(!el) return;
    if(!ph){ el.classList.add("none"); return; }
    el.insertAdjacentHTML("beforeend",'<img alt="'+esc(name(it))+'" src="'+esc(ph.src)+'"><a class="credit" href="'+esc(ph.page)+'" target="_blank" rel="noopener">'+(lang==="bn"?"ছবি: ":"Photo: ")+esc(ph.credit)+'</a>');
    var img = el.querySelector("img");
    img.addEventListener("load", function(){ el.classList.add("loaded"); });
    img.addEventListener("error", function(){ el.classList.add("none"); });
  });
}

/* ---------------- facts to learn ---------------- */
var ALL = window.DISTRICTS, TOTAL_POP = ALL.reduce(function(a,d){ return a+d[4]; },0);
function rankOf(d, field, desc){
  var sorted = ALL.slice().sort(function(a,b){ return desc ? b[field]-a[field] : a[field]-b[field]; });
  for(var i=0;i<sorted.length;i++) if(sorted[i]===d) return i+1;
}
function density(d){ return d[6]; }
function densRank(d){ var s = ALL.slice().sort(function(a,b){ return density(b)-density(a); }); return s.indexOf(d)+1; }
function ord(n){ if(lang==="bn"){ var sfx={1:"ম",2:"য়",3:"য়",4:"র্থ",5:"ম",6:"ষ্ঠ",7:"ম",8:"ম",9:"ম",10:"ম"}; return num(n)+(sfx[n]||"তম"); } var s=["th","st","nd","rd"], v=n%100; return n+(s[(v-20)%10]||s[v]||s[0]); }
function learnText(it, dk, vs){
  var out = [];
  if(it.fact){ out.push(lang==="bn"?it.fact[1]:it.fact[0]); }
  if(dk.year){
    var h = window.HISTORY_FACTS[it.en]; if(h && !it.fact) out.push(lang==="bn"?h[1]:h[0]);
    return out;
  }
  if(NEW_DECKS[dk.id]){
    var other = vs || null; if(other && (other===it || dk.items.indexOf(other)<0)) other = null;
    if(other && dk.id==="trav"){
      var far = it.v>other.v ? it : other, near = it.v>other.v ? other : it, rt = far.v/near.v, nf = lang==="bn"?far.bn:far.en, nn = lang==="bn"?near.bn:near.en;
      out.push(lang==="bn" ? "ঢাকা থেকে "+nf+" প্রায় "+fmtX(rt, lang)+" গুণ দূরে, "+bnGen(nn)+" তুলনায়।" : nf+" is about "+fmtX(rt, lang)+"× as far from Dhaka as "+nn+".");
      return out;
    }
    if(other && (dk.id==="rain" || dk.id==="bdwa" || dk.id==="bdwp")){
      var big = it.v>other.v ? it : other, sm = it.v>other.v ? other : it, rr2 = big.v/sm.v, X2 = fmtX(rr2, lang), nb = lang==="bn"?big.bn:big.en, ns = lang==="bn"?sm.bn:sm.en;
      if(rr2 >= 1.3) out.push(dk.id==="rain" ? (lang==="bn" ? bnLoc(nb)+" "+bnGen(ns)+" প্রায় "+X2+" গুণ বৃষ্টি হয়।" : nb+" gets about "+X2+"× as much rain as "+ns+".")
        : dk.id==="bdwa" ? (lang==="bn" ? nb+" আয়তনে "+bnGen(ns)+" প্রায় "+X2+" গুণ।" : nb+" is about "+X2+"× the size of "+ns+".")
        : (lang==="bn" ? bnLoc(nb)+" "+bnGen(ns)+" প্রায় "+X2+" গুণ মানুষ।" : nb+" has about "+X2+"× as many people as "+ns+"."));
      else out.push(lang==="bn" ? "দুটি বেশ কাছাকাছি, তবু "+nb+" একটু এগিয়ে।" : "Those two are close, but "+nb+" is a little ahead.");
    }
    return out;
  }
  if(dk.id==="world"){
    var bd = dk.items.filter(function(x){ return x.en==="Bangladesh"; })[0], nmw = lang==="bn"?it.bn:it.en;
    if(it===bd) out.push(lang==="bn" ? "জনসংখ্যায় বাংলাদেশ বিশ্বে "+ord(it.rank)+"।" : "Bangladesh is the "+ord(it.rank)+" most populous country in the world.");
    else {
      var rr = it.v>bd.v ? it.v/bd.v : bd.v/it.v, X = fmtX(rr, lang);
      out.push(lang==="bn" ? "জনসংখ্যায় "+nmw+" বিশ্বে "+ord(it.rank)+", আর বাংলাদেশ "+ord(bd.rank)+"।" : nmw+" is "+ord(it.rank)+" in the world by population. Bangladesh is "+ord(bd.rank)+".");
      out.push(it.v>bd.v ? (lang==="bn" ? bnLoc(nmw)+" বাংলাদেশের প্রায় "+X+" গুণ মানুষ।" : nmw+" has about "+X+"× as many people as Bangladesh.")
                         : (lang==="bn" ? "বাংলাদেশে "+bnGen(nmw)+" প্রায় "+X+" গুণ মানুষ।" : "Bangladesh has about "+X+"× as many people as "+nmw+"."));
    }
    return out;
  }
  if(dk.id==="land"){
    var pb = dk.items.filter(function(x){ return x.en==="Padma Bridge"; })[0], nml = lang==="bn"?it.bn:it.en;
    if(pb && it!==pb){ var rl = it.v>pb.v ? it.v/pb.v : pb.v/it.v, XL = fmtX(rl, lang);
      out.push(it.v>pb.v ? (lang==="bn" ? nml+" পদ্মা সেতুর প্রায় "+XL+" গুণ লম্বা।" : nml+" is about "+XL+"× the length of Padma Bridge.")
                         : (lang==="bn" ? "পদ্মা সেতু "+bnGen(nml)+" প্রায় "+XL+" গুণ লম্বা।" : "Padma Bridge is about "+XL+"× as long as "+nml+".")); }
    return out;
  }
  if(dk.id==="park" || dk.id==="ppl") return out;
  if(dk.id==="div"){
    var pct = Math.round(it.v*1000/TOTAL_POP)/10, nmv = lang==="bn"?it.bn:it.en;
    return [lang==="bn"
      ? bnLoc(nmv)+" "+num(it.n)+"টি জেলা, আর দেশের প্রায় "+NF("bn-BD",{maximumFractionDigits:1}).format(pct)+"% মানুষ এখানে থাকেন।"
      : nmv+" has "+it.n+" districts and is home to about "+pct+"% of Bangladesh's people."];
  }
  if(dk.census){
    var nmc = lang==="bn"?it.bn:it.en, rc = dk.items.slice().sort(function(a,b){ return b.v-a.v; }).indexOf(it)+1, nat = dk.fmt(window.CENSUS.national[dk.id]);
    out.push(lang==="bn" ? nmc+" ৬৪ জেলার মধ্যে "+dk.what.bn+" "+ord(rc)+"। জাতীয় গড়: "+nat+"%।"
                         : nmc+" is "+ord(rc)+" of 64 districts for "+dk.what.en+". National average: "+nat+"%.");
    var fc = window.DISTRICT_FACTS[it.d[0]]; if(fc) out.push(lang==="bn"?fc[1]:fc[0]);
    return out;
  }
  var d = it.d, f = window.DISTRICT_FACTS[d[0]], nm = lang==="bn"?d[1]:d[0];
  if(f) out.push(lang==="bn"?f[1]:f[0]);
  var share = Math.round(TOTAL_POP/d[4]);
  if(dk.id==="pop"){
    var r = rankOf(d,4,true);
    out.push(lang==="bn"
      ? "জনসংখ্যায় "+nm+" ৬৪ জেলার মধ্যে "+ord(r)+"। প্রতি "+num(share)+" জন বাংলাদেশির ১ জন এখানে থাকেন।"
      : nm+" is "+ord(r)+" of 64 districts by population. About 1 in every "+num(share)+" Bangladeshis lives here.");
  } else if(dk.id==="dens"){
    var dr2 = densRank(d), avg = 1119;
    out.push(lang==="bn"
      ? "জনঘনত্বে "+nm+" ৬৪ জেলার মধ্যে "+ord(dr2)+"। সারা দেশে গড়ে প্রতি বর্গ কিমিতে প্রায় "+num(avg)+" জন থাকেন।"
      : nm+" is "+ord(dr2)+" of 64 districts by crowding. Across Bangladesh, the average is about "+num(avg)+" people per km².");
  } else {
    var ra = rankOf(d,3,true), dn = Math.round(density(d)), dr = densRank(d);
    out.push(lang==="bn"
      ? "আয়তনে "+nm+" ৬৪ জেলার মধ্যে "+ord(ra)+"। এখানে প্রতি বর্গ কিমিতে প্রায় "+num(dn)+" জন মানুষ থাকেন (ঘনত্বে "+ord(dr)+")।"
      : nm+" is "+ord(ra)+" of 64 districts by size, with about "+num(dn)+" people per km² ("+ord(dr)+" most crowded).");
  }
  return out;
}

/* ---------------- sound ---------------- */
var soundOn = ls("bd.sound")!=="off", actx = null;
function tone(freqs, dur, type){
  if(!soundOn) return;
  try{
    if(actx && actx.state==="closed") actx = null;
    actx = actx || new (window.AudioContext||window.webkitAudioContext)();
    if(actx.state!=="running" && actx.resume) actx.resume();
    freqs.forEach(function(f,i){
      var o = actx.createOscillator(), g = actx.createGain(), t0 = actx.currentTime + i*dur*0.9;
      o.type = type||"triangle"; o.frequency.value = f; o.connect(g); g.connect(actx.destination);
      g.gain.setValueAtTime(0.0001,t0); g.gain.exponentialRampToValueAtTime(0.18,t0+0.02); g.gain.exponentialRampToValueAtTime(0.0001,t0+dur);
      o.start(t0); o.stop(t0+dur+0.02);
    });
  }catch(e){}
}
/* Phones pause audio when you switch tabs or apps; wake it up again on the next tap or when the tab comes back */
var audioStale = false;
function unlockAudio(c){ try{ var b=c.createBuffer(1,1,22050), s=c.createBufferSource(); s.buffer=b; s.connect(c.destination); s.start(0); }catch(e){} }
/* iPhone Safari can leave the sound engine stuck after a tab switch, so build a fresh one the moment the page is back */
function freshAudio(){
  try{ if(!actx) return; try{ actx.close(); }catch(e){}
    actx = new (window.AudioContext||window.webkitAudioContext)(); audioStale = false; }catch(e){}
}
function wakeAudio(ev){
  try{
    if(!actx) return;
    if(audioStale || actx.state==="interrupted" || actx.state==="closed") freshAudio();
    var gesture = ev && ev.type && ev.type!=="visibilitychange" && ev.type!=="pageshow";
    if(actx.state!=="running" && actx.resume) actx.resume();
    if(gesture) unlockAudio(actx);
  }catch(e){}
}
["touchstart","pointerdown","touchend","keydown"].forEach(function(ev){ document.addEventListener(ev, wakeAudio, {passive:true, capture:true}); });
document.addEventListener("visibilitychange", function(e){ if(document.hidden){ audioStale = true; } else wakeAudio(e); });
window.addEventListener("pagehide", function(){ audioStale = true; });
window.addEventListener("pageshow", wakeAudio);
var sfx = {
  right:function(){ tone([660,880],0.12); },
  wrong:function(){ tone([220,165],0.18,"sawtooth"); },
  milestone:function(){ tone([523,659,784,1047],0.12); },
  over:function(){ tone([392,330,262],0.22); }
};

/* ---------------- confetti ---------------- */
function confetti(){
  if(reduce) return;
  var c = document.createElement("canvas"); c.className = "confetti"; document.body.appendChild(c);
  var w = c.width = innerWidth, h = c.height = innerHeight, x = c.getContext("2d");
  var cols = ["#00704A","#F42A41","#FFC83D","#2F5BFF","#FFFFFF"], ps = [];
  for(var i=0;i<140;i++) ps.push({x:w/2+(Math.random()-.5)*120, y:h*0.35, vx:(Math.random()-.5)*14, vy:-Math.random()*13-4, r:Math.random()*6+4, c:cols[i%5], a:Math.random()*6});
  var t0 = performance.now();
  (function frame(now){
    var k = (now-t0)/1600; x.clearRect(0,0,w,h);
    ps.forEach(function(p){ p.vy += .45; p.x += p.vx; p.y += p.vy; p.a += .2; x.save(); x.translate(p.x,p.y); x.rotate(p.a); x.fillStyle = p.c; x.globalAlpha = Math.max(0,1-k); x.fillRect(-p.r/2,-p.r/4,p.r,p.r/2); x.restore(); });
    if(k<1) requestAnimationFrame(frame); else c.remove();
  })(t0);
}

/* ---------------- game ---------------- */
var LIVES = 3;
var score = 0, best = +(ls("bd.best")||0), lives = LIVES, combo = 0, deck, left, right, usedBy = {}, recentDecks = [], history = [], learned = [], locked = false, phase = "play", lastResult = null, pending = null;
var WEIGHT = {pop:3, area:2, dens:2, div:1, year:3, land:1, sport:1, internet:0.4, remit:0.35, cleanfuel:0.35, mobile:1, park:0.6, ppl:0.7, wild:0.4, farm:0.7, cric:0.8, trav:0.7, rain:0.6, build:0.7, bdwa:0.7, bdwp:0.7};
function far(a,b){ return a.v!==b.v && (deck.year || deck.gap || Math.max(a.v,b.v)/Math.min(a.v,b.v) >= deck.min); }
/* Pair memory: for small topics, remember which pairings this device has seen (across games)
   and only repeat a pairing after the others have been shown. */
var PAIRMEM = {year:1, sport:1, land:1, pop:1, area:1, dens:1, park:1, ppl:1, wild:1, farm:1, cric:1, trav:1, rain:1, build:1, bdwa:1, bdwp:1};
/* Warm-up helpers: no census topics in the first 9 questions (or during a last-life rescue),
   and the first 3 district questions start from a well-known district. */
var CENSUS_IDS = {internet:1, remit:1, cleanfuel:1, mobile:1};
var FAMOUS = {"Dhaka":1,"Chattogram":1,"Sylhet":1,"Khulna":1,"Rajshahi":1,"Barishal":1,"Rangpur":1,"Mymensingh":1,"Cox's Bazar":1,"Gazipur":1,"Narayanganj":1,"Cumilla":1,"Bogura":1,"Bandarban":1,"Rangamati":1,"Jashore":1,"Dinajpur":1,"Noakhali":1,"Tangail":1,"Pabna":1,"Kushtia":1,"Faridpur":1,"Moulvibazar":1,"Chandpur":1,"Bhola":1};
var FAMOUS_DECKS = {pop:1, area:1, dens:1};
function pairKey(a,b){ return a.en<b.en ? a.en+"|"+b.en : b.en+"|"+a.en; }
function seenPairs(){ try{ var o = JSON.parse(ls("bd.pairs")||"{}"); return (o && typeof o==="object") ? o : {}; }catch(e){ return {}; } }
function markPair(dk,a,b){ if(!PAIRMEM[dk.id]) return; var o = seenPairs(), l = o[dk.id] || (o[dk.id] = []), k = pairKey(a,b); if(l.indexOf(k)<0) l.push(k); ls("bd.pairs", JSON.stringify(o)); }
function resetPairs(dk){ var o = seenPairs(); o[dk.id] = []; ls("bd.pairs", JSON.stringify(o)); }
var gameSeen = [];
function lastSeen(){ try{ return JSON.parse(ls("bd.lastseen")||"[]"); }catch(e){ return []; } }
function rescueSeen(){ try{ return JSON.parse(ls("bd.rescseen")||"[]"); }catch(e){ return []; } }
var STOPW = {bangladesh:1,bangladeshs:1,first:1,with:1,from:1,gets:1,the:1,its:1,and:1,national:1};
function toks(s){ return String(s).toLowerCase().replace(/[^a-z ]/g," ").split(/\s+/).filter(function(w){ return w.length>=4 && !STOPW[w]; }); }
function sameStory(a,b){ var A = toks(a.en), B = toks(b.en); if(!A.length || !B.length) return false; var c = A.filter(function(w){ return B.indexOf(w)>=0; }).length; return c>=2 && c/Math.min(A.length,B.length) >= 0.6; }
/* Long memory for returning players: names seen in the last 3 games, and how often each topic came up lately */
var gameNo = +(ls("bd.gno")||0);
function seenMap(){ try{ var o = JSON.parse(ls("bd.seenN")||"{}"); return (o && typeof o==="object") ? o : {}; }catch(e){ return {}; } }
function noteSeen(a, b){ if(mode==="daily") return; var m = seenMap(); m[a.en] = gameNo; m[b.en] = gameNo;
  var ks = Object.keys(m); if(ks.length > 700){ ks.sort(function(x,y){ return m[x]-m[y]; }); ks.slice(0, ks.length-700).forEach(function(k){ delete m[k]; }); }
  ls("bd.seenN", JSON.stringify(m)); }
function recentNames(){ var m = seenMap(), out = []; for(var k in m){ if(m[k] >= gameNo-3 && m[k] < gameNo) out.push(k); } return out; }
function deckHist(){ try{ return JSON.parse(ls("bd.deckh")||"[]"); }catch(e){ return []; } }
function rotation(id){ var c = 0; deckHist().forEach(function(g){ (g||[]).forEach(function(x){ if(x===id) c++; }); });
  return c===0 ? 2 : c===1 ? 1.4 : c>=5 ? 0.6 : 1; }
var newTopic = false;
function metDecks(){ try{ return JSON.parse(ls("bd.met")||"[]"); }catch(e){ return []; } }
function sameKind(dk,a,b){ return !dk.sameUnit || ((a.u&&a.u.en)===(b.u&&b.u.en)); }
function pairFor(dk, again){
  var seenL = PAIRMEM[dk.id] ? (seenPairs()[dk.id] || []) : [];
  var used = usedBy[dk.id] || (usedBy[dk.id] = []);
  var fresh = dk.items.filter(function(x){ return used.indexOf(x.en)<0; });
  if(fresh.length < 2){ used.length = 0; fresh = dk.items.slice(); }
  // variety: avoid names already seen in this game, then in the last game, then recent rescue questions
  var avoid = gameSeen.concat(mode==="daily" ? [] : lastSeen()).concat(rescue>0 ? rescueSeen() : []);
  var fresh2 = fresh.filter(function(x){ return avoid.indexOf(x.en)<0; });
  if(fresh2.length < 6) fresh2 = fresh.filter(function(x){ return gameSeen.indexOf(x.en)<0; });
  if(fresh2.length >= 2) fresh = fresh2;
  if(mode!=="daily"){ var longAvoid = recentNames(), fresh3 = fresh.filter(function(x){ return longAvoid.indexOf(x.en)<0; }); if(fresh3.length >= 4) fresh = fresh3; }
  for(var tries=0; tries<80; tries++){
    var anc = dk.anchor ? dk.items.filter(function(x){ return x.en===dk.anchor; })[0] : null;
    var warmF = (history.length<3 || rescue>0) && FAMOUS_DECKS[dk.id] ? fresh.filter(function(x){ return FAMOUS[x.en]; }) : [];
    var a = anc || pick(warmF.length ? warmF : fresh), pool = (anc ? dk.items : fresh).filter(function(x){ return x!==a && x.v!==a.v && seenL.indexOf(pairKey(a,x))<0 && !sameStory(a,x) && (!dk.mix || !x.bd !== !a.bd) && sameKind(dk,a,x) && ((dk.year||dk.gap) ? Math.abs(x.v-a.v) >= (dk.minGap||1) : Math.max(x.v,a.v)/Math.min(x.v,a.v) >= dk.min); });
    if(!pool.length) continue;
    var n = history.length, b;
    if(n < 3 || rescue > 0){
      // warm-up: first 3 questions have a big, obvious gap
      var easy = pool.filter(function(x){ return (dk.year||dk.gap) ? Math.abs(x.v-a.v)>=(dk.easyGap||60) : Math.max(x.v,a.v)/Math.min(x.v,a.v)>=3; });
      if(!easy.length) continue;
      var easyF = warmF.length ? easy.filter(function(x){ return FAMOUS[x.en]; }) : [];
      b = pick(easyF.length ? easyF : easy);
    } else {
      // then it gets harder step by step: more close calls as the score grows
      var hard = n<6 ? .35 : n<10 ? .55 : .75;
      // returning players get more close calls step by step (15+ games: a little, 25+: full), so it stays a challenge once they know the names
      if(mode!=="daily") hard = Math.min(.9, hard + (gameNo >= 25 ? .2 : gameNo >= 15 ? .1 : 0));
      var close = pool.filter(function(x){ return (dk.year||dk.gap) ? Math.abs(x.v-a.v)<=(dk.easyGap ? dk.easyGap/2 : 40) : Math.max(x.v,a.v)/Math.min(x.v,a.v)<2.2; });
      b = (close.length && Math.random()<hard) ? pick(close) : pick(pool);
    }
    used.push(a.en, b.en); markPair(dk, a, b); noteSeen(a, b);
    gameSeen.push(a.en, b.en); if(mode!=="daily") ls("bd.curseen", JSON.stringify(gameSeen.slice(-60)));
    if(rescue>0){ var rs = rescueSeen(); rs.push(a.en, b.en); ls("bd.rescseen", JSON.stringify(rs.slice(-24))); }
    return [a,b];
  }
  if(PAIRMEM[dk.id] && !again && seenL.length && !(history.length<3 || rescue>0)){ resetPairs(dk); usedBy[dk.id] = []; return pairFor(dk, true); }
  return null;
}
var allBest = null, recInfo = null, passHintGame = null, startBest = 0, overBadge = null, overSeed = 0, beatPct = null, beatAsked = false, rescue = 0, rescued = false, QTIME = 12000, deadline = 0, qTimer = null;
function stopTimer(){ clearTimeout(qTimer); qTimer = null; }
function runTimer(){
  if(!deadline) deadline = Date.now()+qtime();
  var bar = $("tbar"); if(!bar) return;
  var left = Math.max(0, deadline-Date.now());
  bar.style.transition = "none"; bar.style.transform = "scaleX("+(left/qtime())+")"; bar.classList.toggle("low", left<3500);
  void bar.offsetWidth;
  bar.style.transition = "transform "+left+"ms linear"; bar.style.transform = "scaleX(0)";
  stopTimer();
  qTimer = setTimeout(function(){ if(!locked) guess(null); }, left);
  setTimeout(function(){ if(bar.isConnected) bar.classList.add("low"); }, Math.max(0,left-3500));
}
function newRound(){
  deadline = 0; mystery = false; newTopic = false;
  homeQ = false;
  if(mode==="daily"){ var q = dset[dIdx++]; deck = q.deck; left = q.left; right = q.right; mystery = !!q.mystery; return; }
  if(playedChal && cIdx < playedChal.qs.length){ var cq = playedChal.qs[cIdx++]; deck = cq.deck; left = cq.left; right = cq.right; mystery = cq.mystery;
    recentDecks.unshift(deck.id); recentDecks = recentDecks.slice(0,2); return; }
  // never the same topic twice in a row, and avoid the last two where possible
  var DISTRICTISH = {pop:1, area:1, dens:1, div:1, internet:1, remit:1, cleanfuel:1, mobile:1};
  // up to 2 district questions in a row (never the same topic twice). Before, every district question had to be followed by
  // history/sports/landmarks, whose small lists then came round too often.
  var lastDistrict = recentDecks.length>=2 && DISTRICTISH[recentDecks[0]] && DISTRICTISH[recentDecks[1]];
  var opts = DECKS.filter(function(d){ return recentDecks.indexOf(d.id)<0 && !(lastDistrict && DISTRICTISH[d.id]) && !((history.length<3 || rescue>0) && d.id==="div") && !((history.length<9 || rescue>0) && CENSUS_IDS[d.id]) && !((history.length<3 || rescue>0) && NEW_DECKS[d.id]); });
  if(!opts.length) opts = DECKS.filter(function(d){ return d.id!==recentDecks[0] && !(lastDistrict && DISTRICTISH[d.id]); });
  // every game that reaches question 10 gets at least one mystery card: from question 8, if none yet, pick a mystery-able topic
  var needMyst = history.length>=7 && rescue===0 && !history.some(function(h){ return h.m; });
  if(needMyst){ var mo = opts.filter(function(d){ return MYSTDECKS[d.id]; }); if(mo.length) opts = mo; else needMyst = false; }
  var W2 = function(d){ return (WEIGHT[d.id]||1) * rotation(d.id); };
  var total = opts.reduce(function(a,d){ return a+W2(d); },0), r = Math.random()*total, pickd = opts[0];
  for(var i=0;i<opts.length;i++){ r -= W2(opts[i]); if(r<=0){ pickd = opts[i]; break; } }
  var pair = pairFor(pickd);
  for(var oi=0; !pair && oi<opts.length; oi++){ pickd = opts[oi]; pair = pairFor(pickd); }
  if(!pair){ pickd = DECKS.filter(function(d){ return d.id==="year"; })[0]; pair = pairFor(pickd); }
  if(!pair){ pickd = DECKS[0]; pair = pairFor(pickd); }
  deck = pickd; left = pair[0]; right = pair[1];
  recentDecks.unshift(deck.id); recentDecks = recentDecks.slice(0,2);
  try{ var dc = JSON.parse(ls("bd.deckc")||"[]"); dc.push(deck.id); ls("bd.deckc", JSON.stringify(dc.slice(-40))); }catch(e){}
  var met = metDecks(); newTopic = !!(NEW_DECKS[deck.id] && met.indexOf(deck.id)<0 && (gameNo>1 || startBest>0));
  if(NEW_DECKS[deck.id] && met.indexOf(deck.id)<0){ met.push(deck.id); ls("bd.met", JSON.stringify(met)); }
  mystery = history.length>=3 && rescue===0 && MYSTDECKS[deck.id] && (needMyst || Math.random()<1/6) && !!mysteryClue(right, deck);
  if(!playedChal && !(needMyst && mystery) && homeRound()){ homeQ = true; mystery = false; }
  if(rescue > 0) rescue -= 1; // counted after picking, so all 3 rescue questions are easy
}

/* ===== Daily challenge: same 10 questions for everyone each day (Bangladesh date) ===== */
var mode = "endless", dset = null, dIdx = 0;
function bdDate(off){ var d = new Date(Date.now() + 6*3600e3 + (off||0)*864e5); return d.toISOString().slice(0,10); }
function dailyNo(){ return Math.floor((Date.parse(bdDate()) - Date.parse("2026-11-17"))/864e5) + 1; }
function seeded(str){ var h = 1779033703 ^ str.length; for(var i=0;i<str.length;i++){ h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = h<<13 | h>>>19; }
  return function(){ h = Math.imul(h ^ h>>>16, 2246822507); h = Math.imul(h ^ h>>>13, 3266489909); h ^= h>>>16; return (h>>>0)/4294967296; }; }
function dailySet(){
  var R = seeded("deshchena-"+bdDate()), P = function(a){ return a[Math.floor(R()*a.length)]; };
  var byId = {}; DECKS.forEach(function(d){ byId[d.id] = d; });
  var distr = ["internet","dens","remit","area","cleanfuel","mobile","div"], other = ["year","sport","land","year","sport"];
  function shuf(a){ for(var i=a.length-1;i>0;i--){ var j = Math.floor(R()*(i+1)); var tt = a[i]; a[i] = a[j]; a[j] = tt; } return a; }
  // at most ONE census topic (guessy, long questions) per daily; the rest are crowding, area, division
  var cen = shuf(["internet","remit","cleanfuel","mobile"])[0];
  distr = shuf([cen, "dens", "area", "div"]); other = shuf(["year","sport","land","ppl","wild","farm","cric","trav","rain","build","bdwa","bdwp"]).slice(0,5);
  var order = ["pop", other[0], distr[0], other[1], distr[1], other[2], distr[2], other[3], distr[3], other[4]];
  var used = {}, out = [];
  order.forEach(function(id, k){
    var dk = byId[id] || byId.pop, tier = k<3 ? 0 : k<7 ? 1 : 2;
    function fits(a,b){
      if(a===b || a.v===b.v || used[dk.id+a.en] || used[dk.id+b.en] || sameStory(a,b) || (dk.mix && !a.bd === !b.bd) || !sameKind(dk,a,b)) return false;
      if(dk.year||dk.gap){ var gap = Math.abs(a.v-b.v), E = dk.easyGap||60; if(gap < (dk.minGap||1)) return false; return tier===0 ? gap>=E : tier===1 ? gap>=E/3 && gap<E : gap<E/3; }
      var r = Math.max(a.v,b.v)/Math.min(a.v,b.v); if(r < dk.min) return false;
      return tier===0 ? r>=3 : tier===1 ? r>=1.6 && r<3 : r<1.6;
    }
    var pair = null;
    var ANC = dk.anchor ? dk.items.filter(function(x){ return x.en===dk.anchor; })[0] : null;
    for(var t2=0; t2<400 && !pair; t2++){ var a = ANC || P(dk.items), b = P(dk.items); if(fits(a,b)) pair = [a,b]; }
    for(var t3=0; t3<400 && !pair; t3++){ var a2 = ANC || P(dk.items), b2 = P(dk.items); if(a2!==b2 && a2.v!==b2.v && !(dk.mix && !a2.bd === !b2.bd) && sameKind(dk,a2,b2) && (dk.year || dk.gap || Math.max(a2.v,b2.v)/Math.min(a2.v,b2.v)>=dk.min)) pair = [a2,b2]; }
    if(!pair) return;
    used[dk.id+pair[0].en] = used[dk.id+pair[1].en] = 1;
    out.push({deck:dk, left:pair[0], right:pair[1]});
  });
  for(var mi=5; mi<out.length; mi++){ if(MYSTDECKS[out[mi].deck.id] && mysteryClue(out[mi].right, out[mi].deck)){ out[mi].mystery = true; break; } }
  return out;
}
function dailySaved(){ try{ return JSON.parse(ls("bd.daily."+bdDate())||"null"); }catch(e){ return null; } }
/* Streak freezes: one is earned every 7 days in a row (max 2); a missed day uses one automatically */
var STREAK_MILES = [3,7,14,30,50,100,150,200,365];
function missedDays(s){ for(var m=0;m<=2;m++){ if(s.last===bdDate(-(m+1))) return m; } return 99; }
function streakInfo(){ try{ var s = JSON.parse(ls("bd.streak")||"null"); if(!s) return {n:0,best:0,last:"",fz:0};
  s.fz = s.fz||0;
  if(s.last!==bdDate()){ var m = missedDays(s); if(m>s.fz) s.n = 0; }
  return s; }catch(e){ return {n:0,best:0,last:"",fz:0}; } }
function saveDaily(sc, grid, facts){
  ls("bd.daily."+bdDate(), JSON.stringify({s:sc, g:grid, f:facts||null}));
  var s = streakInfo(); if(s.last!==bdDate()){
    var m = s.last ? missedDays(s) : 99;            // streakInfo() already reset n to 0 if too many days were missed
    if(s.n>0 && m>=1 && m<=s.fz){ s.fz -= m; s.usedFz = bdDate(); }   // freezes cover the missed day(s)
    s.n = s.n + 1;
    if(s.n % 7 === 0 && (s.fz||0) < 2){ s.fz = (s.fz||0) + 1; s.earned = bdDate(); }
    s.last = bdDate(); s.best = Math.max(s.best||0, s.n); ls("bd.streak", JSON.stringify(s)); }
  return s;
}
function untilNext(){ var now = Date.now()+6*3600e3, end = Math.ceil(now/864e5)*864e5, m = Math.max(1, Math.round((end-now)/60000)); return [Math.floor(m/60), m%60]; }

/* ===== Mystery cards ===== */
var mystery = false;
function mysteryClue(it, dk){
  if(dk.year || !it.d) return null;
  var f = it.fact ? it.fact : dk.year ? window.HISTORY_FACTS[it.en] : (it.d ? window.DISTRICT_FACTS[it.d[0]] : null);
  if(!f || dk.id==="world") return null;
  var en = f[0].split(it.en).join("▢▢▢"), bn = f[1].split(it.bn).join("▢▢▢");
  if(!dk.year && it.d){ en = en.split(it.d[0]).join("▢▢▢"); bn = bn.split(it.d[1]).join("▢▢▢"); }
  if(en.length > 120) return null;
  return {en:en, bn:bn};
}
/* ===== Celebrations (short splash) ===== */
var celebQ = [], celebOn = false;
function celebrate(text, party){
  celebQ.push([text, party]); if(celebOn) return;
  (function next(){
    var item = celebQ.shift(); if(!item){ celebOn = false; return; } celebOn = true;
    var el = document.createElement("div"); el.className = "celeb"; el.setAttribute("role","status"); el.textContent = item[0]; document.body.appendChild(el);
    if(item[1]) confetti(); try{ sfx.milestone(); }catch(e){}
    setTimeout(function(){ el.classList.add("out"); }, 1900);
    setTimeout(function(){ el.remove(); next(); }, 2300);
  })();
}
/* ===== District Passport ===== */
var gameNewStamps = 0, gamePassMile = 0, passNewList = [], passNewSeen = false;
function passGet(){ try{ var a = JSON.parse(ls("bd.passport")||"[]"); return Array.isArray(a) ? a : []; }catch(e){ return []; } }
function passCountD(p){ return (p||passGet()).filter(function(x){ return x.indexOf(":")<0; }).length; }
function goldCount(p){ return (p||passGet()).filter(function(x){ return x.indexOf("gold:")===0; }).length; }
function goldStamp(n){
  var p = passGet(); if(p.indexOf("gold:"+n)>=0) return; p.push("gold:"+n); if(p.indexOf(n)<0) p.push(n); ls("bd.passport", JSON.stringify(p));
  var d = window.DISTRICTS.filter(function(r){ return r[0]===n; })[0], c = goldCount(p);
  celebrate(c>=64 ? t("goldAll") : t("goldNew")(d ? d[lang==="bn"?1:0] : n), c>=64);
}
function stampAll(names){
  var p = passGet(), before = passCountD(p), added = [];
  names.forEach(function(n){ if(n && p.indexOf(n)<0){ p.push(n); added.push(n); } });
  if(!added.length) return;
  ls("bd.passport", JSON.stringify(p));
  var after = passCountD(p);
  added.forEach(function(n){
    if(n.indexOf("div:")===0) return;
    gameNewStamps++; try{ var ns = JSON.parse(ls("bd.newst")||"[]"); if(ns.indexOf(n)<0) ns.push(n); ls("bd.newst", JSON.stringify(ns)); }catch(e){}
    var d = window.DISTRICTS.filter(function(r){ return r[0]===n; })[0]; if(!d) return;
    var all = window.DISTRICTS.filter(function(r){ return r[2]===d[2]; });
    if(all.every(function(r){ return p.indexOf(r[0])>=0; })) celebrate(t("celDiv")(DIV[d[2]][lang==="bn"?1:0]), true);
  });
  [16,32,48].forEach(function(m){ if(before<m && after>=m){ gamePassMile = m; celebrate(t("celPass")(m), false); } });
  if(before<64 && after>=64){ gamePassMile = 64; celebrate(t("celPassAll"), true); }
}
var passReturn = "intro";
function showPassport(){
  if(phase!=="passport"){ passReturn = phase; passNewSeen = false; passNewList = []; }
  stopTimer(); phase = "passport"; $("status").hidden = true; document.body.classList.remove("playing"); document.body.classList.add("passview"); document.querySelector(".foot").hidden = true;
  var p = passGet(), nD = passCountD(p), divsDone = 0, bn = lang==="bn";
  // all divisions start closed; divisions with stamps not seen yet get a "✨ New stamp" label (shown until the passport is opened)
  if(!passNewSeen){ try{ passNewList = JSON.parse(ls("bd.newst")||"[]"); }catch(e){ passNewList = []; } ls("bd.newst","[]"); passNewSeen = true; }
  var newDivs = {}; passNewList.forEach(function(n){ var r = window.DISTRICTS.filter(function(x){ return x[0]===n; })[0]; if(r) newDivs[r[2]] = 1; });
  var html = Object.keys(DIV).map(function(k){
    var ds = window.DISTRICTS.filter(function(r){ return r[2]===k; }), got = ds.filter(function(r){ return p.indexOf(r[0])>=0; }).length;
    if(got===ds.length) divsDone++;
    return '<details class="pdiv'+(got===ds.length?' done':'')+'"><summary><span class="pdn">'+esc(DIV[k][bn?1:0])+(newDivs[k]?' <em class="pnew">'+esc(t("newStamp"))+'</em>':'')+'</span><span class="pdc">'+num(got)+'/'+num(ds.length)+(got===ds.length?' 🏅':'')+'</span><span class="pdbar"><i style="width:'+(100*got/ds.length).toFixed(0)+'%"></i></span></summary><div class="pgrid">'+
      ds.map(function(r){ var have = p.indexOf(r[0])>=0, gold = p.indexOf("gold:"+r[0])>=0;
        return '<button type="button" class="stamp'+(have?' have':'')+(gold?' gold':'')+(passNewList.indexOf(r[0])>=0?' isnew':'')+'" data-d="'+esc(r[0])+'"'+(have?'':' disabled')+'>'+(have ? (gold?'<s>🥇</s>':'')+'<b>'+esc(bn?r[1]:r[0])+'</b>' : '<b class="todo">'+esc(bn?r[1]:r[0])+'</b>')+'</button>'; }).join("")+'</div></details>';
  }).join("");
  $("main").innerHTML = '<section class="passport"><button type="button" class="pback" id="pback">'+t("passBack")+'</button>'+
    '<h2>'+t("passTitle")+'</h2><p class="pcount">'+esc(t("passCount")(nD))+'</p><div class="pbar"><i style="width:'+(nD/64*100).toFixed(1)+'%"></i></div>'+
    '<p class="psub">'+esc(t("passDivs")(divsDone))+' · 🥇 '+esc(t("goldCount")(goldCount(p)))+'</p><p class="phow1">'+esc(t("passHow"))+'</p><div class="pfact" id="pfact" hidden></div>'+html+'</section>';
  $("pback").addEventListener("click", function(){ document.body.classList.remove("passview"); if(passReturn==="over"){ phase = "over"; mode==="daily" ? dailyOver(true) : gameOver(); } else showIntro(); });
  Array.prototype.forEach.call(document.querySelectorAll(".stamp.have"), function(b){
    b.addEventListener("click", function(){
      var d = window.DISTRICTS.filter(function(r){ return r[0]===b.getAttribute("data-d"); })[0], f = window.DISTRICT_FACTS[d[0]];
      var it = {en:d[0], bn:d[1], d:d}, txt = f ? f[bn?1:0] : (learnText(it, DECKS[0])[0]||"");
      var box = $("pfact"); box.innerHTML = '<b>'+esc(bn?d[1]:d[0])+'</b> · '+esc(DIV[d[2]][bn?1:0])+'<br>'+esc(txt); box.hidden = false; box.scrollIntoView({behavior:reduce?"auto":"smooth", block:"center"});
    });
  });
  window.scrollTo({top:0});
}
function qtime(){ return mystery ? 20000 : QTIME; }
/* ===== Speed bonus, "your district", challenge links ===== */
var MYSTDECKS = {pop:1, area:1, dens:1};
var ticket = null, quickN = 0, lastQuick = false, lastQuickFirst = false, homeQ = false, lastHomeAt = -99, chal = null, cIdx = 0, playedChal = null;
var DISTRICTISH_IDS = {pop:1, area:1, dens:1, internet:1, remit:1, cleanfuel:1, mobile:1};
function homeRound(){
  var home = ls("bd.dist"); if(!home || !DISTRICTISH_IDS[deck.id] || history.length<3 || rescue>0) return false;
  if(history.length - lastHomeAt < 5 || Math.random() > .35) return false;
  var me = deck.items.filter(function(x){ return x.en===home; })[0]; if(!me) return false;
  var pool = deck.items.filter(function(x){ return x!==me && x.v!==me.v && (deck.gap ? Math.abs(x.v-me.v)>=(deck.minGap||1) : Math.max(x.v,me.v)/Math.min(x.v,me.v)>=deck.min); });
  if(!pool.length) return false;
  left = pick(pool); right = me; lastHomeAt = history.length; return true;
}
function encChal(){
  var qs = history.map(function(h){ var di = DECKS.indexOf(h.d), ai = h.d.items.indexOf(h.a), bi = h.d.items.indexOf(h.b);
    if(di<0||ai<0||bi<0) return null; return di.toString(36)+"."+ai.toString(36)+"."+bi.toString(36)+(h.m?".m":""); }).filter(Boolean);
  var nick = (ls("bd.locked") && ls("bd.nick")) ? ls("bd.nick") : "";
  return "1~"+encodeURIComponent(nick)+"~"+score+"~"+qs.join("-");
}
function chalURL(){ return siteURL()+"?c="+encodeURIComponent(encChal()); }
function decChal(s){
  try{
    var p = decodeURIComponent(s).split("~"); if(p[0]!=="1" || p.length<4) return null;
    var sc = parseInt(p[2],10); if(!(sc>=0 && sc<=2000)) return null;
    var qs = p[3].split("-").map(function(q){ var f = q.split("."), dk = DECKS[parseInt(f[0],36)]; if(!dk) return null;
      var a = dk.items[parseInt(f[1],36)], b = dk.items[parseInt(f[2],36)]; if(!a || !b || a===b) return null;
      return {deck:dk, left:a, right:b, mystery:f[3]==="m"}; });
    if(!qs.length || qs.some(function(x){ return !x; })) return null;
    var nm = cleanName(decodeURIComponent(p[1]||"")); 
    return {name: nm.err ? "" : nm.name, score: sc, qs: qs};
  }catch(e){ return null; }
}
var chalRaw = (function(){ try{ var m = location.search.match(/[?&]c=([^&]+)/); return m ? m[1] : null; }catch(e){ return null; } })();
function loadChal(){ if(chalRaw){ chal = decChal(chalRaw); chalRaw = null; } }
function chalName(){ return (chal && chal.name) || t("aFriend"); }
var demoTimer = null;
function demoPairs(){
  var D = function(n){ return ALL.filter(function(d){ return d[0]===n; })[0]; };
  var H = function(n){ return window.HISTORY.filter(function(h){ return h[0]===n; })[0]; };
  var nm = function(d){ return lang==="bn"?d[1]:d[0]; };
  var unitP = lang==="bn"?"জন":"people", unitA = lang==="bn"?"বর্গ কিমি (প্রায়)":"km² (approx.)";
  return [
    {a:nm(D("Dhaka")), av:D("Dhaka")[4], b:nm(D("Sylhet")), bv:D("Sylhet")[4], q:lang==="bn"?"মানুষ বেশি না কম?":"More or fewer people?", u:unitP, hi:lang==="bn"?"বেশি":"More", lo:lang==="bn"?"কম":"Fewer"},
    {a:nm(D("Dhaka")), av:D("Dhaka")[3], b:nm(D("Rangamati")), bv:D("Rangamati")[3], q:lang==="bn"?"আয়তনে বড় না ছোট?":"Bigger or smaller?", u:unitA, hi:lang==="bn"?"বড়":"Bigger", lo:lang==="bn"?"ছোট":"Smaller"},
    {a:(lang==="bn"?"একুশে ফেব্রুয়ারি":"Ekushey February"), av:1952, b:(lang==="bn"?"পদ্মা সেতু চালু":"Padma Bridge opens"), bv:2022, q:lang==="bn"?"আগে না পরে?":"Earlier or later?", u:"", yr:true, hi:lang==="bn"?"পরে":"Later", lo:lang==="bn"?"আগে":"Earlier"},
    {a:nm(D("Cox's Bazar")), av:D("Cox's Bazar")[4], b:nm(D("Bandarban")), bv:D("Bandarban")[4], q:lang==="bn"?"মানুষ বেশি না কম?":"More or fewer people?", u:unitP, hi:lang==="bn"?"বেশি":"More", lo:lang==="bn"?"কম":"Fewer"}
  ];
}
function runDemo(){
  clearTimeout(demoTimer);
  var pairs = demoPairs(), i = 0, box = $("demo");
  if(!box) return;
  function show(){
    if(!document.body.contains(box) || phase!=="intro") return;
    var p = pairs[i % pairs.length], up = p.bv > p.av, fmtv = function(v){ return num(v, p.yr); };
    var dq = $("demoq"); if(dq){ dq.textContent = p.q; dq.classList.remove("in"); void dq.offsetWidth; dq.classList.add("in"); }
    box.innerHTML = '<div class="mini enter"><strong>'+esc(p.a)+'</strong><b>'+fmtv(p.av)+'</b><small>'+esc(p.u)+'</small></div>'+
      '<span class="vs2">'+t("vs")+'</span>'+
      '<div class="mini q2 enter2"><strong>'+esc(p.b)+'</strong><b class="qv">?</b><small class="qu">'+esc(p.u)+'</small>'+
      '<div class="minibtns"><i class="'+(up?'pick':'')+'">'+esc(p.hi)+'</i><i class="'+(up?'':'pick')+'">'+esc(p.lo)+'</i></div><span class="tick" aria-hidden="true"></span><span class="mtimer" aria-hidden="true"><i></i></span></div>';
    if(reduce){ box.querySelector(".qv").textContent = fmtv(p.bv); i++; demoTimer = setTimeout(show, 3500); return; }
    demoTimer = setTimeout(function(){
      var btn = box.querySelector(".pick"); if(btn) btn.classList.add("tap");
      demoTimer = setTimeout(function(){
        var el = box.querySelector(".qv"), t0 = performance.now(), from = p.yr ? p.bv-80 : 0;
        (function step(now){
          if(!document.body.contains(el)) return;
          var k = Math.min(1,(now-t0)/700), v = Math.round(from+(p.bv-from)*(1-Math.pow(1-k,3)));
          el.textContent = fmtv(v);
          if(k<1) requestAnimationFrame(step); else { box.querySelector(".q2").classList.add("won"); }
        })(t0);
        demoTimer = setTimeout(function(){ box.classList.add("leave"); demoTimer = setTimeout(function(){ box.classList.remove("leave"); i++; show(); }, 380); }, 1900);
      }, 650);
    }, 1100);
  }
  show();
}
/* Play button: a personal reason to tap (new player / beat your best / play for your district) */
var PLAYICON = '<svg class="playic" viewBox="0 0 12 14" aria-hidden="true"><path d="M1 1.2v11.6c0 .8.9 1.3 1.6.8l8.7-5.8c.6-.4.6-1.2 0-1.6L2.6.4C1.9-.1 1 .4 1 1.2z" fill="currentColor"/></svg>';
var TARGETIC = '<svg class="playic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/></svg>';
var TROPHYIC = '<svg class="playic" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3.5h10v5.2a5 5 0 0 1-10 0z" fill="currentColor"/><path d="M7 5.5H4.2v1.6A3.4 3.4 0 0 0 7.6 10.5M17 5.5h2.8v1.6a3.4 3.4 0 0 1-3.4 3.4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M12 13.7v3.6M8.5 20.5h7" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
function playLabel(){
  var b = +(ls("bd.best")||0), d = ls("bd.dist");
  if(isNewPlayer() || !(b>0)) return PLAYICON+'<span class="pl">'+esc(t("playFree"))+'</span>';
  var useD = d && new Date(Date.now()+6*3600e3).getUTCDate() % 2 === 0;
  var s = useD ? t("playFor")(distName(d)) : t("playBest")(b);
  return (useD ? TROPHYIC : TARGETIC)+'<span class="pl'+(s.length>22 ? ' xlong' : s.length>17 ? ' long' : '')+'">'+esc(s)+'</span>';
}
/* First-time visitors get one clear choice (Play now); the Daily Challenge appears after their first game,
   or straight away if they arrived from a shared daily link (?d=1). */
/* Friend daily challenge: ?d=1&s=9&t=2026-11-23&n=Rafi */
var dLink = (function(){ try{ var q = location.search; if(!/[?&]d=1/.test(q)) return null;
  var g = function(k){ var m = q.match(new RegExp("[?&]"+k+"=([^&]*)")); return m ? decodeURIComponent(m[1].replace(/\+/g," ")) : ""; };
  var s = parseInt(g("s"),10), d = g("t"), n = g("n").replace(/[<>"'&]/g,"").trim().slice(0,20);
  var me = (ls("bd.pid")||"").replace(/-/g,"").slice(0,6);
  if(me && g("p") && g("p")===me) return null;   // your own link: no "challenge yourself"
  return {s: (s>=0 && s<=10) ? s : null, d: /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : null, n: n}; }catch(e){ return null; } })();
function dFriendName(){ return dLink && dLink.n ? dLink.n : t("fFriend"); }
function dSameDay(){ return !!(dLink && dLink.s!==null && dLink.d===bdDate()); }
function dBanner(){
  if(!dLink) return "";
  var saved = dailySaved(), nm = dFriendName(), txt;
  if(dLink.s===null) txt = saved ? "" : t("fBannerAnon");
  else if(dLink.d===bdDate()) txt = saved ? t("fBannerDone")(nm, dLink.s, saved.s) : t("fBanner")(nm, dLink.s);
  else txt = saved ? "" : t("fBannerOld")(nm, dLink.s, dLink.d===bdDate(-1));
  return txt ? '<div class="chalbanner fchal"><b>'+esc(txt)+'</b></div>' : "";
}
function dShareURL(sc){ var nk = (ls("bd.nick")||"").trim().split(/\s+/)[0]||""; var me = (ls("bd.pid")||"").replace(/-/g,"").slice(0,6); return siteURL()+"?d=1&s="+sc+"&t="+bdDate()+(nk ? "&n="+encodeURIComponent(nk.slice(0,20)) : "")+(me ? "&p="+me : ""); }
var SVGFB = '<svg class="fbic" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21z"/></svg>';
/* Mon 10:00 – Wed 23:59 (BD time) the after-game Facebook button and the leaderboard line switch to
   "last week's winners announced". Override in config.js: WINNERS_UNTIL:"YYYY-MM-DD" (force on), WINNERS_OFF:true. */
function bdNow(){ return new Date(Date.now() + 6*3600*1000); }
function winWeekKey(){ var d = bdNow(), day = (d.getUTCDay()+6)%7; d.setUTCDate(d.getUTCDate()-day); return d.toISOString().slice(0,10); }
function winnersOn(){
  var C = window.HOL_CONFIG || {}; if(C.WINNERS_OFF) return false;
  var d = bdNow();
  if(C.WINNERS_UNTIL && d.toISOString().slice(0,10) <= C.WINNERS_UNTIL) return true;
  var day = d.getUTCDay(), h = d.getUTCHours();
  return (day===1 && h>=10) || day===2 || day===3;
}
function winHref(){ return FBPAGE + (FBPAGE.indexOf("?")<0 ? "?" : "&") + "src=winners"; }
document.addEventListener("click", function(e){ var a = e.target.closest && e.target.closest("a.winlink"); if(!a) return; ls("bd.winseen", winWeekKey()); document.querySelectorAll(".fbline.win").forEach(function(p){ p.classList.add("seen"); }); });
function FBLINE(){
  if(winnersOn()){ var seen = ls("bd.winseen") === winWeekKey();
    return '<p class="fbline win'+(seen?' seen':'')+'"><a class="winlink" href="'+winHref()+'" target="_blank" rel="noopener">'+esc(t("winBtn"))+'</a></p>'; }
  return '<p class="fbline"><a href="'+FBPAGE+'" target="_blank" rel="noopener">'+SVGFB+esc(t("fbFollow"))+'</a></p>'; }
/* Victory Day quiz contest (16-18 Dec 2026, Bangladesh time). Top 3 scores win mobile recharge; players comment their
   score on the pinned Facebook post. Shows "on" until 18 Dec 23:59 BD, then the results line until 19 Dec 21:00 BD, then hides
   by itself. Override in config.js: CONTEST_OFF:true. Test in a browser: localStorage bd.testContest = "on" | "results" | "off". */
var CONTEST_POST = "https://www.facebook.com/deshchena/posts/pfbid02KfHZ5mWZ3cKSW6N3YeB2z1Ec6PLFWn9Xu6ZR979JkuubvSzg8LPaeAMTKW4rSMX5l";
var CONTEST_FROM = Date.UTC(2026,11,15,18,0,0), CONTEST_END = Date.UTC(2026,11,18,18,0,0), CONTEST_RES = Date.UTC(2026,11,19,15,0,0);
function contestPhase(){
  var C = window.HOL_CONFIG || {}; if(C.CONTEST_OFF) return null;
  var tst = ls("bd.testContest"); if(tst==="on" || tst==="results") return tst; if(tst==="off" || tst==="thanks") return null;
  var n = Date.now();
  return (n>=CONTEST_FROM && n<CONTEST_END) ? "on" : (n>=CONTEST_END && n<CONTEST_RES) ? "results" : null;
}
function contestLeft(){
  var left = CONTEST_END - Date.now(); if(left<=0) return "";
  var d = Math.floor(left/864e5), h = Math.floor(left/36e5)%24, m = Math.floor(left/6e4)%60;
  return t("cLeft")(d>=1 ? t("cdDays")(d)+(h ? " "+t("cdFmt")(h,0) : "") : t("cdFmt")(h, m||1));
}
setInterval(function(){ var s = contestPhase()==="on" ? contestLeft() : ""; Array.prototype.forEach.call(document.querySelectorAll(".cleft"), function(el){ el.textContent = s; }); }, 30000);
function contestHTML(sc, mini){
  var ph = contestPhase(); if(!ph) return "";
  if(ph==="results") return '<div class="contestban res"><b>'+esc(t("cRes"))+'</b><a class="cbtn" href="'+FBPAGE+'" target="_blank" rel="noopener">'+SVGFB+esc(t("cResBtn"))+'</a></div>';
  var nk = ls("bd.locked") && ls("bd.nick");
  var s1 = sc>0 ? (nk ? t("cS1Done")(nk) : t("cS1End")) : t("cS1");
  return '<div class="contestban'+(mini?' cmini':'')+'"><b>'+esc(t("cTitle"))+'</b><span class="csub">'+esc(t("cSub"))+'</span>'+
    '<ol class="csteps"><li class="call">'+esc(t("cAll"))+'</li><li>'+esc(s1)+'</li><li>'+esc(t("cS2"))+'</li><li>'+esc(t("cS3"))+'</li></ol><span class="cmore">'+esc(t("cMore"))+'</span>'+
    '<small>'+esc(t("cEnds"))+'</small>'+
    '<span class="cleft">'+esc(contestLeft())+'</span>'+
    '<a class="cbtn" href="'+CONTEST_POST+'" target="_blank" rel="noopener">'+esc(t("cBtn"))+'</a></div>';
}
/* After the contest (19 Dec 9 pm BD to 26 Dec, BD time): players who joined the contest (played during it, or came from
   the contest ad with ?src=contest) see a thank-you box on home that points to the winners post and the Page, plus the
   daily and weekly reasons to come back. It goes away once they tap through to the Page after the contest, or on 27 Dec.
   Test: localStorage bd.testContest = "thanks". Off with config.js CONTEST_OFF:true. */
var THANKS_END = Date.UTC(2026,11,26,18,0,0);
function thanksHTML(){
  var C = window.HOL_CONFIG || {}; if(C.CONTEST_OFF) return "";
  var tst = ls("bd.testContest"), n = Date.now();
  if(tst!=="thanks"){ if(tst) return ""; if(n<CONTEST_RES || n>=THANKS_END) return ""; }
  if(!ls("bd.cplay") && ls("bd.src")!=="contest") return "";
  if(tst!=="thanks" && +ls("bd.fbtap")>=CONTEST_RES) return "";
  return '<div class="contestban cmini thx"><b>'+esc(t("thxT"))+'</b><span>'+esc(t("thxS"))+'</span>'+
    '<a class="cbtn" href="'+FBPAGE+'" target="_blank" rel="noopener">'+SVGFB+esc(t("thxBtn"))+'</a></div>';
}
/* One-time prize claim (19-21 Dec 2026): a 3rd-place contest player who has not yet commented or followed gets a personal
   banner on home, on their own device only. Matched by a scrambled (hashed) player ID, so the code does not show whose
   device it is. Ends by itself at 21 Dec 9 pm BD. Test: localStorage bd.testWin = "on". */
var WIN_END = Date.UTC(2026,11,21,15,0,0), WIN_IDS = {"15h8cne":3}, winClosed = false;
function winHash(s){ var h=2166136261; s="dc-win3:"+s; for(var i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=Math.imul(h,16777619)>>>0; } return h.toString(36); }
function winHTML(){
  if(winClosed) return "";
  var test = ls("bd.testWin")==="on";
  if(!test && (Date.now()>=WIN_END || !WIN_IDS[winHash(String(playerId||""))])) return "";
  var bn = lang==="bn";
  return '<div class="contestban" id="winban"><b>'+(bn ? '🥉 অভিনন্দন! বিজয় দিবস প্রতিযোগিতায় আপনি ৩য় হয়েছেন!' : '🥉 Congratulations! You came 3rd in the Victory Day Contest!')+'</b>'+
    '<span>'+(bn ? '২০০ টাকা রিচার্জ পেতে ২১ ডিসেম্বর রাত ৯টার মধ্যে Deshchena পেজ ফলো করুন আর ইনবক্সে লিডারবোর্ডের স্ক্রিনশট পাঠান।' : 'To get your ৳200 recharge, follow the Deshchena Page and send a screenshot of your leaderboard to our inbox by 21 Dec, 9 pm.')+'</span>'+
    '<a class="cbtn" href="'+FBPAGE+'" target="_blank" rel="noopener">'+SVGFB+(bn ? 'পেজ ফলো করুন' : 'Follow the Page')+'</a>'+
    '<a class="cbtn" href="https://m.me/deshchena" target="_blank" rel="noopener">'+(bn ? '💬 ইনবক্সে মেসেজ করুন' : '💬 Message us')+'</a>'+
    '<button type="button" id="winx" style="background:none;border:0;color:#fff;opacity:.85;font:inherit;font-size:14px;text-decoration:underline;cursor:pointer;margin-top:2px">'+(bn ? 'এখন বন্ধ করুন' : 'Close for now')+'</button></div>';
}
document.addEventListener("click", function(e){ var a = e.target.closest && e.target.closest('a[href^="https://www.facebook.com/deshchena"]'); if(a) ls("bd.fbtap", String(Date.now())); });
function dLeads(){ return !chal && !!dLink && !dailySaved(); }
function showDailyCard(){ return !dLeads() && (!isNewPlayer() || !!dLink); }
/* 64/64 banner: shown on a player's first 5 visits after all 64 districts were reached, then the stats line carries the message */
var a64v = +ls("bd.a64v") || 0;
try{ if(!sessionStorage.getItem("bd.a64s")){ sessionStorage.setItem("bd.a64s","1"); a64v++; ls("bd.a64v", String(a64v)); } }catch(e){}
var a64Sub = "";
function setA64Sub(txt){ a64Sub = txt; var el = document.querySelector("#all64 .a64t span"); if(el) el.textContent = txt; }
function a64DistLine(d, r, first){ var bn = lang==="bn";
  if(r===1) return bn ? d+" ১ নম্বরে! খেলুন, শীর্ষে ধরে রাখুন 🏆" : d+" is No. 1! Play to keep it on top 🏆";
  if(r>1) return bn ? d+" এই সপ্তাহে "+num(r)+" নম্বরে। খেলুন, আরও ওপরে তুলুন! 🏆" : d+" is "+ord(r)+" this week. Play and push it up! 🏆";
  return bn ? d+" এখনো এই সপ্তাহের লিগে নেই। খেলুন, তালিকায় তুলুন! 🏆" : d+" isn't in this week's league yet. Play to put it on the board! 🏆"; }
function a64Show(){ return (statDists>=64 || ls("bd.all64")==="1") && a64v<=5; }
function all64HTML(){
  if(!a64Show()) return "";
  var bn = lang==="bn";
  return '<div class="all64" id="all64" role="note"><div class="a64n"><b>'+(bn?'৬৪/৬৪':'64/64')+'</b><i>'+(bn?'জেলা':'districts')+'</i></div>'+
    '<div class="a64t"><b>'+(bn?'৬৪ জেলা থেকেই খেলোয়াড়! 🎉':'Players from all 64 districts! 🎉')+'</b>'+
    '<span>'+esc(a64Sub || (bn?'খেলুন, আপনার জেলার জন্য পয়েন্ট জিতুন! 🏆':'Play and win points for your district! 🏆'))+'</span></div></div>';
}
/* ---------------- "My 2026" year review (1–14 January) ----------------
   A personal, shareable card built only from what this device remembers. No new data is collected. */
var YR = 2026;
function yearOn(){ var C = window.HOL_CONFIG||{}; if(C.YEAR_TEST || /[?&]myyear=1\b/.test(location.search)) return true;
  var d = bdDate(); return d >= (YR+1)+"-01-01" && d <= (YR+1)+"-01-14"; }
/* Freeze the year's numbers on the first visit of the new year, before any new game is played,
   so the card only ever shows that year's play (a brand-new player in January gets no card). */
(function(){ try{ if(bdDate() >= (YR+1)+"-01-01" && !ls("bd.yr"+YR)){
  var st = streakInfo(); ls("bd.yr"+YR, JSON.stringify({g: +ls("bd.gno")||0, b: +ls("bd.best")||0, p: passGet(), s: Math.max(st.best||0, st.n||0)})); } }catch(e){} })();
function yearStats(){
  var snap = null; try{ snap = JSON.parse(ls("bd.yr"+YR)||"null"); }catch(e){}
  var p = snap ? snap.p : passGet(), dists = p.filter(function(x){ return x.indexOf(":")<0; }), st = streakInfo(), daily = 0, dBest = 0;
  try{ for(var i=0;i<localStorage.length;i++){ var k = localStorage.key(i); if(k && k.indexOf("bd.daily."+YR)===0){ daily++; try{ var v = JSON.parse(localStorage.getItem(k)); if(v && +v.s>dBest) dBest = +v.s; }catch(e){} } } }catch(e){}
  if(snap) return {games: snap.g + daily, best: snap.b, streak: snap.s, dists: dists, daily: daily,
          nick: ls("bd.locked") ? (ls("bd.nick")||"") : "", home: ls("bd.dist")||"", pct: null};
  return {games: (+ls("bd.gno")||0) + daily, best: +ls("bd.best")||0, streak: Math.max(st.best||0, st.n||0), dists: dists, daily: daily,
          nick: ls("bd.locked") ? (ls("bd.nick")||"") : "", home: ls("bd.dist")||"", pct: null};
}
function yearHas(s){ s = s || yearStats(); return s.games>0 || s.best>0 || s.dists.length>0; }
function yearPersona(s){ var bn = lang==="bn";
  if(s.dists.length>=48) return bn ? "🧭 দেশ-বিশারদ" : "🧭 Desh Expert";
  if(s.streak>=7)        return bn ? "🔥 অদম্য খেলোয়াড়" : "🔥 Unstoppable";
  if(s.best>=80)         return bn ? "⭐ তথ্য-তারকা" : "⭐ Fact Star";
  if(s.games>=20)        return bn ? "🗺️ নিয়মিত অভিযাত্রী" : "🗺️ Regular Explorer";
  return bn ? "🌱 নতুন অভিযাত্রী" : "🌱 New Explorer"; }
function yearHTML(){
  if(!yearOn() || !yearHas()) return ""; var bn = lang==="bn";
  return '<button type="button" class="yrbn" id="yrbtn"><span class="yrbig">🎁 '+esc(bn ? "আপনার "+String(YR).replace(/\d/g,function(d){return "০১২৩৪৫৬৭৮৯"[d];})+" দেখুন" : "See your "+YR)+'</span>'+
    '<span class="yrsm">'+esc(bn ? "আপনার বছরের দেশচেনা কার্ড, বন্ধুদের সাথে শেয়ার করুন!" : "Your Deshchena year in one card. Share it with friends!")+'</span></button>';
}
var BDMAP = null;
function loadMap(){ if(BDMAP) return Promise.resolve(BDMAP); return fetch("bd-map.json").then(function(r){ return r.json(); }).then(function(j){ BDMAP = j; return j; }).catch(function(){ return null; }); }
function yearCard(s){
  var W = 1080, H = 1350, c = document.createElement("canvas"); c.width = W; c.height = H;
  var x = c.getContext("2d"), bn = lang==="bn";
  var body = bn ? '"Hind Siliguri","Manrope",sans-serif' : '"Manrope","Hind Siliguri",sans-serif';
  var brand = bn ? '"Baloo Da 2","Hind Siliguri",sans-serif' : '"Baloo 2","Manrope",sans-serif';
  var N = function(v){ return bn ? num(v) : String(v); }, Y = function(v){ return bn ? String(v).replace(/\d/g, function(d){ return "০১২৩৪৫৬৭৮৯"[d]; }) : String(v); };
  var ready = Promise.all([loadMap(), (document.fonts && document.fonts.load) ? Promise.all([document.fonts.load('800 150px '+brand), document.fonts.load('800 60px '+body), document.fonts.load('700 34px '+body)]).catch(function(){}) : 0]);
  return ready.then(function(a){ var M = a[0];
    // background: deep green with a soft glow and festive confetti
    var g = x.createLinearGradient(0,0,0,H); g.addColorStop(0,"#0B5E45"); g.addColorStop(1,"#02281D"); x.fillStyle = g; x.fillRect(0,0,W,H);
    var rg = x.createRadialGradient(W/2,560,40,W/2,560,620); rg.addColorStop(0,"rgba(60,200,140,.30)"); rg.addColorStop(1,"rgba(60,200,140,0)"); x.fillStyle = rg; x.fillRect(0,0,W,H);
    var seed = 7; var R = function(){ seed = (seed*16807)%2147483647; return seed/2147483647; };
    var conf = ["#FFD65A","#F42A41","#FFFFFF","#7BE0B0"];
    for(var i=0;i<70;i++){ var cx = R()*W, cy = R()*400; if(cy>110 && cx>200 && cx<880) continue;
      x.save(); x.translate(cx,cy); x.rotate(R()*Math.PI); x.fillStyle = conf[i%4]; x.globalAlpha = .55+R()*.45; x.fillRect(-7,-3,14,6); x.restore(); }
    x.globalAlpha = 1; x.textAlign = "center"; x.textBaseline = "alphabetic";
    // header
    x.fillStyle = "#FFFFFF"; x.font = '800 40px '+body; x.fillText(bn ? "🎉 নতুন বছরের শুভেচ্ছা!" : "🎉 Happy New Year!", W/2, 80);
    x.save(); x.shadowColor = "rgba(255,200,60,.6)"; x.shadowBlur = 40; x.fillStyle = "#FFD65A"; x.font = '800 150px '+brand; x.fillText(bn ? "আমার "+Y(YR) : "My "+YR, W/2, 232); x.restore();
    var hn = s.home ? distName(s.home) : "", who = [s.nick, hn ? (bn ? bnGen(hn)+" গর্ব" : "Pride of "+hn) : ""].filter(Boolean).join(" · ");
    var small = s.dists.length<5 && s.best>0;   // few districts: the big number beside the map becomes the best score
    if(who){ x.fillStyle = "#FFFFFF"; x.font = '800 40px '+body; x.fillText(who, W/2, 300); }
    // persona ribbon
    var pz = yearPersona(s); x.font = '800 42px '+body; var pw = x.measureText(pz).width + 80;
    x.fillStyle = "#F42A41"; roundRect(x, W/2-pw/2, 328, pw, 70, 35); x.fill(); x.fillStyle = "#FFFFFF"; x.fillText(pz, W/2, 377);
    // map: collected districts glow gold, home district gets a pin
    var mapTop = 415, mapH = 560, have = {}; s.dists.forEach(function(d){ have[d] = 1; });
    if(M){ var k = mapH/M.h, mw = M.w*k, ox = 70, oy = mapTop;
      x.save(); x.translate(ox,oy); x.scale(k,k); x.lineJoin = "round";
      Object.keys(M.d).forEach(function(n){ var p = new Path2D(M.d[n]); x.fillStyle = have[n] ? "#FFD65A" : "#1F7A5C"; x.fill(p); x.strokeStyle = have[n] ? "#B8860B" : "#0B5E45"; x.lineWidth = 2.2/k*1.2; x.stroke(p); });
      x.restore();
      if(s.home && M.c[s.home]){ var px = ox + M.c[s.home][0]*k, py = oy + M.c[s.home][1]*k;
        x.fillStyle = "#F42A41"; x.beginPath(); x.arc(px, py-34, 20, Math.PI, 0); x.lineTo(px, py); x.closePath(); x.fill();
        x.fillStyle = "#FFFFFF"; x.beginPath(); x.arc(px, py-34, 8, 0, 2*Math.PI); x.fill(); }
      // passport count beside the map
      var tx = ox + mw + (W - ox - mw)/2 - 10;
      if(small){ x.fillStyle = "#FFD65A"; x.font = '800 150px '+brand; x.fillText(N(s.best), tx, 660);
        x.fillStyle = "#FFFFFF"; x.font = '800 46px '+body; x.fillText(bn ? "সেরা স্কোর" : "best score", tx, 725); }
      else { x.fillStyle = "#FFD65A"; x.font = '800 150px '+brand; x.fillText(N(s.dists.length), tx, 660);
        x.fillStyle = "rgba(255,255,255,.75)"; x.font = '800 46px '+body; x.fillText(bn ? "/ ৬৪ জেলা" : "/ 64 districts", tx, 725);
        x.fillStyle = "#FFFFFF"; x.font = '700 34px '+body; x.fillText(bn ? "পাসপোর্টে জমা" : "collected", tx, 775); }
    }
    // stat tiles
    var tiles = [];
    if(s.games) tiles.push([N(s.games), bn ? "বার খেলেছি" : "games played"]);
    if(s.best && !small) tiles.push([N(s.best), bn ? "সেরা স্কোর" : "best score"]);
    if(small && s.dists.length) tiles.push([N(s.dists.length)+"/"+N(64), bn ? "জেলার পাসপোর্ট" : "districts collected"]);
    if(s.streak>=2) tiles.push([bn ? num(s.streak)+" দিন" : s.streak+(s.streak===1 ? " day" : " days"), bn ? "সেরা স্ট্রিক" : "best streak"]);
    if(s.pct) tiles.push([bn ? "সেরা "+num(s.pct)+"%" : "Top "+s.pct+"%", bn ? "সব খেলোয়াড়ের মধ্যে" : "of all players"]);
    else if(s.daily>=2) tiles.push([N(s.daily), bn ? "দৈনিক চ্যালেঞ্জ" : "daily challenges"]);
    tiles = tiles.slice(0,2); var cols = tiles.length>2 ? 2 : tiles.length, tw = cols===1 ? 520 : 455, th = 118, gap = 18;
    tiles.forEach(function(tl,i){ var r = Math.floor(i/cols), col = i%cols, rowN = Math.min(cols, tiles.length - r*cols);
      var tx0 = W/2 - (rowN*tw + (rowN-1)*gap)/2 + col*(tw+gap), ty = 990 + r*(th+gap);
      x.fillStyle = "rgba(255,255,255,.96)"; roundRect(x, tx0, ty, tw, th, 28); x.fill();
      x.fillStyle = "#006A4E"; x.font = '800 56px '+brand; x.fillText(tl[0], tx0+tw/2, ty+62); x.fillStyle = "#33413A"; x.font = '700 28px '+body; x.fillText(tl[1], tx0+tw/2, ty+100); });
    // call to action: a bright pill at the bottom
    var rows = Math.ceil(tiles.length/cols||0), endY = tiles.length ? 990 + rows*(th+gap) : 990;
    var goal = s.dists.length<64 ? (bn ? "🎯 "+Y(YR+1)+"-এ আমার লক্ষ্য: ৬৪টি জেলাই!" : "🎯 My "+(YR+1)+" goal: all 64 districts!")
                                 : (bn ? "🎯 "+Y(YR+1)+"-এ আমার লক্ষ্য: জেলাকে ১ নম্বরে!" : "🎯 My "+(YR+1)+" goal: my district to No. 1!");
    x.fillStyle = "#FFD65A"; x.font = '800 46px '+body; x.fillText(goal, W/2, endY+52); endY += 74;
    var cta = (bn ? "আপনিও খেলুন 👉 " : "Play too 👉 ")+"deshchena.com"; x.font = '800 38px '+body; var cw = x.measureText(cta).width + 70, cy0 = Math.min(H-86, endY+14);
    x.fillStyle = "#FFFFFF"; roundRect(x, W/2-cw/2, cy0, cw, 66, 33); x.fill(); x.fillStyle = "#006A4E"; x.fillText(cta, W/2, cy0+46);
    return new Promise(function(res, rej){ c.toBlob(function(bl){ bl ? res(bl) : rej(); }, "image/png"); });
  });
}
function roundRect(x, a, b, w, h, r){ x.beginPath(); x.moveTo(a+r,b); x.arcTo(a+w,b,a+w,b+h,r); x.arcTo(a+w,b+h,a,b+h,r); x.arcTo(a,b+h,a,b,r); x.arcTo(a,b,a+w,b,r); x.closePath(); }
function openYear(){
  var bn = lang==="bn", s = yearStats(), ov = document.createElement("div"); ov.className = "yrov"; ov.setAttribute("role","dialog"); ov.setAttribute("aria-modal","true");
  ov.innerHTML = '<div class="yrbox"><button type="button" class="yrx" aria-label="'+esc(bn?"বন্ধ করুন":"Close")+'">✕</button>'+
    '<div class="yrimg"><p class="yrwait">'+esc(bn?"আপনার কার্ড তৈরি হচ্ছে…":"Making your card…")+'</p></div>'+
    '<button type="button" class="yrshare" disabled>'+esc(bn?"📤 ফেসবুকে শেয়ার করুন":"📤 Share on Facebook")+'</button>'+
    '<p class="yrnote">'+esc(bn?"এই ফোনে যা খেলেছেন তার হিসাব":"Based on your games on this device")+'</p></div>';
  document.body.appendChild(ov); document.body.style.overflow = "hidden";
  var close = function(){ ov.remove(); document.body.style.overflow = ""; };
  ov.querySelector(".yrx").addEventListener("click", close); ov.addEventListener("click", function(e){ if(e.target===ov) close(); });
  try{ px("trackCustom","YearOpen",{}); }catch(e){}
  var pid = ls("bd.pid");
  var pctP = (s.best && pid) ? rpc("my_rank", {pid: pid, since: null}).then(function(m){ m = m && m[0]; if(m && +m.total>=50){ var p = Math.ceil(100*(+m.rank)/(+m.total)); if(p<=50) s.pct = Math.max(1,p); } }).catch(function(){}) : Promise.resolve();
  pctP.then(function(){ return yearCard(s); }).then(function(blob){
    var u = URL.createObjectURL(blob), box = ov.querySelector(".yrimg"); box.innerHTML = '<img alt="'+esc(bn?"আমার ২০২৬ দেশচেনা কার্ড":"My 2026 Deshchena card")+'" src="'+u+'">';
    var b = ov.querySelector(".yrshare"); b.disabled = false;
    b.addEventListener("click", function(){ ls("bd.yrshared","1"); try{ px("trackCustom","YearShare",{}); }catch(e){}
      shareBlob(blob, bn ? "নতুন বছরের শুভেচ্ছা! 🎉 দেশচেনায় আমার "+String(YR).replace(/\d/g,function(d){return "০১২৩৪৫৬৭৮৯"[d];})+" দেখুন 🇧🇩 আপনি কয়টা জেলা চেনেন?" : "Happy New Year! 🎉 Here's my "+YR+" on Deshchena 🇧🇩 How many districts do you know?", siteURL()+"?src=year"); });
  }).catch(function(){ ov.querySelector(".yrimg").innerHTML = '<p class="yrwait">'+esc(bn?"দুঃখিত, কার্ড তৈরি করা যায়নি।":"Sorry, the card couldn't be made.")+'</p>'; });
}
document.addEventListener("click", function(e){ if(e.target.closest && e.target.closest("#yrbtn, .yrgo")) openYear(); });

function showIntro(){
  document.body.classList.remove("endview");
  loadChal();
  document.body.classList.remove("playing");
  stopTimer(); deadline = 0; document.querySelector(".foot").hidden = true;
  phase = "intro"; $("status").hidden = true;
  var words = t("introTitle").split(" ");
  var SZ = season();
  $("main").innerHTML = '<section class="intro"><div class="sun" aria-hidden="true"></div>'+
    (SZ ? '<div class="seasonban" style="--s1:'+SZ.stripe[0]+';--s2:'+SZ.stripe[1]+'">'+esc(lang==="bn" ? SZ.bn : SZ.en)+'</div>' : '')+
    winHTML()+(yearHTML() || all64HTML())+'<h2 aria-label="'+esc(t("introTitle"))+'">'+words.map(function(w,i){ return '<span class="w" style="animation-delay:'+(i*120)+'ms"><i>'+esc(w)+'</i></span>'; }).join(" ")+'</h2>'+
    '<p class="lede">'+t("introLede")+'</p>'+
    '<p class="demoq" id="demoq" aria-hidden="true"></p><div class="demo" id="demo" aria-hidden="true"></div>'+
    (chal ? '<div class="chalbanner"><b>'+esc(t("chalBanner")(chalName(), chal.score))+'</b><span>'+esc(t("chalSub"))+'</span></div>' : dBanner())+
    '<button class="btn startbtn" id="startbtn" type="button">'+(chal ? PLAYICON+esc(t("acceptChal")) : dLeads() ? PLAYICON+'<span class="pl">'+esc(t("playDaily"))+'</span>' : playLabel())+'</button>'+
    (chal ? '<p class="startcap">'+esc(t("startCap"))+'</p>' : dLeads() ? '' : isNewPlayer() ? '<p class="startcap">'+esc(t("newCap"))+'</p>' : '')+(contestHTML(0, true) || thanksHTML())+
    (showDailyCard() ? dailyBlock() : '')+(isNewPlayer() ? '' : '<button type="button" class="dailylink passlink" id="passbtn"><span>'+esc(t("passLink")(passCountD()))+'</span><i class="pbar" aria-hidden="true"><i style="width:'+Math.round(passCountD()/64*100)+'%"></i></i></button>')+'</section>';
  $("startbtn").addEventListener("click", function(){ clearTimeout(demoTimer); start(chal ? "challenge" : dLeads() ? "daily" : undefined); });
  if($("passbtn")) $("passbtn").addEventListener("click", function(){ clearTimeout(demoTimer); showPassport(); });
  if($("winx")) $("winx").addEventListener("click", function(){ winClosed = true; var b=$("winban"); if(b) b.remove(); });
  if($("dailybtn")) $("dailybtn").addEventListener("click", function(){ clearTimeout(demoTimer); if(dailySaved()) dailyOver(true); else start("daily"); });
  runDemo();
}
/* Phone back button: during a game, "back" shows the "Leave this game?" box instead of closing the site.
   We add one extra step to the browser history when a game starts and remove it when the game ends. */
var backGuard = false, ignorePop = false, cleanURL = false;
function addGuard(){ if(backGuard) return; try{ window.history.pushState({dc:1}, "", location.href); backGuard = true; }catch(e){} }
function dropGuard(){ if(!backGuard) return; backGuard = false; ignorePop = true; try{ window.history.back(); }catch(e){ ignorePop = false; } }
window.addEventListener("popstate", function(){
  if(ignorePop){ ignorePop = false; if(cleanURL){ cleanURL = false; try{ window.history.replaceState(null, "", siteURL()); }catch(e){} } return; }
  if(!backGuard) return;
  backGuard = false;
  if(phase==="play" || phase==="count" || phase==="paused"){
    if($("leavebox")){ $("leavebox").remove(); celebQ = []; showIntro(); window.scrollTo(0,0); return; } // back pressed twice: leave
    addGuard(); goHome();
  }
});
function start(m, quick){
  px("trackCustom","GameStart",{mode:String(m||"play")});
  document.body.classList.remove("endview");
  addGuard();
  startBest = best; quickN = 0; lastQuick = false; homeQ = false; lastHomeAt = -99; cIdx = 0; playedChal = (m==='challenge' && chal) ? chal : null;
  ls("bd.played", "1");
  gameNewStamps = 0; gamePassMile = 0; celebQ = [];
  document.body.classList.add("playing"); document.body.classList.remove("passview");
  mode = m==="daily" ? "daily" : "endless"; if(mode==="daily"){ dset = dailySet(); dIdx = 0; }
  document.querySelector(".foot").hidden = true;
  $("status").hidden = false;
  score = 0; lives = LIVES; combo = 0; history = []; learned = []; locked = false; phase = "play"; lastResult = null; posted = false; pending = null;
  ticket = null; if(mode!=="daily" && board.on){ rpc("start_game", {pid: playerId}).then(function(tk){ ticket = tk; }).catch(function(){}); }
  allBest = null; recInfo = null; passHintGame = null; if(mode!=="daily" && board.on){ rpc("top_scores", {since: null, n:1}).then(function(r){ r = r && r[0]; allBest = r ? +r.score : 0; }).catch(function(){}); }
  if(ls("bd.curseen")){ ls("bd.lastseen", ls("bd.curseen")); } gameSeen = []; ls("bd.curseen", "[]");
  if(mode!=="daily"){ gameNo += 1; ls("bd.gno", String(gameNo));
    try{ var dc0 = JSON.parse(ls("bd.deckc")||"[]"); if(dc0.length){ var dh = deckHist(); dh.unshift(dc0); ls("bd.deckh", JSON.stringify(dh.slice(0,3))); } }catch(e){} ls("bd.deckc", "[]"); }
  usedBy = {}; recentDecks = []; rescue = 0; rescued = false; beatPct = null; beatAsked = false; overBadge = null;
  newRound(); paintScore(false);
  if(quick){ phase = "play"; document.querySelector(".foot").hidden = false; draw(null); window.scrollTo({top:0}); }
  else countdown(function(){ document.querySelector(".foot").hidden = false; draw(null); });
}
function countdown(done){
  if(reduce){ done(); return; }
  phase = "count";
  var steps = [num(3), num(2), num(1), t("cdGo")], i = 0;
  $("main").innerHTML = '<section class="cd" aria-live="polite"><div class="cdnum" id="cdnum"></div><p class="cdhint"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 9v4l2.5 2M9 2h6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'+t("cdHint")+'</p></section>';
  (function tick(){
    if(phase!=="count") return;
    var el = $("cdnum"); if(!el) return;
    el.textContent = steps[i]; el.classList.remove("pop"); void el.offsetWidth; el.classList.add("pop");
    if(i<3) tone([520],.08,"sine"); else tone([780],.14,"sine");
    i++;
    if(i<steps.length) setTimeout(tick, 1000); else setTimeout(function(){ if(phase==="count"){ phase="play"; done(); } }, 700);
  })();
}
function mysteryHint(){
  var bn = lang==="bn", h;
  if(deck.year || !right.d){ h = bn ? "💡 সূত্র: নামটি শুরু হয় \""+right.bn.charAt(0)+"\" দিয়ে" : "💡 Hint: starts with \""+right.en.charAt(0)+"\""; }
  else { var dv = DIV[right.d[2]][bn?1:0]; h = bn ? "📍 "+dv+"ের জেলা · নামের প্রথম অক্ষর \""+right.d[1].charAt(0)+"\"" : "📍 A district in "+dv+" · starts with \""+right.d[0].charAt(0)+"\""; }
  return '<p class="mhint">'+esc(h)+'</p>';
}
function mysteryCard(clue, body){
  return '<article class="card myst slide-in"><div class="ph none" id="phR"></div><div class="body">'+(mode!=="daily"?'<span class="x2">'+t("x2")+'</span>':'')+
    '<h2>'+t(deck.year?"mystEvent":deck.id==="land"?"mystLand":"mystDistrict")+'</h2><p class="clue">'+esc(clue ? clue[lang] : "")+'</p>'+mysteryHint()+'<span class="mtime">'+t("mtime")+'</span>'+body+'</div></article>';
}
function card(it, slot, body, cls){
  return '<article class="card '+(cls||'')+'"><div class="ph" id="'+slot+'"></div>'+
    '<div class="body"><h2>'+esc(name(it))+'</h2><span class="what">'+esc(desc(it))+'</span>'+body+'</div></article>';
}
function draw(result){
  lastResult = result;
  var hide = mystery && !result, clue = mystery ? mysteryClue(right, deck) : null;
  var q = deck.q[lang](hide ? esc(t(deck.year?"mystWordE":deck.id==="land"?"mystWordL":"mystWordD")) : esc(name(right)), left.v, esc(name(left)));
  var rb = result
    ? '<div class="num" id="mnum">'+(result.shown?val(right,deck):'…')+'</div><span class="verdict '+(result.ok?'good':'bad')+'">'+(result.ok?t("correct")+(lastQuick?' <span class="quick">'+(lastQuickFirst?t("quickFirst"):t("quick"))+'</span>':''):(result.timeout?t("timeUp"):t("wrong"))+(mode!=="daily" && lives>0?' '+t("lostLife"):''))+'</span>'
    : '<div class="btns"><button class="btn" id="hi" type="button"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3 L17 12 H3 Z" fill="currentColor"/></svg>'+deck.hi[lang]+'</button>'+
      '<button class="btn alt" id="lo" type="button"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 17 L17 8 H3 Z" fill="currentColor"/></svg>'+deck.lo[lang]+'</button></div>';
  $("main").innerHTML = '<div class="qwrap"><span class="topic">'+esc(deck.label[lang])+'</span>'+(newTopic?'<span class="newtopic">'+(lang==="bn"?"✨ নতুন বিষয়":"✨ New topic")+'</span>':'')+(homeQ?'<span class="yourd">'+t("yourDist")+'</span>':'')+'<p class="q">'+q+'</p>'+(result?'':'<div class="timer" aria-hidden="true"><i id="tbar"></i></div>')+'</div><div class="board'+(hide?' hasmyst':'')+((mystery || knownNoPhoto(left, right)) ? ' nophoto' : '')+'">'+
    card(left,"phL",'<div class="num">'+val(left,deck)+'</div>',"")+'<span class="vs">'+t("vs")+'</span>'+
    (hide ? mysteryCard(clue, rb) : card(right,"phR",(mystery?'<span class="rev">'+t("revealed")+'</span>':'')+rb,(result?(result.ok?"right":"wrong"):"slide-in")+(mystery?" wasmyst":"")))+'</div><div id="learn"></div>';
  if(mystery){ $("phL").classList.add("none"); if($("phR")) $("phR").classList.add("none"); } else fillPair(left, right); if(mode==="daily" && !result) paintScore(false);
  if(!result){ runTimer(); $("hi").addEventListener("click", function(){ guess(true); }); $("lo").addEventListener("click", function(){ guess(false); }); }
  else if(result.shown) showLearn();
}
function countUp(el, to, done){
  var t0 = performance.now(), dur = reduce ? 0 : 650, from = deck.year ? Math.max(0,to-120) : 0;
  (function step(now){
    var k = dur ? Math.min(1,(now-t0)/dur) : 1, v = Math.round(from + (to-from)*(1-Math.pow(1-k,3)));
    el.innerHTML = val({v:k<1?v:to, u:right && right.u}, deck);
    if(k<1) requestAnimationFrame(step); else done();
  })(t0);
}
function guess(higher){
  if(locked) return; locked = true; stopTimer();
  var timeout = higher===null, ok = !timeout && (higher ? right.v>left.v : right.v<left.v);
  var elapsed = deadline ? qtime() - Math.max(0, deadline-Date.now()) : 99999;
  history.push({a:left, b:right, d:deck, ok:ok, m:mystery});
  lastQuick = false; lastQuickFirst = false; var quickBonus = false;
  if(ok && mode!=="daily" && elapsed <= 3000){ lastQuick = true; if(!ls("bd.quickSeen")){ lastQuickFirst = true; ls("bd.quickSeen","1"); } quickN++; if(quickN % 3 === 0) quickBonus = true; }
  var pts = (mystery && mode!=="daily") ? 2 : 1, prevScore = score;
  if(ok){ score += pts + (quickBonus ? 1 : 0); combo += 1; } else { combo = 0; if(mode!=="daily"){ lives -= 1; if(lives===1 && !rescued){ rescued = true; rescue = 3; } } }
  if(!learned.some(function(x){ return x.it===right && x.dk===deck; })) learned.push({it:right, dk:deck});
  // normal stamp first (so "new district" notices fire), then gold for a correct mystery answer
  if(ok){ if(deck.id==="div") stampAll(["div:"+right.div]); else if(right.d) stampAll([right.d[0]]); }
  if(ok && mystery && !deck.year && right.d) goldStamp(right.d[0]);
  pending = {ok:ok, timeout:timeout};
  draw({ok:ok, timeout:timeout});
  countUp($("mnum"), right.v, function(){
    lastResult.shown = true;
    if(ok){ sfx.right(); paintScore(true); if(quickBonus) celebrate(t("quickBonus"), false);
      if(mode!=="daily" && titleIdx(score)>titleIdx(prevScore)){ var tt = t("titles")[titleIdx(score)]; celebrate(t("celTitle")(tt[0], tt[1]), true); }
      else if(Math.floor(score/10)>Math.floor(prevScore/10)){ celebrate(t("celMile")(Math.floor(score/10)*10), true); }
      if(combo===5) celebrate(t("celStreak5"), false); else if(combo===10) celebrate(t("celStreak10"), true); else if(combo>10 && combo%5===0) celebrate(t("celStreakN")(combo), false);
    }
    else { sfx.wrong(); paintScore(false); }
    showLearn();
  });
}
function showLearn(){
  var facts = learnText(right, deck, left), last = isOver();
  var mile = lastResult.ok && score>0 && score%10===0 ? '<p class="mile">'+esc(t("milestone")(score))+'</p>' : '';
  $("learn").innerHTML = '<section class="learn">'+mile+'<h3>'+t("dyk")+'</h3>'+
    facts.map(function(f){ return '<p>'+esc(f)+'</p>'; }).join("")+'<p class="src">'+(deck.year?(lang==="bn"?"সূত্র: ":"Source: "):(lang==="bn"?"সংখ্যার সূত্র: ":"Numbers: "))+esc(srcText(right, deck))+'</p>'+
    '<button class="btn" id="next" type="button">'+(last?t("results"):t("next"))+'</button></section>';
  $("next").addEventListener("click", advance);
  $("next").focus({preventScroll:true}); setTimeout(eqPh, 30); setTimeout(eqPh, 400); var nb=$("next"), nr=nb.getBoundingClientRect(); if(nr.bottom>innerHeight) nb.scrollIntoView({block:"end",behavior:"smooth"});
  var box = $("learn"); if(!document.body.classList.contains("playing") && box.getBoundingClientRect().bottom > innerHeight) box.scrollIntoView({behavior:reduce?"auto":"smooth", block:"end"});
}
function isOver(){ return mode==="daily" ? (dIdx>=dset.length && history.length>=dset.length) : lives<=0; }
function advance(){
  if(phase!=="play" || !lastResult || !lastResult.shown) return;
  if(isOver()){ sfx.over(); return mode==="daily" ? dailyOver() : gameOver(); }
  newRound(); preload(left); preload(right); locked = false; pending = null; draw(null);
  window.scrollTo({top:0, behavior:reduce?"auto":"smooth"});
}
function paintScore(bump){
  $("score").textContent = num(score);
  if(mode!=="daily" && score>best){ best = score; ls("bd.best", String(best)); }
  $("best").textContent = num(best);
  var bk = $("best").parentNode, sep = bk && bk.previousElementSibling; if(bk) bk.hidden = mode==="daily"; if(sep && sep.classList.contains("dot-sep")) sep.hidden = mode==="daily";
  var hearts = ""; for(var i=0;i<LIVES;i++) hearts += '<svg class="heart'+(i<lives?'':' gone')+'" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.2 5.3 3.2 1.7-2 3.2-3.2 5.3-3.2 3.7 0 5.8 3.9 4.3 7.2C19.5 16.4 12 21 12 21z"/></svg>';
  if(mode==="daily") hearts = '<span class="dprog">'+t("qOf")(Math.min(history.length+ (locked?0:1), 10))+'</span>';
  $("hearts").innerHTML = hearts; $("hearts").setAttribute("aria-label", t("lives")+": "+lives);
  $("combo").hidden = combo<3; $("combo").textContent = t("combo")+" ×"+num(combo);
  if(bump){ var p = $("p-score"); p.classList.remove("up"); void p.offsetWidth; p.classList.add("up"); if(combo>=3){ var c = $("combo"); c.classList.remove("up"); void c.offsetWidth; c.classList.add("up"); } }
}

var DECKICON = {pop:"👥", area:"🗺️", dens:"🏙️", div:"🧭", year:"📜", land:"🌉", park:"🌿", ppl:"🌟", sport:"🏏", internet:"🌐", literacy:"📚", remit:"💸", cleanfuel:"🔥", mobile:"📱", account:"🏦", wild:"🐅", farm:"🌾", cric:"🏏", trav:"🧳", rain:"🌧️", build:"🏗️", bdwa:"🌍", bdwp:"🌏"};
function recapHTML(){
  var seen = [], cards = [];
  for(var k=history.length-1; k>=0; k--){
    var h = history[k], key = h.d.id+"|"+h.b.en; if(seen.indexOf(key)>=0) continue; seen.push(key);
    var fs = learnText(h.b, h.d, h.a); if(!fs.length) continue;
    var main = fs[0], stat = fs[1] || "";
    cards.push('<article class="fcard '+(h.ok?'ok':'no')+'"><div class="fhead"><span class="ficon" aria-hidden="true">'+DECKICON[h.d.id]+'</span><span class="ftopic">'+esc(h.d.label[lang])+'</span><span class="fres" aria-label="'+(h.ok?t("correct"):t("wrong"))+'">'+(h.ok?'✓':'✗')+'</span></div>'+
      '<h4>'+esc(name(h.b))+'</h4><p class="fmain">'+boldNums(main)+'</p>'+(stat?'<p class="fstat">'+boldNums(stat)+'</p>':'')+
      '<div class="ffoot"><span class="fsrc">'+(h.d.year?'':(lang==="bn"?"সংখ্যার সূত্র: ":"Numbers: "))+esc(srcText(h.b,h.d))+'</span><button type="button" class="fshare" data-f="'+esc(main)+'" aria-label="'+t("shareFact")+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 8l5-5 5 5M5 14v5h14v-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div></article>');
  }
  if(!cards.length) return '';
  var nMiss = cards.filter(function(c){ return c.indexOf('fcard no')>=0; }).length;
  return '<div class="recap"><h3>'+esc(t("learned")(cards.length))+'</h3>'+
    (nMiss && nMiss<cards.length ? '<div class="ftabs" role="tablist"><button type="button" class="ftab on" data-f="all">'+t("fAll")(cards.length)+'</button><button type="button" class="ftab" data-f="no">'+t("fMissed")(nMiss)+'</button></div>' : '')+
    '<div class="fgrid" id="fgrid">'+cards.join("")+'</div>'+
    '<div class="fnav"><button type="button" class="fnavb" id="fprev" aria-label="Previous">‹</button><span id="fcount"></span><button type="button" class="fnavb" id="fnext" aria-label="Next">›</button></div></div>';
}
function setupRecap(){
  var grid = $("fgrid"); if(!grid) return;
  function vis(){ return Array.prototype.filter.call(grid.children, function(c){ return !c.hidden; }); }
  function upd(){
    if(!grid.isConnected || !$("fcount") || !$("fprev") || !$("fnext")) return; // the screen was redrawn (e.g. language switch) before this ran
    var v = vis(), w = v[0] ? v[0].offsetWidth+10 : 1, i = Math.min(v.length-1, Math.round(grid.scrollLeft/w));
    $("fcount").textContent = num(i+1)+" / "+num(v.length);
    $("fprev").disabled = i<=0; $("fnext").disabled = i>=v.length-1;
  }
  function go(d){ var v = vis(); if(!v[0]) return; grid.scrollBy({left:d*(v[0].offsetWidth+10), behavior:reduce?"auto":"smooth"}); }
  grid.addEventListener("scroll", function(){ clearTimeout(upd.t); upd.t = setTimeout(upd, 60); });
  $("fprev").addEventListener("click", function(){ go(-1); }); $("fnext").addEventListener("click", function(){ go(1); });
  Array.prototype.forEach.call(document.querySelectorAll(".ftab"), function(b){
    b.addEventListener("click", function(){
      Array.prototype.forEach.call(document.querySelectorAll(".ftab"), function(x){ x.classList.toggle("on", x===b); });
      var f = b.getAttribute("data-f");
      Array.prototype.forEach.call(grid.children, function(c){ c.hidden = f==="no" && !c.classList.contains("no"); });
      grid.scrollLeft = 0; upd();
    });
  });
  upd();
}
function boldNums(s){ return esc(s).replace(/(?<![&#0-9])([0-9০-৯]+(?:[,.][0-9০-৯]+)*%?(?:st|nd|rd|th|ম|য়|র্থ|ষ্ঠ|তম)?)/g, '<b>$1</b>'); }

/* ===== Share picture (1080 x 1350) in an original rickshaw-art inspired frame ===== */
function nmL(it, L){ return it[L]; }
function fmtX(r, L){ var s = r>=3 ? String(Math.round(r)) : (Math.round(r*10)/10).toString(); return L==="bn" ? NF("bn-BD").format(+s) : s; }
function bestFact(hist, L){
  var best = null, bestScore = 0;
  (hist||[]).forEach(function(h){
    if(!h || !h.a || !h.b || !h.d) return;
    var d = h.d, a = h.a, b = h.b, sc2, txt; if(d.gap) return;
    if(d.id==="ppl"){
      var pg = Math.abs(a.v-b.v); if(pg<1) return; sc2 = Math.min(pg/40, 2.5);
      var p1 = a.v<b.v ? a : b, p2 = a.v<b.v ? b : a, pgs = L==="bn" ? NF("bn-BD").format(pg) : pg;
      txt = L==="bn" ? nmL(p1,L)+" জন্মেছিলেন "+bnGen(nmL(p2,L))+" "+pgs+" বছর আগে" : nmL(p1,L)+" was born "+pgs+" years before "+nmL(p2,L);
    } else if(d.year){
      var gap = Math.abs(a.v-b.v); if(gap<1) return; if((a[L]+b[L]).length > 46) return; sc2 = Math.min(gap/40, 2.5);
      var e1 = a.v<b.v ? a : b, l1 = a.v<b.v ? b : a, gs = L==="bn" ? NF("bn-BD").format(gap) : gap;
      txt = L==="bn" ? nmL(e1,L)+" ঘটেছিল "+bnGen(nmL(l1,L))+" "+gs+" বছর আগে" : nmL(e1,L)+" came "+gs+" years before "+nmL(l1,L);
    } else {
      var big = a.v>b.v ? a : b, sm = a.v>b.v ? b : a, r = big.v/sm.v; if(r<1.3) return; sc2 = r; var X = fmtX(r, L);
      if(d.id==="area") txt = L==="bn" ? nmL(big,L)+" আয়তনে "+bnGen(nmL(sm,L))+" চেয়ে "+X+" গুণ বড়" : nmL(big,L)+" is "+X+"× bigger than "+nmL(sm,L);
      else if(d.id==="dens") txt = L==="bn" ? bnLoc(nmL(big,L))+" জনঘনত্ব "+bnGen(nmL(sm,L))+" চেয়ে "+X+" গুণ বেশি" : nmL(big,L)+" is "+X+"× more crowded than "+nmL(sm,L);
      else if(d.id==="park") txt = L==="bn" ? nmL(big,L)+" আয়তনে "+bnGen(nmL(sm,L))+" চেয়ে "+X+" গুণ বড়" : nmL(big,L)+" is "+X+"× bigger than "+nmL(sm,L);
      else if(d.id==="land") txt = L==="bn" ? nmL(big,L)+" দৈর্ঘ্যে "+bnGen(nmL(sm,L))+" চেয়ে "+X+" গুণ বেশি" : nmL(big,L)+" is "+X+"× longer than "+nmL(sm,L);
      else txt = L==="bn" ? bnLoc(nmL(big,L))+" "+bnGen(nmL(sm,L))+" চেয়ে "+X+" গুণ বেশি মানুষ থাকে" : nmL(big,L)+" has "+X+"× more people than "+nmL(sm,L);
    }
    if(sc2 > bestScore){ bestScore = sc2; best = txt; }
  });
  return best;
}
function drawFrame(x, W, H){
  x.fillStyle = "#FFF8EA"; x.fillRect(0,0,W,H);
  var g1 = x.createRadialGradient(W/2,H*0.42,0,W/2,H*0.42,760); g1.addColorStop(0,"rgba(255,255,255,.95)"); g1.addColorStop(1,"rgba(255,236,200,.0)"); x.fillStyle = g1; x.fillRect(0,0,W,H);
  var B = 46, cols = ["#E91E63","#FFC107","#00A86B","#1E63D6","#F42A41","#8E24AA"];
  // outer band
  x.fillStyle = "#0B5D4B"; x.fillRect(0,0,W,B); x.fillRect(0,H-B,W,B); x.fillRect(0,0,B,H); x.fillRect(W-B,0,B,H);
  // zig-zag teeth along the inner edge of the band
  function teeth(x0,y0,x1,y1,dir){ var len = Math.hypot(x1-x0,y1-y0), n = Math.floor(len/34), dx=(x1-x0)/n, dy=(y1-y0)/n;
    for(var i=0;i<n;i++){ x.beginPath(); var ax=x0+dx*i, ay=y0+dy*i, bx=ax+dx, by=ay+dy, mx=(ax+bx)/2+dir[0]*16, my=(ay+by)/2+dir[1]*16;
      x.moveTo(ax,ay); x.lineTo(mx,my); x.lineTo(bx,by); x.closePath(); x.fillStyle = cols[i%cols.length]; x.fill(); } }
  teeth(B,B,W-B,B,[0,1]); teeth(B,H-B,W-B,H-B,[0,-1]); teeth(B,B,B,H-B,[1,0]); teeth(W-B,B,W-B,H-B,[-1,0]);
  // dots in the band
  for(var i=0;i<W;i+=30){ dot(i+15,B/2); dot(i+15,H-B/2); } for(var j=0;j<H;j+=30){ dot(B/2,j+15); dot(W-B/2,j+15); }
  function dot(px,py){ x.beginPath(); x.arc(px,py,4.5,0,7); x.fillStyle = "#FFD54F"; x.fill(); }
  // gold inner line
  x.strokeStyle = "#E0A800"; x.lineWidth = 4; x.strokeRect(B+22,B+22,W-2*B-44,H-2*B-44);
  // corner flowers
  [[B+6,B+6],[W-B-6,B+6],[B+6,H-B-6],[W-B-6,H-B-6]].forEach(function(p,k){ flower(x,p[0],p[1],46,k%2?"#E91E63":"#F42A41","#FFC107"); });
  // small side flowers
  flower(x,W/2,B-4,26,"#8E24AA","#FFD54F"); flower(x,W/2,H-B+4,26,"#8E24AA","#FFD54F");
}
function flower(x,cx,cy,r,petal,center){
  for(var i=0;i<8;i++){ var a=i*Math.PI/4; x.beginPath(); x.ellipse(cx+Math.cos(a)*r*0.62, cy+Math.sin(a)*r*0.62, r*0.42, r*0.22, a, 0, 7); x.fillStyle = i%2?petal:"#FF8A65"; x.fill(); }
  x.beginPath(); x.arc(cx,cy,r*0.34,0,7); x.fillStyle = center; x.fill(); x.beginPath(); x.arc(cx,cy,r*0.14,0,7); x.fillStyle = "#0B5D4B"; x.fill();
}

/* Seasonal days (Bangladesh date) for the share picture */
var SEASONS = {
  "02-21":{stripe:["#111111","#E4002B","#FFFFFF","#111111","#E4002B","#FFFFFF"], en:"🌺 Remembering 21 February", bn:"🌺 অমর একুশে", events:["Language martyrs of 21 February","21 February becomes International Mother Language Day","Central Shaheed Minar is inaugurated"]},
  "03-26":{stripe:["#006A4E","#E4002B","#006A4E","#E4002B","#006A4E","#E4002B"], en:"🇧🇩 Happy Independence Day", bn:"🇧🇩 স্বাধীনতা দিবসের শুভেচ্ছা", events:["Liberation War and Victory Day"]},
  "04-14":{stripe:["#E4002B","#FFFFFF","#E4002B","#FFFFFF","#E4002B","#FFFFFF"], en:"🎉 Shubho Noboborsho", bn:"🎉 শুভ নববর্ষ", events:["Mangal Shobhajatra gets UNESCO recognition"]},
  "12-16":{stripe:["#006A4E","#E4002B","#006A4E","#E4002B","#006A4E","#E4002B"], en:"🇧🇩 Happy Victory Day", bn:"🇧🇩 বিজয় দিবসের শুভেচ্ছা", events:["Liberation War and Victory Day"]}
};
function season(){ var k = ls("bd.testSeason") || bdDate().slice(5); return SEASONS[k] || null; }
function curatedFact(it, dk, L){
  var key = it.en, f = it.fact ? it.fact : dk.year ? window.HISTORY_FACTS[key] : (it.d ? window.DISTRICT_FACTS[it.d[0]] : null);
  if(!f) return null; var s = L==="bn" ? f[1] : f[0]; if(!s || s.length > 125) return null;
  var about = (dk.year || it.fact) ? nmL(it,L)+(dk.year && it.v ? " · "+(L==="bn" ? NF("bn-BD",{useGrouping:false}).format(it.v) : it.v) : "") :
              it.d ? "📍 "+(L==="bn" ? it.d[1] : it.d[0]) : nmL(it,L);
  return {text:s, about:about};
}
/* Share picture: a surprising, verified "wow" fact. The same game always gets the same fact,
   and the last few shown on this device are skipped so sharers don't repeat themselves. */
var wowCache = {};
function wowLinked(f, hist){
  var l = f.link; if(!l) return false;
  return (hist||[]).some(function(h){
    if(!h) return false; if(l.k && h.d && l.k.indexOf(h.d.id) >= 0) return true;
    return [h.a, h.b].some(function(it){ if(!it) return false;
      var dn = it.d ? it.d[0] : it.en;
      if(l.d && l.d.indexOf(dn) >= 0) return true;
      return !!(l.e && l.e.some(function(w){ return (it.en||"").indexOf(w) >= 0; })); });
  });
}
function wowFact(L, seed, hist){
  var W = window.WOW_FACTS || []; if(!W.length) return null;
  var key = String(seed), i = wowCache[key];
  if(i === undefined){
    var seen = []; try{ seen = JSON.parse(ls("bd.wowseen")||"[]"); }catch(e){}
    var all = W.map(function(_,k){ return k; }), fresh = all.filter(function(k){ return seen.indexOf(k) < 0; });
    var linked = all.filter(function(k){ return wowLinked(W[k], hist); }), linkedFresh = linked.filter(function(k){ return seen.indexOf(k) < 0; });
    // prefer a fact linked to the questions just played; otherwise any surprising fact
    var r = typeof seed==="number" ? seed : Math.random();
    // a player who has saved a district sometimes (about 1 in 3) gets a fact about their own district,
    // but never one shown in their last 6 cards, so the same player keeps seeing different pictures
    var home = ls("bd.dist") || "", homeFresh = home ? all.filter(function(k){ var d = W[k].link && W[k].link.d; return d && d.indexOf(home) >= 0 && seen.indexOf(k) < 0; }) : [];
    var pool = (homeFresh.length && (r*7)%1 < 1/3) ? homeFresh : linkedFresh.length ? linkedFresh : fresh.length ? fresh : all; i = pool[Math.floor(r*pool.length) % pool.length]; wowCache[key] = i;
    seen.push(i); seen = seen.slice(-Math.min(6, W.length-1)); ls("bd.wowseen", JSON.stringify(seen));
  }
  var f = W[i], b = L==="bn" ? 1 : 0; return {text:f.t[b], about:f.h[b], kind:"dyk"};
}
function pickFact(hist, L, seed){
  var wf = wowFact(L, seed, hist); if(wf) return wf;
  var ss = season();
  if(ss){ for(var i=0;i<ss.events.length;i++){ var hf = window.HISTORY_FACTS[ss.events[i]]; if(hf){ var t2 = L==="bn" ? hf[1] : hf[0]; if(t2 && t2.length<=140) var hit = null; DECKS.forEach(function(dd){ if(dd.year) dd.items.forEach(function(it){ if(it.en===ss.events[i]) hit = it; }); }); return {text:t2, kind:"dyk", about: hit ? nmL(hit,L)+" · "+(L==="bn" ? NF("bn-BD",{useGrouping:false}).format(hit.v) : hit.v) : null}; } } }
  var comp = bestFact(hist, L), cur = [];
  (hist||[]).forEach(function(h){ if(h && h.b && h.d){ var c1 = curatedFact(h.b, h.d, L); if(c1 && !cur.some(function(c){ return c.text===c1.text; })) cur.push(c1); } });
  var r = typeof seed==="number" ? seed : Math.random();
  if(cur.length && (!comp || r < 0.5)){ var cc = cur[Math.floor(r*2*cur.length) % cur.length]; return {text:cc.text, about:cc.about, kind:"dyk"}; }
  return comp ? {text:comp, kind:"til"} : null;
}
function makeCard(sc, ti, dn, hist, daily, extra){
  /* Minimal share picture: one hero (the surprising fact), one line about the score, one ask. */
  extra = extra || {};
  var W = 1080, H = 1350, c = document.createElement("canvas"); c.width = W; c.height = H;
  var x = c.getContext("2d"), bn = lang==="bn", L = lang;
  var body = bn ? '"Hind Siliguri","Manrope",sans-serif' : '"Manrope","Hind Siliguri",sans-serif';
  var brand = bn ? '"Baloo Da 2","Hind Siliguri",sans-serif' : '"Baloo 2","Manrope",sans-serif';
  var ready = (document.fonts && document.fonts.load) ? Promise.all([
    document.fonts.load('800 62px '+brand), document.fonts.load('700 26px '+brand), document.fonts.load('800 60px '+body), document.fonts.load('700 40px '+body)
  ]).catch(function(){}) : Promise.resolve();
  return ready.then(function(){
    // calm background + one thin rickshaw-colour stripe at the top
    x.fillStyle = "#FBF7EE"; x.fillRect(0,0,W,H);
    var ssn = season(), cols = ssn ? ssn.stripe : ["#006A4E","#E4002B","#FFC107","#E91E63","#1E63D6","#00A86B"], sw = W/cols.length;
    cols.forEach(function(cl,i){ x.fillStyle = cl; x.fillRect(i*sw, 0, sw+1, 14); });
    x.textBaseline = "alphabetic";
    // brand, small, top left
    var lx = 90, ly = 86;
    rr(x,lx,ly,72,72,21); var mg = x.createLinearGradient(0,ly,0,ly+72); mg.addColorStop(0,"#0A8A63"); mg.addColorStop(1,"#005C43"); x.fillStyle = mg; x.fill();
    x.beginPath(); x.arc(lx+32,ly+36,20,0,7); x.fillStyle = "#E4002B"; x.fill();
    x.fillStyle = "#fff"; x.beginPath(); x.moveTo(lx+32,ly+20); x.lineTo(lx+41,ly+31); x.lineTo(lx+23,ly+31); x.fill();
    x.globalAlpha = .75; x.beginPath(); x.moveTo(lx+32,ly+52); x.lineTo(lx+41,ly+41); x.lineTo(lx+23,ly+41); x.fill(); x.globalAlpha = 1;
    x.textAlign = "left"; x.font = '800 48px '+brand; var a1 = bn ? "দেশ" : "desh", a2 = bn ? "চেনা" : "chena";
    x.fillStyle = "#006A4E"; x.fillText(a1, lx+90, ly+50); x.fillStyle = "#13261F"; x.fillText(a2, lx+90+x.measureText(a1).width, ly+50);
    if(daily){ x.textAlign = "right"; x.font = '800 28px '+body; x.fillStyle = "#9AA39E"; var dd = new Date(Date.now()+6*3600e3), MO = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"], MOB = ["জানুয়ারি","ফেব্রুয়ারি","মার্চ","এপ্রিল","মে","জুন","জুলাই","আগস্ট","সেপ্টেম্বর","অক্টোবর","নভেম্বর","ডিসেম্বর"];
      x.fillText(bn ? num(dd.getUTCDate())+" "+MOB[dd.getUTCMonth()] : dd.getUTCDate()+" "+MO[dd.getUTCMonth()], W-90, ly+48); }
    // milestone or seasonal badge
    if(!daily && ssn && extra.badge){ x.textAlign = "right"; x.font = '800 26px '+body; x.fillStyle = "#005C43"; x.fillText(bn ? ssn.bn : ssn.en, W-90, ly+48); }
    var badge = extra.badge || (ssn ? (bn ? ssn.bn : ssn.en) : null);
    if(badge){ x.textAlign = "center"; x.font = '800 32px '+body; var bw = x.measureText(badge).width + 64;
      rr(x, (W-bw)/2, 222, bw, 64, 32); x.fillStyle = extra.badge ? "#FFF1C2" : "#E8F3EE"; x.fill(); x.lineWidth = 3; x.strokeStyle = extra.badge ? "#E9B500" : "#006A4E"; x.stroke();
      x.fillStyle = extra.badge ? "#7A4B00" : "#005C43"; x.fillText(badge, W/2, 265); }
    x.textAlign = "center";
    // HERO: the surprising fact (or the title if there is no fact)
    var fo = extra.fact ? (typeof extra.fact==="string" ? {text:extra.fact, kind:"til"} : extra.fact) : pickFact(hist, L), fact = fo && fo.text;
    if(fact){
      x.font = '800 34px '+body; x.fillStyle = "#E4002B";
      x.fillText(fo.kind==="dyk" ? t("factLabelDyk") : t("factLabel"), W/2, 380);
      var ab = fo.about ? 70 : 0;
      if(fo.about){ x.font = '800 38px '+body; x.fillStyle = "#006A4E"; fitText(x, fo.about, W/2, 450, W-200); }
      x.font = '800 74px '+brand; x.fillStyle = "#13261F";
      var n = wrapCount(x, fact, W-200), lh = 88;
      if(n>=4){ x.font = '800 60px '+brand; lh = 74; n = wrapCount(x, fact, W-200); }
      if(n>=5){ x.font = '800 52px '+brand; lh = 64; n = wrapCount(x, fact, W-200); }
      var top = 640 + ab/2 - (n-1)*lh/2 + 22;
      wrap(x, fact, W/2, Math.max(470 + ab, top), W-200, lh);
    } else {
      x.font = '120px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
      x.fillText(daily ? "🎯" : ti[0], W/2, 520);
      x.font = '800 88px '+brand; x.fillStyle = "#13261F";
      fitText(x, daily ? num(sc)+"/"+num(10) : ti[1], W/2, 660, W-200);
    }
    // divider
    x.fillStyle = "#E3D9C6"; x.fillRect(W/2-60, 870, 120, 4);
    // one line about me
    var me;
    if(daily) me = bn ? "আমি পেয়েছি "+num(sc)+"/"+num(10)+(daily.streak>1 ? " · 🔥"+num(daily.streak)+" দিন" : "") : "I got "+sc+"/10"+(daily.streak>1 ? " · 🔥 "+daily.streak+"-day streak" : "");
    else me = bn ? ti[0]+" আমি "+ti[1]+" · "+num(sc)+" পয়েন্ট" : ti[0]+" I'm a "+ti[1]+" · "+sc+(sc===1?" point":" points");
    if(extra.pct) me += bn ? " · সেরা "+num(100-extra.pct)+"%-এ" : " · top "+(100-extra.pct)+"%";
    x.font = '700 40px '+body; x.fillStyle = "#4C5A51"; fitText(x, me, W/2, 950, W-180);
    // answer squares (small, quiet)
    var hs = (hist||[]).slice(-12), m = hs.length, s2 = 30, g2 = 8, total = m*s2 + Math.max(0,m-1)*g2, sx = (W-total)/2;
    hs.forEach(function(h,i){ rr(x, sx+i*(s2+g2), 995, s2, s2, 8); x.fillStyle = h.ok ? "#1f9d55" : "#F42A41"; x.fill(); });
    // the ask
    x.font = '800 56px '+brand; x.fillStyle = "#006A4E";
    var dz = t("dares"), dare = extra.dare || dz[Math.floor(Math.random()*dz.length)];
    if(dare.indexOf("🇧🇩") >= 0){
      var plain = dare.replace(/\s*🇧🇩/g, ""), fw = 66, fh = 40, gap = 16;
      while(x.measureText(plain).width + gap + fw > W-180){ var sz = parseInt(x.font.match(/(\d+)px/)[1],10)-2; x.font = x.font.replace(/\d+px/, sz+"px"); }
      var tw = x.measureText(plain).width, x0 = W/2 - (tw+gap+fw)/2;
      x.textAlign = "left"; x.fillText(plain, x0, 1150); x.textAlign = "center";
      var fx = x0 + tw + gap, fy = 1150 - fh + 4;
      rr(x, fx, fy, fw, fh, 6); x.fillStyle = "#006A4E"; x.fill();
      x.beginPath(); x.arc(fx + fw*0.45, fy + fh/2, fh*0.3, 0, Math.PI*2); x.fillStyle = "#F42A41"; x.fill();
    } else fitText(x, dare, W/2, 1150, W-180);
    x.font = '700 30px '+body; x.fillStyle = "#9AA39E"; x.fillText(location.host || "deshchena.netlify.app", W/2, 1245);
    return new Promise(function(res, rej){ c.toBlob(function(bl){ bl ? res(bl) : rej(); }, "image/png"); });
  });
}
function shareExtras(){
  var ex = {pct: (typeof beatPct==="number" && beatPct>0) ? beatPct : null, distRank: null, badge: null};
  var d = ls("bd.dist"); if(!board.on || !d || !ls("bd.locked")) return Promise.resolve(ex);
  return rpc("district_scores", {since: todayISO()}).then(function(rows){ (rows||[]).forEach(function(r,i){ if(r.district===d) ex.distRank = i+1; }); return ex; }).catch(function(){ return ex; });
}
function rr(x, X, Y, w, h, r){ x.beginPath(); x.moveTo(X+r,Y); x.arcTo(X+w,Y,X+w,Y+h,r); x.arcTo(X+w,Y+h,X,Y+h,r); x.arcTo(X,Y+h,X,Y,r); x.arcTo(X,Y,X+w,Y,r); x.closePath(); }
function fitText2(x, s, X, Y, max){ var f = x.font, size = parseInt(f.match(/(\d+)px/)[1],10); while(x.measureText(s).width > max && size > 60){ size -= 6; x.font = f.replace(/\d+px/, size+"px"); } x.fillText(s, X, Y); }
function fitText(x, s, X, Y, max){ var f = x.font, size = parseInt(f.match(/(\d+)px/)[1],10); while(x.measureText(s).width > max && size > 30){ size -= 2; x.font = f.replace(/\d+px/, size+"px"); } x.fillText(s, X, Y); }
function wrapCount(x, s, max){ var w = s.split(" "), line = "", n = 1; w.forEach(function(word){ var test = line ? line+" "+word : word; if(x.measureText(test).width > max && line){ n++; line = word; } else line = test; }); return n; }
function wrap(x, s, X, Y, max, lh){ var w = s.split(" "), line = "", yy = Y; w.forEach(function(word){ var test = line ? line+" "+word : word; if(x.measureText(test).width > max && line){ x.fillText(line, X, yy); line = word; yy += lh; } else line = test; }); if(line) x.fillText(line, X, yy); }
function siteURL(){ return (location.origin && location.origin!=="null") ? location.origin+location.pathname : location.href.split("#")[0]; }
function shareText(txt, url){
  url = url || siteURL();
  if(navigator.share){ navigator.share({title:"Deshchena", text:txt, url:url}).catch(function(){}); return; }
  var full = txt+" "+url;
  (navigator.clipboard ? navigator.clipboard.writeText(full) : Promise.reject()).then(function(){ toast(t("copied")); }, function(){ window.prompt("", full); });
}
function toast(m){ var el = $("toast"); if(!el) return; el.textContent = m; el.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(function(){ el.classList.remove("show"); }, 2600); }

function isNewPlayer(){ return !(+ls("bd.best")>0) && !ls("bd.played") && passCountD()===0 && !streakInfo().n; }
function dailyBlock(){
  var done = dailySaved(), s = streakInfo(), title, sub;
  if(done){ title = '✅ '+t("dDoneT")(done.s); sub = (s.n>1 ? '🔥 '+t("dStreakN")(s.n)+' · ' : '')+t("dDoneS"); }
  else { title = t("dTitle"); sub = s.n>0 ? '🔥 '+(s.last===bdDate(-1) && new Date(Date.now()+6*3600e3).getUTCHours()>=18 ? t("dRisk")(s.n) : t("dStreak")(s.n)) : t("dSame"); }
  // a small calendar badge with today's real date (Bangladesh time). The 📅 emoji shows a fixed "JUL 17" on iPhones.
  var cal = "";
  if(!done){ var dd = bdDate().split("-"), mi = +dd[1]-1, day = +dd[2];
    var MEN = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"], MBN = ["জানু","ফেব্রু","মার্চ","এপ্রি","মে","জুন","জুলা","আগ","সেপ্টে","অক্টো","নভে","ডিসে"];
    cal = '<span class="dcal" aria-hidden="true"><i>'+(lang==="bn"?MBN[mi]:MEN[mi])+'</i><b>'+num(day)+'</b></span>'; }
  return '<button class="dailycard'+(done?' done':'')+'" id="dailybtn" type="button"><span class="dct">'+cal+esc(title)+'</span><span class="dcs">'+esc(sub)+'</span><span class="dca" aria-hidden="true">›</span></button>';
}
var dVs = null;
function dVsHTML(sc){
  dVs = null; if(!dLink || dLink.s===null) return "";
  var nm = dFriendName(), fs = dLink.s;
  if(!dSameDay()){ dVs = {nudge: sc>=6 ? t("dChalHi")(sc) : t("dChalLo"), btn: t("btnOld")(nm), msg: ""}; return ""; }
  var line, cls;
  if(sc>fs){ line = t("vsWin")(nm, sc, fs); cls = "win"; dVs = {nudge:"", btn:t("btnWin")(nm), msg:t("msgWin")(sc, fs)}; }
  else if(sc===fs){ line = t("vsTie")(nm, sc); cls = "tie"; dVs = {nudge:"", btn:t("btnTie")(nm), msg:t("msgTie")(sc)}; }
  else { line = t("vsLose")(nm, sc, fs); cls = "lose"; dVs = {nudge:"", btn:t("btnLose")(nm), msg:t("msgLose")(sc, fs)}; }
  return '<p class="dvs '+cls+'">'+esc(line)+'</p>';
}
function dailyStats(){
  var days = [], s = streakInfo();
  try{ for(var i=0;i<localStorage.length;i++){ var k = localStorage.key(i); if(/^bd\.daily\.\d{4}-\d{2}-\d{2}$/.test(k)){ var v = JSON.parse(localStorage.getItem(k)); if(v && typeof v.s==="number") days.push({d:k.slice(9), s:v.s}); } } }catch(e){}
  var tot = days.reduce(function(a,b){ return a+b.s; },0);
  return {played: days.length, avg: days.length ? tot/days.length : 0, perfect: days.filter(function(x){ return x.s===10; }).length, best: Math.max(s.best||0, s.n||0), fz: s.fz||0, days: days};
}
function dSpecial(s){
  if(s.last!==bdDate()) return "";
  var mile = STREAK_MILES.indexOf(s.n)>=0, used = s.usedFz===bdDate(), earned = s.earned===bdDate();
  if(mile && earned) return t("spMileShield")(s.n);
  if(mile) return t("spMile")(s.n);
  if(used) return t("spUsed")(s.n);
  if(earned) return t("spEarned")(s.n);
  return "";
}
function statsHTML(){
  var st = dailyStats(); if(!st.played) return "";
  var today = bdDate(), y = +today.slice(0,4), mo = +today.slice(5,7), dim = new Date(Date.UTC(y, mo, 0)).getUTCDate(), first = new Date(Date.UTC(y, mo-1, 1)).getUTCDay();
  var playedSet = {}; st.days.forEach(function(x){ playedSet[x.d] = x.s; });
  var cells = ""; for(var i=0;i<first;i++) cells += '<span class="dc dc-e"></span>';
  for(var d=1; d<=dim; d++){ var key = today.slice(0,8)+(d<10?"0":"")+d, sc = playedSet[key];
    cells += '<span class="dc dc-'+(sc!==undefined ? (sc===10?'p':'y') : (key>today?'f':'n'))+(key===today?' dc-t':'')+'"></span>'; }
  var avg = Math.round(st.avg*10)/10, nf = function(v){ return num(v); };
  return '<details class="dstats"><summary>📊 '+esc(t("statsSum")(st.played, avg, st.best))+' <span class="more">'+esc(t("seeMore"))+'</span></summary><div class="dsn">'+
    '<div><b>'+nf(st.played)+'</b><span>'+esc(t("stPlayed"))+'</span></div>'+
    '<div><b>'+(lang==="bn" ? NF("bn-BD",{maximumFractionDigits:1}).format(avg) : avg)+'</b><span>'+esc(t("stAvg"))+'</span></div>'+
    '<div><b>'+nf(st.perfect)+'</b><span>'+esc(t("stPerfect"))+'</span></div>'+
    '<div><b>'+nf(st.best)+'</b><span>'+esc(t("stBest"))+'</span></div></div>'+
    '<p class="dmonth">'+esc(t("stMonth"))+'</p><div class="dmcal">'+cells+'</div>'+
    '<p class="dkey"><span class="dc dc-y"></span>'+esc(t("keyPlayed"))+' <span class="dc dc-p"></span>'+esc(t("keyPerfect"))+'</p>'+
    '<p class="dfz">'+esc(t("fzHave")(st.fz))+'</p></details>';
}
function dailyOver(reopen){
  document.body.classList.add("endview");
  mode = "daily";   // also when reopened from the home card, so the passport's Back returns here
  if(!reopen) dropGuard();
  document.body.classList.remove("playing");
  stopTimer(); phase = "over"; $("status").hidden = true; document.querySelector(".foot").hidden = false;
  var saved = dailySaved(), sc, grid, hist;
  if(reopen && saved){ sc = saved.s; grid = saved.g; hist = grid.split("").length ? Array.from(grid).map(function(c){ return {ok:c==="🟩"}; }) : []; }
  else { sc = score; hist = history; grid = history.map(function(h){ return h.ok?"🟩":"🟥"; }).join(""); saved = saved || {s:sc, g:grid}; if(!dailySaved()){ var sd = Math.random(); saveDaily(sc, grid, {en:pickFact(history,"en",sd), bn:pickFact(history,"bn",sd)}); } }
  var s = streakInfo(), nx = untilNext(), n = dailyNo();
  if(!reopen && (sc>=8 || (s.last===bdDate() && STREAK_MILES.indexOf(s.n)>=0))){ confetti(); }
  $("main").innerHTML = '<section class="over dover"><p>'+esc(t("dailyTitle")(n))+'</p><h2>'+num(sc)+'<small>/'+num(10)+'</small></h2>'+
    '<div class="dgrid" aria-hidden="true">'+Array.from(grid).map(function(c){ return '<i class="'+(c==="🟩"?'g':'r')+'"></i>'; }).join("")+'</div>'+
    '<p class="dstreak'+(dSpecial(s) ? ' special' : '')+'">'+esc(dSpecial(s) || (s.n>0 ? t("streakLine")(s.n, s.best||s.n) : t("streakNew")))+'</p>'+
    '<p class="dnext">⏳ '+esc(t("nextIn")(nx[0], nx[1]))+'</p>'+nextStepHTML("daily")+
    dVsHTML(sc)+
    shareBlockHTML(dVs ? dVs.nudge : sc>=6 ? t("dChalHi")(sc) : t("dChalLo"), "", dVs ? dVs.btn : t("chalFriends"))+
    statsHTML()+
    (contestPhase()==="on" ? '<p class="cdaily">'+esc(t("cDaily"))+'</p>' : '')+
    '<div class="drow2"><button class="btn alt" id="again" type="button">'+PLAYICON+'<span>'+esc(t("endless"))+'</span></button>'+
    '<button class="btn alt" id="openpass" type="button">🛂 '+esc(t("passBtn"))+((!reopen && gameNewStamps>0) ? ' <b class="pnew">+'+num(gameNewStamps)+'</b>' : '')+'</button></div>'+
    (reopen ? '' : recapHTML())+'</section>';
  $("again").addEventListener("click", function(){ start(); });
  $("openpass").addEventListener("click", showPassport);
  setupRecap();
  var sv = dailySaved(), fx = sv && sv.f ? sv.f[lang] : null;
  var dBadge = (s.last===bdDate() && STREAK_MILES.indexOf(s.n)>=0) ? t("badgeMile")(s.n) : sc===10 ? t("badgePerfect") : (s.n>=3 ? t("badgeStreak")(s.n) : null);
  wireShare(makeCard(sc, null, "", hist, {n:n, streak:s.n}, {fact: fx, badge: dBadge, dare: t("dDare")(sc)}), dVs && dVs.msg ? (lang==="bn" ? "দেশচেনা ডেইলি চ্যালেঞ্জ 🇧🇩 "+num(sc)+"/১০" : "Deshchena Daily Challenge 🇧🇩 "+sc+"/10")+"\n"+grid+"\n"+dVs.msg+" 👉" : t("dailyMsg")(n, sc, grid, s.n), dShareURL(sc));
  window.scrollTo({top:0});
}
function shareBlob(blob, txt, url){
  url = url || siteURL(); var file = new File([blob], "deshchena.png", {type:"image/png"});
  if(navigator.canShare && navigator.canShare({files:[file]})){ navigator.share({files:[file], text:txt+" "+url}).catch(function(){}); return; }
  var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "deshchena.png"; document.body.appendChild(a); a.click(); a.remove();
  (navigator.clipboard ? navigator.clipboard.writeText(txt+" "+url) : Promise.reject()).then(function(){ toast(t("imgSaved")); }, function(){ toast(t("imgSaved")); });
}

/* Daily reminder: a repeating 8 PM (Bangladesh time) calendar event. No server, no personal data.
   iPhone/iPad: opens a .ics file (Add to Calendar). Others: opens Google Calendar with the event filled in. */
function remindURL(){
  var bn = lang==="bn", ios = /iP(hone|od|ad)/.test(navigator.userAgent) || (navigator.platform==="MacIntel" && navigator.maxTouchPoints>1);
  if(ios) return "/remind-"+(bn?"bn":"en")+".ics";
  var d = bdDate(1).replace(/-/g,""), u = "https://deshchena.com/?src=remind";
  var ti = bn ? "দেশচেনা: আজকের চ্যালেঞ্জ 🇧🇩" : "Deshchena: today's challenge 🇧🇩";
  var de = (bn ? "আজকের ১০টি প্রশ্ন রেডি! স্ট্রিক ধরে রাখুন 🔥" : "Today's 10 questions are ready! Keep your streak going 🔥")+"\n"+u;
  return "https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent(ti)+"&details="+encodeURIComponent(de)+
    "&dates="+d+"T200000/"+d+"T201000&ctz=Asia/Dhaka&recur="+encodeURIComponent("RRULE:FREQ=DAILY");
}
/* "Stay in touch" card on both result screens: follow the Page for the daily question + a daily reminder.
   The reminder uses push notifications (OneSignal) where the phone supports them and the owner has set ONESIGNAL_APP_ID
   in config.js; otherwise it adds a repeating 8 PM event to the phone's calendar. */
var PUSH = {ok:false, on:false};
(function(){ var id = CFG.ONESIGNAL_APP_ID; if(!id) return;
  window.OneSignalDeferred = window.OneSignalDeferred || [];
  var sc = document.createElement("script"); sc.src = "https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js"; sc.defer = true; document.head.appendChild(sc);
  window.OneSignalDeferred.push(function(OS){
    return OS.init({appId:id, safari_web_id:CFG.ONESIGNAL_SAFARI_ID||undefined, serviceWorkerPath:"OneSignalSDKWorker.js", notifyButton:{enable:false}, promptOptions:{slidedown:{prompts:[]}}}).then(function(){
      PUSH.os = OS; PUSH.ok = OS.Notifications.isPushSupported() && OS.Notifications.permissionNative!=="denied";
      PUSH.on = OS.Notifications.permission===true && OS.User.PushSubscription.optedIn===true;
      if(PUSH.on) ls("bd.remind","1");
      try{ OS.User.addTag("lang", lang); }catch(e){}
      document.querySelectorAll(".keep").forEach(function(k){ k.outerHTML = nextStepHTML(); });
    });
  });
})();
function remindLabel(){ var bn = lang==="bn";
  if(ls("bd.remind")) return '<p class="kdone">'+esc(bn ? "🔔 রোজ রাত ৮টায় রিমাইন্ডার চালু" : "🔔 Daily 8 PM reminder is on")+'</p>';
  var push = PUSH.ok;
  return '<a class="kbtn kremind" id="remindbtn" href="'+esc(remindURL())+'" target="_blank" rel="noopener">'+esc(bn ? "🔔 রোজ রাত ৮টায় মনে করিয়ে দিন" : "🔔 Remind me daily at 8 PM")+'</a>'+
    '<small>'+esc(push ? (bn ? "ফোনে নোটিফিকেশন আসবে" : "You'll get a notification on this phone") : (bn ? "আপনার ফোনের ক্যালেন্ডারে যোগ হবে" : "Adds a reminder to your phone's calendar"))+'</small>';
}
function keepHTML(force){
  var bn = lang==="bn", fbDone = !!ls("bd.fbfollow");
  if(fbDone && ls("bd.remind") && !force) return '<div class="keep slim">'+remindLabel()+'</div>';
  return '<div class="keep"><p class="khead">'+esc(bn ? "কাল আবার খেলতে চান?" : "Want to play again tomorrow?")+'</p>'+
    (fbDone ? '' : '<a class="kbtn kfb" id="followbtn" href="'+FBPAGE+'?src=follow" target="_blank" rel="noopener">'+SVGFB+'<span>'+esc(bn ? "রোজ একটি প্রশ্ন পেতে পেজ ফলো করুন" : "Follow us for a daily question")+'</span></a>')+
    remindLabel()+'</div>';
}
function remindHTML(){ return keepHTML(); }
/* One "next step" at a time on result screens, in the order that builds a daily habit:
   Daily Challenge -> (winners post in winners week) -> follow the Page -> daily reminder -> nothing. */
var stepCtx = "play";
function remindHead(){ var bn = lang==="bn", n = 0; try{ var st = streakInfo(); n = st.last===bdDate() ? st.n : 0; }catch(e){}
  if(n>=1) return '<p class="khead">'+esc(bn ? "🔥 "+num(n)+" দিনের স্ট্রিক! কাল ভুলে যাবেন না" : "🔥 "+n+"-day streak! Don't lose it tomorrow")+'</p>';
  return '<p class="khead">'+esc(bn ? "কাল আবার খেলতে চান?" : "Want to play again tomorrow?")+'</p>'; }
function nextStepHTML(ctx){
  stepCtx = ctx || stepCtx; var bn = lang==="bn", head = '<p class="khead">'+esc(bn ? "কাল আবার খেলতে চান?" : "Want to play again tomorrow?")+'</p>';
  if(yearOn() && !ls("bd.yrshared") && yearHas())
    return '<div class="keep step"><button type="button" class="kbtn yrgo">🎁 '+esc(bn ? "আপনার "+String(YR).replace(/\d/g,function(d){return "০১২৩৪৫৬৭৮৯"[d];})+" কার্ড দেখুন ও শেয়ার করুন" : "See and share your "+YR+" card")+'</button></div>';
  if(stepCtx!=="daily" && !dailySaved())
    return '<div class="keep step"><button type="button" class="kbtn kdaily" id="trydaily">'+esc(t("tryDaily"))+'</button></div>';
  // on the Daily result the streak line is already right above, so the card shows just the button there
  if(!ls("bd.remind")) return '<div class="keep">'+(stepCtx==="daily" ? '' : remindHead())+remindLabel()+'</div>';
  if(winnersOn() && ls("bd.winseen")!==winWeekKey())
    return '<div class="keep step"><a class="kbtn kwin winlink" href="'+winHref()+'" target="_blank" rel="noopener">'+esc(t("winBtn"))+'</a></div>';
  if(!ls("bd.fbfollow"))
    return '<div class="keep">'+head+'<a class="kbtn kfb" id="followbtn" href="'+FBPAGE+'?src=follow" target="_blank" rel="noopener">'+SVGFB+'<span>'+esc(bn ? "রোজ একটি প্রশ্ন পেতে পেজ ফলো করুন" : "Follow us for a daily question")+'</span></a></div>';
  return "";
}
function refreshStep(){ setTimeout(function(){ document.querySelectorAll(".keep").forEach(function(k){ k.outerHTML = nextStepHTML(); }); }, 900); }
document.addEventListener("click", function(e){ var x = e.target.closest && e.target.closest("#trydaily"); if(x) start("daily"); });
document.addEventListener("click", function(e){ if(e.target.closest && e.target.closest(".keep .winlink, .keep #followbtn")) refreshStep(); });
document.addEventListener("click", function(e){
  var f = e.target.closest && e.target.closest("#followbtn");
  if(f){ ls("bd.fbfollow","1"); try{ px("trackCustom","FollowTap",{}); }catch(x){} return; }
  var a = e.target.closest && e.target.closest("#remindbtn"); if(!a) return;
  if(PUSH.ok && PUSH.os){ e.preventDefault();
    PUSH.os.Notifications.requestPermission().then(function(){
      var on = PUSH.os.Notifications.permission===true;
      if(on){ ls("bd.remind","1"); try{ PUSH.os.User.addTag("remind","1"); px("trackCustom","ReminderAdd",{lang:lang,how:"push"}); }catch(x){} }
      else { PUSH.ok = false; }   // blocked or dismissed: offer the calendar instead
      document.querySelectorAll(".keep").forEach(function(k){ k.outerHTML = nextStepHTML(); });
    });
    return; }
  ls("bd.remind","1"); try{ px("trackCustom","ReminderAdd",{lang:lang,how:"calendar"}); }catch(x){}
  setTimeout(function(){ document.querySelectorAll(".keep").forEach(function(k){ k.outerHTML = nextStepHTML(); }); }, 800);
});
(function(){ if(/[?&]src=remind\b/.test(location.search)) setTimeout(function(){ try{ px("trackCustom","ReminderOpen",{}); }catch(x){} }, 1500); })();
function shareBlockHTML(nudge, note, btnLabel){
  var up = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 8l5-5 5 5M5 14v5h14v-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  return '<div class="shareblock">'+(nudge ? '<p class="nudge">'+esc(nudge)+'</p>' : '')+
    '<div class="sprev" id="sprev" aria-hidden="true"><span class="sload"></span></div>'+
    '<button class="btn sharebtn big" id="share" type="button">'+up+esc(btnLabel||t("shareBtn"))+'</button>'+
    (note ? '<p class="chalnote">'+esc(note)+'</p>' : '')+
    '<p class="toast" id="toast" role="status"></p></div>';
}
function wireShare(cardP, txt, url){
  if(!$("share")) return;
  url = url || siteURL();
  cardP.then(function(blob){ var el = $("sprev"); if(el){ el.innerHTML = '<img alt="" src="'+URL.createObjectURL(blob)+'">'; el.classList.add("ready"); } }).catch(function(){ var el = $("sprev"); if(el) el.remove(); });
  $("share").addEventListener("click", function(){
    var btn = this; btn.disabled = true;
    cardP.then(function(blob){ btn.disabled = false; shareBlob(blob, txt, url); }, function(){ btn.disabled = false; shareText(txt, url); });
  });
}
var TITLE_AT = [0,3,7,12,18,25,40,60,100];
function titleIdx(s){ var i=0; while(i+1<TITLE_AT.length && s>=TITLE_AT[i+1]) i++; return i; }
/* ---------- One-tap district (no name needed) + where the player came from (?src=...) ---------- */
(function(){ try{ var m = /[?&]src=([a-z0-9_-]{1,30})/i.exec(location.search); if(m && !ls("bd.src")) ls("bd.src", m[1].toLowerCase()); }catch(e){} })();
function syncProfile(){
  if(!board.on || !playerId) return;
  var d = ls("bd.dist") || null, s = ls("bd.src") || null, key = (d||"")+"|"+(s||"");
  if((!d && !s) || ls("bd.profsent")===key) return;
  rpc("set_profile", {pid:playerId, d:d, s:s}).then(function(){ ls("bd.profsent", key); }).catch(function(){});
}
function askDistHTML(){
  if(ls("bd.dist") || !board.on) return "";
  var sk = +(ls("bd.distskip")||-99); if(gameNo < sk+5) return "";
  return '<div class="askdist" id="askdist"><p class="adq">'+esc(lang==="bn"?"📍 আপনি কোন জেলার?":"📍 Which district are you from?")+'</p>'+
    '<p class="adh">'+esc(lang==="bn"?"আপনার জেলাকে দেশচেনা ম্যাপে তুলুন। নাম লাগবে না।":"Put your district on the Deshchena map. No name needed.")+'</p>'+
    '<div class="adrow"><select id="adsel" aria-label="'+esc(t("pickDist"))+'"><option value="">'+esc(t("pickDist"))+'</option>'+
    ALL.slice().sort(function(a,b){ return (lang==="bn"?a[1]:a[0]).localeCompare(lang==="bn"?b[1]:b[0], lang==="bn"?"bn":"en"); })
      .map(function(d){ return '<option value="'+esc(d[0])+'">'+esc(lang==="bn"?d[1]:d[0])+'</option>'; }).join("")+
    '</select><button class="btn" type="button" id="adok">'+esc(lang==="bn"?"যোগ করুন":"Add")+'</button></div>'+
    '<button type="button" class="adskip" id="adskip">'+esc(lang==="bn"?"এখন না":"Not now")+'</button></div>';
}
function wireAskDist(){
  var box = $("askdist"); if(!box) return;
  // if the leaderboard form (which already asks for the district) appears, don't show two district boxes
  [300, 1200, 3000].forEach(function(ms){ setTimeout(function(){ var bx = $("askdist"); if(bx && $("post") && !ls("bd.dist") && bx.querySelector("select")) bx.remove(); }, ms); });
  $("adok").addEventListener("click", function(){
    var v = $("adsel").value; if(!v){ $("adsel").focus(); return; }
    ls("bd.dist", v); syncProfile();
    var ds = $("dist"); if(ds) ds.value = v;
    box.innerHTML = '<p class="adq">'+esc(lang==="bn" ? "✓ "+distName(v)+" এখন ম্যাপে! 🇧🇩" : "✓ "+distName(v)+" is on the map! 🇧🇩")+'</p>';
  });
  $("adskip").addEventListener("click", function(){ ls("bd.distskip", String(gameNo)); box.remove(); });
}
function px(){ try{ if(typeof fbq==="function") fbq.apply(null, arguments); }catch(e){} }
function gameOver(){
  px("trackCustom","GameEnd",{mode:String(mode||"play"),score:score});
  document.body.classList.add("endview");
  if(contestPhase()==="on" && score>0 && mode!=="daily") ls("bd.cplay","1");
  dropGuard();
  document.body.classList.remove("playing");
  phase = "over";
  var TT = t("titles"), ti = titleIdx(score), cur = TT[ti], nxt = TITLE_AT[ti+1];
  var rank = '<span class="tpill"><span class="temo" aria-hidden="true">'+cur[0]+'</span><span class="tname">'+esc(cur[1])+'</span></span><span class="tjoke">'+esc(cur[2])+'</span>'+
    (nxt!==undefined ? (score>0 && nxt-score<=3 ? '<span class="tnext soclose">'+esc(t("soClose")(nxt-score, TT[ti+1][0]+" "+TT[ti+1][1]))+'</span>' : '<span class="tnext">'+esc(t("toNext")(nxt-score, TT[ti+1][0]+" "+TT[ti+1][1]))+'</span>') : '')+'<span class="tbeat" id="tbeat" hidden></span>'+
    (score>0 && score>startBest ? '<span class="tbest">'+t("newBest")+'</span>' : '');
  var newBest = score>0 && score>startBest, canPost = board.on && score>0 && !posted;
  var myDist = ls("bd.dist") || "";
  if(passHintGame===null){ passHintGame = !ls("bd.passhint"); if(passHintGame) ls("bd.passhint","1"); }
  if(recInfo===null) recInfo = (mode!=="daily" && allBest!==null && allBest>0 && score>allBest) ? {old:allBest} : false;
  var recHTML = recInfo ? '<div class="recordban"><p>'+esc(t("recordBan")(recInfo.old))+(canPost && !ls("bd.locked") ? ' '+esc(t("recordClaim")) : '')+'</p><button class="btn recbtn" id="recshare" type="button">'+esc(t("recordShare"))+'</button></div>' : '';
  var distBtn = (myDist && score>0) ? '<button class="btn distchal" id="distchal" type="button">'+esc(t("chalDistBtn")(distName(myDist)))+'</button>' : '';
  var vs = '';
  if(playedChal){ var cn = chalName(); vs = '<p class="chalresult '+(score>playedChal.score?'win':score<playedChal.score?'lose':'tie')+'">'+esc(score>playedChal.score ? t("chalWin")(score, cn, playedChal.score) : score<playedChal.score ? t("chalLose")(score, cn, playedChal.score) : t("chalTie")(score, cn))+'</p>';
    if(score>playedChal.score) confetti();
    chal = null; cleanURL = true; try{ window.history.replaceState(null, "", siteURL()); }catch(e){} }
  $("main").innerHTML = '<section class="over">'+vs+recHTML+'<p>'+t("yourStreak")+'</p><h2>'+num(score)+'</h2><div class="rank">'+rank+'</div>'+askDistHTML()+
    '<div class="drow2"><button class="btn" id="again" type="button">'+PLAYICON+'<span>'+esc(t("again"))+'</span></button>'+
    '<button class="btn alt" id="openpass" type="button">🛂 '+esc(t("passBtn"))+(gameNewStamps>0 ? ' <b class="pnew">+'+num(gameNewStamps)+'</b>' : '')+'</button></div>'+
    (contestPhase()==="on" && canPost ? '<div id="postslot"></div>' : '')+
    (contestPhase()==="on" ? contestHTML(score) : '')+
    (passHintGame ? '<p class="passhint">'+esc(t("passHint"))+'</p>' : '')+
    (score>=3 || playedChal || recInfo ? shareBlockHTML(newBest ? t("nudgeBest") : t("nudgeDefault"), history.length ? t("chalNote") : "")+distBtn : '')+
    (contestPhase()!=="on" && canPost ? '<div id="postslot"></div>' : '')+
    (contestPhase()==="on" ? '' : contestPhase() ? contestHTML(score) : nextStepHTML("play"))+
    recapHTML()+
    '</section>';
  wireAskDist();
  $("again").addEventListener("click", function(){ start(undefined); });
  if(recInfo){ if(!gameOver.conf){ gameOver.conf = true; confetti(); } $("recshare").addEventListener("click", function(){ shareText(t("recordMsg")(score)); }); }
  if($("distchal")) $("distchal").addEventListener("click", function(){
    var b = this, dn = distName(myDist); b.disabled = true;
    var go = function(r){ b.disabled = false; shareText(t("distShareMsg")(dn, r, score)); };
    if(!board.on) return go(null);
    rpc("district_scores", {since: weekISO()}).then(function(rows){ var r = null; (rows||[]).forEach(function(x,i){ if(x.district===myDist) r = i+1; }); go(r); }).catch(function(){ go(null); });
  });
  setupRecap();
  $("openpass").addEventListener("click", showPassport);
  if(board.on){
    var showBeat = function(p){ if(typeof p==="number" && p>0 && $("tbeat")){ if(p>=50 && !newBest){ var nd = document.querySelector(".nudge"); if(nd){ nd.textContent = t("nudgeTop")(p); return; } } $("tbeat").textContent = "📊 "+t("beat")(p); $("tbeat").hidden = false; } };
    if(beatPct!==null) showBeat(beatPct);
    else if(!beatAsked){ beatAsked = true; rpc("finish_game", {s:score}).then(function(p){ beatPct = p; showBeat(p); }).catch(function(){}); }
  }
  (function(){
    var grid = history.slice(-12).map(function(h){ return h.ok?"🟩":"🟥"; }).join("");
    var dn = myDist && ls("bd.locked") ? distName(myDist) : "";
    var ti2 = t("titles")[titleIdx(score)], txt = t("shareMsg")(score, grid, dn, ti2), cURL = chalURL();
    if($("copychal")) $("copychal").addEventListener("click", function(){ (navigator.clipboard ? navigator.clipboard.writeText(cURL) : Promise.reject()).then(function(){ toast(t("chalCopied")); }, function(){ window.prompt("", cURL); }); });
    var hist12 = history.slice(-12);
    if(overBadge===null){
      var prevTop = ls("bd.toptitle")===null ? -1 : +ls("bd.toptitle"), tix = titleIdx(score);
      overBadge = (score>0 && tix>prevTop && prevTop>=0) ? {k:"title", i:tix} : (newBest ? {k:"record"} : (gamePassMile ? {k:"pass", n:gamePassMile} : {k:""}));
      if(score>0 && tix>prevTop) ls("bd.toptitle", String(tix));
      overSeed = Math.random();
    }
    var badgeText = overBadge.k==="title" ? t("badgeTitle")(t("titles")[overBadge.i][0]+" "+t("titles")[overBadge.i][1]) : overBadge.k==="record" ? t("badgeRecord") : overBadge.k==="pass" ? t("passBadge")(overBadge.n) : null;
    wireShare(shareExtras().then(function(ex){
      ex.badge = badgeText; ex.fact = pickFact(hist12, lang, overSeed);
      if(!board.on || !ls("bd.locked") || !posted) return ex;
      return rpc("my_rank", {pid: playerId, since: weekISO()}).then(function(r){ r = r && r[0]; if(r && +r.rank<=10 && +r.best===score) ex.badge = t("badgeTop10"); return ex; }).catch(function(){ return ex; });
    }).then(function(ex){ return makeCard(score, ti2, dn, hist12, null, ex); }), txt, cURL);
  })();
  Array.prototype.forEach.call(document.querySelectorAll(".fcard .fshare"), function(b){
    b.addEventListener("click", function(){ shareText(t("factMsg")+"\n"+b.getAttribute("data-f")+"\n"+(lang==="bn"?"দেশচেনায় খেলুন:":"Play Deshchena:")); });
  });
  if(canPost) setupPost();
  window.scrollTo({top:0, behavior:reduce?"auto":"smooth"});
}

/* ---------------- leaderboard ---------------- */
var board = {on: !!(CFG.SUPABASE_URL && CFG.SUPABASE_ANON_KEY), view:"week"}, posted = false;
var BAD = ["fuck","shit","bitch","cunt","dick","cock","pussy","penis","vagina","sex","porn","nigg","fag","rape","nazi","hitler","slut","whore","asshole","bastard","retard","kill","suicide",
  "magi","khanki","chod","chud","bal","bokachoda","shuor","shuar","haramjada","haramzada","mader","madar","choda","gandu","randi","beshya","বাল","চোদ","মাগি","খানকি","শুয়োর","হারামজাদা","মাদারচোদ","বেশ্যা"];
function cleanName(raw){
  var n = String(raw||"").replace(/[^\p{L}\p{M}\p{N} _.-]/gu,"").replace(/\s+/g," ").trim().slice(0,12);
  if(n.replace(/[\s_.-]/g,"").length<2) return {err:t("short")};
  var flat = n.toLowerCase().replace(/[\s_.-]/g,"").replace(/0/g,"o").replace(/1/g,"i").replace(/3/g,"e").replace(/4/g,"a").replace(/5/g,"s");
  for(var i=0;i<BAD.length;i++){
    var w = BAD[i];
    if(w.length<=3 ? flat===w || flat.indexOf(w)===0 && flat.length<=w.length+1 : flat.indexOf(w)>=0) return {err:t("rude")};
  }
  return {name:n};
}
function api(path, opts){
  opts = opts || {};
  var h = {"apikey":CFG.SUPABASE_ANON_KEY, "Content-Type":"application/json"};
  // old-style anon keys (eyJ...) also go in Authorization; new publishable keys (sb_publishable_...) only need apikey
  if(/^eyJ/.test(CFG.SUPABASE_ANON_KEY)) h["Authorization"] = "Bearer "+CFG.SUPABASE_ANON_KEY;
  if(opts.prefer) h["Prefer"] = opts.prefer;
  return fetch(CFG.SUPABASE_URL.replace(/\/$/,"")+"/rest/v1/"+path, {method:opts.method||"GET", headers:h, body:opts.body});
}
function distName(en){ for(var i=0;i<window.DISTRICTS.length;i++) if(window.DISTRICTS[i][0]===en) return lang==="bn"?window.DISTRICTS[i][1]:en; return en||""; }
/* ---------------- player id (no sign-up: one id per browser) ---------------- */
function makeId(){
  if(window.crypto && crypto.randomUUID) return crypto.randomUUID();
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,function(c){ var r = Math.random()*16|0; return (c==="x"?r:(r&3|8)).toString(16); });
}
var FBPAGE = "https://www.facebook.com/deshchena";
var playerId = ls("bd.pid"); if(!playerId){ playerId = makeId(); ls("bd.pid", playerId); }
function rpc(fn, args){ return api("rpc/"+fn, {method:"POST", body:JSON.stringify(args||{})}).then(function(r){ if(!r.ok) throw 0; return r.status===204 ? null : r.json(); }); }

/* ---------------- live counts ---------------- */
function heartbeat(){ if(!board.on || document.hidden) return; rpc("heartbeat", {pid:playerId}).then(syncProfile).catch(function(){}); }
var statDists = 0, statTotal = 0;
function paintDists(){ var el = $("st-dist-w"); if(el && statTotal>0){ el.innerHTML = t("distsPlayed")(statTotal, statDists, a64Show()); el.hidden = false; }
  if(statDists>=64){ ls("bd.all64","1"); var h = document.querySelector(".intro > h2"); if(phase==="intro" && h && !$("all64") && a64Show()) h.insertAdjacentHTML("beforebegin", all64HTML()); } }
function loadStats(){
  if(!board.on) return;
  rpc("player_stats").then(function(st){
    if(Array.isArray(st)) st = st[0];
    if(!st) return;
    $("stats").hidden = false;
    $("st-online").textContent = num(Math.max(1, st.online||0));
    statTotal = Math.max(1, +st.total||0); statDists = Math.min(64, +st.districts||0); paintDists();
  }).catch(function(){});
}

/* ---------------- scores ---------------- */
function postFormHTML(head, big){
  var myDist = ls("bd.dist") || "";
  return '<form id="post" class="post'+(big?' big':'')+'" autocomplete="off"><label for="nick">'+esc(head)+'</label><p class="lockhint">'+t("lockHint")+'</p>'+
    '<input id="nick" maxlength="12" placeholder="'+t("nick")+'" value="'+esc(ls("bd.nick")||"")+'">'+
    '<select id="dist" aria-label="'+t("pickDist")+'"><option value="">'+t("pickDist")+'</option>'+
      ALL.slice().sort(function(a,b){ return (lang==="bn"?a[1]:a[0]).localeCompare(lang==="bn"?b[1]:b[0], lang==="bn"?"bn":"en"); })
      .map(function(d){ return '<option value="'+esc(d[0])+'"'+(d[0]===myDist?' selected':'')+'>'+esc(lang==="bn"?d[1]:d[0])+'</option>'; }).join("")+
    '</select><button class="btn" type="submit" id="send">'+t("save")+'</button><p class="msg" id="msg"></p></form>';
}
function showPostForm(head, big){
  var slot = $("postslot"); if(!slot) return;
  slot.innerHTML = postFormHTML(head, big);
  $("post").addEventListener("submit", function(e){ e.preventDefault(); postScore(); });
}
function setupPost(){
  var slot = $("postslot"); if(!slot) return;
  if(ls("bd.locked")){
    slot.innerHTML = '<form id="post" class="post auto"><input type="hidden" id="nick" value="'+esc(ls("bd.nick")||"")+'"><input type="hidden" id="dist" value="'+esc(ls("bd.dist")||"")+'"><button type="submit" id="send" hidden></button><p class="msg" id="msg"></p></form>';
    $("post").addEventListener("submit", function(e){ e.preventDefault(); postScore(true); });
    postScore(true); return;
  }
  slot.innerHTML = '<button type="button" class="linkbtn addname" id="addname">'+esc(t("addName"))+'</button>';
  $("addname").addEventListener("click", function(){ showPostForm(t("formHead"), false); if($("nick")) $("nick").focus(); });
  rpc("top_scores", {since: weekISO(), n:10}).then(function(rows){
    if(posted || !$("addname")) return;
    rows = rows || [];
    if(rows.length<10 || score > +rows[rows.length-1].score){
      var r = 1; rows.forEach(function(x){ if(+x.score >= score) r++; });
      showPostForm(t("bigHead")(r), true);
      var sl = $("postslot"); if(sl){ var ov = document.querySelector(".over .rank"); if(ov && ov.parentNode) ov.parentNode.insertBefore(sl, ov.nextSibling); }
    }
  }).catch(function(){});
}
function postScore(auto){
  if(posted) return;
  var c = cleanName($("nick").value), d = $("dist").value, msg = $("msg");
  if(c.err){ msg.textContent = c.err; msg.className = "msg bad"; return; }
  if(!d){ msg.textContent = t("needDist"); msg.className = "msg bad"; return; }
  ls("bd.nick", c.name); ls("bd.dist", d); setTimeout(syncProfile, 500);
  $("send").disabled = true; msg.className = "msg"; msg.textContent = t("saving");
  var fail = function(){ var b = $("send"); b.disabled = false; b.hidden = false; b.textContent = t("tryAgain"); msg.className = "msg bad"; msg.textContent = t("saveErr"); };
  var go = ticket ? Promise.resolve(ticket) : rpc("start_game", {pid: playerId}).then(function(tk){ ticket = tk; return tk; });
  go.then(function(tk){ return rpc("save_score", {tid: tk, pid: playerId, nm: c.name, dist: d, s: score}); })
    .then(function(res){ if(res!=="ok"){ if(res==="used"){ posted = true; ls("bd.locked","1"); msg.className = "msg good"; msg.textContent = auto ? t("autoSaved")(c.name) : t("saved")(c.name); loadBoard(); return; } throw res; }
      posted = true; px("trackCustom","ScoreSaved",{score:score}); ls("bd.locked", "1"); msg.className = "msg good"; msg.textContent = auto ? t("autoSaved")(c.name) : t("saved")(c.name); var b = $("send"); if(b) b.hidden = true; loadBoard(); })
    .catch(fail);
}
function weekISO(){ var bd = new Date(Date.now() + 6*3600e3); var dow = (bd.getUTCDay()+6)%7; bd.setUTCHours(0,0,0,0); bd = new Date(bd.getTime() - dow*864e5 - 6*3600e3); return bd.toISOString(); }
function todayISO(){ var d = new Date(); d.setHours(0,0,0,0); return d.toISOString(); }
function boardHead(cols){ return '<li class="head">'+cols.map(function(c){ return '<span>'+c+'</span>'; }).join("")+'</li>'; }
var lbTab = "p", lbPrevP = false, lbPrevD = false;
var MONTHS_EN=["January","February","March","April","May","June","July","August","September","October","November","December"], MONTHS_BN=["জানুয়ারি","ফেব্রুয়ারি","মার্চ","এপ্রিল","মে","জুন","জুলাই","আগস্ট","সেপ্টেম্বর","অক্টোবর","নভেম্বর","ডিসেম্বর"];
function monthName(i){ i = (i+12)%12; return lang==="bn" ? MONTHS_BN[i] : MONTHS_EN[i]; }
function monthISO(){ var bd = new Date(Date.now() + 6*3600e3); return new Date(Date.UTC(bd.getUTCFullYear(), bd.getUTCMonth(), 1) - 6*3600e3).toISOString(); }
function monthLeft(){ var bd = new Date(Date.now() + 6*3600e3); return Date.UTC(bd.getUTCFullYear(), bd.getUTCMonth()+1, 1) - 6*3600e3 - Date.now(); }
var lbPrevM = false;
function loadMonth(){
  var L = $("lb-mlist"); if(!L || !board.on) return;
  var medal = ["🥇","🥈","🥉"], mi = bdNow().getUTCMonth(), left = monthLeft(), dl = Math.floor(left/864e5), hl = Math.floor(left/36e5);
  var ends = dl>=1 ? t("cdDays")(dl) : t("cdFmt")(hl, Math.floor(left/6e4)%60);
  function row(r,i){ var me = r.player_id===playerId; return '<li class="row'+(me?' me':'')+'"><span class="pos">'+(i<3 ? medal[i] : num(i+1))+'</span><span class="nm">'+(me?'⭐ ':'')+esc(niceName(r.name))+'<small>'+esc(distName(r.district))+'</small></span><b>'+num(r.score)+'</b></li>'; }
  rpc("month_scores", {n:10}).then(function(rows){
    rows = rows || [];
    if(rows.length) return {rows: rows};
    return rpc("last_month_scores", {n:10}).then(function(p){ return {rows: p || [], prev: true}; }).catch(function(){ return {rows: []}; });
  }).then(function(res){
    var rows = res.rows || [], prev = !!res.prev && rows.length > 0; lbPrevM = prev; setLbTitle();
    var html = '<li class="note">'+esc(prev ? t("mPrevNote") : t("mEnds")(ends))+'</li>';
    html += rows.length ? rows.map(row).join("") : '<li class="empty">'+esc(t("mEmpty"))+'</li>';
    html += '<li class="note">'+esc(t("mHow"))+'</li>';
    L.innerHTML = html;
  }).catch(function(){ L.innerHTML = '<li class="empty">'+t("lbErr")+'</li>'; });
}

function loadContest(){
  var L = $("lb-mlist"); if(!L || !board.on) return;
  var medal = ["🥇","🥈","🥉"];
  function row(r,i){ var me = r.player_id===playerId; return '<li class="row'+(me?' me':'')+'"><span class="pos">'+(i<3 ? medal[i] : num(i+1))+'</span><span class="nm">'+(me?'⭐ ':'')+esc(niceName(r.name))+'<small>'+esc(distName(r.district))+'</small></span><b>'+num(r.score)+'</b></li>'; }
  var fin = contestPhase()==="results";
  rpc("contest_scores", {n:10}).catch(function(){ return fin ? Promise.reject(0) : rpc("top_scores", {since: new Date(CONTEST_FROM).toISOString(), n:10}); }).then(function(rows){
    if(lbTab!=="c") return; rows = rows || [];
    var mob = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent), A = function(u,s){ return '<a href="'+u+'"'+(mob ? '' : ' target="_blank" rel="noopener"')+'>'+esc(s)+'</a>'; }, N = t("cLbN"), F = t("cLbFN");
    var html = fin ? '<li class="note">'+esc(F[0])+A(FBPAGE,F[1])+esc(F[2])+'</li>' : '<li class="note"><span class="cleft">'+esc(contestLeft())+'</span><br>'+esc(N[0])+A(FBPAGE,N[1])+esc(N[2])+'</li>';
    html += rows.length ? rows.map(row).join("") : '<li class="empty">'+esc(t("cLbEmpty"))+'</li>';
    L.innerHTML = html;
  }).catch(function(){ if(fin){ var C = $("tabC"); if(C){ C.parentNode.classList.remove("four"); C.parentNode.removeChild(C); } if(lbTab==="c") showLbTab("p"); return; } if(lbTab==="c") L.innerHTML = '<li class="empty">'+t("lbErr")+'</li>'; });
}
/* contest tab: added in front of the other tabs only while the contest is on, and opened first */
function setupContestTab(){
  var P = $("tabP"); if(!P || $("tabC") || !contestPhase()) return;
  var b = document.createElement("button"); b.type = "button"; b.id = "tabC"; b.setAttribute("role","tab"); b.setAttribute("aria-selected","false");
  b.textContent = t("tabContest"); P.parentNode.insertBefore(b, P); P.parentNode.classList.add("four");
  b.addEventListener("click", function(){ showLbTab("c"); });
  lbTab = "c";
}

var cdTop = null, cdDist = null;
/* weekly countdown: shown from Saturday 6 pm Bangladesh time until the Monday reset */
function cdLeft(){ return new Date(weekISO()).getTime() + 7*864e5 - Date.now(); }
function paintCD(){
  var left = cdLeft(), on = left > 0 && left <= 30*3600e3, urgent = left <= 3*3600e3;
  var mins = Math.max(1, Math.ceil(left/60000)), f = t("cdFmt")(Math.floor(mins/60), mins%60);
  var el = $("lbcd");
  if(el){ if(!on || lbTab==="m" || lbTab==="c") el.hidden = true; else {
    var lead = "";
    if(lbTab==="d" && cdDist && cdDist.length && !lbPrevD){ var a = Math.round((+cdDist[0].fair||0)*5), b = cdDist[1] ? Math.round((+cdDist[1].fair||0)*5) : null; if(b!==null) lead = t("cdLeadD")(distName(cdDist[0].district), a-b); }
    else if(lbTab==="p" && cdTop && !lbPrevP) lead = t("cdLeadP")(cdTop.name, cdTop.score);
    el.textContent = (urgent ? t("cdFinal")(f) : t("cdEnds")(f)) + lead; el.classList.toggle("urgent", urgent); el.hidden = false; } }
  var hs = $("st-cd"); if(hs){ hs.hidden = !on; if(on){ hs.textContent = urgent ? t("cdHomeFinal")(f) : t("cdHome")(f); hs.classList.toggle("urgent", urgent); } }
}
if($("st-cd")) $("st-cd").addEventListener("click", function(){ var lb = $("lb-title"); if(!lb) return; showLbTab("d"); lb.scrollIntoView({behavior:"smooth", block:"start"}); });
if($("st-cd")) $("st-cd").addEventListener("keydown", function(e){ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); this.click(); } });
function setLbTitle(){ var tt = $("lb-title"); if(!tt) return;
  var mi = bdNow().getUTCMonth();
  tt.textContent = lbTab==="c" ? t(contestPhase()==="results" ? "cLbFinal" : "cLbTitle") : lbTab==="m" ? (lbPrevM ? t("mTitlePrev")(monthName(mi-1)) : t("mTitle")(monthName(mi))) : lbTab==="d" ? t(lbPrevD ? "dlTitlePrev" : "dlTitle") : t(lbPrevP ? "lbTitlePrev" : "lbTitle");
  if($("tabP")){ $("tabP").textContent = t("tabPlayers"); $("tabD").textContent = t("tabDistricts"); if($("tabM")) $("tabM").textContent = t("tabMonth"); if($("tabC")) $("tabC").textContent = t("tabContest"); } paintCD(); }
function showLbTab(k){ lbTab = k; var P = $("tabP"), D = $("tabD"), M = $("tabM"); if(!P) return;
  P.classList.toggle("on", k==="p"); D.classList.toggle("on", k==="d"); P.setAttribute("aria-selected", String(k==="p")); D.setAttribute("aria-selected", String(k==="d"));
  if(M){ M.classList.toggle("on", k==="m"); M.setAttribute("aria-selected", String(k==="m")); }
  var C = $("tabC"); if(C){ C.classList.toggle("on", k==="c"); C.setAttribute("aria-selected", String(k==="c")); }
  if($("lb-mlist")) $("lb-mlist").hidden = !(k==="m" || k==="c");
  $("lb-list").hidden = k!=="p"; $("lb-dlist").hidden = k!=="d"; if(k==="m") loadMonth(); if(k==="c") loadContest(); setLbTitle(); }
if($("tabP")){ $("tabP").addEventListener("click", function(){ showLbTab("p"); }); $("tabD").addEventListener("click", function(){ showLbTab("d"); }); if($("tabM")) $("tabM").addEventListener("click", function(){ showLbTab("m"); }); }
setupContestTab(); if(lbTab==="c") showLbTab("c");
// district league: added-up points of each district's 5 best players, dots = filled places out of 5
function paintMe(d, prev){
  var me = $("st-me"); if(!me) return;
  var s = streakInfo(), mine = ls("bd.dist"), parts = [];
  if(s.n>0) parts.push(t("meStreak")(s.n));
  if(mine && !prev && d){
    var P = function(x){ return Math.round((+(x&&x.fair)||0)*5); }, ix = -1;
    d.forEach(function(x,i){ if(x.district===mine) ix = i; });
    // the district's rank lives in the banner (first visits) and in the leaderboard's "Your district" box, not in this line too
    if(a64Show()) setA64Sub(a64DistLine(distName(mine), ix+1));
  }
  me.textContent = parts.join(" · "); me.hidden = !parts.length || isNewPlayer();
}
function renderDistricts(d, prev){
  try{ paintMe(d, prev); }catch(e){}
  var el = $("lb-dlist"); if(!el) return; lbPrevD = prev; setLbTitle();
  var mine = ls("bd.dist"), medal = ["🥇","🥈","🥉"];
  var how = '<li class="dhow">'+esc(t("dHow"))+'</li>';
  if(!d.length){ el.innerHTML = how + '<li class="empty">'+esc(t("dEmpty"))+'</li>'; return; }
  var P = function(x){ return Math.round((+(x&&x.fair)||0)*5); };
  var mineIx = -1; d.forEach(function(x,i){ if(x.district===mine) mineIx = i; });
  var shown = function(j){ return j<10 || j===mineIx; };
  var row = function(x, i){ var tie = false, mates = [];
    if(P(x)>0){ for(var j=i-1;j>=0 && P(d[j])===P(x);j--) mates.push(j); for(var j2=i+1;j2<d.length && P(d[j2])===P(x);j2++) mates.push(j2); }
    if(mates.length){ var vis = mates.filter(shown); tie = vis.length ? t("tieTag") : t("tieWith")(mates[0]+1); } var me = x.district===mine, k = Math.min(5, +x.players||0), pts = Math.round((+x.fair||0)*5);
    var dots = ''; for(var j=0;j<5;j++) dots += j<k ? '●' : '○';
    return '<li class="drow'+(me?' me':'')+(tie && tie!==t("tieTag")?' hastie':'')+'"><span class="pos">'+(i<3 ? medal[i] : num(i+1))+'</span><span class="nm">'+(me?'⭐ ':'')+esc(distName(x.district))+
      '<span class="dots"><i>'+dots.slice(0,k)+'</i><i class="o">'+dots.slice(k)+'</i> '+esc(k>=5 ? t("slotsFull") : t("slotsLeft")(5-k))+'</span></span><b class="pts">'+num(pts)+'<small>'+esc(t("ptsShort"))+'</small>'+(tie?'<small class="tie">('+esc(tie)+')</small>':'')+'</b></li>'; };
  var html = how + d.slice(0,10).map(row).join(""), ix = -1; d.forEach(function(x,i){ if(x.district===mine) ix = i; });
  if(ix >= 10) html += '<li class="gap">⋯</li>' + row(d[ix], ix);
  if(prev) html += '<li class="note">'+esc(t("newWeek"))+'</li>';
  else if(d.length < 64) html += '<li class="note">'+esc(t("notPlayed")(d.length))+'</li>';
  el.innerHTML = html;
  // few districts so far this week: show last week's final top 5 districts underneath (muted)
  if(!prev && d.length < 5) rpc("last_week_districts", {}).then(function(p){ p = (p||[]).slice(0,5); var L0 = $("lb-dlist"); if(!p.length || !L0 || L0.querySelector(".prevtop")) return;
    L0.insertAdjacentHTML("beforeend", '<li class="fairnote prevtop prevhead">'+esc(t("prevTop5D"))+'</li>' + p.map(function(x,i){ return '<li class="drow prevtop"><span class="pos">'+(i<3 ? medal[i] : num(i+1))+'</span><span class="nm">'+esc(distName(x.district))+'</span><b class="pts">'+num(P(x))+'<small>'+esc(t("ptsShort"))+'</small></b></li>'; }).join("")); }).catch(function(){}); }
/* show ALL-CAPS names in normal capitals (display only; saved name unchanged) */
function niceName(n){ n = String(n||""); return (/[A-Z]/.test(n) && n===n.toUpperCase()) ? n.toLowerCase().replace(/(^|[\s.\-])([a-z])/g, function(m,a,b){ return a+b.toUpperCase(); }) : n; }
function loadBoard(){
  if(!board.on) return; if(lbTab==="m") loadMonth(); if(lbTab==="c") loadContest();
  var list = $("lb-list"), extra = $("lb-extra"), wk = weekISO(), mine = ls("bd.dist"), locked = !!ls("bd.locked");
  var medal = ["🥇","🥈","🥉"];
  // Monday morning, before anyone has played this week: show last week's champions instead of an empty board
  rpc("top_scores", {since: wk, n:10}).then(function(rows){
    rows = rows || [];
    if(rows.length) return {rows: rows};
    return rpc("last_week_scores", {n:10}).then(function(p){ return {rows: p || [], prev: true}; }).catch(function(){ return {rows: []}; });
  }).then(function(res){
    var rows = res.rows || [], prev = !!res.prev && rows.length > 0;
    lbPrevP = prev; cdTop = (!prev && rows.length) ? {name: rows[0].name, score: rows[0].score} : null; setLbTitle();
    var meIn = rows.some(function(r){ return r.player_id===playerId; });
    var cnt = {}, used = {}; rows.forEach(function(r){ var k=(r.name||"").trim().toLowerCase()+"|"+r.district; cnt[k]=(cnt[k]||0)+1; });
    function ptag(r){ ptag.last=0; if(cnt[(r.name||"").trim().toLowerCase()+"|"+r.district]<2) return ""; var s=String(r.player_id||""), h=0; for(var j=0;j<s.length;j++) h=(h*31+s.charCodeAt(j))%9973; var n=10+h%90, k=(r.name||"").trim().toLowerCase()+"|"+r.district; used[k]=used[k]||{}; while(used[k][n]) n = n>=99 ? 10 : n+1; used[k][n]=1; ptag.last=1; return ' <span class="ptag">#'+num(n)+'</span>'; }
    list.innerHTML = rows.length ? rows.map(function(r,i){ var me = r.player_id===playerId;
      return '<li class="row'+(me?' me':'')+'"><span class="pos">'+(i<3 ? medal[i] : num(i+1))+'</span><span class="nm">'+(me?'⭐ ':'')+esc(r.name)+ptag(r)+((me&&ptag.last)?' <span class="ptag">('+esc(t("youTag"))+')</span>':'')+'<small>'+esc(distName(r.district))+'</small></span><b>'+num(r.score)+'</b></li>'; }).join("")
      : '<li class="empty">'+esc(t("emptyWeek"))+'</li>';
    if(prev){ list.insertAdjacentHTML("beforeend", '<li class="note">'+esc(t("newWeek"))+'</li>'); }
    // few players so far this week: show last week's final top 5 underneath (muted), so the board never looks empty
    if(!prev && rows.length && rows.length < 5) rpc("last_week_scores", {n:5}).then(function(p){ p = (p||[]).slice(0,5); var L0 = $("lb-list"); if(!p.length || !L0 || L0.querySelector(".prevtop")) return;
      L0.insertAdjacentHTML("beforeend", '<li class="fairnote prevtop prevhead">'+esc(t("prevTop5"))+'</li>' + p.map(function(r,i){ return '<li class="row prevtop"><span class="pos">'+(i<3 ? medal[i] : num(i+1))+'</span><span class="nm">'+esc(r.name)+'<small>'+esc(distName(r.district))+'</small></span><b>'+num(r.score)+'</b></li>'; }).join("")); }).catch(function(){});
    else if(!locked){ list.insertAdjacentHTML("beforeend", '<li class="note">'+esc(t("joinBoard"))+'</li>'); }
    else if(!meIn) rpc("my_rank", {pid: playerId, since: wk}).then(function(m){
      m = m && m[0]; if(!m || !$("lb-list")) return;
      var rk = +m.rank, tot = +m.total, best = +m.best, msg;
      if(rk<=20 && m.tenth!==null) msg = t("toTop10")(Math.max(1, +m.tenth - best + 1));
      else if(tot>0 && rk <= tot/2) msg = t("topPct")(Math.max(1, Math.ceil(100*rk/tot)));
      else msg = t("newChance");
      $("lb-list").insertAdjacentHTML("beforeend", '<li class="gap">⋯</li><li class="row me"><span class="pos">'+num(rk)+'</span><span class="nm">⭐ '+esc(t("you"))+' ('+esc(ls("bd.nick")||"")+')<small>'+esc(distName(ls("bd.dist")||""))+'</small></span><b>'+num(best)+'</b></li><li class="note">'+esc(msg)+'</li>');
    }).catch(function(){});
  }).catch(function(){ list.innerHTML = '<li class="empty">'+t("lbErr")+'</li>'; });
  var lines = {best:'', dist:''}, INFO = ' <button type="button" class="infobtn" aria-label="'+esc(t("howRank"))+'" aria-expanded="false">ⓘ</button>';
  function paintExtra(){ if(!extra) return; extra.innerHTML = lines.best + lines.dist + (lines.prev||'');
    var ib = extra.querySelector(".infobtn"); if(ib){ var pinned = false, box = function(){ return $("lbinfo"); }, show = function(v){ var b = box(); if(!b) return; b.hidden = !v; ib.setAttribute("aria-expanded", String(v)); };
      ib.addEventListener("click", function(){ pinned = !pinned; show(pinned); });
      if(window.matchMedia && matchMedia("(hover: hover)").matches){ ib.addEventListener("mouseenter", function(){ show(true); }); ib.addEventListener("mouseleave", function(){ if(!pinned) show(false); }); } } }
  paintExtra();
  rpc("top_scores", {since: null, n:1}).then(function(r){ r = r && r[0]; if(r){ lines.best = '<p class="lbline lbrec">'+esc(t("recTitle")(r.score))+'<span class="lbwho"><b>'+esc(niceName(r.name))+'</b> · '+esc(distName(r.district))+'</span></p>'; paintExtra(); } }).catch(function(){});
  rpc("district_scores", {since: wk}).then(function(d){
    d = d || [];
    cdDist = d.length ? d : null; paintCD();
    if(d.length) renderDistricts(d, false);
    else rpc("last_week_districts", {}).then(function(p){ renderDistricts(p || [], !!(p && p.length)); }).catch(function(){ renderDistricts([], false); });
    // always show who is #1, and (if the player saved a district) where their own district stands
    // bold the district name inside an already-escaped line
    // (Bangla: keep the suffix such as "ের" inside the bold, so letters are not split apart)
    var B = function(s, nm){ var e = esc(nm).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); return esc(s).replace(new RegExp(e+"[\u0980-\u09FF]*", "g"), function(m){ return '<b>'+m+'</b>'; }); };
    var top = d.length ? B(t("topDistrict")(distName(d[0].district)), distName(d[0].district)) : "";
    rpc("last_week_districts", {}).then(function(p){ p = p || []; if(!p.length) return;
      var pn = distName(p[0].district), w = B(lang==="bn" ? "🥇 গত সপ্তাহে জিতেছে: "+pn : "🥇 Last week: "+pn+" won", pn);
      lines.prev = '<p class="lbline lbprev">'+w+(winnersOn() ? ' · <a class="winlink" href="'+winHref()+'" target="_blank" rel="noopener">'+esc(lang==="bn" ? "বিজয়ীদের দেখুন →" : "See the winners →")+'</a>' : '')+'</p>'; paintExtra(); }).catch(function(){});
    if(mine){ var ix = -1; d.forEach(function(x,i){ if(x.district===mine) ix = i; });
      var dn = distName(mine), bn = lang==="bn", head, sub;
      if(ix===0){ head = B(bn ? "🏆 এই সপ্তাহে আপনার "+dn+" ১ নম্বরে!" : "🏆 This week: your "+dn+" is No. 1!", dn); sub = bn ? "শীর্ষে ধরে রাখুন, বন্ধুদেরও ডাকুন!" : "Keep it on top. Bring your friends!"; }
      else { head = d.length ? B(bn ? "🏆 এই সপ্তাহে ১ নম্বর: "+distName(d[0].district) : "🏆 This week: "+distName(d[0].district)+" is No. 1", distName(d[0].district)) : "";
        sub = ix>0 ? (bn ? "আপনার "+dn+" "+ord(ix+1)+" · "+bnGen(dn)+" বন্ধুদেরও খেলতে বলুন!" : "Your "+dn+" is "+ord(ix+1)+" · Bring friends from "+dn+"!")
                   : (bn ? "এই সপ্তাহে "+bnGen(dn)+" কেউ এখনো খেলেনি। প্রথম হোন!" : "No one from "+dn+" has played this week yet. Be the first!"); }
      lines.dist = '<p class="lbline">'+(head ? head+INFO : '')+'<span class="lbsub">'+esc(sub)+'</span></p>'; }
    else if(d.length){ lines.dist = '<p class="lbline">'+B(lang==="bn" ? "🏆 এই সপ্তাহে ১ নম্বর: "+distName(d[0].district) : "🏆 This week: "+distName(d[0].district)+" is No. 1", distName(d[0].district))+INFO+'</p>'; }
    if(lines.dist) lines.dist += '<p class="lbinfo" id="lbinfo" hidden>'+esc(t("distHow").replace(/\s*(Bring your friends!|বন্ধুদেরও খেলতে বলুন!)\s*$/,"")+" "+t("freshMon"))+'</p>';
    paintExtra();
  }).catch(function(){});
}

/* ---------------- language ---------------- */
function paintChrome(){
  document.documentElement.lang = lang==="bn" ? "bn" : "en";
  document.title = lang==="bn" ? "দেশচেনা · চলো, দেশটা চিনি!" : "Deshchena · Let's know our desh!";
  $("title").innerHTML = lang==="bn" ? '<span class="a">দেশ</span><span class="b">চেনা</span>' : '<span class="a">desh</span><span class="b">chena</span>';
  $("sub").innerHTML = '<span class="tl">'+esc(t("sub"))+'</span>';
  [$("title"), $("sub")].forEach(function(el){ el.classList.remove("reveal"); void el.offsetWidth; el.classList.add("reveal"); });
  $("l-lives").textContent = t("lives"); $("l-streak").textContent = t("streak"); $("l-best").textContent = t("best");
  $("source").textContent = t("source");
  $("langbtn").textContent = t("lang");
  $("soundbtn").innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/>'+(soundOn
      ? '<path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
      : '<path d="M16 9l5 6M21 9l-5 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>')+'</svg>';
  $("soundbtn").setAttribute("aria-label", t("sound")+": "+(soundOn?t("on"):t("off")));
  $("soundbtn").title = t("sound")+": "+(soundOn?t("on"):t("off"));
  $("soundbtn").setAttribute("aria-pressed", String(soundOn));
  if($("copy")) $("copy").innerHTML = esc(t("copy"))+' · <a href="'+FBPAGE+'" target="_blank" rel="noopener">'+esc(t("fbShort"))+'</a> · <a href="/privacy.html">'+(lang==="bn"?"গোপনীয়তা ও নিয়ম":"Privacy &amp; rules")+'</a>';
  setLbTitle(); if($("lb-note")) $("lb-note").textContent = t("boardNote");
  $("st-online-l").textContent = t("online"); paintDists();
  document.querySelectorAll("#lb .tab").forEach(function(b){ b.textContent = t(b.dataset.v); });
}
function setLang(l){
  lang = l; ls("bd.lang", l); paintChrome(); paintScore(false); loadBoard(); loadStats();
  if(phase==="intro") showIntro(); else if(phase==="passport") showPassport(); else if(phase==="over") (mode==="daily" ? dailyOver(true) : gameOver()); else if(phase!=="count") draw(lastResult);
}
(function(){ var n = 0, iv = setInterval(function(){ var b = document.getElementById("nl-badge-frame"); if(b && b.getBoundingClientRect().height > 0){ document.body.classList.add("hasbadge"); } if(++n > 30) clearInterval(iv); }, 500); })();
(function(){
  /* Real tablets (iPad Safari, Android Chrome) often keep the OLD screen height for a moment after rotating,
     so we measure the real height ourselves and re-measure a few times while the rotation settles. */
  var timers = [];
  /* Pinch-zoom makes the visible area smaller, which looks like a rotation or a squeezed page.
     While the player is zoomed in we leave the layout alone; it is re-checked when zoom returns to normal. */
  function zoomed(){ var vv = window.visualViewport; return !!(vv && vv.scale > 1.02); }
  function setH(){ if(zoomed()) return; var de = document.documentElement, h = window.innerHeight || de.clientHeight; if(h > 0) de.style.setProperty("--apph", h+"px");
    /* Chrome on iPad can keep the OLD page width after rotating (page 1180 wide in an 820 wide window).
       If that happens, squeeze the page to the real window width ourselves. */
    var iw = window.innerWidth, cw = de.clientWidth;
    if(iw > 0 && cw > iw + 2){ de.style.setProperty("--appw", iw+"px"); de.classList.add("stalew"); }
    else { de.classList.remove("stalew"); de.style.removeProperty("--appw"); } }
  /* Remember where the player really was before rotating. Scroll jumps made by the browser during the
     rotation itself (Chrome on iPad does this) are ignored, then the page is put back where it belongs. */
  var lastResize = 0, stableY = window.scrollY || 0;
  window.addEventListener("scroll", function(){ if(Date.now() - lastResize > 1500) stableY = window.scrollY; }, {passive:true});
  function settle(){
    if(rotated()) { lastResize = Date.now(); kick(); }
    setH();
    if(!document.body.classList.contains("playing")){
      if(stableY < 150){ if(window.scrollY !== 0 || window.scrollX !== 0) window.scrollTo(0,0); }
      else if(window.scrollX !== 0) window.scrollTo(0, window.scrollY);
    }
    if(document.body.classList.contains("playing")){ window.scrollTo(0,0); var w = document.querySelector(".wrap"); if(w) w.scrollTop = 0;
      var nb = $("next"); if(nb){ var r = nb.getBoundingClientRect(); if(r.bottom > window.innerHeight || r.top < 0) nb.scrollIntoView({block:"end"}); }
      try{ if(typeof eqPh === "function") eqPh(); }catch(e){} }
  }
  var lastW = window.innerWidth, lastO = (window.innerWidth > window.innerHeight);
  var isIOS = /iP(hone|od|ad)/.test(navigator.userAgent) || (navigator.platform==="MacIntel" && navigator.maxTouchPoints>1);
  function kick(){
    // Chrome on iPad can keep the old page width/zoom after rotating: briefly change the screen setup so it recalculates.
    if(!isIOS) return; var m = document.querySelector('meta[name="viewport"]'); if(!m) return;
    m.setAttribute("content","width=" + window.innerWidth + ", initial-scale=1.0001, maximum-scale=1.0001");
    setTimeout(function(){ m.setAttribute("content","width=device-width, initial-scale=1, maximum-scale=1"); }, 60);
  }
  function rotated(){
    // only a real rotation (width or orientation changed) counts; the address bar shrinking while scrolling must not
    var w = window.innerWidth, o = (window.innerWidth > window.innerHeight);
    if(w === lastW && o === lastO) { setH(); return false; }
    lastW = w; lastO = o; return true;
  }
  function refit(e){ if(zoomed()) return; var real = rotated(), ev = e && e.type;
    if(!real && ev !== "orientationchange" && ev !== "pageshow") return;
    if(real || ev === "orientationchange") kick();
    lastResize = Date.now(); timers.forEach(clearTimeout); timers = [0,80,200,400,700,1100].map(function(ms){ return setTimeout(settle, ms); }); }
  setH();
  if(/[?&]debug=1/.test(location.search)){
    var dbg = document.createElement("pre");
    dbg.style.cssText = "position:fixed;left:6px;top:6px;z-index:99999;margin:0;padding:8px 10px;background:rgba(0,0,0,.82);color:#7CFC9A;font:12px/1.35 monospace;border-radius:8px;pointer-events:none;max-width:92vw;white-space:pre-wrap";
    document.body.appendChild(dbg);
    setInterval(function(){ var vv = window.visualViewport, de = document.documentElement;
      dbg.textContent = "inner "+innerWidth+"x"+innerHeight+"\nclient "+de.clientWidth+"x"+de.clientHeight+"\nscreen "+screen.width+"x"+screen.height+
        "\nvisual "+(vv?Math.round(vv.width)+"x"+Math.round(vv.height)+" scale "+vv.scale.toFixed(2):"-")+"\nscroll "+Math.round(scrollX)+","+Math.round(scrollY)+
        "\npage width "+de.scrollWidth+"\n"+(innerWidth>innerHeight?"landscape":"portrait")+" · "+(/CriOS/.test(navigator.userAgent)?"Chrome iOS":/Safari/.test(navigator.userAgent)?"Safari":"other");
    }, 300);
  }
  window.addEventListener("resize", refit); window.addEventListener("orientationchange", refit); window.addEventListener("pageshow", refit);
  if(window.visualViewport) window.visualViewport.addEventListener("resize", refit);
  try{ var mq = window.matchMedia("(orientation: portrait)"); mq.addEventListener ? mq.addEventListener("change", refit) : mq.addListener(refit); }catch(e){}
})();
/* iPhone Safari can still zoom on a quick double tap on empty areas, even with touch-action set.
   During a game, a second tap within 300 ms is ignored (pinch-zoom with two fingers still works). */
(function(){ var lastT = 0;
  document.addEventListener("touchend", function(e){
    if(!document.body.classList.contains("playing") || (e.touches && e.touches.length)) { lastT = 0; return; }
    var tg = e.target, tag = tg && tg.tagName; if(tag==="INPUT" || tag==="SELECT" || tag==="TEXTAREA") return;
    var now = Date.now(); if(now - lastT < 300){ e.preventDefault(); lastT = 0; return; } lastT = now;
  }, {passive:false});
})();
function goHome(){
  if(phase==="play" || phase==="count"){
    if($("leavebox")) return;
    var remain = deadline ? Math.max(0, deadline-Date.now()) : 0; stopTimer();
    var wasCount = phase==="count"; if(wasCount) phase = "paused";
    var box = document.createElement("div"); box.id = "leavebox"; box.className = "leavebox"; box.setAttribute("role","dialog"); box.setAttribute("aria-modal","true");
    box.innerHTML = '<div class="leavecard"><h3>'+esc(t("leaveQ"))+'</h3><p>'+esc(t("leaveSub"))+'</p><div class="leavebtns"><button type="button" class="btn alt" id="leaveyes">'+esc(t("leaveYes"))+'</button><button type="button" class="btn" id="leaveno">'+esc(t("leaveNo"))+'</button></div></div>';
    document.body.appendChild(box); $("leaveno").focus();
    $("leaveno").addEventListener("click", function(){ box.remove();
      if(wasCount){ phase = "play"; draw(null); }
      else if(!locked && $("tbar")){ deadline = Date.now()+remain; runTimer(); } });
    $("leaveyes").addEventListener("click", function(){ box.remove(); celebQ = []; dropGuard(); showIntro(); window.scrollTo(0,0); });
    return;
  }
  showIntro(); window.scrollTo(0,0);
}
(function(){ var hb = document.querySelector("header.top .brandlink"); if(hb){ hb.addEventListener("click", function(e){ e.preventDefault(); goHome(); }); } })();
$("langbtn").addEventListener("click", function(){ if(!locked || phase==="over" || (lastResult && lastResult.shown)) setLang(lang==="bn"?"en":"bn"); });
$("soundbtn").addEventListener("click", function(){ soundOn = !soundOn; ls("bd.sound", soundOn?"on":"off"); paintChrome(); if(soundOn) tone([660],0.08); });
document.querySelectorAll("#lb .tab").forEach(function(b){
  b.addEventListener("click", function(){
    board.view = b.dataset.v;
    document.querySelectorAll("#lb .tab").forEach(function(x){ x.setAttribute("aria-pressed", String(x===b)); });
    loadBoard();
  });
});
document.addEventListener("keydown", function(e){
  var tag = document.activeElement && document.activeElement.tagName;
  if(tag==="INPUT" || tag==="SELECT") return;
  // while the "Leave this game?" box is open, keys must not answer or skip questions behind it (Esc = keep playing)
  if($("leavebox")){ if(e.key==="Escape" && $("leaveno")) $("leaveno").click(); return; }
  if(e.key==="Enter" && $("startbtn") && document.activeElement!==$("startbtn")){ e.preventDefault(); start(); return; }
  if((e.key==="Enter" || e.key===" " || e.key==="ArrowRight") && $("next") && document.activeElement!==$("next")){ e.preventDefault(); advance(); return; }
  if(e.key==="ArrowUp" && $("hi")){ e.preventDefault(); guess(true); }
  else if(e.key==="ArrowDown" && $("lo")){ e.preventDefault(); guess(false); }
});

paintChrome();
if(board.on){
  $("lb").hidden = false; loadBoard(); setInterval(loadBoard, 60000);
  heartbeat(); loadStats(); paintCD(); setInterval(function(){ heartbeat(); loadStats(); paintCD(); }, 30000);
  document.addEventListener("visibilitychange", function(){ if(!document.hidden){ heartbeat(); loadStats(); } });
}
paintScore(false); showIntro();
})();
