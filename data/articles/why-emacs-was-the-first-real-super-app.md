# Why Emacs Was the First Real Super App (19_12_2026 17：47：25)


Mail, IRC, web, calendars—Emacs packed an internet into Lisp buffers long before Outlook, Slack, or Chrome.


![Image 1](/articles/why-emacs-was-the-first-real-super-app/img-1.webp)


Emacs’s code still shows how an editor became a whole online universe.


You think of Emacs as a text editor. But open the right files, and you’ll find something wilder: an internet in a box. Mail, IRC, calendars, even a full web browser, all coded in Lisp, long before Outlook, Slack, or Chrome took over.


## ¶ The Day Your Editor Became Your Inbox


Peek inside lisp/gnus/message.el and you’ll find the bones of a full mail client. Emacs didn’t just send text; it managed threads, MIME, and mail servers. For many, it was the first place you checked your email in the morning, all without leaving your editor.


## ¶ The Chat Room in Your Buffer


Flip over to lisp/erc/erc.el. This wasn’t just code; it was a chatroom. Entire IRC networks lived in your buffer. Devs debugged in real time, communities formed, friendships were built, all from inside a “text editor.”


## ¶ Surfing the Web, Without Chrome


Long before “browser wars,” Emacs had one hiding in plain sight. The file lisp/net/eww.el defines the EWW browser, turning Emacs into a window to the web. It wasn’t flashy, but it proved the point: if you can parse text, you can surf the web from your editor.


![Image 2](/articles/why-emacs-was-the-first-real-super-app/img-2.webp)


Media Credit: https://www.youtube.com/watch?v=GtFz19gj-m4


## ¶ Why Call It an Editor at All?


By the late 90s, Emacs wasn’t just for code or prose. It was your inbox, your chatroom, your browser, your calendar. All stitched together in Lisp, extensible at every turn. It begs the question: was Emacs secretly the first “super-app”?


## ¶ Your Calendar, Your Life, in Lisp


Open lisp/calendar/icalendar.el, and you’ll find an ICS parser. That means Emacs didn’t just schedule tasks; it spoke the same calendar language as Outlook and Google Calendar. Your editor was your planner, too.


Media Credit: https://www.youtube.com/watch?v=fuLYSTkmzaA


![Image 3](/articles/why-emacs-was-the-first-real-super-app/img-3.webp)
