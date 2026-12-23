// Built by tools/build.py from content/library.json. Don't edit by hand.
window.POST_IDEAS = {
 "campaign": "post-ideas",
 "audiences": [
  {
   "id": "creator",
   "label": "Creator",
   "who": "You post your own work on Instagram, TikTok or YouTube."
  },
  {
   "id": "agency",
   "label": "Agency",
   "who": "You run social media for clients, or sell it as a service."
  },
  {
   "id": "builder",
   "label": "Builder",
   "who": "You build automations and AI agents, with Claude Code or the Blotato API."
  }
 ],
 "platforms": [
  {
   "id": "reels",
   "label": "Instagram Reels",
   "format": "short",
   "cta_screen": "Your face, with {WORD} as text on screen",
   "cta": "If you want me to send you the link, hit follow and comment {WORD} and I'll DM you.",
   "caption_end": "Hit follow and comment {WORD} and I'll DM you the link. #ad It's an affiliate link: I earn a commission if you buy.",
   "link_label": "The DM your commenters get",
   "link_text": "Here's the link. Try Blotato free for 7 days: {LINK} (affiliate link)",
   "tip": "In Blotato, set up a DM automation for the word {WORD} with this message. Put the same link in your bio."
  },
  {
   "id": "tiktok",
   "label": "TikTok",
   "format": "short",
   "cta_screen": "Your face, or your profile page",
   "cta": "The link is in my bio.",
   "caption_end": "Link in my bio. #ad It's an affiliate link: I earn a commission if you buy.",
   "link_label": "Your bio link",
   "link_text": "{LINK}",
   "tip": "Blotato's DM automation works on Instagram and Facebook. On TikTok, the link goes in your bio."
  },
  {
   "id": "shorts",
   "label": "YouTube Shorts",
   "format": "short",
   "cta_screen": "Your face, or your channel page",
   "cta": "The link is on my channel page.",
   "caption_end": "Link on my channel page. #ad It's an affiliate link: I earn a commission if you buy.",
   "link_label": "Your channel link",
   "link_text": "{LINK}",
   "tip": "Links in a Short's description can't be clicked. Add your link to your channel page."
  },
  {
   "id": "youtube",
   "label": "Long YouTube video",
   "format": "long",
   "caption_end": "",
   "link_label": "First line of your description",
   "link_text": "Try Blotato free for 7 days: {LINK} (affiliate link: I earn a commission if you buy)",
   "tip": "The first line shows before \"more\", so the link goes there."
  }
 ],
 "examples": [
  {
   "id": "director",
   "source": "Sabrina's DIRECTOR Reel",
   "by": "Sabrina Ramonov",
   "kind": "Instagram Reel",
   "formats": [
    "short"
   ],
   "url": "https://www.instagram.com/p/Dg-jMsJziSt/",
   "hook": "Everybody's editing their videos with Claude, but nobody's showing you how.",
   "opening": "Everybody's editing their videos with Claude, but nobody's showing you how. It's actually really simple.",
   "why": [
    "It opens on a gap: everybody's doing it, nobody's showing how.",
    "It has 2 steps, then Blotato posts the video everywhere.",
    "It ends with 1 word to comment, so the guide goes out by DM."
   ],
   "word": "DIRECTOR",
   "caption": "Everybody's editing their videos with Claude, but nobody's showing you how. It's actually really simple. 2 steps, then Blotato posts it everywhere.",
   "scripts": {
    "creator": {
     "hooks": [
      "Everybody's editing their videos with Claude, but nobody's showing you how. My last video took me [N] minutes.",
      "Everybody's posting to every platform with Claude, but nobody's showing you how. It saves me [N] hours a week.",
      "Everybody's automating their DMs with Claude, but nobody's showing you how. Now every comment gets my link in seconds."
     ],
     "short": [
      [
       "0 to 3",
       "Your face",
       "{HOOK}"
      ],
      [
       "3 to 10",
       "Your screen, step 1",
       "It's actually really simple. Step 1: [your first step]."
      ],
      [
       "10 to 22",
       "Your screen, step 2. Then your Blotato calendar. Keep the name Blotato on screen",
       "Step 2: [your second step]. Then Blotato posts it everywhere."
      ]
     ]
    },
    "agency": {
     "hooks": [
      "Every agency is editing client videos with Claude, but nobody's showing you how. Our last video took [N] minutes.",
      "Every agency is posting for clients with Claude, but nobody's showing you how. It saves us [N] hours a week.",
      "Everybody's automating client DMs with Claude, but nobody's showing you how. Now every comment gets the client's link in seconds."
     ],
     "short": [
      [
       "0 to 3",
       "Your face",
       "{HOOK}"
      ],
      [
       "3 to 10",
       "Your screen, step 1",
       "It's actually really simple. Step 1: [your first step]."
      ],
      [
       "10 to 22",
       "Your screen, step 2. Then a client's Blotato calendar, name blurred. Keep the name Blotato on screen",
       "Step 2: [your second step]. Then Blotato posts it to every client account."
      ]
     ]
    },
    "builder": {
     "hooks": [
      "Everybody's building Claude agents that post for them, but nobody's showing you how. Mine saves me [N] hours a week.",
      "Everybody's connecting Claude to Instagram, but nobody's showing you how. Now every comment gets my link in seconds.",
      "Everybody's editing their videos with Claude, but nobody's showing you how. My last video took me [N] minutes."
     ],
     "short": [
      [
       "0 to 3",
       "Your face, or your agent's chat window",
       "{HOOK}"
      ],
      [
       "3 to 10",
       "Your screen, step 1",
       "It's actually really simple. Step 1: [your first step]."
      ],
      [
       "10 to 22",
       "Your screen, step 2. Then your Blotato calendar. Keep the name Blotato on screen",
       "Step 2: [your second step]. Then Claude posts it everywhere through Blotato."
      ]
     ]
    }
   }
  },
  {
   "id": "marketing",
   "source": "Sabrina's MARKETING Reel",
   "by": "Sabrina Ramonov",
   "kind": "Instagram Reel",
   "formats": [
    "short"
   ],
   "url": "https://www.instagram.com/p/Dg8PCczhsmD/",
   "hook": "Claude can automate Instagram reels??",
   "opening": "Claude killed my social media. 41.9 million views in 30 days. But everyone thinks this cost a lot of money. This cost me basically nothing. Just open Claude or ChatGPT, then do this.",
   "why": [
    "The text on screen is a question people are already asking.",
    "The first spoken line is a real number and a time span.",
    "It answers the doubt straight away: \"This cost me basically nothing.\"",
    "The steps are shown on screen, not spoken, so it stays short."
   ],
   "word": "MARKETING",
   "caption": "Claude can automate Instagram Reels?? Everyone thinks this cost a lot of money. This cost me basically nothing. Just open Claude or ChatGPT, connect Blotato, then do this.",
   "scripts": {
    "creator": {
     "hooks": [
      "Claude killed my social media. [Your real number] views in [N] days.",
      "Claude can automate Instagram Reels?? I got [your real number] views in [N] days.",
      "[Your real number] views in [N] days. Everyone thinks this cost a lot of money. This cost me basically nothing."
     ],
     "short": [
      [
       "0 to 3",
       "Your real stats on screen",
       "{HOOK}"
      ],
      [
       "3 to 10",
       "Your face",
       "But everyone thinks this cost a lot of money. This cost me basically nothing."
      ],
      [
       "10 to 22",
       "Your steps as text on screen, ending on your Blotato calendar. Keep the name Blotato on screen",
       "Just open Claude or ChatGPT, connect Blotato, then do this."
      ]
     ]
    },
    "agency": {
     "hooks": [
      "Claude killed my client's social media. [Real number] views in [N] days.",
      "Claude can automate a client's Instagram Reels?? We got one client [real number] views in [N] days.",
      "[Real number] views in [N] days for a client. Every client thinks this costs a lot of money. It costs us basically nothing."
     ],
     "short": [
      [
       "0 to 3",
       "A client's real stats on screen, shared with their OK",
       "{HOOK}"
      ],
      [
       "3 to 10",
       "Your face",
       "But every client thinks this costs a lot of money. It costs us basically nothing."
      ],
      [
       "10 to 22",
       "Your steps as text on screen, ending on the client's Blotato calendar. Keep the name Blotato on screen",
       "We just open Claude or ChatGPT, connect Blotato, then do this."
      ]
     ]
    },
    "builder": {
     "hooks": [
      "Claude can automate Instagram Reels?? I got [your real number] views in [N] days.",
      "Claude killed my social media. [Your real number] views in [N] days.",
      "[Your real number] views in [N] days. Everyone thinks this is hard to build. It took me [N] minutes."
     ],
     "short": [
      [
       "0 to 3",
       "The question as text on screen",
       "{HOOK}"
      ],
      [
       "3 to 10",
       "Your face",
       "But everyone thinks this is hard to build. It took me basically nothing."
      ],
      [
       "10 to 22",
       "Your steps as text on screen, ending on your Blotato calendar. Keep the name Blotato on screen",
       "Just open Claude or ChatGPT, add Blotato as a connector, then do this."
      ]
     ]
    }
   },
   "image": "img/marketing.jpg"
  },
  {
   "id": "blitz",
   "source": "Sabrina's BLITZ Reel",
   "by": "Sabrina Ramonov",
   "kind": "Instagram Reel",
   "formats": [
    "short"
   ],
   "url": "https://www.instagram.com/p/Da0vGu6k5WI/",
   "hook": "I got 41.9 million views in 30 days using Claude and Blotato. No big team, no ad budget, 2 subscriptions total.",
   "opening": "Claude killed my social media. 41.9 million views in 30 days. Everyone thinks this costs a lot of money, that it costs a big team. It cost me basically nothing, just my Claude subscription and a Blotato subscription.",
   "why": [
    "The proof is on the cover: a real stats screenshot.",
    "The first line is a real number and a time span.",
    "It names the doubt, then answers it: 2 subscriptions, no big team.",
    "It offers a free guide for 1 comment, sent by DM."
   ],
   "word": "BLITZ",
   "caption": "I got [your real number] views in [N] days using Claude and Blotato. No big team, no ad budget, 2 subscriptions total.",
   "scripts": {
    "creator": {
     "hooks": [
      "I got [your real number] views in [N] days using Claude and Blotato. No big team, no ad budget, 2 subscriptions total.",
      "Claude killed my social media. [Your real number] views in [N] days.",
      "Sabrina Ramonov got 41.9 million views in 30 days using Claude and Blotato. No big team, no ad budget, 2 subscriptions total."
     ],
     "short": [
      [
       "0 to 3",
       "Your real stats screenshot, full screen",
       "{HOOK}"
      ],
      [
       "3 to 10",
       "Your face",
       "Everyone thinks this costs a lot of money, that it costs a big team."
      ],
      [
       "10 to 22",
       "Your 2 subscriptions on screen: Claude and Blotato",
       "It cost me basically nothing, just my Claude subscription and a Blotato subscription."
      ]
     ]
    },
    "agency": {
     "hooks": [
      "We got a client [real number] views in [N] days using Claude and Blotato. No big team, no ad budget.",
      "Claude killed my client's social media. [Real number] views in [N] days.",
      "We got a client [real number] views in [N] days. You can package this as a service and sell it to clients."
     ],
     "short": [
      [
       "0 to 3",
       "A client's real stats screenshot, shared with their OK",
       "{HOOK}"
      ],
      [
       "3 to 10",
       "Your face",
       "Everyone thinks this costs a big team. It cost us basically nothing, just a Claude subscription and a Blotato subscription."
      ],
      [
       "10 to 22",
       "The client's Blotato calendar, name blurred",
       "You can package it as a service and sell it to clients."
      ]
     ]
    },
    "builder": {
     "hooks": [
      "I got [your real number] views in [N] days using Claude and Blotato. No big team, no ad budget, 2 subscriptions total.",
      "Claude killed my social media. [Your real number] views in [N] days.",
      "[Your real number] views in [N] days. Everyone thinks this takes a big team. It took me 2 subscriptions."
     ],
     "short": [
      [
       "0 to 3",
       "Your real stats screenshot, full screen",
       "{HOOK}"
      ],
      [
       "3 to 10",
       "Your face",
       "Everyone thinks this costs a lot of money, that it costs a big team."
      ],
      [
       "10 to 22",
       "Claude posting through Blotato. Keep the name Blotato on screen",
       "It cost me basically nothing, just my Claude subscription and a Blotato subscription. Claude does the posting through Blotato."
      ]
     ]
    }
   },
   "image": "img/blitz.jpg"
  },
  {
   "id": "chatgpt",
   "source": "How to Automate Social Media Posts with ChatGPT",
   "by": "Sabrina Ramonov",
   "kind": "Long YouTube video",
   "formats": [
    "short",
    "long"
   ],
   "url": "https://www.youtube.com/watch?v=e0wH2RCn2DI",
   "hook": "I'm going to show you how to automate social media posts with ChatGPT.",
   "opening": "I'm going to show you how to automate social media posts with ChatGPT. I've grown from zero to 4 million followers with the help of AI agents to distribute my content everywhere. This stuff used to take me hours per week to post on multiple platforms, but now ChatGPT can do it for me automatically.",
   "why": [
    "The first line says exactly what you'll learn.",
    "Proof comes second: her real follower number, and the hours it used to take.",
    "Blotato arrives as the answer to a real problem: AI agents can't post to social media directly.",
    "She opens the live LinkedIn post on screen, so you see it worked."
   ],
   "word": "POST",
   "caption": "This used to take me hours per week, posting on multiple platforms. Now ChatGPT does it for me, through Blotato.",
   "scripts": {
    "creator": {
     "hooks": [
      "I'm going to show you how to automate social media posts with ChatGPT. It used to take me [N] hours per week.",
      "This stuff used to take me hours per week, posting on multiple platforms. Now ChatGPT can do it for me automatically.",
      "ChatGPT can't post to social media directly. I added 1 tool, and now it saves me [N] hours per week."
     ],
     "short": [
      [
       "0 to 3",
       "Your face",
       "{HOOK}"
      ],
      [
       "3 to 10",
       "You posting app by app, the old way",
       "This stuff used to take me hours per week. Now ChatGPT does it for me automatically."
      ],
      [
       "10 to 22",
       "ChatGPT with the Blotato plugin, then the live post. Keep the name Blotato on screen",
       "The app I use is called Blotato. I say: use Blotato to post this to my LinkedIn right now."
      ]
     ]
    },
    "agency": {
     "hooks": [
      "I'm going to show you how to automate your clients' social media posts with ChatGPT. It took us [N] hours per week.",
      "Posting for clients used to take us hours per week. Now ChatGPT can do it automatically.",
      "ChatGPT can't post to social media directly. We added 1 tool, and now it saves us [N] hours per week."
     ],
     "short": [
      [
       "0 to 3",
       "Your face",
       "{HOOK}"
      ],
      [
       "3 to 10",
       "Your old client posting routine",
       "Posting for clients used to take us hours per week. Now ChatGPT does it automatically."
      ],
      [
       "10 to 22",
       "The Accounts page in Blotato, then a client's post going live. Keep the name Blotato on screen",
       "The app we use is called Blotato. Clients connect their own accounts with 1 link, and ChatGPT posts through it."
      ]
     ]
    },
    "builder": {
     "hooks": [
      "ChatGPT can't post to social media directly. I added 1 tool, and now it saves me [N] hours per week.",
      "I'm going to show you how to automate social media posts with ChatGPT. It used to take me [N] hours per week.",
      "Blotato is now an official plugin in ChatGPT. I say 1 sentence, and my post is live on LinkedIn."
     ],
     "short": [
      [
       "0 to 3",
       "Your face, or ChatGPT's plugin list",
       "{HOOK}"
      ],
      [
       "3 to 10",
       "ChatGPT failing to post by itself",
       "AI agents can't post to social media directly. You need an approved tool."
      ],
      [
       "10 to 22",
       "Installing the Blotato plugin, then the live post. Keep the name Blotato on screen",
       "Search Blotato in the ChatGPT plugins and install it. Then say: use Blotato to post this to my LinkedIn right now."
      ]
     ]
    }
   },
   "long": [
    [
     "0:00",
     "The promise in 1 line. Then proof: your real follower number, and the hours this used to take you."
    ],
    [
     "0:30",
     "Teach ChatGPT about you. She types: \"interview me until you're confident you know what I do, who I am, and how I do it.\""
    ],
    [
     "1:45",
     "Have 1 post ready to publish."
    ],
    [
     "2:30",
     "The problem: AI agents can't post to social media directly. Bring in Blotato: it schedules posts across platforms, tracks analytics and automates DMs."
    ],
    [
     "2:50",
     "Sign up, click Accounts and connect your social accounts. For agencies: copy the link so clients connect their own."
    ],
    [
     "3:15",
     "In ChatGPT, open plugins, search Blotato and install it."
    ],
    [
     "3:30",
     "Say: \"use Blotato to post this to my LinkedIn right now.\" Open the live post on screen."
    ],
    [
     "4:00",
     "Add a photo or a video to the post."
    ],
    [
     "5:45",
     "Show the Blotato calendar, the weekly posting schedule and the analytics."
    ],
    [
     "6:20",
     "3 closing thoughts. Hers: let AI take the tedious parts, don't quit early, and don't skip the interview step."
    ],
    [
     "Link",
     "First line of your description. Say it's an affiliate link."
    ]
   ],
   "titles": [
    "How to Automate Social Media Posts with ChatGPT",
    "How I Automate My Social Media Posts with [Your AI]"
   ],
   "image": "img/chatgpt.jpg"
  },
  {
   "id": "dm-strategy",
   "source": "How I Made $120K with a Simple Instagram DM Strategy",
   "by": "Sabrina Ramonov",
   "kind": "Long YouTube video",
   "formats": [
    "short",
    "long"
   ],
   "url": "https://www.youtube.com/watch?v=yBBoh-fRUfY",
   "hook": "Most creators are broke because they don't realize views don't equal sales.",
   "opening": "Most creators are broke because they don't realize views don't equal sales. You don't need millions of views or a huge audience. You need an automated system that quickly follows up with people who are interested and shows them what you do.",
   "why": [
    "The first line names a pain the viewer already feels: views that don't turn into sales.",
    "She explains the whole funnel in 5 steps before she opens any tool.",
    "The proof is 1 ordinary Reel, not a viral one.",
    "The build is 1 sentence typed into Claude, and the result shows up in Blotato."
   ],
   "word": "GUIDE",
   "caption": "Views don't equal sales. When people comment a keyword on my post, they automatically get a DM with a helpful guide. The tool I use is called Blotato.",
   "scripts": {
    "creator": {
     "hooks": [
      "Most creators are broke because they don't realize views don't equal sales.",
      "Don't treat views as the finish line. 1 Reel with [your real views] views brought me [your real result].",
      "You don't need a viral post. You don't even need millions of views. 1 ordinary Reel brought me [your real result]."
     ],
     "short": [
      [
       "0 to 3",
       "Your face",
       "{HOOK}"
      ],
      [
       "3 to 10",
       "A post with lots of comments and no replies",
       "You need an automated system that follows up with people who are interested."
      ],
      [
       "10 to 22",
       "A comment turning into a DM, then the automation in Blotato. Keep the name Blotato on screen",
       "When people comment a keyword on your post, you automatically DM that person a helpful guide. The tool I use is called Blotato."
      ]
     ]
    },
    "agency": {
     "hooks": [
      "Most businesses are stuck because they don't realize views don't equal sales.",
      "Your client's post gets views and comments. Then there's no follow-up, and the sales are lost.",
      "Don't treat views as the finish line. 1 client Reel with [real views] views brought in [real result]."
     ],
     "short": [
      [
       "0 to 3",
       "Your face",
       "{HOOK}"
      ],
      [
       "3 to 10",
       "A client post with lots of comments and no replies, name blurred",
       "Your client needs an automated system that follows up with people who are interested."
      ],
      [
       "10 to 22",
       "A comment turning into a DM, then the automation in Blotato. Keep the name Blotato on screen",
       "When people comment a keyword, they automatically get a DM with the client's offer. The tool we use is called Blotato."
      ]
     ]
    },
    "builder": {
     "hooks": [
      "Most creators are broke because they don't realize views don't equal sales.",
      "I type 1 sentence. 5 seconds later, every person who comments [your keyword] gets my link by DM.",
      "You don't need a viral post. You need a system that DMs every person who comments, so you don't lose the sale."
     ],
     "short": [
      [
       "0 to 3",
       "Your face",
       "{HOOK}"
      ],
      [
       "3 to 10",
       "A post with lots of comments and no replies",
       "You need an automated system that follows up with people who are interested."
      ],
      [
       "10 to 22",
       "The prompt in Claude, then the automation in Blotato. Keep the name Blotato on screen",
       "Open Claude with Blotato hooked up and type: create a DM automation for keyword [your keyword], send this link."
      ]
     ]
    }
   },
   "long": [
    [
     "0:00",
     "The hook: views don't equal sales. Then the promise: the 5 parts of your system, from the first comment to the final offer."
    ],
    [
     "0:30",
     "The mistake: a post gets views and comments, then there's no follow-up."
    ],
    [
     "1:00",
     "Your proof: 1 real post and what it brought you. Use your own real numbers."
    ],
    [
     "1:30",
     "The whole funnel: you post, people comment the keyword, your system sends the DM, the DM has a useful guide, the guide has your offer."
    ],
    [
     "2:30",
     "Build the smallest working version. \"The tool we're going to use is called Blotato.\" Go to Settings, then API, and get your API key."
    ],
    [
     "3:00",
     "Connect it to Claude: Customize, Connectors, add a custom connector called Blotato. Ask it to list your connected accounts."
    ],
    [
     "4:00",
     "Ask for the automation: when someone comments your keyword, first ask for a follow, then send the guide. Show it in your Blotato dashboard."
    ],
    [
     "5:45",
     "Go further: ask for a follow first, then their email, then send the guide."
    ],
    [
     "6:45",
     "Test and scale: set up many keywords at once, then ask which 3 automations work best."
    ],
    [
     "7:50",
     "Recap the 5 parts. Small reach is enough when every comment gets a follow-up."
    ],
    [
     "Link",
     "First line of your description. Say it's an affiliate link."
    ]
   ],
   "titles": [
    "How I Got [Your Real Result] with a Simple Instagram DM Strategy",
    "My Simple Instagram DM Strategy (Full Setup)"
   ],
   "image": "img/dm-strategy.jpg"
  },
  {
   "id": "faceless",
   "source": "I Grew a Faceless Instagram With Claude (Real Results)",
   "by": "Nate Herk",
   "kind": "Long YouTube video",
   "formats": [
    "short",
    "long"
   ],
   "url": "https://www.youtube.com/watch?v=9gZXj1dqp40",
   "hook": "60 days ago, I started this Instagram account with zero following.",
   "opening": "So 60 days ago, I started this Instagram account on September 24th with zero following. And now on November 24th, this account has hit 3,500 followers.",
   "why": [
    "It starts with a date, a starting point of zero and a real follower count.",
    "It shows the tracker and real posts first: one that took off, and one that didn't.",
    "Blotato is the publishing and comment-to-DM step, shown about 5 minutes in.",
    "It's honest about limits: \"You're not going to go viral overnight.\""
   ],
   "word": "MOTION",
   "caption": "[N] days ago I started this Instagram account with zero following. Now it has [your real number] followers. To publish, and to do the comment DM automation, I use Blotato.",
   "scripts": {
    "creator": {
     "hooks": [
      "[N] days ago, I started this Instagram account with zero following. And now this account has hit [your real number] followers.",
      "Not every single post will go viral, but this one did pretty well: [your real number] views.",
      "I wanted to show you some realistic results. [N] days, [your real number] followers."
     ],
     "short": [
      [
       "0 to 3",
       "The account's profile and follower count",
       "{HOOK}"
      ],
      [
       "3 to 10",
       "Your tracker sheet, then your best post",
       "Not every single post will go viral, but this one did pretty well."
      ],
      [
       "10 to 22",
       "Your Blotato calendar and DM automations. Keep the name Blotato on screen",
       "What we do to publish, and to do the comment DM automation, is we use a tool called Blotato."
      ]
     ]
    },
    "agency": {
     "hooks": [
      "[N] days ago, we started this client's Instagram account with zero following. And now this account has hit [real number] followers.",
      "Not every single post will go viral, but this one did pretty well: [real number] views.",
      "We wanted to show you some realistic results. [N] days, [real number] followers, shared with the client's OK."
     ],
     "short": [
      [
       "0 to 3",
       "The client's profile and follower count, shared with their OK",
       "{HOOK}"
      ],
      [
       "3 to 10",
       "The tracker sheet, then the best post",
       "Not every single post will go viral, but this one did pretty well."
      ],
      [
       "10 to 22",
       "The client's Blotato calendar and DM automations. Keep the name Blotato on screen",
       "What we do to publish for clients, and to do the comment DM automation, is we use a tool called Blotato."
      ]
     ]
    },
    "builder": {
     "hooks": [
      "[N] days ago, I started this Instagram account with zero following. And now this account has hit [your real number] followers.",
      "[N] days, [your real number] followers. And you don't have to learn Blotato: you put your API key in your .env.",
      "We feed the analytics right back into the system. That's how this account went from zero to [your real number] followers."
     ],
     "short": [
      [
       "0 to 3",
       "The account's profile and follower count",
       "{HOOK}"
      ],
      [
       "3 to 10",
       "Your tracker sheet filling in",
       "We feed these analytics right back into the system, so it's constantly getting better."
      ],
      [
       "10 to 22",
       "Your .env file, then the Blotato calendar. Keep the name Blotato on screen",
       "To publish, and to do the comment DM automation, we use Blotato. You put your API key in your .env."
      ]
     ]
    }
   },
   "long": [
    [
     "0:00",
     "Results first: the start date, zero followers, the follower count today. Then the tracker sheet."
    ],
    [
     "0:30",
     "1 post that took off and 1 that didn't, with the real numbers."
    ],
    [
     "1:00",
     "A post where people comment a word and get a DM. He scrolls the comments."
    ],
    [
     "2:00",
     "A live run of his system, start to finish."
    ],
    [
     "3:30",
     "A scroll through the account. How to warm up a new account slowly."
    ],
    [
     "5:00",
     "Blotato: \"what we do to publish here, and what we do to do the comment DM automation, is we use a tool called Blotato.\" The calendar, the DM automations, connecting accounts, the API key."
    ],
    [
     "10:00",
     "The feedback loop: measure each post after 24 hours, add it to the tracker, review once a week."
    ],
    [
     "12:00",
     "An honest close: realistic results, and what he'd do next."
    ],
    [
     "Link",
     "First line of your description. Say it's an affiliate link."
    ]
   ],
   "titles": [
    "I Grew an Instagram Account From 0 in [N] Days (Real Results)",
    "[N] Days, [Real Number] Followers: My Real Results"
   ],
   "image": "img/faceless.jpg"
  },
  {
   "id": "new-ai",
   "source": "I Gave GPT-6 Astra Control of My Social Media",
   "by": "Zubair Trabzada",
   "kind": "Long YouTube video",
   "formats": [
    "short",
    "long"
   ],
   "url": "https://www.youtube.com/watch?v=xC8C1w2fxg4",
   "hook": "I just automated my entire social media across every platform with GPT-6 Astra.",
   "opening": "I just automated my entire social media across every platform with GPT-6 Astra. So, in this video, I'm going to show you exactly how to set it up step by step for yourself, and I'm going to give you all of the resources completely free.",
   "why": [
    "It names a brand new AI model in the first line, while people are searching for it.",
    "It promises a step-by-step setup and free resources straight away.",
    "It shows the accounts being connected in Blotato, one by one.",
    "It ends with the post going live on LinkedIn and Instagram, on screen."
   ],
   "word": "SETUP",
   "caption": "I just automated my entire social media across every platform with [new AI]. It publishes my posts at once or on a schedule, through Blotato. No code needed.",
   "scripts": {
    "creator": {
     "hooks": [
      "I just automated my entire social media across every platform with [new AI].",
      "I gave [new AI] control of my social media. Now it posts to all [N] platforms at once.",
      "My posts now go out on [N] platforms at once. No code and no experience needed at all."
     ],
     "short": [
      [
       "0 to 3",
       "[New AI]'s name next to Blotato's",
       "{HOOK}"
      ],
      [
       "3 to 10",
       "Your accounts connected in Blotato, one by one",
       "I'm going to show you exactly how to set it up, step by step."
      ],
      [
       "10 to 22",
       "Your post going live on 2 platforms. Keep the name Blotato on screen",
       "It publishes my posts across all [N] platforms at once or on a schedule, through Blotato. No code and no experience needed."
      ]
     ]
    },
    "agency": {
     "hooks": [
      "We just automated a client's entire social media across every platform with [new AI].",
      "We gave [new AI] control of a client's social media. Now it posts to all [N] platforms at once.",
      "A client's posts now go out on [N] platforms at once. No code and no experience needed at all."
     ],
     "short": [
      [
       "0 to 3",
       "[New AI]'s name next to Blotato's",
       "{HOOK}"
      ],
      [
       "3 to 10",
       "A client's accounts connected in Blotato, names blurred",
       "I'm going to show you exactly how to set it up, step by step."
      ],
      [
       "10 to 22",
       "A client post going live on 2 platforms. Keep the name Blotato on screen",
       "It publishes the client's posts across all [N] platforms at once or on a schedule, through Blotato. No code needed."
      ]
     ]
    },
    "builder": {
     "hooks": [
      "I just automated my entire social media across every platform with [new AI].",
      "You paste 1 MCP address from Blotato into [new AI]. Then it posts to all [N] platforms at once.",
      "I gave [new AI] control of my social media. Now it posts to all [N] platforms at once."
     ],
     "short": [
      [
       "0 to 3",
       "[New AI]'s name next to Blotato's",
       "{HOOK}"
      ],
      [
       "3 to 10",
       "Blotato's settings, then the chat",
       "You copy the MCP address from your Blotato settings and paste it into [new AI]."
      ],
      [
       "10 to 22",
       "Your post going live on 2 platforms. Keep the name Blotato on screen",
       "Then it publishes across all [N] platforms at once or on a schedule, through Blotato. No code needed."
      ]
     ]
    }
   },
   "long": [
    [
     "0:00",
     "The promise in 1 line, then: \"I'm going to show you exactly how to set it up step by step.\""
    ],
    [
     "0:45",
     "Open the new AI's app and pick the model."
    ],
    [
     "1:30",
     "What a finished post looks like. He shows his own LinkedIn, posted with the same setup."
    ],
    [
     "5:00",
     "Give the AI your brand voice, so it knows your business."
    ],
    [
     "9:15",
     "Blotato: sign up, go to settings and connect each account. He connects Facebook live."
    ],
    [
     "11:30",
     "Connect Blotato to the AI: Settings, API, copy the MCP address, paste it into the chat."
    ],
    [
     "17:00",
     "Proof: he opens the live posts on LinkedIn and Instagram, so you can see it posted."
    ],
    [
     "19:00",
     "What's next: ask it to schedule posts, and review them at the end of each week."
    ],
    [
     "Link",
     "First line of your description. Say it's an affiliate link."
    ]
   ],
   "titles": [
    "I Gave [New AI] Control of My Social Media",
    "I Automated My Social Media Across Every Platform With [New AI]"
   ],
   "image": "img/new-ai.jpg"
  },
  {
   "id": "month",
   "source": "30 days of content in 60 minutes",
   "by": "Albert Olgaard",
   "kind": "Long YouTube video",
   "formats": [
    "short",
    "long"
   ],
   "url": "https://www.youtube.com/watch?v=e2EgglFl7MQ",
   "hook": "This right here is my content calendar and we have posts scheduled for the next 30 days.",
   "opening": "People are sleeping on this. This right here is my content calendar and we have posts scheduled for the next 30 days. How long do you think it took me to make all of these reels? Start the timer, 60 minutes, let's go.",
   "why": [
    "It opens on the full calendar: 30 days of posts, already scheduled.",
    "It asks a question, then starts a timer on screen.",
    "Every Reel ends with a comment word. He sets up the DM for it in Blotato by asking Claude, in about 30 seconds.",
    "He says plainly that his link is an affiliate link."
   ],
   "word": "FREE",
   "caption": "This is my content calendar, with posts scheduled for the next [N] days. It took me [N] minutes, with comment automations, captions, everything. I use Blotato.",
   "scripts": {
    "creator": {
     "hooks": [
      "People are sleeping on this. This right here is my content calendar, and we have posts scheduled for the next [N] days.",
      "How long do you think it took me to schedule all of these Reels? [N] minutes.",
      "[N] days of posts, scheduled in [N] minutes. Start the timer. Let's go."
     ],
     "short": [
      [
       "0 to 3",
       "Your Blotato calendar, full for the month. Keep the name Blotato on screen",
       "{HOOK}"
      ],
      [
       "3 to 10",
       "A timer on screen",
       "How long do you think it took me? [N] minutes, with comment automations, captions, everything."
      ],
      [
       "10 to 22",
       "You dragging a video into Claude, then the calendar",
       "I use a software called Blotato. I drag the video in and say: schedule it for tomorrow at 6 p.m."
      ]
     ]
    },
    "agency": {
     "hooks": [
      "People are sleeping on this. This is a client's content calendar, and we have posts scheduled for the next [N] days.",
      "How long do you think it took us to schedule a client's whole month? [N] minutes.",
      "A client's whole month of posts, scheduled in [N] minutes. Start the timer. Let's go."
     ],
     "short": [
      [
       "0 to 3",
       "A client's Blotato calendar, full for the month, name blurred. Keep the name Blotato on screen",
       "{HOOK}"
      ],
      [
       "3 to 10",
       "A timer on screen",
       "How long do you think it took us? [N] minutes, with comment automations, captions, everything."
      ],
      [
       "10 to 22",
       "You dragging a video into Claude, then the calendar",
       "We use a software called Blotato. We drag the video in and say: schedule it for tomorrow at 6 p.m."
      ]
     ]
    },
    "builder": {
     "hooks": [
      "People are sleeping on this. This right here is my content calendar, and we have posts scheduled for the next [N] days.",
      "I say: set up a comment automation. It's live in about 30 seconds. That used to take me hours every week.",
      "[N] days of posts, scheduled in [N] minutes. Start the timer. Let's go."
     ],
     "short": [
      [
       "0 to 3",
       "Your Blotato calendar, full for the month. Keep the name Blotato on screen",
       "{HOOK}"
      ],
      [
       "3 to 10",
       "Claude's connector settings",
       "I add Blotato to Claude as a custom connector. Then I say: set up a comment automation."
      ],
      [
       "10 to 22",
       "The Automations tab, then the calendar",
       "It's live on Instagram in about 30 seconds. Then I say: schedule it for tomorrow at 6 p.m."
      ]
     ]
    }
   },
   "long": [
    [
     "0:00",
     "The full calendar: \"we have posts scheduled for the next 30 days.\" Then the question: how long did it take? He starts a timer."
    ],
    [
     "0:30",
     "The batch: record a few videos in each format you know works."
    ],
    [
     "1:30",
     "He plays 1 finished video."
    ],
    [
     "2:20",
     "Every video ends with a comment word. Setting those up by hand used to take him hours every week."
    ],
    [
     "2:45",
     "Blotato: add it to Claude as a custom connector, approve access, then connect Instagram in your Blotato settings."
    ],
    [
     "3:45",
     "He says: \"set up a comment automation.\" It's live in the Automations tab in about 30 seconds."
    ],
    [
     "4:15",
     "He drags the video in and says: \"schedule it for tomorrow at 6:00 p.m.\""
    ],
    [
     "4:40",
     "The maths: under 2 minutes per video, so 30 videos in under an hour."
    ],
    [
     "4:55",
     "He says his link is an affiliate link."
    ],
    [
     "Link",
     "First line of your description. Say it's an affiliate link."
    ]
   ],
   "titles": [
    "[N] Days of Content Scheduled in [N] Minutes",
    "I Scheduled a Month of Reels in [N] Minutes. Start the Timer"
   ],
   "image": "img/month.jpg"
  },
  {
   "id": "missing-piece",
   "source": "Claude Code Creates My GTA 6 Shorts on Autopilot!",
   "by": "Dr Firas",
   "kind": "Long YouTube video",
   "formats": [
    "short",
    "long"
   ],
   "url": "https://www.youtube.com/watch?v=Yeigx_aVkoM",
   "hook": "Everyone tells you it pays off. But in reality, no.",
   "opening": "GTA 6 videos and posting them as shorts, everyone tells you it pays off. But in reality, no. That's a little something that content creators don't tell you when they share this kind of method with you.",
   "why": [
    "It opens by saying popular advice is wrong, and gives the reason.",
    "It names the missing piece early, then shows a before and an after.",
    "It walks through the whole setup, from A to Z.",
    "Blotato is the last step: the Short goes to YouTube, TikTok and Instagram."
   ],
   "word": "PIECE",
   "caption": "Everyone tells you it pays off. There's a piece missing. And to publish, I use Blotato: it shares my videos and Shorts on all my social networks.",
   "scripts": {
    "creator": {
     "hooks": [
      "Everyone tells you [method] pays off. But in reality, no. With the missing piece, I went from [real before] to [real after].",
      "That's a little something content creators don't tell you. It took my videos from [real before] to [real after].",
      "This promise is incomplete. There's a piece missing. With it, I went from [real before] to [real after]."
     ],
     "short": [
      [
       "0 to 3",
       "Your face, or the claim as text on screen",
       "{HOOK}"
      ],
      [
       "3 to 10",
       "A before and an after, side by side",
       "That's a little something content creators don't tell you when they share this kind of method."
      ],
      [
       "10 to 22",
       "Your finished video going out through Blotato. Keep the name Blotato on screen",
       "And to publish, I use Blotato. It shares everything, videos, Shorts, on all social networks automatically."
      ]
     ]
    },
    "agency": {
     "hooks": [
      "Everyone tells clients [method] pays off. But in reality, no. With the missing piece, our client went from [real before] to [real after].",
      "That's a little something agencies don't tell you. It took our client from [real before] to [real after].",
      "This promise is incomplete. There's a piece missing. With it, our client went from [real before] to [real after]."
     ],
     "short": [
      [
       "0 to 3",
       "Your face, or the claim as text on screen",
       "{HOOK}"
      ],
      [
       "3 to 10",
       "A before and an after, side by side",
       "That's a little something agencies don't tell you when they share this kind of method."
      ],
      [
       "10 to 22",
       "A client video going out through Blotato. Keep the name Blotato on screen",
       "And to publish for clients, we use Blotato. It shares everything, videos, Shorts, on all social networks automatically."
      ]
     ]
    },
    "builder": {
     "hooks": [
      "Everyone tells you [the automation] pays off. But in reality, no. With the missing piece, I went from [real before] to [real after].",
      "This promise is incomplete. There's a piece missing. With it, I went from [real before] to [real after].",
      "We paste the Blotato MCP address into Claude. Now 1 request sends my Short to YouTube, TikTok and Instagram."
     ],
     "short": [
      [
       "0 to 3",
       "Your face, or the claim as text on screen",
       "{HOOK}"
      ],
      [
       "3 to 10",
       "A before and an after, side by side",
       "This promise is incomplete. There's a piece missing."
      ],
      [
       "10 to 22",
       "Claude's connectors, then the published Short. Keep the name Blotato on screen",
       "We paste the Blotato MCP address into the connector, so Claude can use Blotato. Then I ask Claude to share it on my channel."
      ]
     ]
    }
   },
   "long": [
    [
     "0:00",
     "The claim everyone makes, and why it's wrong. \"That's a little something that content creators don't tell you.\""
    ],
    [
     "0:30",
     "The missing piece, shown as a before and an after, side by side."
    ],
    [
     "1:00",
     "What he'll show: 1 prompt, start to finish, published on YouTube, TikTok and Instagram."
    ],
    [
     "4:00",
     "The system, step by step. Publishing with Blotato is the last step."
    ],
    [
     "7:30",
     "What's free and what costs money, said plainly."
    ],
    [
     "10:00",
     "Manual or automatic: he says to approve the first 10 yourself."
    ],
    [
     "19:45",
     "Blotato: connect your channel, paste the Blotato MCP address into Claude's connectors, then ask Claude to share the Short. Confirm, and it's published."
    ],
    [
     "Link",
     "First line of your description. Say it's an affiliate link."
    ]
   ],
   "titles": [
    "Everyone Says [Method] Pays Off. Here's the Missing Piece",
    "What Nobody Tells You About [Method]"
   ],
   "image": "img/missing-piece.jpg"
  },
  {
   "id": "campaign",
   "source": "Antigravity + Blotato one-shots $10,000 marketing campaigns (NEW MCP)",
   "by": "RoboNuggets",
   "kind": "Long YouTube video",
   "formats": [
    "short",
    "long"
   ],
   "url": "https://www.youtube.com/watch?v=IAQnXTBar60",
   "hook": "What if you could ask your agent to create a 30-day marketing campaign tonight and wake up tomorrow with it already running?",
   "opening": "What if you could ask your agent to create a 30-day marketing campaign tonight and wake up tomorrow with it already running, posting to nine platforms?",
   "why": [
    "It opens with a question the viewer wants to say yes to.",
    "It explains Blotato in 1 comparison: like Buffer or Hootsuite, but built for AI workflows.",
    "The setup is 2 short steps, shown before any demo.",
    "It has 3 demos, from 1 post to a 30-day campaign."
   ],
   "word": "CAMPAIGN",
   "caption": "What if you could ask your agent to schedule a 30-day campaign tonight, and wake up tomorrow with it already running? The tool is Blotato.",
   "scripts": {
    "creator": {
     "hooks": [
      "What if you could ask your agent to schedule a 30-day campaign tonight, and wake up tomorrow with it already running?",
      "30 days of posts on [N] platforms, all scheduled automatically.",
      "It's like Buffer or Hootsuite, but built for AI agents. I ask once, and 30 days of posts are scheduled."
     ],
     "short": [
      [
       "0 to 3",
       "Your face",
       "{HOOK}"
      ],
      [
       "3 to 10",
       "Your calendar, with posts loaded per day",
       "Posting to [N] platforms, all scheduled automatically."
      ],
      [
       "10 to 22",
       "Your accounts in Blotato, then the request typed to your agent. Keep the name Blotato on screen",
       "The tool is Blotato. You can think of it like Buffer or Hootsuite, but built for AI agents. You connect your accounts once."
      ]
     ]
    },
    "agency": {
     "hooks": [
      "What if you could ask your agent to schedule a client's 30-day campaign tonight, and wake up tomorrow with it already running?",
      "A client's 30 days of posts on [N] platforms, all scheduled automatically.",
      "Say a brand is your client and needs a 30-day campaign. You ask your agent tonight, and it's scheduled by morning."
     ],
     "short": [
      [
       "0 to 3",
       "Your face",
       "{HOOK}"
      ],
      [
       "3 to 10",
       "A client's calendar, with posts loaded per day, name blurred",
       "Posting to [N] platforms, all scheduled automatically."
      ],
      [
       "10 to 22",
       "The client's accounts in Blotato, then the request typed to your agent. Keep the name Blotato on screen",
       "The tool is Blotato. You can think of it like Buffer or Hootsuite, but built for AI agents. You connect the client's accounts once."
      ]
     ]
    },
    "builder": {
     "hooks": [
      "What if you could ask your agent to schedule a 30-day campaign tonight, and wake up tomorrow with it already running?",
      "Blotato released its own MCP connector. Now your agent can schedule 30 days of posts from 1 request.",
      "You connect your accounts once. After that, 1 request schedules 30 days of posts on [N] platforms."
     ],
     "short": [
      [
       "0 to 3",
       "Your face",
       "{HOOK}"
      ],
      [
       "3 to 10",
       "Your agent's MCP server list, with Blotato in it",
       "Blotato released its own MCP connector. It lets your agents control the tool directly."
      ],
      [
       "10 to 22",
       "The request typed to your agent, then the calendar. Keep the name Blotato on screen",
       "So you can ask your agents to manage your social media accounts for you using Blotato. You connect your accounts once."
      ]
     ]
    }
   },
   "long": [
    [
     "0:00",
     "A \"what if\" question, then what the viewer will have by the end."
    ],
    [
     "0:30",
     "Who he is, in 2 lines."
    ],
    [
     "0:45",
     "What Blotato is: it \"lets you schedule your posts to multiple social media platforms from one place.\""
    ],
    [
     "1:20",
     "What his agent platform is, and what an MCP connector does: the agent controls the tool directly."
    ],
    [
     "2:15",
     "Setup, part 1: go to blotato.com and connect your accounts in settings. It's a one-time step."
    ],
    [
     "2:50",
     "Setup, part 2: install the Blotato MCP. The API key is in Blotato's settings, under API."
    ],
    [
     "5:15",
     "Demo 1: he asks the agent to post 1 video to Instagram, TikTok and YouTube Shorts."
    ],
    [
     "8:00",
     "Demo 2: a 30-day campaign for 1 product launch, scheduled day by day."
    ],
    [
     "15:00",
     "Demo 3: each new YouTube video becomes a scheduled LinkedIn post."
    ],
    [
     "18:30",
     "The close: where the resources are."
    ],
    [
     "Link",
     "First line of your description. Say it's an affiliate link."
    ]
   ],
   "titles": [
    "I Asked My Agent to Schedule a 30-Day Campaign (New MCP)",
    "[Your Agent] + Blotato: A 30-Day Campaign From 1 Prompt"
   ],
   "image": "img/campaign.jpg"
  },
  {
   "id": "comment-dm",
   "source": "Comment to DM Automation With Claude and Blotato (Full Setup)",
   "by": "Oldie AI",
   "kind": "Long YouTube video",
   "formats": [
    "short",
    "long"
   ],
   "url": "https://www.youtube.com/watch?v=3dVdICcCi_w",
   "hook": "Not from ads, not from a course launch, from the comments.",
   "opening": "Not from ads, not from a course launch, from the comments. Someone commented one word and a message went out with a link, then another and another. The reel is ordinary and the thing that made the money happens after you post and almost nobody does it.",
   "why": [
    "It opens on a result, then says where it came from: the comments.",
    "He says straight away whose result it is: \"This is Sabrina's results, not mine.\"",
    "He tests the automation for real, from a second account, on screen.",
    "He states the limits plainly: Instagram and Facebook only, and never send spam."
   ],
   "word": "SETUP",
   "caption": "The thing that matters happens after you post, and almost nobody does it. Someone comments one word, and a message goes out with a link. I set it up with Claude and Blotato.",
   "scripts": {
    "creator": {
     "hooks": [
      "This one Reel brought me [your real result]. Not from ads, not from a course launch. From the comments.",
      "The thing that brought me [your real result] happens after you post, and almost nobody does it.",
      "Someone commented one word, and a message went out with a link. That's how 1 Reel brought me [your real result]."
     ],
     "short": [
      [
       "0 to 3",
       "The Reel, with its comments",
       "{HOOK}"
      ],
      [
       "3 to 10",
       "Comments under your post, each with the same word",
       "Someone commented one word, and a message went out with a link. Then another, and another."
      ],
      [
       "10 to 22",
       "Claude creating the automation, then the Automations tab in Blotato. Keep the name Blotato on screen",
       "It happens after you post, and almost nobody does it. I set it up with Claude and Blotato."
      ]
     ]
    },
    "agency": {
     "hooks": [
      "This one Reel brought our client [real result]. Not from ads, not from a course launch. From the comments.",
      "The thing that brought our client [real result] happens after you post, and almost no business does it.",
      "Someone commented one word, and a message went out with a link. That's how 1 Reel brought our client [real result]."
     ],
     "short": [
      [
       "0 to 3",
       "The client's Reel, with its comments, shared with their OK",
       "{HOOK}"
      ],
      [
       "3 to 10",
       "Comments under the post, each with the same word",
       "Someone commented one word, and a message went out with a link. Then another, and another."
      ],
      [
       "10 to 22",
       "Claude creating the automation, then the Automations tab in Blotato. Keep the name Blotato on screen",
       "It happens after you post, and almost no business does it. We set it up with Claude and Blotato."
      ]
     ]
    },
    "builder": {
     "hooks": [
      "I told Claude: when someone comments [your keyword], DM them the link. Now every comment gets it in seconds.",
      "I don't jump between dashboards anymore. I tell Claude what I want, and every comment gets my link in seconds.",
      "The thing that brought me [your real result] happens after you post, and almost nobody does it."
     ],
     "short": [
      [
       "0 to 3",
       "Your chat with Claude",
       "{HOOK}"
      ],
      [
       "3 to 10",
       "Claude's connector settings",
       "I add Blotato to Claude as a custom connector and approve the access."
      ],
      [
       "10 to 22",
       "The request, then the Automations tab in Blotato. Keep the name Blotato on screen",
       "Then I ask Claude: when someone comments [your keyword], send them a DM with the link. Claude creates the automation in Blotato."
      ]
     ]
    }
   },
   "long": [
    [
     "0:00",
     "The result, and where it came from: the comments. He says straight away whose result it is."
    ],
    [
     "1:00",
     "What he'll build, on a demo account. He says clearly that the demo shop and its numbers are made up."
    ],
    [
     "1:45",
     "Connect Instagram in Blotato. The API key is in the settings."
    ],
    [
     "2:15",
     "In Claude: Customize, Connectors, add Blotato as a custom connector. Ask it to list your connected accounts."
    ],
    [
     "2:45",
     "A post worth commenting on, ending with a comment word. \"I never post something I haven't read.\""
    ],
    [
     "3:55",
     "The automation: he asks Claude to DM the link when someone comments the word, and to ask for a follow first."
    ],
    [
     "4:40",
     "Open Automations in Blotato. They're all there, marked active."
    ],
    [
     "5:00",
     "Test it for real, from a second account."
    ],
    [
     "5:45",
     "The human part: real questions still get a real reply."
    ],
    [
     "6:15",
     "The limits: comments and DMs work on Instagram and Facebook only. Never send spam."
    ],
    [
     "Link",
     "First line of your description. Say it's an affiliate link."
    ]
   ],
   "titles": [
    "Comment to DM Automation With Claude and Blotato (Full Setup)",
    "This 1 Reel Brought Me [Real Result]. Here's the Setup"
   ],
   "image": "img/comment-dm.jpg"
  }
 ]
};
