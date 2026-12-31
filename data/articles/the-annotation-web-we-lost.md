# The Annotation Web We Lost (19_12_2026 17：42：57)


In 1993, Mosaic shipped personal notes, shared annotations, and scriptable popups—an interactive web we abandoned.


![Image 1](/articles/the-annotation-web-we-lost/img-1.webp)


The Web Was Once Built for Notes in the Margins


Mosaic’s code still shows how the browser could have been a notebook as much as a reader.You remember the first time you clicked a blue link and landed on a new page. But what if you could have left your own mark there, a note, a comment, even a script?


In 1993, Mosaic shipped with code for just that. Personal annotations, group boards, and scriptable popups weren’t add-ons. They were core browser features, written in C, waiting to turn the Web into a conversation.


## ¶ Personal Notes in the Margins


Inside src/pan.c lived Mosaic’s personal annotation system. Any page could carry your private notes, saved locally like digital sticky pads. It was a vision of the browser not as a pane of glass, but a margin you could scribble on.


## ¶ Group Annotations, Proto Reddit in C


Then came src/grpan.c, where annotations turned shared. Notes could be public, bound to URLs, a communal commentary system baked into the browser.


Imagine opening CNN website in 1993 and seeing notes from colleagues layered on the same page. It was the Web as whiteboard, a world where every page was a forum.


Media Credit: https://www.youtube.com/watch?v=4AlA2pYjkw8


![Image 2](/articles/the-annotation-web-we-lost/img-2.webp)


## ¶ Scriptable Mosaic: Curl Before Curl


In src/cciBindings2.c, the Common Client Interface (CCI) lets external programs drive Mosaic. You could bind a script to a URL, auto-fetch pages, or automate workflows. It was API thinking before APIs existed, proof that Mosaic wasn’t just for browsing; it was a programmable Internet client.


## ¶ Power-User Popups


And in src/gui-popup.c, context menus weren’t just cosmetic. They were templated GET/POST dialogs, letting power users hack their own flows into the UI.Right-click wasn’t just “Save As.” It was “inject a new behavior into your browser.”


![Image 3](/articles/the-annotation-web-we-lost/img-3.webp)


## ¶ Why It Matters Now


Annotations meant the Web could have been interactive from day one. Instead, it became a broadcast medium, one page, many readers. Social layers, from blog comments to Twitter threads, came decades later. But in Mosaic’s repo, you can see the fork in the road: a Web of conversation, written but abandoned.


Could the Web have been more human if we had kept notes in the margins?
