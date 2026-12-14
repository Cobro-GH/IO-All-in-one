/* Speech readings for news items that otherwise only list facts.
   Figures are the ones already in data/news.json or the current-affairs cards.
   refresh_news.py rewrites news.json, so this file stays separate. */
var SPEECH_SOURCES = {
  "入境事務處二○二五年工作回顧": [
    {
      layerZh: "印象 3｜身份",
      layerEn: "Impression 3, identity",
      meaningZh: "這篇是處長的年度口述，撮要沒有列出人次或遣返數字。它適合收結，不適合當統計來源。",
      meaningEn: "This is the Director’s spoken review of the year. The digest does not list passenger or removal figures. Use it to close, not as the source of a statistic.",
      angleZh: "守護南大門、配合施政、便利和執法放在同一段。數字改用年報序言撮要，並說「年報」而不是「這篇回顧」。",
      angleEn: "Guarding the southern gateway, supporting the policy agenda, facilitation and enforcement sit in one passage. Take figures from the annual-report foreword digest, and say “the annual report”, not “this review”.",
      biteZh: "工作回顧讓我把部門說成一句：既配合施政，也守護南大門。人次、e-道和遣返我改引用年報撮要，不在這篇公報裡現編數字。",
      biteEn: "The year-in-review lets me say the department in one line: it supports the policy agenda and guards the southern gateway. For passenger numbers, e-Channel and removal I switch to the annual-report digest. I do not invent figures inside this press release.",
      href: "speech.html#ex-flow",
      linkZh: "年報人流的完整示例",
      linkEn: "Full example: annual-report flow"
    }
  ],
  "大灣區校園畢業生留港／回港就業": [
    {
      layerZh: "印象 2｜一項便利",
      layerEn: "Impression 2, one facilitation",
      meaningZh: "試行延長兩年，讓更多大灣區校園畢業生留港或回港工作。它仍然是試行。",
      meaningEn: "The trial is extended for two years so more graduates of Greater Bay Area campuses can stay or return to work. It remains a trial.",
      angleZh: "主任核對的是這個人符不符合該安排，不是替香港決定要不要人才。",
      angleEn: "An officer checks whether this person fits the arrangement. An officer does not decide for Hong Kong whether it wants talent.",
      biteZh: "施政報告把大灣區校園畢業生留港或回港就業的試行再延長兩年。我的第一句是開門和把關是同一句。這是試行，資格仍然要核對。",
      biteEn: "The Policy Address extends for two years the trial under which Greater Bay Area campus graduates may stay or return to work. My first line is that opening the door and keeping the gate are one sentence. It is a trial, and the eligibility is still checked.",
      href: "speech.html#ex-talent",
      linkZh: "人才示例",
      linkEn: "Talent example"
    }
  ],
  "高才通續簽要求放寬": [
    {
      layerZh: "印象 2｜一類文件",
      layerEn: "Impression 2, one class of document",
      meaningZh: "只限獲指定公營機構支持的初創科企經營者，續簽時可豁免公司收入證明等要求。不是所有高才通續簽都免收入證明，也不是 2026 年 3 月起提早三個月申請延長逗留。",
      meaningEn: "Only operators of start-ups supported by designated public organisations may be exempted from requirements such as proof of company income on renewal. It is not every Top Talent Pass renewal, and it is not the March 2026 change that lets people apply three months early to extend a stay.",
      angleZh: "寬的是一類證明，不是真確性。學歷和受僱仍然可以假，那張卡在時事頁，不要裝進這一段施政報告。4 710 宗是 12 月 9 日立法會十七題，見 speech.html#ex-talent-list-lcq17-1209，不要說成這一段施政報告，也不要和逾 23 萬相加。",
      angleEn: "What is relaxed is one class of proof, not genuineness. Qualifications and employment can still be false. That card is on the current-affairs page. Do not pretend it is inside this Policy Address paragraph. The 4 710 is Legislative Council Question 17 of 9 December. See speech.html#ex-talent-list-lcq17-1209. Do not attribute it to this Policy Address paragraph, and do not add it to more than 230,000.",
      biteZh: "如果我只講這一項：指定支持的初創科企經營者，高才通續簽可以少交收入證明，因為創業初期收入不穩。少交一類文件，身份仍然要核對。提早三個月交延長申請是另一件事。",
      biteEn: "If I speak only this item: operators of designated supported start-ups may submit less income proof when they renew a Top Talent Pass, because income is unstable at the start. One fewer document still leaves identity to be checked. Applying three months early to extend a stay is a different measure.",
      href: "speech.html#ex-talent",
      linkZh: "和提早三個月怎樣分開",
      linkEn: "How to keep it apart from the three-month change"
    }
  ],
  "擴大「特邀人士入境便利計劃」": [
    {
      layerZh: "印象 2｜邀請之後仍要核對",
      layerEn: "Impression 2, an invitation is still checked",
      meaningZh: "計劃由東盟擴到中亞和中東，所有政策局和部門都可以發邀請，目的是經貿往來。",
      meaningEn: "The scheme extends from ASEAN to Central Asia and the Middle East, and every bureau and department may issue an invitation, to promote business and exchanges.",
      angleZh: "邀請解釋了這個人為甚麼來，不代替管制站的身份核對和逗留條件。",
      angleEn: "The invitation explains why the person is coming. It does not replace an identity check or the conditions of stay at the control point.",
      biteZh: "特邀人士計劃擴大了地區，也讓所有部門都能發邀請。我的印象是：邀請讓對的人來得順，來到仍然要核對他是不是被邀請的那一個。",
      biteEn: "The invited-persons scheme now covers more regions, and every department may invite. My impression is that an invitation lets the right person arrive smoothly, and on arrival we still check that this is the person who was invited.",
      href: "speech.html#ex-talent",
      linkZh: "人才示例",
      linkEn: "Talent example"
    }
  ],
  "新增短期培訓簽證類別": [
    {
      layerZh: "印象 2｜新的逗留目的",
      layerEn: "Impression 2, a new purpose of stay",
      meaningZh: "新增簽證，讓非本地人士來港上政府政策局和部門認可的短期培訓課程，服務「區域培訓中心」。",
      meaningEn: "A new visa lets non-local people attend short training courses recognised by government bureaux and departments, as part of making Hong Kong a regional training centre.",
      angleZh: "課程是逗留目的。它不是工作許可，也不是免審查的入境。",
      angleEn: "The course is the purpose of stay. It is not permission to work, and it is not entry without a check.",
      biteZh: "新的短期培訓簽證多了一種合法來港的理由。印象 1 是目的要和簽證一致。如果培訓變成受僱，那就回到逗留條件，而不是稱讚多一個簽證。",
      biteEn: "The new short-term training visa adds one lawful reason to come. Impression 1 is that the purpose must match the visa. If the training becomes employment, the question returns to conditions of stay, not to praise for having another visa.",
      href: "speech.html#ex-talent",
      linkZh: "人才示例",
      linkEn: "Talent example"
    }
  ],
  "港珠澳大橋「智通行」先導計劃": [
    {
      layerZh: "印象 2｜已登記的人才上車",
      layerEn: "Impression 2, only registered people stay in the car",
      meaningZh: "今年 12 月在大橋香港口岸試行。AI 配合人面辨識，自動識別已登記的合資格跨境私家車司機和乘客，車上無感通關。",
      meaningEn: "The pilot starts in December at the Bridge Hong Kong Port. AI with facial recognition identifies registered eligible drivers and passengers of cross-boundary private cars, for clearance without leaving the vehicle.",
      angleZh: "「無感」是少一次停車，不是少一次身份核對。未登記、證件有問題、或系統對不上的人，仍然要停下來。",
      angleEn: "“Contactless” means one less stop. It does not mean one less identity check. A person who is not registered, whose document is doubtful, or whom the system does not match, still stops.",
      biteZh: "智通行是給已登記、合資格的司機和乘客，人不用下車。我不會把它說成所有車輛都自動放行。科技改的是步驟，判斷還在。約 20 秒和無感e-道的登記人次是 11 月 11 日立法會十一題，見 speech.html#ex-lcq11-clearance，不要說成這一句施政報告。11 月 25 日西九龍答覆裡提早開放自助通道，不是無感e-道，也不是約 20 秒，見 speech.html#ex-wek-lcq9-1125。",
      biteEn: "Smart Crossing is for registered, eligible drivers and passengers, who need not leave the car. I would not describe it as every vehicle being released automatically. Technology changes the step. Judgement stays. About 20 seconds, and the Seamless e-Channel enrolment count, are Legislative Council Question 11 of 11 November. See speech.html#ex-lcq11-clearance. Do not attribute them to this Policy Address sentence. Opening e-Channels ahead of time in the West Kowloon reply of 25 November is not Seamless e-Channel, and it is not about 20 seconds. See speech.html#ex-wek-lcq9-1125.",
      href: "speech.html#ex-flow",
      linkZh: "和年報人流怎樣二選一",
      linkEn: "How to choose this or the annual-report flow"
    }
  ],
  "皇崗口岸「一地兩檢」": [
    {
      layerZh: "印象 2｜兩邊查完，一次放行",
      layerEn: "Impression 2, both sides finish, then one release",
      meaningZh: "施政報告這句仍是計劃：重建後的皇崗預計今年第四季啟用，一地兩檢，以及「合作查驗、一次放行」。落實見 2026 年 10 月 12 日上午 6 時 30 分的開通，不要把計劃句改寫成公報，也不要把兩句當成無關的兩則新聞。",
      meaningEn: "This Policy Address sentence is still the plan: the rebuilt Huanggang Port was expected to open in the fourth quarter, with co-location and “joint inspection, one release”. The opening at 6:30 a.m. on 12 October 2026 is that plan carried out. Do not rewrite the plan sentence as if it were the announcement, and do not treat the two sentences as unrelated items.",
      angleZh: "旅客少排一次隊，兩邊的查驗仍然發生。合作是流程，不是把任何一方的法律取消。開通時刻和暫停落馬洲旅檢才是 10 月 9 日公報；每日約 20 萬人次是 7 月的設計流量。旅客約 30 分鐘至約 5 分鐘、車輛約 10 分鐘至少於 2 分鐘，是 10 月 11 日開通儀式宣布的設計改善，不是通關分鐘的實測。開通當日早上 5,170 人次出入境和 953 架次，以及 10 月 19 日下午約 9,401 人南下入境、上升 366%，是兩份後來的兩小時實測，口徑不同。一則演講只選其中一個事實。選了實測，可加半句 20 萬是設計容量，然後停，不要再加分鐘或巴士架次。開通近一個月的平日超過 86 000、周末及假期接近 140 000，是 2026 年 11 月 4 日立法會十四題，見 speech.html#ex-huanggang-lcq，不要說成這一句施政報告，也不要和兩個兩小時窗口放在同一則。11 月 18 日立法會九題的表列數字（88 416／141 583，10 月 12 日至 11 月 15 日）見 speech.html#ex-huanggang-lcq9，也不要和這一句或兩個窗口放在同一則。11 月 25 日另一份立法會九題的高鐵香港段乘客量（2026 年每日平均約 90 000、單日最高約 149 000）見 speech.html#ex-wek-lcq9-1125，不是皇崗數字，也不要和 86 000、88 416 或兩個窗口放在同一則。二○三四年或之前的北環線支線目標開通是 2026 年 11 月 10 日的運輸協議，見 speech.html#ex-nol-huanggang，不是這一句施政報告，也不是入境處 KPI，不要和 86 000 或約二十萬放在同一則。",
      angleEn: "The passenger queues once. Inspection on both sides still happens. Cooperation is a process. It does not cancel either side’s law. The opening time and the Lok Ma Chau suspension are the 9 October announcement. About 200,000 passenger trips a day is the July design flow. About 30 minutes to about 5 for passengers, and about 10 minutes to under 2 for vehicles, are the design improvement announced at the 11 October ceremony, not a measured clearance time in minutes. The opening-morning 5,170 passenger trips in and out and 953 vehicle trips, and about 9,401 people entering Hong Kong on the afternoon of 19 October, up 366%, are later two-hour measurements. The units differ. One talk uses only one of those facts. If you choose a measured window, you may add that 200,000 is design capacity, and then stop. Do not also add the minutes or the bus fleet. Weekday traffic above 86 000 and weekend and holiday traffic near 140 000 are the Legislative Council reply of 4 November 2026. See speech.html#ex-huanggang-lcq. Do not attribute them to this Policy Address sentence, and do not put them in the same talk as the two two-hour windows. The table in Legislative Council Question 9 of 18 November, 88 416 and 141 583 for 12 October to 15 November, is speech.html#ex-huanggang-lcq9. Do not put that table in this sentence or with the two windows either. The XRL Hong Kong Section figures in the other Question 9, of 25 November, a daily average of about 90 000 and a highest day of about 149 000 in 2026, are speech.html#ex-wek-lcq9-1125. They are not Huanggang figures. Do not put them in this sentence, or with 86 000, 88 416, or the two windows. The Northern Link Spur Line target of commissioning by 2034 or earlier is the transport agreement of 10 November 2026. See speech.html#ex-nol-huanggang. It is not this Policy Address sentence, and it is not an ImmD performance figure. Do not put it in the same talk as 86 000 or about 200,000.",
      biteZh: "皇崗的一地兩檢讓旅客少走一次。一次放行的意思是兩邊查完才放。如果我要加事實，我只加一個：10 月 12 日早上 6 時 30 分已開通，或 24 小時旅客和客運車輛，或一個兩小時實測（開通早上 5,170 出入境人次，或重陽下午約 9,401 人南下入境）。選了實測就說明它不是每日約 20 萬的設計流量，也不是全日總數。不再加年報的人次。",
      biteEn: "Co-location at Huanggang means the passenger moves once. One release means release after the inspection, not instead of it. If I add a fact, I add only one: that it opened at 6:30 a.m. on 12 October, or that passengers and passenger vehicles clear around the clock, or one two-hour measurement (5,170 trips in and out on opening morning, or about 9,401 people entering Hong Kong on the Chung Yeung afternoon). If I choose a measurement, I say it is not the design flow of about 200,000 a day, and not the day’s total. I do not add the annual report’s passenger total.",
      href: "speech.html#ex-huanggang",
      linkZh: "皇崗 1-2-3 示例",
      linkEn: "Huanggang 1-2-3 example"
    }
  ],
  "全方位打擊非法勞工": [
    {
      layerZh: "印象 2｜五項，不要背罰則表",
      layerEn: "Impression 2, five measures, not a penalty table",
      meaningZh: "施政報告這段是五項：強化跨部門專責組、業界反黑工大使、網上巡邏和情報、檢視刑罰、針對性聯合行動，並減低潛在免遣返聲請人的經濟誘因。",
      meaningEn: "This Policy Address passage is five measures: strengthen the inter-departmental task force, appoint trade ambassadors, patrol and gather intelligence online, review penalties, and run targeted joint operations, and reduce the economic incentive for potential non-refoulement claimants.",
      angleZh: "僱主最高罰款 50 萬港元及監禁 10 年是角度筆記，不是這一段的原文。年報的 2,600 人是聲請不獲確立後的遣離，不要塞進「五項」裡當同一個數字。",
      angleEn: "An employer’s maximum fine of HK$500,000 and 10 years is the angles note, not the wording of this paragraph. The report’s 2,600 people are removals after a claim was not substantiated. Do not drop that figure into the “five measures” as if it were the same statistic.",
      biteZh: "打黑工我只講施政報告的五項：專責組、大使、網上巡邏、檢視刑罰、聯合行動。目的是本地工人優先，也是減少違法受僱的誘因。罰則和年報遣返數字我另說出處，不混在這一句。",
      biteEn: "On illegal employment I say only the five Policy Address measures: the task force, ambassadors, online patrols, a review of penalties, and joint operations. The purpose is local workers’ priority, and fewer reasons to employ people illegally. The penalty and the annual-report removal figure get their own sources. They do not share this sentence.",
      href: "speech.html#ex-enforce",
      linkZh: "執行示例",
      linkEn: "Enforcement example"
    }
  ],
  "香港第一個五年規劃，對接國家「十五五」": [
    {
      layerZh: "印象 1｜兩份文件的關係",
      layerEn: "Impression 1, how the two documents relate",
      meaningZh: "五年規劃是未來五年的方向；施政報告是落實該規劃的年度安排。接到入境處，只留人才、人流和規則。",
      meaningEn: "The five-year plan is the direction for five years. The Policy Address is the year’s arrangement for carrying it out. What belongs to ImmD is talent, passenger flow and the rules.",
      angleZh: "接到入境處時只留三樣：人才入境、口岸人流、大灣區機制。其餘產業段落不要背。",
      angleEn: "When you connect it to ImmD, keep only three things: talent admission, port passenger flow, and Greater Bay Area mechanisms. Do not recite the industry paragraphs.",
      biteZh: "我不會背五年規劃。我只記它和施政報告的關係：規劃是方向，施政報告是這一年怎樣做。對主任來說，那就是人才、口岸人流，和兩地規則怎樣對得上。",
      biteEn: "I would not recite the five-year plan. I remember only how it relates to the Policy Address: the plan is the direction, and the Policy Address is what this year does about it. For an officer that means talent, passenger flow at the ports, and whether the rules on the two sides meet.",
      href: "speech.html#impression",
      linkZh: "先造印象 1",
      linkEn: "Build impression 1 first"
    }
  ],
  "「十五五」開局與大灣區人員往來": [
    {
      layerZh: "印象 2｜軟聯通才是入境處的句子",
      layerEn: "Impression 2, soft connectivity is ImmD’s sentence",
      meaningZh: "硬聯通是基建，軟聯通是規則和機制，心聯通是居民往來。全文還有產業和國際交往，那些不是這一則演講的材料。",
      meaningEn: "Hard connectivity is infrastructure, soft connectivity is rules and mechanisms, and heart connectivity is contact among residents. The rest of the passage is industry and international engagement. That is not material for this talk.",
      angleZh: "入境處站在軟聯通：人怎樣合法往來、證件和逗留條件怎樣對得上。不要把「心聯通」說成免檢查。",
      angleEn: "ImmD stands in soft connectivity: how people move lawfully, and how documents and conditions of stay match. Do not describe heart connectivity as no inspection.",
      biteZh: "大灣區和入境處有關的一句，是規則對得上，人才能往來。基建和產業我不會在即席演講裡展開。便利的人走得快，條件仍然在。",
      biteEn: "The one Greater Bay Area line that belongs to ImmD is that people can move when the rules meet. I would not open infrastructure or industry in an impromptu talk. Eligible people move faster, and the conditions are still there.",
      href: "speech.html#ex-flow",
      linkZh: "人流示例",
      linkEn: "Flow example"
    }
  ],
  "入境事務處2025年年報": [
    {
      layerZh: "印象 2｜人流，只講一個數字",
      layerEn: "Impression 2, passenger flow, one figure",
      meaningZh: "約 3.35 億人次、較 2024 年約 +12%、超過 2019 年約 3 億，說明的是量。e-道年齡 11 歲下調至 7 歲，以及機場容易飛 e-道以容貌識別、無須出示實體證件，說明的是合資格的人怎樣走。第五次 Skytrax 只可作輕收結。",
      meaningEn: "About 335 million movements, about 12% more than in 2024, above the 2019 record of about 300 million, is the volume. The e-Channel age moving from 11 to 7, and Easy Fly e-Channel at the airport with facial recognition and no physical document, is how eligible people move. A fifth Skytrax award is only a light close.",
      angleZh: "人多了，檢查沒有取消。自助通關是分流，判斷沒有交給機器。",
      angleEn: "More people did not cancel the check. Self-service clearance is streaming. Judgement has not been handed to a machine.",
      biteZh: "年報序言撮要：2025 年約 3.35 億人次，比 2024 年多約 12%。我只加一個配套：e-道年齡降到 7 歲，或機場容易飛 e-道。第一句是便利給合資格的人，最後一句是判斷仍在主任手上。",
      biteEn: "The annual-report foreword digest: about 335 million movements in 2025, about 12% more than in 2024. I add only one companion: the e-Channel age down to 7, or Easy Fly e-Channel at the airport. The first line is facilitation for eligible people. The last line is that judgement stays with the officer.",
      href: "speech.html#ex-flow",
      linkZh: "人流示例",
      linkEn: "Flow example"
    },
    {
      layerZh: "印象 2｜證件和人才，不要和人次綁在一起",
      layerEn: "Impression 2, documents and talent, not tied to the passenger total",
      meaningZh: "換證約 746 萬人、換證率約 93%；174 個國家或地區給予特區護照免簽證或落地簽證；序言說配合人才入境政策和電子簽證，以及十五五支持香港作為國際高端人才集聚的方向。",
      meaningEn: "About 7.46 million identity cards replaced, a rate of about 93%. 174 countries and territories offer visa-free access or visa on arrival to HKSAR passport holders. The foreword says ImmD supports talent-admission policies and electronic visas, and that the 15th Five-Year Plan proposals support Hong Kong as a hub for high-end international talent.",
      angleZh: "證件可信，人才通道才有意義。逾 23 萬人和假學歷個案不在年報這八點裡，要講就改口說角度筆記。4 710 宗同樣不在年報這八點裡，見 speech.html#ex-talent-list-lcq17-1209。",
      angleEn: "A talent route means something only if the document is trustworthy. “More than 230,000” and the fake-credential case are not in these eight annual-report points. If you use them, say they are the angles notes. The 4 710 is not in these eight points either. See speech.html#ex-talent-list-lcq17-1209.",
      biteZh: "年報如果我拿來講證件，就講約 746 萬人換領、約 93%，或者 174 個地方給特區護照免簽或落地簽。人才那句只說到配合政策和電子簽證。我不把 3.35 億人次再講一次。",
      biteEn: "If I use the annual report for documents, I say about 7.46 million cards replaced, about 93%, or 174 places offering visa-free access or visa on arrival to the HKSAR passport. The talent line only says ImmD supports the policies and electronic visas. I do not quote 335 million movements again.",
      href: "speech.html#ex-talent",
      linkZh: "人才示例",
      linkEn: "Talent example"
    },
    {
      layerZh: "印象 2｜遣離，不要改寫成聲請成功率",
      layerEn: "Impression 2, removal, not rewritten as a claim success rate",
      meaningZh: "2025 年遣離超過 2,600 名免遣返聲請不獲確立人士，較前一年增加約 18%。",
      meaningEn: "In 2025 more than 2,600 people whose non-refoulement claims were not substantiated were removed, about 18% more than the year before.",
      angleZh: "這是不獲確立之後的執行。不能用來宣稱所有聲請都是濫用，也不能代替施政報告的五項打黑工。",
      angleEn: "This is enforcement after a claim was not substantiated. It cannot be used to say every claim is abusive, and it does not replace the five illegal-employment measures in the Policy Address.",
      biteZh: "年報這句我只會這樣說：2025 年遣離超過 2,600 名聲請不獲確立的人士，約多 18%。它說明執行，不說明每一個聲請人都在濫用。遣送和遞解我仍然分開。",
      biteEn: "I would say the annual-report line only like this: in 2025 more than 2,600 people whose claims were not substantiated were removed, about 18% more than the year before. It shows enforcement. It does not show that every claimant is abusing the system. I still keep removal apart from deportation.",
      href: "speech.html#ex-enforce",
      linkZh: "執行示例",
      linkEn: "Enforcement example"
    }
  ],
  "粵艇南下": [
    {
      layerZh: "印象 2｜名單先交，人仍要受檢",
      layerEn: "Impression 2, the list is filed first; people are still examined",
      meaningZh: "2026 年 10 月 16 日的首航儀式標誌「粵艇南下」正式實施。牽頭的是運輸及物流局和海事處。五艘是儀式上迎接的廣東籍遊艇，不是入境處的人次。離岸 20 海里和抗浪不少於兩米，是船的申請條件。六個指定口岸是內地離境查驗，不是香港的陸地管制站，也不是皇崗。",
      meaningEn: "The maiden-voyage ceremony on 16 October 2026 marks the official start of southbound travel for Guangdong yachts. Transport and Logistics and the Marine Department lead it. The five yachts were welcomed at the ceremony. They are not an ImmD passenger count. An offshore range of 20 nautical miles and wave resistance of not less than 2 metres are conditions for the vessel to apply. The six designated ports are Mainland departure inspection, not a Hong Kong land control point, and not Huanggang.",
      angleZh: "入境處守的是船上的人。抵港前最遲 24 小時經海事處電子業務系統提交的船員及乘客名單，是預先申報，供預先審核。准許入境要等人受檢。人要按確認電郵到指定認可碇泊處，或在入港後及離港前 24 小時內由船長或代表帶同全員旅行證件到港口管制組。身份、逗留條件和例外仍由人員判斷。近 300 人的本地知識資格、約 3,500 億港元的遊艇市場和超過 1,100 個泊位，都不是入境處的成績。指引裡的 30 小時是衞生署自由無疫通行證，不是這份名單的時限。",
      angleEn: "ImmD’s gate is the people on board. The crew and passenger list submitted through the Marine Department’s Electronic Business System no later than 24 hours before arrival is an advance declaration for pre-checking. Permission to land waits until the people are examined. People clear immigration at the approved anchorage named in the acknowledgement email, or the master or a representative brings everyone’s travel documents to the Harbour Control Section within 24 hours after arrival and within 24 hours before departure. Identity, conditions of stay and exceptions stay with an officer. Nearly 300 local-knowledge qualifications, a yacht-market figure of about HK$350 billion, and more than 1,100 berths are not ImmD results. In the procedure guide, 30 hours is the Department of Health’s free pratique, not the deadline for this list.",
      biteZh: "遊艇可以南下，但人仍要過入境檢查。我只加一個入境處事實：抵港前最遲 24 小時經 eBS 交船員和乘客名單。名單交了，人仍要受檢。如果我在港口管制組當值，船的錨位歸海事處，人的證件歸我。",
      biteEn: "Yachts may travel southbound, but people still clear immigration. I add only one ImmD fact: the crew and passenger list goes in through eBS no later than 24 hours before arrival. A submitted list still leaves the people to be examined. If I were on duty at the Harbour Control Section, the anchorage would be the Marine Department’s, and the documents would be mine.",
      href: "speech.html#ex-yachts",
      linkZh: "粵艇南下 1-2-3 示例",
      linkEn: "Southbound-yacht 1-2-3 example"
    }
  ],
  "刊物目錄（年報、新聞公報）": [
    {
      layerZh: "印象 1｜你怎樣跟進部門",
      layerEn: "Impression 1, how you follow the department",
      meaningZh: "這是目錄。新一年年報上載後，站內撮要才會改年份。",
      meaningEn: "This is an index, not a new figure. The digest on this site changes year only after a new annual report is uploaded.",
      angleZh: "被問「你如何認識部門」時，答年報、工作回顧和新聞公報，不答補習筆記。",
      angleEn: "If you are asked how you follow the department, name the annual report, the year-in-review and press releases, not revision notes.",
      biteZh: "我跟進部門靠三樣：年報、處長的工作回顧、新聞公報。筆記幫我記住哪一層印象，數字以官網為準。",
      biteEn: "I follow the department through three things: the annual report, the Director’s year-in-review, and press releases. Notes help me remember which impression a fact belongs to. The figures follow the official site.",
      href: "speech.html#impression",
      linkZh: "1-2-3 方法",
      linkEn: "The 1-2-3 method"
    }
  ]
};

/* Plain reading of thin excerpts. Official summary/bullets stay; these sentences say what they mean.
   refresh_news.py rewrites news.json, so the reading lives here. */
var EXCERPT_ANALYSIS = {
  "入境事務處二○二五年工作回顧": {
    zh: {
      after: [
        "這篇是處長在新聞發布會上的年度口述。本頁留下的撮要講的是部門怎樣定位自己：作為維護國家安全的一環，按適用法例和現行入境政策守護南大門，同時配合特區政府的施政。它沒有在這段撮要裡列出人次、換證或遣返數字。那些數字在下面的年報序言，不要把兩篇當成同一組統計。"
      ]
    },
    en: {
      after: [
        "This is the Director’s year-in-review at a press conference. The digest kept here is how the department describes itself: part of safeguarding national security, applying the law and current immigration policy, guarding the southern gateway, and supporting the Government’s agenda. This extract does not list passenger, identity-card or removal figures. Those figures are in the annual-report foreword below. Do not treat the two texts as one set of statistics."
      ]
    }
  },
  "大灣區校園畢業生留港／回港就業": {
    zh: {
      after: [
        "大灣區校園畢業生可以繼續納入「留港／回港就業安排」，試行再延長兩年，讓更多這類畢業生留港或回港工作。對象是這些校園的畢業生，仍有畢業和院校條件。延長兩年之後，它仍然是試行，沒有自動批准。"
      ]
    },
    en: {
      after: [
        "Graduates of Hong Kong universities’ Greater Bay Area campuses stay in the Immigration Arrangements for Non-local Graduates. The trial is extended for two years so more of them can stay or return to work. It covers those graduates, and graduation and institution conditions still apply. After the two-year extension, it is still a trial. Nobody is approved automatically. Eligibility still has to be met."
      ]
    }
  },
  "高才通續簽要求放寬": {
    zh: {
      after: [
        "指定公營機構支持的初創科企經營者，高才通續簽可以少交公司收入證明，因為創業初期收入不穩。其他高才通申請人沒有這項豁免。身份、學歷和其他續簽條件仍然要核對。2026 年 3 月起提早三個月交延長申請，改的是遞表時間，要另外記。"
      ]
    },
    en: {
      after: [
        "Operators of start-ups supported by designated public organisations may submit less proof of company income when they renew a Top Talent Pass, because income is unstable at the start. Other Top Talent Pass applicants do not get that exemption. Identity, qualifications and the other renewal conditions are still checked. From March 2026, applying three months early to extend a stay changes when the form is filed. Keep that as a separate measure."
      ]
    }
  },
  "擴大「特邀人士入境便利計劃」": {
    zh: {
      after: [
        "計劃由東盟擴到中亞和中東，所有政策局和部門都可以發邀請，目的是經貿和交流。對象是持邀請的訪客。一般旅客的免簽名單沒有改。管制站仍要核對這個人是不是被邀請的那一個，以及逗留條件是否相符。"
      ]
    },
    en: {
      after: [
        "The scheme now reaches Central Asia and the Middle East as well as ASEAN, and every bureau and department may issue an invitation, for business and exchanges. It covers invited visitors. The general visa-free list for ordinary travellers stays as it is. The invitation explains the purpose of the visit. At the control point the officer still checks that this is the person invited, and that the conditions of stay match."
      ]
    }
  },
  "新增短期培訓簽證類別": {
    zh: {
      after: [
        "短期培訓簽證多了一種合法來港的理由：上政府政策局和部門認可的課程，對應「區域培訓中心」。逗留理由是課程。人如果轉去做課程以外的受僱，問題回到逗留條件。「已經有簽證」不能帶過。"
      ]
    },
    en: {
      after: [
        "The short-term training visa adds a lawful reason to come: a course recognised by a government bureau or department, as part of making Hong Kong a regional training centre. The reason for the stay is the course. If the person takes employment outside the course, the question is a breach of the conditions of stay. “I already have a visa” does not answer it."
      ]
    }
  },
  "港珠澳大橋「智通行」先導計劃": {
    zh: {
      after: [
        "今年 12 月，大橋香港口岸試行車上無感通關。人工智能配合人面辨識，認出已登記、合資格的跨境私家車司機和乘客。步行旅客和未登記的車不在這項試驗裡。「無感」是少一次停車和出示證件。身份仍然要被識別。未登記、系統對不上，或證件有疑問的人，要停下來受檢。",
        "約 20 秒、年滿 11 歲，以及「無感e-道」截至 11 月 8 日逾 79 000 人登記、使用超過 200 000 人次，是 2026 年 11 月 11 日立法會十一題，不是這一句施政報告。約 20 秒是尚未推出的先導預計，不是已經全線實施。北環線的二○三四年和約 11 分鐘也不在這一則。"
      ]
    },
    en: {
      after: [
        "From December, the Hong Kong Port of the Hong Kong-Zhuhai-Macao Bridge pilots clearance without leaving the car. AI and facial recognition identify drivers and passengers of cross-boundary private cars who have already registered and are eligible. Walk-up passengers and cars that are not registered are outside this pilot. “Contactless” means one less stop and one less document produced. Identity is still identified. Someone who is not registered, whom the system does not match, or whose document is doubtful, stops for examination.",
        "About 20 seconds, the age of 11, and the Seamless e-Channel count of over 79 000 persons enrolled and patronage exceeding 200 000 up to 8 November, are Legislative Council Question 11 of 11 November 2026. They are not this Policy Address sentence. About 20 seconds is an estimate for a pilot that has not yet been launched. It is not implementation across the network. The Northern Link year 2034 and the about 11 minutes are not in this item either."
      ]
    }
  },
  "皇崗口岸「一地兩檢」": {
    zh: {
      after: [
        "施政報告這句是計劃：重建後的皇崗口岸預計今年第四季啟用。旅客在同一地點完成兩邊檢查，模式叫「合作查驗、一次放行」，所以少走一次、少排一次隊。使用皇崗的旅客和兩邊的查驗人員都會碰到這個模式。兩邊查完，才一次放行。兩套法律仍然分開。這一句維持施政報告的原文，開通事實用下一則公報。",
        "開通是另一份文件，接的是同一件事。保安局與深圳市人民政府口岸辦公室 2026 年 10 月 9 日的聯合公布寫明：港方口岸區及相關延伸區自 2026 年 7 月 31 日零時起依照香港法律實施管轄；口岸於 2026 年 10 月 12 日上午 6 時 30 分正式開通，為旅客和客運車輛提供 24 小時通關，同時暫停往來深圳皇崗口岸臨時旅檢樓和香港落馬洲管制站的旅檢服務。這份公布沒有寫設計人次。每日約 20 萬人次、北環線支線開通後約 30 萬人次，是 2026 年 7 月 17 日政府公布的設計流量，不是這份 7 月公布裡的實際人次。同日那份公布亦把日後的旅客整體通關時間寫成由約 30 分鐘縮至約 5 分鐘。車輛由約 10 分鐘至少於 2 分鐘，則見行政長官 10 月 11 日開通儀式致辭，和旅客那一組時間一併說成宣布的設計改善，不要說成通關分鐘的實測。應考時用時事頁「新皇崗口岸」那一張卡，把計劃和開通說成一層印象。運輸署 10 月 16 日的巴士班次和「香港出行易」按鈕不是入境處的成績。開通之後的兩小時實測是另一個出處，見下一則，不要說成 7 月公布或 10 月 9 日公報已經寫了人次。",
        "實測是兩小時窗口，不是設計流量，也不是全日總數。政府新聞網 2026 年 10 月 12 日引述保安局局長鄧炳強：開通當日上午 6 時 30 分至 8 時 30 分，皇崗錄得 5,170 人次出入境，較落馬洲口岸平日同時段上升約六成；車流 953 架次，較平日同時段高出約三成。車流那句沒有再寫「落馬洲」。保安局 2026 年 10 月 19 日新聞公報：當日下午 2 時至 4 時，約 9,401 名旅客經皇崗口岸入境回港，較皇崗口岸／落馬洲管制站過往同期上升 366%（上升超過三倍半）。兩個數字口徑不同，不能相加，也不能和每日約 20 萬相減。同一份 10 月 19 日公報寫入境處的操作：口岸通公布輪候時間、呼籲合資格市民預先登記「合作查驗」自助通道、L4 入境大堂通道全開，並視乎人流聯同警務處在 L4 及 L2 分流；保安局聯同各部門按需要靈活調配人手。約 120 架專營巴士、40 架專線小巴、130 架跨境巴士是運輸署安排，不是入境處成績。預先登記的應用程式是入境處 10 月 6 日公報的「香港e-道」，通道和櫃枱數目留在那一則，不要和這兩個窗口放在同一則。一則演講只選一個窗口。"
      ]
    },
    en: {
      after: [
        "This Policy Address sentence is the plan: the rebuilt Huanggang Port was expected to open in the fourth quarter. Passengers complete both sides’ checks in one place, under “joint inspection, one release”, so they move and queue once. Passengers using Huanggang and officers on both sides meet this mode. Both sides finish the check, then one release. The two legal systems stay separate. Keep this as the Policy Address wording. The opening facts belong to the next announcement.",
        "The opening is a different document about the same project. The joint announcement of 9 October 2026, by the Security Bureau and the Shenzhen Municipal People’s Government Port Office, states that the Hong Kong port area and the related extended areas have been administered under Hong Kong law since 00:00 on 31 July 2026. The port opened at 6:30 a.m. on 12 October 2026, with 24-hour clearance for passengers and passenger vehicles, and passenger clearance between the temporary passenger building at Shenzhen Huanggang Port and Hong Kong’s Lok Ma Chau Control Point was suspended. That announcement does not state a design throughput. About 200,000 passenger trips a day, and about 300,000 after the Northern Link spur line opens, is the design flow in the government announcement of 17 July 2026, not a measured count inside that July announcement. That same July announcement also states the future overall passenger clearance time as about 30 minutes down to about 5. Vehicles from about 10 minutes to under 2 minutes are in the Chief Executive’s opening-ceremony speech on 11 October. Say that pair as an announced design improvement, not as a measured clearance time in minutes. In the exam, use the “new Huanggang Port” card on the current-affairs page, and say the plan and the opening as one impression. The Transport Department’s bus headways and HKeMobility button of 16 October are not an ImmD result. The two-hour measurements after the opening are a different source. They are in the next paragraph. Do not say the July announcement or the 9 October announcement already stated those counts.",
        "A measurement here is a two-hour window. It is not the design flow, and it is not the day’s total. news.gov.hk on 12 October 2026 quotes the Secretary for Security: from 6:30 a.m. to 8:30 a.m. on opening day, Huanggang recorded 5,170 passenger trips in and out, about 60% higher than Lok Ma Chau Control Point in the same period on a normal day, and 953 vehicle trips, about 30% higher than the same period on a normal day. That vehicle sentence does not repeat “Lok Ma Chau”. The Security Bureau release of 19 October 2026 states that from 2 p.m. to 4 p.m. about 9,401 passengers entered Hong Kong via Huanggang, 366% higher than the same period in the past at the Huanggang Port / Lok Ma Chau Control Point (an increase of more than three and a half times). The two units differ. Do not add them, and do not subtract them from about 200,000 a day. The same 19 October release records ImmD’s measures: waiting times on 「口岸通」, a call for eligible residents to pre-register for the “joint inspection” self-service channel, all channels open in the L4 arrival hall, and diversion with the Police on L4 and L2 depending on the flow. The Security Bureau said the departments would deploy staff flexibly as needed. About 120 franchised buses, 40 green minibuses and 130 cross-boundary coaches are a Transport Department arrangement, not an ImmD result. The app for pre-registration is 「香港e-道」, in ImmD’s release of 6 October. Leave that release’s channel and counter counts out of the same talk as these two windows. One talk uses only one window."
      ]
    }
  },
  "全方位打擊非法勞工": {
    zh: {
      after: [
        "五項用來減少聘用沒有許可的人，也減少有人為了工作而來港、其後走上免遣返聲請的經濟誘因。五項都是手段：強化跨部門專責組並檢視成員、在個別行業找「反黑工大使」收集情報和做宣傳、用科技做網上巡邏、檢視刑罰以求更有阻嚇力、以及針對性的跨部門聯合行動。受影響的是僱主、不符合逗留條件而工作的人，和參與執法的部門。這一段沒有寫出罰款或監禁年期；角度筆記裡的僱主最高罰款 50 萬港元及監禁 10 年是另一個出處，不要說成施政報告這段的數字。"
      ]
    },
    en: {
      after: [
        "This is about making it less worthwhile to employ someone who has no permission to work, and about reducing the economic pull for people who might later make a non-refoulement claim. The five items are the means: strengthen the inter-departmental task force and review who sits on it, appoint trade ambassadors in selected sectors to gather intelligence and publicise the rules, use technology for online patrols, review penalties so the courts can pass more deterrent sentences, and run targeted joint operations. It affects employers, people working in breach of their conditions of stay, and the departments that enforce the rules. This paragraph does not state a fine or a term of imprisonment. The angles note of an employer’s maximum fine of HK$500,000 and 10 years is a different source. Do not attribute it to this Policy Address passage."
      ]
    }
  },
  "香港第一個五年規劃，對接國家「十五五」": {
    zh: {
      after: [
        "今年是國家「十五五」開局之年。香港寫了自己第一份五年規劃，用來對接國家規劃。五年規劃定未來五年的方向，施政報告則是這一年怎樣落實、行政長官當年的重點。中間關於經濟和民生的句子是全港的方向，不要背成主任的職責。接到入境處時只留三件相關的事：人才怎樣進來、口岸人流怎樣處理、大灣區的規則和機制怎樣對得上。"
      ]
    },
    en: {
      after: [
        "Read this as how two documents relate. This year is the first year of the national 15th Five-Year Plan. Hong Kong has written its own first five-year plan so that it lines up with the national plan. The five-year plan sets the direction for five years. The Policy Address is how that direction is carried out this year, and what the Chief Executive is prioritising now. The sentences about the economy and livelihoods are for Hong Kong as a whole. Do not memorise them as an officer’s duties. What belongs to ImmD is three things only: how talent is admitted, how port passenger flow is handled, and how Greater Bay Area rules and mechanisms match."
      ]
    }
  },
  "「十五五」開局與大灣區人員往來": {
    zh: {
      after: [
        "大灣區協同發展裡，和入境處直接有關的是「軟聯通」：人要合法往來，證件、簽證和逗留條件就要對得上。「硬聯通」是口岸和橋，「心聯通」是居民往來，檢查仍然在。後面還有產業、創新和「一帶一路」。那些句子這一則不展開。"
      ]
    },
    en: {
      after: [
        "This is about how people move inside Greater Bay Area cooperation. The text splits the work into “hard connectivity” of infrastructure, “soft connectivity” of rules and mechanisms, and “heart connectivity” among residents, then goes on to industry, innovation and the Belt and Road. What belongs directly to ImmD is soft connectivity: lawful movement depends on documents, visas and conditions of stay matching. Hard connectivity is ports and bridges. Heart connectivity is contact among residents. The check stays. Do not develop the industry and international-organisation sentences in this item."
      ]
    }
  },
  "入境事務處2025年年報": {
    zh: {
      after: [
        "下面八點來自年報序言撮要。每一點先給事實，再說它影響誰。全文仍以年報為準。"
      ],
      points: [
        "2025 年全港進出境約 3.35 億人次，比 2024 年多約 12%，也超過 2019 年約 3 億的紀錄。這是全港總量。口岸比疫前更忙。人多了仍然要分流：合資格的人走得快，有疑問的人停下來。",
        "e-道合資格年齡由 11 歲降到 7 歲，適用於持智能身份證的香港永久性居民，以及持指定電子旅行證件的過境和訪港旅客。兒童的身份仍然要核對。證件不符、系統對不上，或需要同行大人處理的情況，仍然回到櫃檯。",
        "機場入境可以少一次拿出證件。合資格香港居民用容貌識別核實身份，不用出示實體證件，也不用掃描非觸式 e-道二維碼。受影響的是這批合資格居民。未符合資格或系統認不出的人，不能當成已經通關。",
        "序言說入境處配合人才入境政策和電子簽證，以及《「十五五」規劃建議》支持香港作為國際高端人才集聚的方向。這句沒有新配額，也沒有批准人數。別頁的「逾 23 萬人」不要安到這一句上。",
        "舊智能身份證已經不能再用。換證計劃完結後，舊證在 2025 年分兩階段失效；約 746 萬人已換領，換證率約 93%。受影響的是尚未換領、仍拿舊證的人。管制站和人事登記認的是仍有效的證，不能假設舊證過關或辦證仍然可以。",
        "截至 2025 年年底，174 個國家或地區給香港特區護照持有人免簽證或落地簽證。這是護照在外地的待遇。不要說成所有訪客都免簽進入香港。",
        "2025 年遣離超過 2,600 名免遣返聲請不獲確立的人士，比前一年多約 18%。這是聲請完結之後的執行。不要把它當成聲請成功率，也不要和遞解混成同一種權力。",
        "入境處第五次獲得 Skytrax「全球最佳機場出入境服務大獎」。它說明便利和秩序可以同時存在。執法人次和遣返數字用上面的年報點，不要用這個獎代替。"
      ]
    },
    en: {
      after: [
        "The eight points below come from the foreword digest. Each point gives the fact, then who it affects. The full report still prevails."
      ],
      points: [
        "In 2025 Hong Kong recorded about 335 million arrivals and departures, about 12% more than in 2024, and above the 2019 record of about 300 million. That is the total for the whole territory. The ports are busier than before the pandemic. A larger flow still has to be streamed: eligible people move faster, and a doubtful case stops.",
        "The eligible age for e-Channel goes from 11 to 7, for Hong Kong permanent residents holding a smart identity card and for specified visitors and transit passengers holding an electronic travel document. A child’s identity is still checked. A document that does not match, a system that does not recognise the person, or a case that needs the accompanying adult, still comes back to an officer.",
        "This is one less time a document is produced at the airport. Eligible Hong Kong residents verify identity by facial recognition, without a physical document and without scanning a contactless e-Channel QR code. It affects that eligible group. Someone who is not eligible, or whom the system does not recognise, has not been cleared.",
        "The foreword says ImmD supports the talent-admission policies and electronic visas, and that the 15th Five-Year Plan proposals support Hong Kong as a hub for high-end international talent. The sentence states no new quota and no approval figure. Do not attach the “more than 230,000” from another page to this line.",
        "This says the old smart identity card can no longer be used. After the replacement exercise, old cards ceased to be valid in two phases in 2025. About 7.46 million people had replaced theirs, a rate of about 93%. It affects people who still hold an old card. Control points and registration of persons recognise a card that is still valid. An old card is not a reason to assume clearance or a counter service will proceed.",
        "By the end of 2025, 174 countries and territories offered visa-free access or visa on arrival to HKSAR passport holders. That is how the passport is treated abroad. Do not say it means every visitor enters Hong Kong visa-free.",
        "In 2025 more than 2,600 people whose non-refoulement claims were not substantiated were removed, about 18% more than the year before. That is enforcement after a claim has ended. Do not treat it as a success rate for claims, and do not merge it with deportation.",
        "ImmD received the Skytrax award for the world’s best airport immigration service for the fifth time. It shows that facilitation and order can exist together. Use the passenger and removal points above for those figures. Do not replace them with this award."
      ]
    }
  },
  "刊物目錄（年報、新聞公報）": {
    zh: {
      after: [
        "這是入境處放年報和新聞公報的目錄。用它找全文。目錄頁本身沒有今年的人次。新一年年報上載之後，本站的更新腳本才會改指到最新年份。"
      ]
    },
    en: {
      after: [
        "This is ImmD’s index of annual reports and press releases. Use it to find the full text. The index page does not state this year’s passenger total. After a new annual report is uploaded, this site’s update script points at the latest year."
      ]
    }
  }
};
