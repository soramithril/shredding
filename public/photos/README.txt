PHOTOS — the shot list
======================

This is the single highest-value change left on this website.

Around 68% of local-service websites run stock photography, and it is the
fastest way to look identical to every competitor. Photos taken on your phone,
in ordinary light, of the actual van and the actual people, beat professional
stock every time — because they prove the business is real.

You need six. It is about twenty minutes of work.


THE SHOTS
---------

1. hero.jpg — your van (or you) at a customer's door
   Landscape. Van visible, door or driveway behind. This sits behind the
   headline on the homepage, so leave some empty space on the left where the
   text will fall. Shoot on an overcast day if you can; harsh sun blows out
   white vans.

2. crew.jpg — you and your team in front of the van
   Landscape, everyone in uniform, looking at the camera. This is the photo
   that makes a stranger comfortable handing you their bank statements.
   No sunglasses.

3. collection.jpg — boxes being carried out or loaded
   Someone actually lifting a box into the van. Motion is fine. This is the
   "we do the carrying" promise, made visible.

4. shredding.jpg — the shredder running
   Paper going in, or shredded material coming out. Close-ish. If you shred
   on-site, get the truck in the frame.

5. bales.jpg — baled shredded paper
   The recycling proof. A bale, or a full hopper of cross-cut paper.

6. certificate.jpg — a real Certificate of Destruction
   Photographed on a clipboard or a desk, or a clean screenshot. BLANK OUT
   any customer name, address or reference number before you use it.


HOW TO ADD THEM
---------------

1. Drop the files into this folder (/public/photos/).
2. Open config/site.ts and fill in the `photos` block:

     photos: {
       hero: "/photos/hero.jpg",
       crew: "/photos/crew.jpg",
       collection: "/photos/collection.jpg",
       shredding: "/photos/shredding.jpg",
       bales: "/photos/bales.jpg",
       certificate: "/photos/certificate.jpg",
     },

Any slot you leave empty simply doesn't render — the layout closes up around
it, so the site never shows a broken frame. Add them one at a time if you like.


TECHNICAL NOTES
---------------

- Landscape, at least 1600px wide. Bigger is fine, they're optimised at build.
- JPG or WebP. Keep each file under about 1MB before optimisation.
- Page speed is a conversion lever in its own right — roughly 8% per tenth of
  a second — so don't upload 12MB camera originals straight off an SLR.
- Never photograph a customer's documents in a readable state. Ever.
- Get people's permission before putting their face or their house online.
