# Mosaic, the Stylus Browser (19_12_2026 17：43：45)


Stylus ink, HDF data, and DTM messaging—Mosaic hinted at a browser as canvas and lab bench, not just a reader.


Media Credit: https://www.webdesignmuseum.org/software/ncsa-mosaic-1-0-in-1993#google_vignette


![Image 1](/articles/mosaic-the-stylus-browser/img-1.webp)


The Web That Could Have Been Written by HandMosaic’s code still shows how the browser once flirted with pens, pixels, and science data.You think of Mosaic as blue links and grey windows. But inside its source, the Web was already something more: a sketchpad for stylus ink, a reader for scientific formats, and even a message bus for research labs. In 1993, Mosaic wasn’t just browsing pages. It was quietly redefining what the Web could be.


## ¶ JOT, Writing on the Web


Buried in libhtmlw/HTMLjot.c and inkstore.h was JOT, Mosaic’s electronic ink system. It lets users sketch, serialize, and save pen strokes inside a web page.Imagine clicking a link, then drawing directly on the document with your stylus, decades before the iPad.


![Image 2](/articles/mosaic-the-stylus-browser/img-2.webp)


## ¶ Science Formats in Core


Open src/hdf-browse.c, you’ll find support for HDF (Hierarchical Data Format) baked directly into Mosaic.That meant you could click a dataset link and visualize scientific results right in the browser, no plugins, no extra software.Mosaic wasn’t just a consumer tool; it was a lab notebook.


## ¶ DTM, The Research Data Bus


Then there was libdtm/dtm.c and libnet/net.c: the Data Transfer Mechanism (DTM). It lets Mosaic send structured messages between programs, almost like a research-specific WebSocket. In practice, this turned Mosaic into a collaboration hub, wiring lab tools into the same browser window as hypertext.


![Image 3](/articles/mosaic-the-stylus-browser/img-3.webp)


## ¶ Why It Matters Now


Handwriting in the browser. Native scientific data. Message-passing between research apps. Mosaic was sketching futures that we now take for granted, or that still haven’t caught up.Was the Web meant to be a canvas and a lab bench, not just a page of text?
