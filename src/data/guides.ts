export interface GuideLink {
  label: string;
  href: string;
}

export interface Guide {
  slug: string;
  title: string;
  description: string;
  updated: string;
  body: string[];
  tools: GuideLink[];
  related: GuideLink[];
}

export const GUIDES: Guide[] = [
  {
    slug: "compress-image-to-20kb-for-cnic",
    title: "Shrink a photo to 20 KB for a CNIC upload",
    description: "Phone photos are far too big for a 20 KB CNIC upload. Here is how to crop, compress, and check the file before NADRA or another portal rejects it.",
    updated: "2026-12-24",
    body: [
      "The red error usually appears at the worst moment. You have typed your name, your father's name, your address, and then the photo box refuses the picture from your gallery. Twenty kilobytes sounds like a typo at first. It is not. A normal phone photo often sits between 2 MB and 5 MB, so the form is asking for a file roughly one hundred times smaller. No amount of tapping upload again will change that. Prepare the photo first, check it on your phone, and only then sit down with the form. That small order change saves a lot of swearing later.",
      "Pick a recent picture where your face does most of the work. Daylight by a window, plain wall behind you, head straight, shoulders in frame. Leave a finger width of space above your hair. Take off caps and sunglasses. If someone else can hold the phone, even better, because arm length selfies stretch the nose and tilt the chin. Avoid a wedding crop, a group shot with half a cousin still visible, or a dark room picture lit by one bulb. At 20 KB there is very little room to hide a poor start, so a clean original matters more than any setting you pick afterwards.",
      "Crop before you compress. Cut away ceiling, curtains, furniture, and extra shirt until the frame holds head and shoulders and not much else. Every patch of patterned background costs bytes that your eyes and mouth need. Then open pakcompress.ahsanali.cc, add the cropped photo, and choose 20 KB as the target. Let the tool lower quality in small steps and check the actual file size after each try. If quality alone cannot get there, it can reduce pixel dimensions gradually. Watch the before and after numbers on screen rather than trusting a random quality slider from a gallery app.",
      "Download the result and inspect it like a stranger would. Open file details and confirm the size sits below 20 KB, not exactly on the edge if you can avoid it, because portals sometimes count a little differently. Zoom into the face. Eyes should stay separate and clear. Teeth, lips, and the edge of your jaw should not melt into blocks. If the face looks muddy, do not simply push quality up and break the limit. Crop a touch tighter, or retake the photo in better light, then compress again from the original. Starting again from a clean source beats squeezing an already squeezed copy.",
      "Save as JPG for a portrait. PNG files of faces are usually much heavier, and that extra weight buys nothing a form can use. When a page asks for passport size, 35 by 45 mm works out near 413 by 531 pixels at 300 DPI, a common pairing in Pakistan. Still, treat that as typical, not universal. Different services print different pixel sizes and limits, and they do change them. Read the current official advertisement or the upload page for the exact service in front of you before you submit. A screenshot from last year is not a safe guide.",
      "Sometimes the tool will honestly say 20 KB is out of reach without wrecking the picture. Believe that message and fix the source. Busy wallpaper, a checked shirt filling the frame, heavy shadows, and a very large original all make the job harder. Retake against a bare white or light wall, keep clothing plain near the neck, and crop close. Two minutes with a window open often succeeds where ten rounds of sliders failed. Keep the finished file named clearly, such as cnic-photo-20kb.jpg, beside your other documents. Next time a form asks, you will find it in seconds, then recheck that form's current limit before reusing it."
    ],
    tools: [
      { label: "Compress image to 20 KB", href: "/compress-image-to-20kb" },
      { label: "Compress image to 50 KB", href: "/compress-image-to-50kb" },
      { label: "Compress on the home page", href: "/" },
    ],
    related: [
      { label: "NADRA photo size: how to make a photo under 20 KB", href: "/guides/nadra-photo-size-20kb" },
      { label: "How to check a photo size in KB on your phone before you upload it", href: "/guides/check-photo-size-in-kb-on-phone" },
      { label: "How to resize a photo to 413 by 531 pixels for a passport size photo", href: "/guides/resize-photo-to-413x531-pixels" },
      { label: "How to compress a signature to 20 KB", href: "/guides/compress-signature-to-20kb" },
    ],
  },
  {
    slug: "compress-photo-to-50kb-for-fpsc",
    title: "Get an FPSC photo under 50 KB without a blurry face",
    description: "FPSC applications often set a 50 KB photo limit and a smaller signature limit. Prepare both files early, check pixels and size, and avoid a last page rejection.",
    updated: "2026-12-24",
    body: [
      "FPSC forms love to save the photo problem for the end. Education history done. Experience typed. Domicile details entered. Then the upload box announces a 50 KB ceiling and your 3 MB gallery photo bounces straight back. The signature box often wants an even smaller file, commonly around 20 KB. Sorting both pictures before you start the application feels dull, yet it is far better than hunting for a compressor while the closing date sits a few hours away. Make the files on a calm day, test them, and the form itself becomes mostly typing.",
      "Use a recent passport style photo on a white background. In Pakistan that usually means 35 by 45 mm, about 413 by 531 pixels at 300 DPI, though the current advertisement and form page remain the authority for the post you want. Face the camera squarely. Keep both eyes open, mouth closed, hair off the forehead if possible. Daylight gives even skin tones. Flash at night leaves a bright forehead, a hard shadow behind the head, and red eyes that compression makes worse. Glasses wearers should clean the lenses and check for window glare across either eye.",
      "Crop to head and shoulders before compressing. A wide shot wastes the budget on wall and shirt, leaving fewer bytes for facial detail. Add the cropped JPG to the compressor and set the target to 50 KB. A good tool tries a quality level, measures the real output, adjusts, and repeats until the file fits with as much clarity as possible. If needed, it trims dimensions in stages. Do not judge success by the target label alone. Read the finished size shown after processing, download the file, and verify that number again in your phone's file details.",
      "Run three checks in order. Size first: below 50 KB, with a small margin if the result lands very close. Dimensions second: matching whatever the present form asks for, not what a friend used for a different post. Face third: open the image full screen, not as a thumbnail, and look at eyes, eyebrows, and the outline of the jaw. Thumbnails hide damage. If blocks appear around the mouth or hair turns into a solid helmet, crop tighter and process the original again. Recompressing the small copy only makes soft areas softer, so always return to the clean source.",
      "Give the signature the same respect, because it causes plenty of quiet failures. Sign on plain white paper with a black pen, firm pressure, normal size. Blue ink often fades to pale grey after compression, and pencil is worse. Photograph it straight from above in daylight, keeping your phone shadow off the paper, or scan it if a scanner is nearby. Crop close to the ink with a narrow white margin. That margin matters. Too much blank paper eats the budget and shrinks the signature on the form. Compress toward the limit stated for that post, commonly 20 KB, then open it and check every stroke.",
      "Store the pair together with names you will understand months later, for example fpsc-photo-50kb.jpg and fpsc-signature-20kb.jpg. Keep the untouched originals in the same folder. When another FPSC post opens, resist the urge to upload from memory. Open the current official advertisement, note the photo size, signature size, format, and closing date, then compare your saved files against those numbers. Limits can shift between posts. If everything still matches, you are ready in a minute. If something changed, make a fresh copy from the original rather than squeezing the old small file again. Keep a printed copy of the advertisement page with the post name and closing date, so you can recheck those numbers quickly if the portal session times out."
    ],
    tools: [
      { label: "Compress image to 50 KB", href: "/compress-image-to-50kb" },
      { label: "Compress image to 20 KB", href: "/compress-image-to-20kb" },
      { label: "Compress PDF to 200 KB", href: "/compress-pdf-to-200kb" },
    ],
    related: [
      { label: "How to compress a signature to 20 KB", href: "/guides/compress-signature-to-20kb" },
      { label: "How to resize a photo to 413 by 531 pixels for a passport size photo", href: "/guides/resize-photo-to-413x531-pixels" },
      { label: "How to compress a photo to 50 KB for PPSC", href: "/guides/compress-photo-to-50kb-for-ppsc" },
    ],
  },
  {
    slug: "compress-photo-to-50kb-for-ppsc",
    title: "Prepare a PPSC photo under 50 KB, step by step",
    description: "Punjab PPSC forms commonly ask for a photo below 50 KB. Crop tight, compress to the stated target, and check the face and signature before applying.",
    updated: "2026-12-24",
    body: [
      "A PPSC application can feel smooth right up to the photograph box. Then comes the familiar message about 50 KB, and a perfectly good phone picture suddenly counts as far too large. Many applicants respond by dragging a quality slider down at random. The result is either still too big or so degraded that the face looks printed on wet paper. Aiming at a measured file size works better. You decide the ceiling first, let the tool test its output, and check the downloaded file before the portal ever sees it. That sequence removes most of the guesswork.",
      "Begin with a fresh passport style image, white background, face centred, shoulders visible. Daylight near a window is your friend. Yellow room light at night adds a colour cast, and compression tends to exaggerate it. Keep your head level. Look straight into the lens. Remove caps and sunglasses, and push hair back so your forehead and eyebrows stay visible. If you wear glasses, angle your head very slightly until reflections leave the lenses, without turning away from the camera. A busy room behind you also hurts, because shelves, curtains, and door frames all consume space in the file.",
      "Crop first, compress second. Trim the picture to head and shoulders, leaving modest space above the hair. This simple cut often does more for clarity than any later adjustment, since the remaining bytes can describe your face instead of the room. Add the cropped JPG, choose 50 KB, and run the compressor. It should lower quality gradually, measure each attempt, and reduce dimensions only when quality changes are not enough. Compare the original size with the finished size on screen. Seeing a drop from several megabytes to under 50 KB explains why a tight, plain source is worth the effort.",
      "Now verify the download on your phone. Open its details and read the exact size. Under 50 KB means under, so 51 KB is a fail even if it feels close. Next, view the photo full screen. Check the eyes first, then the nose, mouth, and hairline. Mild softness is normal at this size. Square blocks, smeared features, or a grey halo around the head are not. If you spot those, return to the original, crop a little closer, and try again. Do not upload and hope a checker will be generous. The portal checks the file mechanically, and it will not bend for a near miss.",
      "Handle the signature while you are in file preparation mode. Black pen, plain white paper, firm strokes. Sign a few times and choose the cleanest version, the one that matches how you normally sign documents. Photograph it from directly above in daylight or scan it, then crop tightly around the ink. Wide white borders waste the small allowance and make the signature appear tiny on the application. Compress it to the size named in the current advertisement, often around 20 KB for similar forms, and inspect the strokes at full size. Faint or broken lines mean sign darker and start again.",
      "Save everything in one clearly named folder, with the original photo kept untouched beside the compressed copies. Before each new application, read the current official PPSC advertisement for that post from top to bottom, especially the photograph, signature, document, and fee instructions. Typical limits are useful for preparation, but the advertisement for the post in front of you decides what will be accepted. Confirm format and dimensions there too. A minute spent reading can prevent a rejected upload, a missed challan step, or a frantic redo on the closing evening when every website feels slower than usual. A calm check the night before beats a rushed upload in the final hour."
    ],
    tools: [
      { label: "Compress image to 50 KB", href: "/compress-image-to-50kb" },
      { label: "Compress image to 20 KB", href: "/compress-image-to-20kb" },
      { label: "Compress PDF to 200 KB", href: "/compress-pdf-to-200kb" },
    ],
    related: [
      { label: "How to compress a photo to 50 KB for FPSC", href: "/guides/compress-photo-to-50kb-for-fpsc" },
      { label: "How to compress a signature to 20 KB", href: "/guides/compress-signature-to-20kb" },
      { label: "How to resize a photo to 413 by 531 pixels for a passport size photo", href: "/guides/resize-photo-to-413x531-pixels" },
    ],
  },
  {
    slug: "compress-image-to-100kb-for-job-portal",
    title: "Fit a job portal photo under 100 KB in Pakistan",
    description: "Many Pakistani job portals cap profile photos at 100 KB. Crop for the small display box, compress to a measured size, and keep a reusable copy with your CV.",
    updated: "2026-12-24",
    body: [
      "Job hunting already involves enough forms. Then a portal rejects your profile photo, clears the field, and offers a short message about file size. One hundred kilobytes is a common ceiling, while a fresh phone photo may weigh 2 MB to 5 MB. The portal will not shrink it quietly in the background. It simply refuses and waits for you to return with a smaller file. Preparing one good portal photo in advance turns that interruption into a quick upload. You can spend your energy on the application questions, where it belongs, instead of wrestling with image settings at midnight.",
      "Choose a picture that suits a small square or rectangle beside your name. Head and shoulders, plain wall, daylight, face straight to the camera. Ask someone to take it if possible. A selfie from below, a cropped wedding portrait, or a group photo with another shoulder creeping in all look careless before a recruiter reads a line. Keep clothing neat near the neckline, since that is what the crop will show. Leave a little room above your hair so later cropping does not slice into it. A calm expression helps too. You are aiming for recognisable and professional, not a studio advertisement.",
      "Crop before opening the compressor, then head to pakcompress.ahsanali.cc and set the target to 100 KB. The tool can reduce quality in measured steps, check the true output size, and adjust dimensions if the file still refuses to fit. Download the result and confirm the number in your file manager. Aim a little below the ceiling rather than exactly on it, because different systems round sizes in slightly different ways. Then open the image and zoom in. Eyes should stay sharp, shirt edges clean, and skin should not break into visible squares. That quick look tells you more than any percentage slider.",
      "If the output remains over 100 KB, look at the source before blaming the tool. New phones save enormous files full of detail a tiny profile box will never display. Crop closer. Reduce width toward roughly 1200 pixels if the original is huge, unless the portal specifies exact dimensions. Use JPG for a face. PNG suits logos and line drawings, but for skin, hair, and soft shadows it usually produces a much heavier file. Switching format and cropping tighter can move a stubborn 150 KB result under the limit without turning your face into mush. Always restart from the original for each attempt.",
      "Read the current official advertisement or portal instructions before trusting a number passed around in a WhatsApp group. One employer may allow 100 KB, another may ask for 50 KB, and a third may specify exact pixels with a larger file allowance. When both dimensions and kilobytes are given, set dimensions first, then compress to size. That order protects clarity. If the advertisement and the upload page disagree, follow the upload page for the file itself, since that page performs the check, and note the difference in case you need to ask the employer. Screenshots from older hiring rounds go stale quickly.",
      "Name the finished file plainly, such as job-photo-100kb.jpg, and keep it in the same folder as your CV and certificates. Keep the full size original there too. For the next portal, check its stated limit, then reuse the copy only if it fits. If a new limit is smaller, make a fresh version from the original instead of compressing the already compressed file. Repeated squeezing is how faces turn grey and soft. A clear, correctly sized photo will not win a job by itself, but a broken upload can certainly delay an application past its deadline. That small habit prevents most repeat rejections."
    ],
    tools: [
      { label: "Compress image to 100 KB", href: "/compress-image-to-100kb" },
      { label: "Compress image to 50 KB", href: "/compress-image-to-50kb" },
      { label: "Compress image to 200 KB", href: "/compress-image-to-200kb" },
    ],
    related: [
      { label: "HEC photo size for attestation and scholarships in Pakistan", href: "/guides/hec-photo-size-attestation" },
      { label: "How to compress an image to 200 KB for a university admission form", href: "/guides/compress-image-to-200kb-for-university" },
      { label: "How to check a photo size in KB on your phone before you upload it", href: "/guides/check-photo-size-in-kb-on-phone" },
      { label: "How to resize a photo to 300 by 300 pixels", href: "/guides/resize-photo-to-300x300-pixels" },
    ],
  },
  {
    slug: "compress-pdf-to-100kb",
    title: "Compress a PDF to 100 KB, and know when to split it",
    description: "Scanned pages make PDFs heavy. Learn how to shrink a file toward 100 KB, check every page for readability, and split it when forcing the size would blur the text.",
    updated: "2026-12-24",
    body: [
      "A PDF rejection feels especially unfair when the document looks short. Two pages, you think. How large can it be? Quite large, if each page began life as a phone photo. Before compressing anything, open the file and flip through every page. Typed text weighs very little. Scanned certificates, CNIC copies, stamps, signatures, and embedded photos carry most of the size. Counting pages and spotting the heavy ones tells you whether 100 KB is realistic or whether you are about to blur important details for no good reason. That inspection takes a minute and shapes every step after it.",
      "Scans deserve a hard look. A page captured at very high resolution can exceed 1 MB by itself, far beyond what a screen reader needs. If you still have the paper, rescanning at a moderate setting, around 200 DPI for ordinary documents, often gives clean text at a fraction of the size. Colour matters when stamps, seals, or signatures need to be seen, so keep colour there. For plain typed pages with no colour marks, greyscale can save space. Hold the phone straight, fill the frame with the page, avoid shadows across the text, and check corners before moving on.",
      "Add the PDF to the compressor and choose 100 KB. The tool can remove leftover metadata and reduce embedded images toward the target, then report the size it actually produced. Download the result and open every page, not only the first. Read small print, dates, roll numbers, amounts, and names. Look closely at stamps and signatures, because those details soften early. A file that passes the size check but hides a certificate number has not really passed. If a page is hard to read on your phone, assume the person reviewing applications will struggle too, and fix the source scan.",
      "Honesty helps here. A short text only PDF may already be near its smallest sensible size, with almost nothing left to remove. A long file full of scanned pages may never reach 100 KB while staying readable. When the tool says the target is out of reach, check the form again before forcing matters. Applicants often confuse limits, reading 100 KB beside the photo box while the document box allows 500 KB or 1 MB. Read the line beside the exact upload field you are using, plus the current official advertisement, and work to that number instead of a remembered one.",
      "CVs are a common trap. One large portrait pasted into the top corner can double the file size, even though the text itself is light. If the application has a separate photo upload, remove the picture from the CV and submit it in its own field. Keep the CV layout plain, with ordinary fonts and no background artwork or oversized logo. That restraint helps size and readability at once. The same thinking applies to cover letters and transcripts. Decorative elements that look impressive on a laptop can become expensive baggage when a portal sets a tight ceiling for every attachment.",
      "Splitting is sometimes the sensible answer. A five page bundle of scans will not become a clean 100 KB file through wishful thinking, and crushing it until the text dissolves helps nobody. If the form accepts multiple files, divide the document into clearly labelled parts, such as certificates-part-1.pdf and certificates-part-2.pdf. If only one file is allowed, include the pages the form actually requested and keep the rest ready to send if asked. Save the compressed copy beside the untouched original, with the target in the filename. Future you will thank present you when another portal asks for a different size. Write the target size in the filename too, so the next form starts with answers instead of guesses and repeated uploads."
    ],
    tools: [
      { label: "Compress PDF to 100 KB", href: "/compress-pdf-to-100kb" },
      { label: "Compress PDF to 200 KB", href: "/compress-pdf-to-200kb" },
      { label: "Compress PDF to 50 KB", href: "/compress-pdf-to-50kb" },
    ],
    related: [
      { label: "How to compress a PDF to 200 KB", href: "/guides/compress-pdf-to-200kb" },
      { label: "How to compress a PDF to 500 KB", href: "/guides/compress-pdf-to-500kb" },
      { label: "How to compress a PDF to 50 KB", href: "/guides/compress-pdf-to-50kb" },
    ],
  },
  {
    slug: "compress-pdf-to-200kb",
    title: "Bring a PDF under 200 KB for university and job forms",
    description: "A 200 KB limit suits many short documents, until scans get involved. Shrink the images inside, verify each page, and protect private papers while you work.",
    updated: "2026-12-24",
    body: [
      "Two hundred kilobytes feels generous after dealing with 20 KB photo limits. A brief typed letter or a tidy CV usually slides underneath without drama. Trouble arrives with scanned degrees, domicile copies, transcripts, and pages photographed on a phone. Then 200 KB can feel just as stubborn as any smaller ceiling. Start by opening the PDF and moving page by page. Notice which pages are typed and which are really pictures of paper. That distinction explains the file size faster than any error message, and it tells you where compression can help and where a better scan is needed.",
      "Sort the contents mentally before changing anything. Typed paragraphs, simple tables, and short lists are light. A full page photo of a certificate, a CNIC image, or a page dominated by a stamp is heavy. Extra pages nobody requested are the easiest weight to remove. If the portal allows several uploads, consider separating typed pages from scanned evidence so each file can pass on its own. If it allows only one attachment, keep the pages named in the instructions and leave supporting extras ready elsewhere. Trimming needless pages protects readability far better than squeezing every page harder.",
      "Drop the file into the compressor at pakcompress.ahsanali.cc, choose 200 KB, and let it clean metadata and work down the images inside. Read the reported output size, download the copy, and inspect it page by page. Read names, dates, marks, and certificate numbers aloud if that helps you catch blur. Check signatures and seals at full size. A document can look acceptable as a thumbnail while the one number that matters has turned into grey fuzz. Reviewers work through piles of applications. Give them pages they can read without zooming, guessing, or emailing you for a replacement.",
      "When the result still sits above 200 KB, the embedded images are usually the culprit. Running the same PDF through a compressor three times rarely changes much if a 2 MB photograph lives inside it. Go back to that photograph, crop it properly, compress the image itself, and rebuild the PDF from the smaller version. The extra few minutes are the step that actually moves the number. The same applies to a CV with a huge portrait in the corner. Shrink or remove the portrait, export again, and watch the document size fall before you touch anything else.",
      "Think about privacy before uploading sensitive papers anywhere. Degrees, domicile certificates, bank statements, and CNIC copies carry personal details you would not hand to a stranger at a photocopy shop without watching the counter. A random website that receives your file on a server may retain a copy, and you cannot see what happens next. Prefer a tool that processes files inside your own browser, so documents stay on your phone or laptop. Whatever route you choose, avoid sending private PDFs through unfamiliar links shared in comment sections, especially when a deadline is making you careless.",
      "Confirm the real limit in the current official advertisement and on the form page before you begin. Two hundred kilobytes is common for university and job uploads in Pakistan, but common is not the same as guaranteed. Another form may allow 500 KB, demand 100 KB, or accept several files with separate ceilings. Note whether the limit applies to each file or to all attachments together. Save the finished copy with a descriptive name, such as degree-200kb.pdf, and keep the original untouched nearby. If a later form asks for a different size, build a fresh copy from that original rather than squeezing the small version again. That folder habit matters most on deadline day, when searching through downloads wastes time you need for the actual form questions."
    ],
    tools: [
      { label: "Compress PDF to 200 KB", href: "/compress-pdf-to-200kb" },
      { label: "Compress PDF to 100 KB", href: "/compress-pdf-to-100kb" },
      { label: "Compress PDF to 500 KB", href: "/compress-pdf-to-500kb" },
    ],
    related: [
      { label: "How to compress a PDF to 100 KB", href: "/guides/compress-pdf-to-100kb" },
      { label: "How to compress a PDF to 500 KB", href: "/guides/compress-pdf-to-500kb" },
      { label: "How to compress an image to 200 KB for a university admission form", href: "/guides/compress-image-to-200kb-for-university" },
    ],
  },
  {
    slug: "passport-photo-35x45-pakistan",
    title: "Make a 35 by 45 mm passport photo at home in Pakistan",
    description: "Passport size in Pakistan is usually 35 by 45 mm, about 413 by 531 pixels. Set the crop, white background, print sheet, and file size in the right order.",
    updated: "2026-12-24",
    body: [
      "Three numbers follow every passport photo around: millimetres, pixels, and kilobytes. In Pakistan, passport size commonly means 35 by 45 mm. At 300 DPI that becomes roughly 413 by 531 pixels, the size many online forms check. Then the upload page adds a file ceiling, often 50 KB or 100 KB depending on the service. A photo can have the right shape and still fail on pixels. It can have the right pixels and still fail on kilobytes. Handling shape first, pixels second, and file size last keeps you from redoing the same job in circles.",
      "Set up the shot before opening any tool. Stand against a plain white wall in daylight, face the light, and keep your head level. Shoulders should sit evenly, with a small gap above your hair and your face near the centre. Remove caps and sunglasses. Tie hair back if it covers your forehead or cheeks, and check glasses for reflections. Ask someone else to take the picture from about chest height, or prop the phone up and use a timer. A shadow falling across one cheek may look minor in the gallery, then look dramatic once the photo is cropped tight.",
      "Add the picture to the passport photo tool and crop to 413 by 531 pixels. Check the preview carefully. Your head and shoulders should fill the frame without touching the edges, and the background should read as clean white rather than cream, grey, or yellow. Home walls are rarely pure white, so a background fill can help, but inspect the hairline afterwards. A pale halo or missing strands around the head means the source contrast was poor. Retaking against a brighter wall, with light falling evenly on your face, usually fixes that faster than fiddling with settings.",
      "For paper copies, a print sheet saves money. Eight passport photos on one A4 sheet is a practical layout, and a local print shop can put it on photo paper for far less than repeated studio strips. Ask for photo paper by name. Plain office paper drinks ink, dulls skin tones, and can make a sharp file look tired. Cut prints with a paper cutter if the shop has one, keeping edges straight and size true at 35 by 45 mm. Scissors wander, and a slightly crooked or undersized print may be refused when a form expects a standard photograph pasted in a box.",
      "Online forms need the file size step after the crop. Read the current official advertisement or upload page to learn whether that service wants under 50 KB, under 100 KB, or something else entirely. Then compress the correctly sized JPG toward that target and verify the downloaded file in your phone details. A result at 48 KB passes a 50 KB ceiling. A result at 52 KB does not, however close it feels. If the face turns blocky, return to the original, improve light or crop, and try again. Compressing an already small copy a second time only deepens the damage.",
      "Keep the finished photo where you can find it under pressure. A folder holding your passport photo, CNIC scan, and degree scan, each with a clear filename, saves frantic gallery scrolling before a deadline. Save the full quality original beside the compressed version, because the next form may ask for different pixels or a different ceiling. Check those requirements fresh each time rather than assuming last year's numbers still apply. Requirements do change between services and over time. A good photo, correctly sized and easy to locate, quietly removes one recurring headache from passports, admissions, and job applications alike. Print two spare copies as well, because paper forms still ask for them and a spare in your wallet folder saves a separate trip."
    ],
    tools: [
      { label: "Compress image to 50 KB", href: "/compress-image-to-50kb" },
      { label: "Compress image to 100 KB", href: "/compress-image-to-100kb" },
      { label: "Compress on the home page", href: "/" },
    ],
    related: [
      { label: "How to resize a photo to 413 by 531 pixels for a passport size photo", href: "/guides/resize-photo-to-413x531-pixels" },
      { label: "How to compress a photo to 50 KB for FPSC", href: "/guides/compress-photo-to-50kb-for-fpsc" },
      { label: "How to compress an image to 20 KB for a CNIC upload in Pakistan", href: "/guides/compress-image-to-20kb-for-cnic" },
      { label: "How to resize and compress a photo on your phone", href: "/guides/resize-image-on-mobile-phone" },
    ],
  },
  {
    slug: "nts-photo-size",
    title: "Resize a photo for NTS forms without losing the face",
    description: "NTS applications often ask for a small photo, commonly around 200 by 250 pixels and under 50 KB. Confirm the current form, crop tight, and prepare the signature too.",
    updated: "2026-12-24",
    body: [
      "Small photo requirements cause outsized trouble on NTS applications. A size seen often is 200 by 250 pixels with a file under 50 KB, but treat that pairing as typical rather than guaranteed. Each test form prints its own instructions, and those instructions win over memory, old screenshots, and advice from someone who applied last year. Read the current official advertisement and the application page before touching your photo. Write down pixels, kilobytes, format, and signature requirements in one place. Two careful minutes at the start prevent the familiar cycle of upload, rejection, guesswork, and another rejection.",
      "Start from a clear passport style photograph, not a slice of a group picture. Crop to head and shoulders so your face fills most of the frame. At 200 by 250 pixels, space is precious. Wall, ceiling, and extra clothing steal room from your eyes and mouth, leaving a tiny face floating in a pale rectangle. A tighter crop keeps features readable when the image appears on a roll number slip or an application preview. Daylight, plain background, head straight, no cap or sunglasses. That plain setup may feel boring, and boring is exactly what form photographs are supposed to be.",
      "Resize to the dimensions the present form requests, then compress toward its kilobyte ceiling, commonly 50 KB. Order matters. Setting pixels first gives the compressor a correctly shaped image to work with, instead of asking it to guess at both jobs. After processing, download the file and check both numbers yourself in the file details. Correct kilobytes with wrong pixels can still fail. Correct pixels with a file over the ceiling will certainly fail. Forms do not always say which check tripped, so verifying both before upload saves you from diagnosing a vague error message under deadline pressure.",
      "Open the finished photo at full size and judge the face, not the thumbnail. Eyes should be distinct, eyebrows visible, and the jaw outline clean. Some softness is unavoidable in a file this small. Blocky squares around the mouth, smeared hair, or a face that looks airbrushed into fog point back to a weak original. Low light is the usual culprit, followed by a loose crop. Retake in daylight against a plain wall, crop closer, and process the new original. Do not keep squeezing the small copy. Each extra round removes detail that a checker may need to match you to your photograph.",
      "Prepare the signature in the same sitting, while the requirements are in front of you. Sign on plain white paper with a black pen and firm pressure, at your normal size. Photograph it straight from above in daylight, keeping shadows off the page, or scan it if possible. Crop close to the ink with a narrow margin, then compress to the stated limit, often around 20 KB on similar forms. Open the result full size and read every stroke. Pale blue ink and light pencil strokes fade badly after compression. If the signature looks grey or broken, sign darker and repeat the process.",
      "Name the pair so future applications start calmly, for example nts-photo-50kb.jpg and nts-signature-20kb.jpg, and keep the untouched originals in the same folder. When a new NTS test opens, check its current advertisement first, then compare your saved files with the new requirements. They may fit unchanged, which is a pleasant shortcut. They may not, in which case you already know the routine and can rebuild from the originals in minutes. Either way, never upload from habit alone. A quick check against the present form protects your fee, your application, and your test day. Keep the challan and application printout with those files too, so test day paperwork stays together in one easy folder."
    ],
    tools: [
      { label: "Compress image to 50 KB", href: "/compress-image-to-50kb" },
      { label: "Compress image to 20 KB", href: "/compress-image-to-20kb" },
      { label: "Compress PDF to 200 KB", href: "/compress-pdf-to-200kb" },
    ],
    related: [
      { label: "How to resize a photo to 200 by 250 pixels", href: "/guides/resize-photo-to-200x250-pixels" },
      { label: "How to compress a signature to 20 KB", href: "/guides/compress-signature-to-20kb" },
      { label: "How to compress a photo to 50 KB for FPSC", href: "/guides/compress-photo-to-50kb-for-fpsc" },
    ],
  },
  {
    slug: "nadra-photo-size-20kb",
    title: "NADRA photo under 20 KB: how to prepare a clear upload",
    description: "Some NADRA related uploads ask for a photo below 20 KB. Prepare a recent passport style photo, crop it tight, compress it, and check the face before submitting.",
    updated: "2026-12-24",
    body: [
      "Twenty kilobytes leaves almost no breathing room. A photo from a recent phone often weighs 2 MB, sometimes 4 MB, so the upload box rejects it straight away and the rest of your filled form sits waiting. That shock hits people near the end, after names, dates, and family details are already typed. Do the photo first. Ten quiet minutes before you open any NADRA service page will save a rushed scramble later, especially if the connection is slow or a family member is helping you read the screen. Keep the original photo untouched in your gallery while you make a small copy for the upload.",
      "Pick a recent picture where you look like yourself on a normal day. Stand facing a window in daylight, about an arm's length from a plain light wall, and ask someone to hold the phone at eye level. Hair should not cover your forehead or eyes. Take off caps and sunglasses. If you wear glasses daily, keep them on only if the lenses show no white glare, and wipe them first. A checked shirt, a busy curtain, and a ceiling fan behind your head all waste space in the file. Plain clothes and a bare wall give the compressor an easier job.",
      "Crop before you compress, not after. Cut the frame to head and shoulders, with a small gap above your hair and your chin well clear of the bottom edge. Your face should take up most of the width. When half the picture is wall, half your 20 KB budget goes on wall, and your eyes pay for it. On pakcompress.ahsanali.cc you can set 20 KB as the target and let the tool lower quality in steps, then reduce pixel dimensions only if it must. Read the result size it reports. Trust that number, not the label on a button.",
      "Download the copy and open it large, not as a thumbnail. Pinch to zoom on your phone. Eyes, nose, and mouth should still hold their shape, and the edge of your jaw should not break into squares. Skin can look a little smooth at this size, that is normal. A face that looks painted, grey, or smudged is not ready. Usually the cure is a tighter crop or a brighter retake, not another round of squeezing the same weak file. Each extra save on an already small JPG shaves off more detail and makes the next version worse. Also compare the small copy beside the original at the same zoom. The copy will hold less fine detail, yet it should still plainly be you, with no strange blocks across the forehead or cheeks.",
      "Save as JPG. For a face with soft tones, JPG normally lands far smaller than PNG, and forms that ask for a tiny photo generally expect JPG or JPEG. Check the file name ends in .jpg, then open the file details and confirm the size reads below 20 KB, ideally 18 or 19 KB rather than exactly on the line. Different systems round sizes in slightly different ways, so a small margin protects you. Rename it something plain like nadra-photo-20kb.jpg so you do not upload the 3 MB original by mistake from a crowded downloads folder.",
      "Before you press submit, read the upload instructions on the exact NADRA service page you are using. Limits differ by service, and pages change. One service may want a photo below a stated KB limit, another may handle the photo at a centre, and a screenshot shared in a WhatsApp group may be years old. Follow the current official page or advertisement in front of you, including any pixel size, background colour, or recency rule it states. If the page gives a different number from 20 KB, prepare the file to that number instead and check the preview once more."
    ],
    tools: [
      { label: "Compress image to 20 KB", href: "/compress-image-to-20kb" },
      { label: "Compress image to 50 KB", href: "/compress-image-to-50kb" },
      { label: "Compress on the home page", href: "/" },
    ],
    related: [
      { label: "How to compress an image to 20 KB for a CNIC upload in Pakistan", href: "/guides/compress-image-to-20kb-for-cnic" },
      { label: "How to resize a photo to 413 by 531 pixels for a passport size photo", href: "/guides/resize-photo-to-413x531-pixels" },
      { label: "How to check a photo size in KB on your phone before you upload it", href: "/guides/check-photo-size-in-kb-on-phone" },
    ],
  },
  {
    slug: "hec-photo-size-attestation",
    title: "HEC attestation and scholarship photo size: a practical check",
    description: "HEC portals often ask for a photo under 100 KB, with separate limits for degree scans. Check the current service page, then size the photo and documents cleanly.",
    updated: "2026-12-24",
    body: [
      "Degree in hand, portal open, one small photo box holding up the whole application. That scene plays out every admission and attestation season. Many HEC services have asked for a photograph under 100 KB, which sounds generous until your gallery offers a 3 MB portrait from a cousin's wedding. It is generous compared with a 20 KB job form, though. At 100 KB a decent passport style photo can stay sharp, with clear eyes and natural skin, provided you start from a clean original and avoid squeezing it three times for three different portals.",
      "Use a recent passport size picture, commonly described as 35 by 45 mm, equal to 413 by 531 pixels at 300 DPI. White or very light background, face centred, shoulders level, mouth closed, both eyes open. Daylight near a window beats a yellow room bulb at midnight. Night photos carry grain, and grain is expensive: the file spends its kilobytes describing speckles instead of your face. If a studio gave you a printed set, ask whether they can also send the digital file. A phone photo of a printed photo adds glare, tilt, and soft edges that no setting repairs well.",
      "Set 100 KB as the target in the compressor and download the result. Then verify two separate things. First, file details should show a size below the limit stated on your HEC page, with a little margin. Second, the pixel dimensions should match any size that page requests. Open the image full screen and look closely at hair against the background. A faint halo or jagged edge often means the background was cream, grey, or shadowed in the original. Retaking against a plainer wall in better light fixes that faster than fiddling with quality sliders for an hour. If the portal preview shrinks your photo into a tiny box, judge sharpness from the downloaded file itself as well, because previews can hide softness that later shows on a printed card or letter.",
      "Degree and transcript scans deserve the same discipline, because a perfect photo cannot rescue an unreadable document. Scan flat, straight, and complete, with all four corners, stamps, signatures, and roll numbers visible. Around 200 DPI usually gives readable text without a swollen file, while very high settings create huge PDFs that later need heavy shrinking. Check each page after any PDF compression. Small print, dates, and the registrar stamp should remain legible when you zoom in. If a page turns fuzzy, rescan it or compress the PDF less. Never crop off a seal just to make the file smaller.",
      "Keep privacy in mind while you work. Attestation files can carry your CNIC number, date of birth, home address, and academic record in one bundle. Prefer a tool that processes files on your own device, and avoid sending scans to random chat groups or unknown websites that promise quick shrinking. Name finished files clearly, for example hec-photo-100kb.jpg, degree-scan.pdf, and transcript-scan.pdf, and keep them in one folder with the untouched originals. Clear names matter when an officer, a university focal person, or you at 1 a.m. need the right file in a hurry.",
      "Read the current official HEC service page or scholarship advertisement before you upload anything. Photo limits, PDF limits, accepted formats, and attestation steps vary by service and can change between cycles. A limit remembered from a friend's application last year is only a clue, never proof. Note the exact numbers for photo and documents separately, prepare each file to its own limit, and look at the portal preview before final submission. If the preview shows a stretched face or a cut off stamp, stop and replace that file. Fixing it now beats waiting in a queue for a correction later."
    ],
    tools: [
      { label: "Compress image to 100 KB", href: "/compress-image-to-100kb" },
      { label: "Compress PDF to 500 KB", href: "/compress-pdf-to-500kb" },
      { label: "Compress image to 50 KB", href: "/compress-image-to-50kb" },
    ],
    related: [
      { label: "How to compress an image to 100 KB for a job portal in Pakistan", href: "/guides/compress-image-to-100kb-for-job-portal" },
      { label: "How to compress a PDF to 500 KB", href: "/guides/compress-pdf-to-500kb" },
      { label: "UHS photo size: how to resize a photo for UHS admission forms", href: "/guides/uhs-photo-size-guide" },
    ],
  },
  {
    slug: "compress-signature-to-20kb",
    title: "Compress a signature to 20 KB without turning it faint",
    description: "FPSC, PPSC, NTS and similar forms often cap a signature near 20 KB. Sign dark on plain paper, crop close to the ink, compress, and check every stroke.",
    updated: "2026-12-24",
    body: [
      "Signature uploads fail for a boring reason. You photograph a whole A4 sheet, the phone saves a large picture of mostly blank paper, and the form wanted a tiny file below 20 KB. The ink itself is small. The empty page around it is what bloats the file, and once you squeeze that big picture down, your actual signature shrinks into a thin grey line in the middle. Fix the order of work. Sign well first, crop close second, compress last. That sequence keeps the strokes dark and readable inside a very small budget.",
      "Take plain white paper with no ruled lines, no printed logo, and no writing on the back showing through. Use a black pen that flows smoothly, not a pencil and not a pale blue ballpoint near the end of its life. Sign at your normal size, the way you sign bank forms and exam sheets, pressing firmly enough for a solid line. Do it three times with space between each attempt. Pick the steadiest one, not the fanciest. A signature that wanders off at a sharp angle or fades at the tail will look worse after compression, however nice it felt to write.",
      "Photograph the chosen signature in daylight, phone held straight above the paper, shadow kept out of frame. A scanner gives a flatter result if one is handy at home, office, or a photocopy shop, but a careful phone shot works. Then crop tight. Leave a narrow white margin around the ink so no stroke touches the edge, and cut away everything else. This single crop does most of the size reduction and makes the signature appear larger in the form preview. If the paper looks yellow or grey in the shot, retake near a window rather than editing colours blindly.",
      "Run the cropped image through a compressor set to 20 KB. On pakcompress.ahsanali.cc, check the reported output size before downloading, then open the downloaded file at full size. Read it like a stranger. Every loop and crossing should be visible, edges should look clean, and the line should stay black, not washed out. If strokes break up, do not raise quality until the file bursts past the limit. Sign again with a darker pen, crop again, and compress the fresh version. A strong original survives shrinking. A faint original only gets fainter. Zoom in on the thinnest stroke, often the tail at the end. That tail disappears first when a signature is squeezed too hard, so it makes a good early warning check.",
      "JPG usually suits a signature photo and lands smaller than PNG for this kind of image, so save as .jpg unless your form names another format. Aim a little below the cap, around 17 to 19 KB when the limit is 20 KB, because rounding differences between a phone and a portal can matter at the edge. Name it plainly, such as signature-20kb.jpg, and store it beside your form photo. When a deadline is close, hunting through screenshots and camera rolls for a file called IMG_4839 is a silly way to lose time and pick the wrong upload.",
      "Check the current official advertisement or form page for the post you are applying to, every single time. One commission may ask for a signature below 20 KB, another form may allow more, and pixel dimensions sometimes appear beside the KB limit. Follow the numbers printed for that post, not a saved file from an old application and not a friend's memory. If the new limit is higher, you can prepare a slightly larger, clearer copy from your cropped original. Keep that cropped original safe. Starting again from a clean source always beats squeezing an already tiny file."
    ],
    tools: [
      { label: "Compress image to 20 KB", href: "/compress-image-to-20kb" },
      { label: "Compress image to 50 KB", href: "/compress-image-to-50kb" },
      { label: "Compress on the home page", href: "/" },
    ],
    related: [
      { label: "How to compress a photo to 50 KB for FPSC", href: "/guides/compress-photo-to-50kb-for-fpsc" },
      { label: "How to compress a photo to 50 KB for PPSC", href: "/guides/compress-photo-to-50kb-for-ppsc" },
      { label: "NTS photo size: how to resize a photo for NTS forms", href: "/guides/nts-photo-size" },
      { label: "How to check a photo size in KB on your phone before you upload it", href: "/guides/check-photo-size-in-kb-on-phone" },
    ],
  },
  {
    slug: "compress-image-to-200kb-for-university",
    title: "Photo under 200 KB for a university admission form",
    description: "University admission portals in Pakistan commonly ask for a photo below 200 KB. Use a recent passport style picture, compress it once, and check the preview.",
    updated: "2026-12-24",
    body: [
      "Admission week runs on small delays. A missing attested copy here, a challan paid late there, and then a photo upload that refuses a 4 MB gallery picture on the final evening. Many university portals in Pakistan ask for a photograph below 200 KB. Compared with the tight limits on government job forms, 200 KB is roomy. A clean passport style photo can keep natural skin, clear eyes, and tidy hair at that size. Roomy does not mean automatic, though. You still need one careful compression pass, done early, while you have time to retake the picture if it looks off.",
      "Start with a recent photo, head and shoulders, face straight to the camera, plain light background. Passport size, 35 by 45 mm or 413 by 531 pixels, is a common reference, but your university page may state its own pixel size. Daylight helps more than any filter. Stand near a window, keep the phone or camera at eye level, and leave a small space above your hair. Skip group photos cropped down to one person, wedding pictures with heavy editing, and selfies shot from above. Admission staff compare this photo with you and your documents, so it should look like you now.",
      "Crop to head and shoulders before compressing. A wide shot full of room, sofa, and other people forces the file to spend kilobytes on furniture. Tight framing spends them on your face. Set the target to 200 KB, or a little under it, and download the result. Open file details and confirm the size, then view the photo full screen. Zoom into the eyes and hairline. At 200 KB those areas should look clean, not blocky. If they do not, the original was probably dark, shaky, or already compressed many times through chat apps. A fresh photo will beat repeated squeezing. Keep the file below the cap by a small margin rather than landing exactly on 200 KB, since phones and portals sometimes round the same file in slightly different ways.",
      "Documents follow separate rules, so do not copy the photo limit onto everything. A portal may allow a larger PDF for intermediate marksheets, domicile, or CNIC, or it may set a limit for each document. Read each upload line on the form. Scan papers flat and straight, keep stamps and signatures inside the frame, and check every page after shrinking a PDF. Text that you can barely read on your phone will not become clearer for an admissions officer on a bigger screen. If a scan is blurry, rescan it in better light instead of forcing it smaller.",
      "Watch the quiet mistakes that cause silly rejections. Uploading a screenshot of your photo instead of the photo itself. Picking an old file from a previous admission cycle with a different size. Saving as PNG when the form asked for JPG, then wondering why the file is huge. Forgetting to look at the preview, where a stretched or sideways face would have been obvious in five seconds. Give the finished file a clear name like university-photo-200kb.jpg, keep it with your admission documents, and keep the untouched original in the same folder for the next university on your list.",
      "Trust the current official admission advertisement and portal page for the university and session you are applying to. Photo size, file format, background, and document limits differ between universities and can change from one year to the next. A senior's advice or last year's screenshot can point you in the right direction, but only the live form decides whether your file passes. Note the exact limit before you compress, prepare the photo to that number, and check the preview before you submit and pay any fee. Two minutes of reading protects a whole application."
    ],
    tools: [
      { label: "Compress image to 200 KB", href: "/compress-image-to-200kb" },
      { label: "Compress image to 100 KB", href: "/compress-image-to-100kb" },
      { label: "Compress PDF to 500 KB", href: "/compress-pdf-to-500kb" },
    ],
    related: [
      { label: "UHS photo size: how to resize a photo for UHS admission forms", href: "/guides/uhs-photo-size-guide" },
      { label: "NUST photo size: how to resize a photo for NUST admission forms", href: "/guides/nust-photo-size-guide" },
      { label: "LUMS photo size: how to resize a photo for LUMS admission forms", href: "/guides/lums-photo-size-guide" },
      { label: "How to compress an image to 100 KB for a job portal in Pakistan", href: "/guides/compress-image-to-100kb-for-job-portal" },
    ],
  },
  {
    slug: "resize-photo-to-413x531-pixels",
    title: "Resize a photo to 413 by 531 pixels for passport size use",
    description: "413 by 531 pixels matches a 35 by 45 mm passport photo at 300 DPI. Crop tall, centre the face, save as JPG, and verify pixels and kilobytes.",
    updated: "2026-12-24",
    body: [
      "Numbers like 413 by 531 look odd until you see where they come from. A passport size photo of 35 by 45 mm, printed at 300 DPI, works out to roughly 413 pixels wide and 531 pixels tall. That tall rectangle shows up on identity, visa, university, and job forms, sometimes beside a KB limit and sometimes on its own. Width first, height second. Mixing them up gives you a wide, short image that stretches your face in the preview, and many forms reject it without explaining why. Write the pair down in order before you open any tool.",
      "Begin with a photo that has room to crop. Stand about a metre from a plain white or off white wall so your shadow falls away from the background, face a window for even daylight, and have someone take the shot at eye level. Head straight, eyes open, mouth closed, hair off your forehead. Leave space above your head and include your shoulders. A tight selfie with your chin near the bottom edge leaves the cropper nothing to work with. Extra room in the original is useful. You can always crop in. You cannot invent pixels that were never captured.",
      "Set the crop frame to 413 wide and 531 tall, with the ratio locked so dragging one side moves the other in step. Centre your face, place your eyes roughly one third down from the top, and keep a small gap above your hair. Shoulders should sit near the bottom, both sides visible, collar straight. Move the frame slowly and check the preview large. Ears, jawline, and hair edge should look natural, not sliced. If your head fills the entire frame, pull back. A passport photo needs a little breathing room around the face, not a close up that touches every edge.",
      "Pixel size and file size are two different checks, and passing one does not pass the other. After resizing, save as JPG and look at the kilobytes. Your form may cap the file at 50 KB, 100 KB, 200 KB, or another number entirely. Compress the resized copy to sit a little below that cap, then confirm the dimensions still read 413 by 531. Some tools change dimensions while chasing a KB target, so verify both numbers on the final file, not on an earlier draft. On pakcompress.ahsanali.cc you can resize first and then compress, checking the reported size at each step. If the result looks stretched tall or squeezed wide, the ratio was probably not locked while dragging, so redo the crop from the original instead of trying to correct a distorted copy.",
      "Print needs a little extra care. A single 413 by 531 file prints at passport size on photo paper, and a sheet of copies is handy for paper forms, bank accounts, and college files. Ask the print shop for photo paper and a true 35 by 45 mm cut, then measure one copy with a ruler before you leave. Plain office paper drinks ink and turns faces dull, and a careless cut can shave millimetres off the width. Keep the digital file as your master. Printing from a phone screenshot of the photo loses quality and size accuracy in one go.",
      "Read the current official form or advertisement before you submit, even if you have used this size many times. Some services ask for 413 by 531, others state millimetres only, and a few want a different pixel pair or a specific background colour. Follow the page in front of you. If it asks for another size, go back to your original photo and crop fresh to that size rather than stretching this file. Store the finished copy with a clear name, such as passport-photo-413x531.jpg, beside your CNIC and degree scans, and you will find it in seconds next time."
    ],
    tools: [
      { label: "Compress image to 50 KB", href: "/compress-image-to-50kb" },
      { label: "Compress image to 100 KB", href: "/compress-image-to-100kb" },
      { label: "Compress on the home page", href: "/" },
    ],
    related: [
      { label: "How to make a passport size photo 35 by 45 mm in Pakistan", href: "/guides/passport-photo-35x45-pakistan" },
      { label: "How to compress a photo to 50 KB for FPSC", href: "/guides/compress-photo-to-50kb-for-fpsc" },
      { label: "How to resize a photo to 300 by 300 pixels", href: "/guides/resize-photo-to-300x300-pixels" },
      { label: "How to resize and compress a photo on your phone", href: "/guides/resize-image-on-mobile-phone" },
    ],
  },
  {
    slug: "resize-photo-to-200x200-pixels",
    title: "Resize a photo to 200 by 200 pixels for a square photo box",
    description: "A 200 by 200 pixel square suits profile boxes and small form photos. Crop centred on the face, keep it bright and simple, and verify the final file.",
    updated: "2026-12-24",
    body: [
      "Small square boxes appear everywhere once you start noticing them. Student portals, job profiles, forum avatars, library cards, and the corner of an online form all ask for a picture that is as wide as it is tall. Two hundred by 200 pixels is a common request for those boxes. At that size, detail vanishes quickly. A distant full body shot becomes a speck, text on a shirt turns to mush, and a busy background swallows your face. Simplicity wins here. Bright light, plain background, face large in the frame, nothing competing for attention.",
      "Square means something has to go. A tall phone photo loses top and bottom, a wide photo loses left and right, unless you shrink the whole image and pad the empty sides, which usually looks odd in a profile circle or box. For a person, crop to head and shoulders with the face in the centre. Leave a modest gap above the hair and below the chin, roughly ten to fifteen pixels in the final image. If your chin touches the bottom edge or your hair is clipped, the result looks like a mistake even when the form accepts the file.",
      "Start bigger than you need. An original of at least 400 by 400 pixels, ideally much larger, shrinks down to 200 by 200 with clean edges. Blowing up a tiny 90 by 90 image does the opposite, inventing soft pixels that make eyes and hair look smeared. Choose a front facing photo with even light on both sides of your face. Check for sunglasses, caps, and deep shadow under a tree or awning. At small sizes, a shadow across one eye reads as a dark patch, and people checking your profile see the patch before they see you.",
      "Set width and height both to 200, lock the square ratio, and drag the frame over your face. Let your head fill about two thirds of the width. Nudge slowly. A shift that feels tiny on a large original becomes obvious in a 200 pixel result, where one ear can vanish or your nose can drift off centre. Preview at actual size, not zoomed in huge, because actual size is how the portal will show it. Eyes level, face centred, shoulders even. If the preview looks cramped, widen the crop slightly and accept a smaller face with better balance. If the portal later displays the square inside a circle, keep extra margin around your face, because circle previews trim the corners and can clip hair or shoulders that looked safe in the square.",
      "Save a face photo as JPG. A clear 200 by 200 JPG often lands somewhere around 10 to 40 KB, though background detail and quality settings move that number. Logos and simple graphics with flat colour and sharp lines may suit PNG better, but PNG portraits usually weigh more for no visible gain. If your form also sets a KB cap, compress to sit below it and then recheck that dimensions stayed at 200 by 200. If there is no cap and the file looks clear, leave it alone. Chasing an ever smaller file only softens the face.",
      "Check the current official form, portal page, or profile instructions before uploading. Some boxes want 200 by 200, others want a larger square, a minimum size, or a KB range with both a floor and a ceiling. Follow the page you are actually submitting to, not a size remembered from another site. Keep your larger original safe and name the square copy clearly, like profile-photo-200x200.jpg. Next time a different portal asks for 300 by 300 or a passport crop, you can make a fresh version from the original instead of stretching this small square."
    ],
    tools: [
      { label: "Compress image to 50 KB", href: "/compress-image-to-50kb" },
      { label: "Compress image to 100 KB", href: "/compress-image-to-100kb" },
      { label: "Compress on the home page", href: "/" },
    ],
    related: [
      { label: "How to resize a photo to 300 by 300 pixels", href: "/guides/resize-photo-to-300x300-pixels" },
      { label: "How to resize a photo to 200 by 250 pixels", href: "/guides/resize-photo-to-200x250-pixels" },
      { label: "How to check a photo size in KB on your phone before you upload it", href: "/guides/check-photo-size-in-kb-on-phone" },
    ],
  },
  {
    slug: "resize-photo-to-200x250-pixels",
    title: "Resize a photo to 200 by 250 pixels for test and board forms",
    description: "200 by 250 pixels fits small tall photo boxes used on some test, board, and admission forms. Crop head and shoulders, save as JPG, and check kilobytes too.",
    updated: "2026-12-24",
    body: [
      "Tall, narrow, and unforgiving. That describes the 200 by 250 pixel photo box found on some test registration, board, and admission forms in Pakistan, including forms in the style used by testing services and BISE offices. Width is 200, height is 250, so the picture stands taller than it is wide, in a 4 to 5 ratio. There is room for head and shoulders and not much else. Try to fit your whole body in and your face becomes a few dozen pixels that nobody can recognise on an admit card or attendance sheet.",
      "Plan the crop around your face. Head height should take up roughly half the frame, shoulders fill the lower part, and a thin strip of plain background shows above your hair and at each side. Eyes sit about one third down from the top. That balance looks natural in a small box and matches how passport style photos are usually framed. A collar helps, because it gives the shoulders a clear line at small size. Avoid a turned head or a tilted chin. In a narrow frame, a turn wastes precious width and pushes one shoulder out of view.",
      "Use an original with pixels to spare, at least 600 on the short side if you can. A studio digital file or a careful phone photo in daylight works well. Stand against a plain light wall, face the light, and keep shadows off the background. Check the shot before you crop: both eyes open, hair off the forehead, no glare on glasses, no other person peeking in at the edge. Small final size hides some flaws and magnifies others. A dark, grainy original will look muddy at 200 by 250, however carefully you set the numbers.",
      "Enter 200 for width and 250 for height, lock the ratio, and position the frame over head and shoulders. Pull in until the face is large but not touching the edges. Preview at full size and scan the borders one by one. Hair complete at the top, chin clear of the bottom, both shoulders present, background plain. If the frame cuts your forehead, widen it. If your face floats small in a sea of wall, tighten it. Those two errors, too tight and too loose, account for most ugly results at this size, and both are easy to spot in preview. Print or preview the result at roughly admit card size if you can. A face that stays recognisable at that small physical size is the real test, not how it looks filling your whole phone screen.",
      "Export as JPG, the format most such forms accept. A clean 200 by 250 JPG commonly falls somewhere near 15 to 50 KB, depending on background and quality, and many forms pair the pixel size with a KB cap in that neighbourhood. Read your form, then compress to sit a little below its cap if it states one. Verify the saved file twice: dimensions reading 200 by 250, and size in KB below the limit. Do not upload a square photo and let the portal stretch it tall. Stretched faces look wrong on roll number slips, and staff may ask you to fix the photo in person.",
      "Follow the current official advertisement, registration page, or board instructions for the exact test or class you are entering. Sizes and KB limits vary between organisations and can change between sessions, so a file that passed last year is not guaranteed this year. Note the width, height, format, and KB limit from the live page, prepare the photo to those numbers, and inspect the preview before you submit or print anything. Keep the original photo and name the finished copy clearly, such as photo-200x250.jpg, so a fresh crop for a different form takes minutes, not a new studio visit."
    ],
    tools: [
      { label: "Compress image to 50 KB", href: "/compress-image-to-50kb" },
      { label: "Compress image to 20 KB", href: "/compress-image-to-20kb" },
      { label: "Compress on the home page", href: "/" },
    ],
    related: [
      { label: "NTS photo size: how to resize a photo for NTS forms", href: "/guides/nts-photo-size" },
      { label: "BISE Lahore photo size: how to resize a photo for BISE Lahore forms", href: "/guides/bise-lahore-photo-size-guide" },
      { label: "BISE Karachi photo size: how to resize a photo for BISE Karachi forms", href: "/guides/bise-karachi-photo-size-guide" },
      { label: "How to resize a photo to 200 by 200 pixels", href: "/guides/resize-photo-to-200x200-pixels" },
    ],
  },
  {
    slug: "resize-photo-to-300x300-pixels",
    title: "Resize a photo to 300 by 300 pixels for a clear square photo",
    description: "300 by 300 pixels gives a square photo enough detail for profiles, student cards, and form boxes. Crop centred, save as JPG, and confirm size and kilobytes.",
    updated: "2026-12-24",
    body: [
      "Three hundred by 300 pixels sits in a sweet spot for square photos. It holds more than twice the pixels of a 200 by 200 square, so eyes, hair, and a smile stay clear on a phone screen, a staff directory, a student card, or a medium sized form box. It is still a small image, though. Print it large and it will soften, and fill it with a distant group scene and faces will blur. Treat it as a portrait size. One person, face large, background plain, light even. That simple recipe looks sharp almost everywhere this size is requested.",
      "Square framing needs a deliberate crop. Width equals height, so a tall phone photo loses top and bottom and a wide one loses the sides. Centre your face, set your eyes near the upper third, and let your head fill about sixty to seventy percent of the width. Shoulders rest near the bottom edge, with a small gap above your hair. At 300 DPI this image prints at roughly 25 mm across, about an inch, which suits small printed boxes. On screen it looks comfortable at profile size without the blockiness that smaller squares can show.",
      "Start from an original of at least 600 by 600 pixels, larger if you have it, because shrinking down keeps edges clean while enlarging a small file only spreads softness. A photo taken by someone else from about a metre away usually beats an arm's length selfie for straightness and sharpness. Face a window, keep the background light and bare, and check glasses for glare. Hair should not cover your eyes or forehead. If one side of your face is much darker than the other, turn slightly toward the light and retake. Even light matters more than a fancy camera here.",
      "Set both width and height to 300, lock the square, and drag the frame until your face sits in the middle. Zoom the crop in or out to set head size, then check all four edges. Hair complete, chin clear, shoulders balanced, no tilt. A slight tilt that nobody noticed in the original stands out in a square, because the frame edges give the eye a straight reference. Preview at the size the portal will display, and also zoom in once to check hair and eye detail. Adjust now, while adjusting is free, rather than after a rejection message. Compare the square beside your original at a similar display size. The square should keep the same face shape, with no stretched forehead or narrowed cheeks from a ratio mistake.",
      "Save portraits as JPG. A clear 300 by 300 JPG often weighs roughly 20 to 80 KB, with background detail and quality settings deciding where in that range you land. If your form caps the file, compress to sit safely below the cap and confirm dimensions remain 300 by 300 afterwards. Flat logos with sharp lines are the exception where PNG can look cleaner, but a PNG face photo usually just makes a heavier file. Name the result plainly, like photo-300x300.jpg, and keep it separate from smaller squares so you never upload a 200 pixel version by mistake.",
      "Read the current official form or profile page before you upload. One portal may want exactly 300 by 300, another may accept any square above a minimum, and a third may pair the size with a KB limit or a background rule. The live page for your application is the source to trust, not a size used on a different site last year. If it asks for something else, crop fresh from your large original instead of resizing this square up or down. Working from the original each time keeps every version as clear as the source allows."
    ],
    tools: [
      { label: "Compress image to 100 KB", href: "/compress-image-to-100kb" },
      { label: "Compress image to 50 KB", href: "/compress-image-to-50kb" },
      { label: "Compress on the home page", href: "/" },
    ],
    related: [
      { label: "How to resize a photo to 200 by 200 pixels", href: "/guides/resize-photo-to-200x200-pixels" },
      { label: "How to resize a photo to 413 by 531 pixels for a passport size photo", href: "/guides/resize-photo-to-413x531-pixels" },
      { label: "How to compress an image to 100 KB for a job portal in Pakistan", href: "/guides/compress-image-to-100kb-for-job-portal" },
    ],
  },
  {
    slug: "resize-image-on-mobile-phone",
    title: "Resize and compress a photo on your phone without installing an app",
    description: "Use Chrome on Android or Safari on iPhone to crop a photo, hit the KB limit on a Pakistani form, and find the download again.",
    updated: "2026-12-24",
    body: [
      "Picture the usual scene. A cousin sends a form link on WhatsApp, the last date is tomorrow, and the only computer in the house is busy or switched off. Your phone gallery holds the photo, so the phone has to do the whole job. That works fine. Chrome on Android and Safari on iPhone can both open pakcompress.ahsanali.cc, take a gallery picture, crop it, and hand back a smaller JPG. No install, no account, no hunting through the Play Store for an app that wants permission to read your contacts. Keep the form open in another tab, but finish the photo first. Half-filled forms have a nasty habit of timing out while you fiddle with files.",
      "Pick the source photo with some care before you tap anything. A daylight shot against a plain wall, head straight, shoulders visible, beats a filtered selfie every time. Screenshotted photos are a quiet trap. They carry the black bars, the status icons, sometimes a corner of somebody else's face, and the quality already took a hit when the screenshot was saved. Use the original from the camera roll. If the only copy sits inside a WhatsApp chat, download it properly and check it at full size. WhatsApp shrinks pictures on its own, so a forwarded photo may look soft around the eyes before you even start. A soft start rarely gets better later.",
      "Cropping on a small screen needs patience, not speed. Pinch to zoom, drag the frame over the face, and leave a small gap above the hair. Cutting the top of the head off looks careless, and leaving half the room in frame wastes pixels the face needs. Turn the phone sideways if the frame feels cramped. For a passport style shot, 413 by 531 pixels matches 35 by 45 mm at 300 DPI, a pairing many Pakistani forms use. Square profile boxes often ask for 300 by 300 instead. Read the line beside the upload box on your form and type those numbers in, rather than copying a size from an old screenshot or a friend's application.",
      "Once the crop looks right, set the target in KB, not just a quality slider. Quality 80 means one thing on a plain white background and something else entirely on a patterned shalwar kameez with a busy curtain behind it. A target tells the tool what the form actually demands, whether that is 20 KB, 50 KB, or 100 KB. Let it work, then read the result size it reports. Aim a little under the limit, say 46 KB for a 50 KB box, because portals can count slightly differently and a file sitting exactly on the line sometimes bounces. Download the result and wait until the download bar finishes. Closing the tab early on a weak signal is how people end up with a half file that opens as a grey box.",
      "Finding that download again trips up more people than the resizing does. On Android, look in Downloads through the Files app, sorted by newest first. On iPhone, open Files, tap Browse, then Downloads. The newest JPG at the top is usually yours. Open it full screen. Zoom into the eyes and the edge of the jaw. Check the background stayed plain and the crop did not slice an ear. Then rename it if your phone allows, something plain like photo-50kb.jpg, so you do not upload the 3 MB original by mistake at midnight. Originals and copies look identical as thumbnails, and thumbnails are exactly where mistakes hide.",
      "Small habits save the evening. Plug the phone in if the battery is low, because a browser closing mid-download wastes the whole attempt. Sit where the Wi-Fi or mobile signal is steady. Close a few heavy tabs if the page stutters. Keep the untouched original in the gallery, always, so a second form with a different limit starts from a clean copy instead of a file already squeezed once. And check the current official advertisement or form page before you submit, every single time. Limits change between posts, and the number printed for your post is the only one the portal will respect."
    ],
    tools: [
      { label: "Compress image to 50 KB", href: "/compress-image-to-50kb" },
      { label: "Compress image to 20 KB", href: "/compress-image-to-20kb" },
      { label: "Compress on the home page", href: "/" },
    ],
    related: [
      { label: "How to check a photo size in KB on your phone before you upload it", href: "/guides/check-photo-size-in-kb-on-phone" },
      { label: "How to resize a photo to 413 by 531 pixels for a passport size photo", href: "/guides/resize-photo-to-413x531-pixels" },
      { label: "How to compress an image to 500 KB", href: "/guides/compress-image-to-500kb" },
    ],
  },
  {
    slug: "check-photo-size-in-kb-on-phone",
    title: "Check a photo size in KB on your phone before the form rejects it",
    description: "Find the KB size, pixel dimensions, and format on Android and iPhone, convert MB to KB, and spot HEIC files before you upload.",
    updated: "2026-12-24",
    body: [
      "Most rejected uploads were never a mystery. The photo looked fine, the form wanted 50 KB, and the file quietly weighed 3,400 KB. Phones hide that number because galleries are built for looking, not for filing paperwork. Two taps bring it into view, and those two taps save the special misery of a form clearing every field you typed. You need three facts before you upload anywhere: size in KB, width and height in pixels, and format. JPG, PNG, and HEIC behave differently on portals, and a file can pass the size test while failing the format test. Check all three, in that order, before the form gets a chance to say no.",
      "On Android, open the photo in Gallery or Google Photos, then swipe up or tap the info icon or the three dots. Samsung phones show size, resolution, and date in that panel. Pixel phones put the same details under the menu in Google Photos. If the gallery panel looks thin, open the Files app, long press the photo, and tap Details. You should see something like 4032 by 3024 pixels and 3.2 MB. Write the numbers down or take a screenshot of the panel. Guessing from memory while switching between apps is how 320 KB turns into 32 KB in your head, and then the upload fails for a reason you thought you had checked.",
      "iPhone owners tap the small i icon under the photo, or swipe up, and the panel shows format, dimensions, and file size together. Watch the format line closely. Many iPhones save HEIC by default, and plenty of Pakistani university and job portals accept only JPG or PNG. The photo can be small enough and still get refused. If you see HEIC, convert it or share it as JPG before you worry about KB at all. Also note the size may read in MB. Multiply by roughly 1,000 for a working KB figure, so 2.4 MB is about 2,400 KB, and 0.08 MB is about 80 KB. Rough maths is enough here. You are deciding whether to shrink, not balancing accounts.",
      "Pixel dimensions tell you how much shrinking room you have. A 4000 pixel wide photo heading for a passport box can come down to 413 by 531 pixels and still look sharp, because the box on screen is tiny. A scanned degree needs readable small print, so keep it wider, around 1200 to 1600 pixels, and check the smallest line after resizing. Compare both numbers against the form. Some forms set only a KB ceiling. Others set pixels and KB together, and meeting one while missing the other still fails. When both are over, fix pixels first, then compress. Doing it the other way round often means compressing twice, and twice-squeezed faces go soft and grey around the edges.",
      "Run the comparison like a checklist, out loud if it helps. Read the limit beside the upload box. Read your file size. Read your dimensions. Read your format. Tick each one against the form, and fix only what fails. A JPG at 180 KB for a 200 KB box needs no work at all, however big it looks on screen. A PNG at 90 KB for a JPG-only box needs converting, not compressing. After any fix, check the new file again from its own details panel, not from memory of the tool screen. Tools report what they made. Phones report what actually saved. When the two disagree, trust the phone, because the portal receives the saved file.",
      "Keep the original untouched and upload the copy. That way, if the next form wants 100 KB instead of 50 KB, you start fresh instead of squeezing a squeeze. Rename copies with the limit baked in, photo-50kb.jpg or sign-20kb.jpg, and keep them in one folder with your CNIC scan and degree scan. Future you, applying at 11 pm before a deadline, will be grateful. One last habit matters more than the rest. Read the current official advertisement or the live form page for the limit, every time, even for a portal you used last month. Numbers drift between posts and sessions, and last year's correct size is this year's rejection."
    ],
    tools: [
      { label: "Compress image to 50 KB", href: "/compress-image-to-50kb" },
      { label: "Compress image to 20 KB", href: "/compress-image-to-20kb" },
      { label: "Compress on the home page", href: "/" },
    ],
    related: [
      { label: "How to resize and compress a photo on your phone", href: "/guides/resize-image-on-mobile-phone" },
      { label: "How to compress an image to 10 KB", href: "/guides/compress-image-to-10kb" },
      { label: "How to compress an image to 500 KB", href: "/guides/compress-image-to-500kb" },
    ],
  },
  {
    slug: "compress-image-to-500kb",
    title: "Compress an image to 500 KB and keep the detail that matters",
    description: "A 500 KB target suits many university, HEC, and job uploads in Pakistan. Hit it with the right width, quality, and a proper visual check.",
    updated: "2026-12-24",
    body: [
      "Five hundred KB sounds generous until your gallery photo turns out to weigh 4,800 KB. Then the gap looks dramatic, roughly ten to one, and people panic and drag quality down to 30. Slow down. A phone photo at 4000 pixels wide carries far more detail than any form box can display. Most of that weight is surplus. Cutting it away carefully leaves a picture that still looks like you, eyes clear, hair edges clean, shirt pattern intact. The trick is cutting in the right order, width first, quality second, and checking the result with your eyes instead of trusting a number on a slider.",
      "Start by reading the starting numbers. Open the photo details on your phone and note size, dimensions, and format. A 4032 by 3024 JPG at 3,400 KB behaves very differently from a 1400 pixel wide image at 700 KB. The first needs a resize plus compression. The second may need only a light quality pass. Knowing the start point stops you overcooking a file that was nearly there. It also tells you what to change when the first attempt misses. If you never knew the original width, every adjustment after that is guesswork, and guesswork is how a 620 KB result becomes a blurry 180 KB one.",
      "Width does the heavy lifting. For a portrait or a profile photo, 1600 pixels wide at quality around 80 often lands near 500 KB, sometimes under it. Still over? Drop width to 1200 and try again before touching quality much. Quality is the finer tool. Moving from 80 to 70 trims size with little visible cost on most faces. Moving to 50 starts chewing on skin tones and hair. Scanned documents play by slightly different rules. Text hates low quality, so keep width higher, 1600 or so, and accept quality near 75. A certificate where the roll number blurs is worse than useless, however neatly it fits the limit.",
      "Look at the finished file full screen, not as a thumbnail. Thumbnails forgive everything. Zoom into the eyes, the teeth if you are smiling, the border between hair and background, and any glasses frames. Blocky squares, smeared skin, or a halo around the head mean quality went too low or width came down too hard. Raise quality five points and redo it from the original, not from the damaged copy. For a document image, read the smallest printed line and the numbers in any table. Digits blur before words do, and a misread digit on a transcript creates problems no portal error message will explain to you later.",
      "Where does 500 KB actually show up? University admission portals, HEC attestation uploads, plenty of job applications, and profile photos across Pakistani sites commonly sit at 500 KB, 1 MB, or 2 MB. A passport style photo at 500 KB is plenty, the portal will scale it down anyway. A CNIC scan or degree scan at 500 KB stays readable when the scan itself was sensible, around 150 to 200 DPI, flat, and well lit. None of that makes 500 KB a universal rule though. Check the current official advertisement or form page for your exact upload, because the same university can ask 200 KB for a photo and 500 KB for documents on the same screen.",
      "Use pakcompress.ahsanali.cc, set 500 KB as the target, and let the tool balance width and quality for you. Read the size it reports, download the copy, then verify that copy in your phone or computer file details before uploading. Landing at 380 KB with a clear face is a win, not a miss. Nobody awards marks for using the full allowance. Keep the original safe, name the copy clearly, and jot down the width and quality that worked. Next admission season or job round, you will repeat the job in two minutes instead of hunting for settings again while a deadline clock ticks in another tab."
    ],
    tools: [
      { label: "Compress image to 500 KB", href: "/compress-image-to-500kb" },
      { label: "Compress image to 200 KB", href: "/compress-image-to-200kb" },
      { label: "Compress on the home page", href: "/" },
    ],
    related: [
      { label: "LUMS photo size: how to resize a photo for LUMS admission forms", href: "/guides/lums-photo-size-guide" },
      { label: "How to compress an image to 200 KB for a university admission form", href: "/guides/compress-image-to-200kb-for-university" },
      { label: "How to check a photo size in KB on your phone before you upload it", href: "/guides/check-photo-size-in-kb-on-phone" },
    ],
  },
  {
    slug: "compress-image-to-10kb",
    title: "Compress an image to 10 KB, and know when to stop trying",
    description: "Ten KB suits tiny signatures and simple icons, rarely a face. Shrink pixels first, clean the source, and check which box the form really means.",
    updated: "2026-12-24",
    body: [
      "Ten KB is brutal. Say it plainly before you start, because a normal phone photo of a face weighs 2,000 KB or more, and squeezing that into 10 KB means keeping well under one percent of the file. Something has to give, and what gives is detail. Eyes merge. Hair turns to mush. A patterned background breaks into coloured blocks. None of that means you failed. It means the target was built for a different kind of picture, a small signature, a plain icon, a simple logo with flat colour. Knowing which kind you hold saves an hour of dragging sliders and blaming yourself.",
      "Pixels go first, hard. A face photo heading for 10 KB must come down to roughly 150 to 250 pixels wide. At that size your whole head is a few dozen pixels across. Glasses frames vanish. A beard becomes a shadow. Signatures survive better because dark strokes on white paper carry meaning in very few pixels, and a signature around 300 pixels wide by 100 tall can stay readable at 10 KB if the ink is dark. Icons survive best of all. Flat shapes compress beautifully. Busy scenes, group photos, wedding shots with jewellery and embroidery, those never stood a chance, and no setting rescues them.",
      "Source quality decides more than settings do. Sign on plain white paper with a black pen, press firmly, and photograph it straight from above in daylight with no shadow across the page. Crop tight to the ink, leaving a thin white margin. That crop alone can take a signature from 25 KB to under 10 KB, because blank desk, table edges, and grey shadows all cost bytes. For JPG quality, start near 50 or 60 at this size. Below 40, damage shows immediately and size barely improves. PNG signatures need a clean scan most of all, since grey specks and noise keep PNG files stubbornly large.",
      "Judge the result at the size the form will show it. Pinch-zooming a 10 KB file to fill your phone screen makes everything look broken, including files that would look perfectly fine in a box two centimetres wide. Open it, hold the phone at normal distance, and ask two questions. Can I read this? Can I tell what it is? A signature passing both tests at small size is ready. A face failing both is not, however proudly the size reads 9 KB. Try one variation before giving up, slightly wider pixels with quality near 60, and see if it still fits. If it does not fit, the picture holds more detail than the limit allows.",
      "Check which upload box owns that 10 KB limit before you suffer for it. Forms love placing a 10 KB signature box beside a 100 KB photo box, and tired applicants mix them up at midnight. Read the label above each box, twice. Sometimes the limit is a leftover from an old system, set years ago and never updated, and the help desk or the department office can confirm a larger allowance if you ask politely. Sometimes the advertisement and the portal disagree. When they do, the portal error is what blocks you, but the advertisement is what you quote when you contact the office. Keep a screenshot of both.",
      "If your file genuinely belongs at 10 KB, set that target in the tool, download the copy, and verify the saved size in your file details. Upload the copy, keep the original, and preview the form before submitting to confirm the signature shows upright and complete. If the file fits but nobody could read it, stop. Contact the form owner, explain the limit, and ask what they accept. Submitting an unreadable smudge to satisfy a number helps nobody, least of all you when a checker rejects the application weeks later. And as always, confirm the limit on the current official advertisement or form, because the next post may ask something saner."
    ],
    tools: [
      { label: "Compress image to 20 KB", href: "/compress-image-to-20kb" },
      { label: "Compress image to 50 KB", href: "/compress-image-to-50kb" },
      { label: "Compress on the home page", href: "/" },
    ],
    related: [
      { label: "How to compress a signature to 20 KB", href: "/guides/compress-signature-to-20kb" },
      { label: "How to check a photo size in KB on your phone before you upload it", href: "/guides/check-photo-size-in-kb-on-phone" },
      { label: "How to compress an image to 20 KB for a CNIC upload in Pakistan", href: "/guides/compress-image-to-20kb-for-cnic" },
    ],
  },
  {
    slug: "compress-pdf-to-50kb",
    title: "Compress a PDF to 50 KB without turning the text to fog",
    description: "Fifty KB fits a page or two of clean text, not a thick colour scan. Count pages, split what the form never asked for, and rescan when needed.",
    updated: "2026-12-24",
    body: [
      "Open the PDF before you compress anything. Count the pages. Flip through them. A single typed page can sit under 50 KB without any help, because typed text weighs almost nothing. A six page colour scan of certificates can weigh 4,000 KB, and no honest tool squeezes that into 50 KB with the words still readable. Those are different problems wearing the same file extension. People waste evenings treating the second like the first, running the same PDF through tool after tool, watching it drop from 4,000 KB to 3,600 KB, and wondering what they did wrong. Nothing. The maths was against them from page one.",
      "Do the per-page maths early. Divide file size by page count. A 2,400 KB PDF over six pages costs about 400 KB a page, so a 50 KB total means roughly 8 KB a page. Text at 8 KB a page, with stamps and signatures intact, is fantasy. A 300 KB PDF over two pages costs 150 KB a page, and getting to 50 KB total is hard but plausible with clean scans. That one division tells you whether to compress, split, or rescan. Write the numbers down. They also help if you need to explain to an office why their limit cannot hold the document they requested.",
      "When the file is one or two pages, compression has a real chance. Scanned pages are pictures inside a PDF wrapper, so image settings drive the size. Around 100 to 150 DPI keeps screen text readable, and greyscale or black and white cuts size sharply compared with full colour, as long as no coloured stamp needs to stay coloured. Quality near 60 to 70 on the images usually holds letters together. After compressing, open the result at 100 percent zoom and read the smallest line, the dates, the roll number, the signature area. If digits wobble or letters fill in, back off. A readable 58 KB file you must split beats an unreadable 44 KB file you submit.",
      "Splitting fixes more 50 KB cases than compression does. Read what the form actually asks for. Often it wants one page, the page with your name, the degree page, the signed page, while applicants upload the whole booklet out of caution. Extra pages are extra weight, and caution that breaks the upload helps nobody. Keep only the requested pages, compress that smaller file, and keep the rest ready in case somebody asks later. If the form offers two upload boxes, use both, splitting certificates from transcripts instead of cramming everything into one box with a tiny ceiling. Labels matter here, name files so you never attach the transcript where the degree belongs.",
      "Rescanning beats fighting a bad scan. A page photographed at an angle on a bedsheet, shadows in the corners, fingers at the edge, carries noise in every pixel, and noise resists compression. Lay the page flat on a table, daylight from the side, phone straight above, crop to the paper edge. Scan at a modest setting, greyscale for text pages, and build a fresh PDF from clean pages. Check each page size as you go. One clean page often lands where five compression passes on a noisy page never could. Studios near universities and courts do this daily for a small fee, worth it when the document is a degree you cannot afford to have rejected.",
      "Set 50 KB as the target in the tool, download the copy, and verify two things before uploading: the saved size in your file details, and every page read at full zoom. Keep the original PDF untouched beside the copy. If the result lands at 90 KB, split a page or rescan lower and try again from the original. If it lands at 45 KB but the text has gone to fog, do not submit it and hope. Check the current official advertisement or form page once more, confirm the limit really is 50 KB and for this document, then decide. A small file nobody can read is still a failed upload, just a slower one."
    ],
    tools: [
      { label: "Compress PDF to 50 KB", href: "/compress-pdf-to-50kb" },
      { label: "Compress PDF to 100 KB", href: "/compress-pdf-to-100kb" },
      { label: "Compress on the home page", href: "/" },
    ],
    related: [
      { label: "How to compress a PDF to 100 KB", href: "/guides/compress-pdf-to-100kb" },
      { label: "How to compress a PDF to 200 KB", href: "/guides/compress-pdf-to-200kb" },
      { label: "How to compress a PDF to 500 KB", href: "/guides/compress-pdf-to-500kb" },
    ],
  },
  {
    slug: "compress-pdf-to-500kb",
    title: "Compress a PDF to 500 KB for admission, job, and HEC uploads",
    description: "Five hundred KB holds several clean pages comfortably. Scan at sensible settings, compress the images, and read every page before you submit.",
    updated: "2026-12-24",
    body: [
      "Five hundred KB is a friendly ceiling for documents, friendly enough that most PDFs reach it with readable text intact. A typical phone-made PDF of certificates starts between 2,000 KB and 6,000 KB, and nearly all that weight sits in page images, not words. Spread 500 KB over five pages and each page gets about 100 KB, plenty for clean text plus a stamp or a small photo. Spread it over ten pages and each page gets 50 KB, still workable for typed pages, tight for colour scans. Knowing your page count turns a vague worry into a simple budget, and budgets are easier to meet than worries.",
      "Inspect the file you already have before making a new one. Count pages, note total size, divide for a per-page figure. A PDF exported from Word may already sit at 180 KB, needing nothing at all. A PDF built from phone photos of pages, each photo 900 KB, needs real work. Look for the heavy pages too. One colour photo of a framed degree on a wall can outweigh four typed pages combined. Sometimes replacing that single page with a flat, cropped scan solves the whole file. Hunting the heavy page first is faster than compressing everything blindly and hoping the total behaves.",
      "Scan settings decide the outcome before compression starts. For pages read on screen or printed at normal size, 200 DPI in greyscale keeps letters sharp and lands each page roughly between 80 KB and 120 KB. A 300 DPI colour scan of the same page can pass 400 KB while showing text no clearer to the eye. Keep colour only where colour carries meaning, a photo, a coloured seal, a stamp the checker must see. Lay pages flat, light them evenly, crop out desk and bedsheet borders. Borders are pure waste, bytes spent describing furniture. A tight crop to the paper edge is the cheapest size cut available, and it makes the document look more professional too.",
      "Compression then works on the images inside the PDF. Quality around 70 to 80 usually brings scanned pages down well with letters staying clean. Still over 500 KB, try near 60 and check again. Keep any real text layer the PDF carries, since selectable text costs little and helps whoever reads it. After each pass, read the result at 100 percent zoom, page by page, including footnotes, table numbers, dates, and the text hugging stamps and signatures. Digits blur first. A transcript where 3 and 8 start looking alike is not ready, whatever the size says. Raise quality five points, redo from the original, and read again.",
      "This limit turns up across Pakistani paperwork, admission forms, job applications, HEC document uploads, bank forms, visa checklists. A CV with one photo fits easily. A bundle of certificates fits when each certificate is one clean flat page. Trouble starts with colour photos of documents taken at angles, glare across the seal, shadows swallowing a corner date. Rescan those flat and the size falls fast. Still, never assume 500 KB from habit. The same portal can set 500 KB for documents and 100 KB for the photo, and mixing those boxes up is a classic midnight error. Read the current official advertisement or form page and match each file to its own box.",
      "On pakcompress.ahsanali.cc, set 500 KB as the target, download the copy, and verify the saved size plus every page before uploading. Landing at 380 KB with crisp text is success, not a shortfall. Keep the original PDF safe and clearly named, degree-original.pdf beside degree-500kb.pdf, so the next form with a different ceiling starts from clean source material. Note the scan setting that worked, 200 DPI greyscale or whatever suited your pages. Paperwork repeats across a career in Pakistan, admissions, jobs, attestation, and a small note today turns each repeat into a two minute job instead of a fresh puzzle."
    ],
    tools: [
      { label: "Compress PDF to 500 KB", href: "/compress-pdf-to-500kb" },
      { label: "Compress PDF to 200 KB", href: "/compress-pdf-to-200kb" },
      { label: "Compress on the home page", href: "/" },
    ],
    related: [
      { label: "How to compress a PDF to 200 KB", href: "/guides/compress-pdf-to-200kb" },
      { label: "How to compress a PDF to 100 KB", href: "/guides/compress-pdf-to-100kb" },
      { label: "HEC photo size for attestation and scholarships in Pakistan", href: "/guides/hec-photo-size-attestation" },
    ],
  },
  {
    slug: "spsc-photo-size-guide",
    title: "SPSC photo size for Sindh Public Service Commission forms",
    description: "Typical SPSC limits run photo under 50 KB and signature under 20 KB. Prepare both from a clean passport photo and check your advertisement.",
    updated: "2026-12-24",
    body: [
      "An SPSC advertisement drops, the post fits your degree, and the portal wants a photo under 50 KB. That figure shows up often for Sindh Public Service Commission posts, lecturers, subject specialists, assistants, medical officers, roles across Karachi, Hyderabad, Sukkur, and Larkana. Often is not always. Each advertisement carries its own instructions, and instructions drift between rounds. Open the advertisement for your exact post, find the photo and signature lines, and note the numbers beside the last date. Keep that page open while you prepare files. Working from a friend's memory of last year's lecturer post is how a correct photo for one round becomes a rejected photo for the next.",
      "Start from a recent passport style photo, plain light background, face straight to camera, both ears visible if you can. Studio prints scanned at home often land near 2 MB, which is fine as a starting point and hopeless as an upload. Save the scan as JPG, crop to head and shoulders, leave a small gap above the hair. Wedding photos, group shots cropped to one face, selfies from a car seat, all carry backgrounds and angles that look wrong on an official record and waste bytes besides. If the studio gave you a digital copy, use that instead of scanning the print. Digital originals resize cleaner every time.",
      "Compress the cropped JPG to the target your advertisement states, commonly 50 KB, then check the saved file size in your phone or computer details. Forty six KB passes. Fifty two KB does not, however close it feels. Run it again from the cropped original with slightly stronger compression, and look at the face after each pass. Eyes should stay distinct, jaw line clean, no blocky patches on the cheeks. If the face softens before the size fits, crop tighter instead of crushing quality further. Wall space behind your head is spending bytes your face needs. Name the finished file with the post, spsc-lecturer-photo.jpg, so the next Sindh application does not start with a folder full of identical thumbnails.",
      "The signature usually carries a tighter limit, commonly under 20 KB. Sign on plain white paper with a black pen, the same signature style as your CNIC and bank papers, firm strokes, normal size. Photograph it straight from above in daylight or scan it, then crop close to the ink with a thin white margin. Angle shots make signatures look slanted on the form, and shadows turn white paper grey, which costs bytes and looks untidy. Compress to target, open the result full size, and confirm every stroke survived dark and complete. A signature fading at the edges can read as a blank box after compression, and blank boxes invite questions you do not want.",
      "Documents often follow, CNIC, degree, domicile, experience letters, frequently as PDFs with their own ceiling, sometimes around 200 KB each. Treat that figure as typical, not promised, and confirm it in your advertisement. Scan flat at a modest setting rather than maximum quality, because one 300 DPI colour page can pass 1 MB alone. Compress each PDF, then open it and read the name, dates, seal, and corners. Folded corners hide dates. Glare hides seals. Name files plainly, cnic-front.pdf, degree.pdf, domicile.pdf, and match each file to its labelled box slowly. Uploading the challan into the photo box is a known last-evening mistake, and the portal rarely explains it kindly.",
      "Submit a day early if you possibly can. Portals slow down near deadlines, and a rejected photo at 11 pm leaves no room to rescan anything. After uploading, open the preview and actually look. Photo upright, signature upright, each PDF opening to the right page, nothing blank. Fix single files singly rather than redoing everything in a panic. Save the tracking or application number, keep originals and compressed copies together, and print or screenshot the final form. Then check the current official advertisement once more before final submission, limits, last date, and fee details, because the advertisement for your post outranks every guide, including this one."
    ],
    tools: [
      { label: "Compress image to 50 KB", href: "/compress-image-to-50kb" },
      { label: "Compress image to 20 KB", href: "/compress-image-to-20kb" },
      { label: "Compress PDF to 200 KB", href: "/compress-pdf-to-200kb" },
    ],
    related: [
      { label: "KPPSC photo size: how to resize a photo for KPPSC forms", href: "/guides/kppsc-photo-size-guide" },
      { label: "BPSC photo size: how to resize a photo for BPSC forms", href: "/guides/bpsc-photo-size-guide" },
      { label: "How to compress a photo to 50 KB for PPSC", href: "/guides/compress-photo-to-50kb-for-ppsc" },
      { label: "How to compress a signature to 20 KB", href: "/guides/compress-signature-to-20kb" },
    ],
  },
  {
    slug: "kppsc-photo-size-guide",
    title: "KPPSC photo size for Khyber Pakhtunkhwa Public Service Commission forms",
    description: "KPPSC posts typically ask photo under 50 KB and signature under 20 KB. Work from your own advertisement and preview every upload.",
    updated: "2026-12-24",
    body: [
      "Posts from Peshawar to Abbottabad, Mardan to Dera Ismail Khan, teaching, police, health, engineering, KPPSC advertisements cover a lot of ground, and the photo line commonly reads under 50 KB. Commonly, again, is the honest word. Khyber Pakhtunkhwa Public Service Commission rounds change instructions, and the advertisement for your post is the only document that binds your application. Read it fully before preparing files. Note photo limit, signature limit, document format, fee, and last date in one place, a notebook page or a phone note. Applicants who skip this reading often prepare perfect files for the wrong limits, then find the mismatch with the deadline already breathing down their neck.",
      "Use a fresh passport photo, plain background, no cap, no sunglasses, no beauty filter smoothing your face into somebody slightly different. Taken within the last six months is a sensible habit for official forms, and the face should match how you look walking into a test centre. Ask the studio for the digital JPG alongside prints. That file resizes far cleaner than a phone photo of a printed photo, which adds glare, tilt, and a second round of quality loss. Crop head and shoulders, head centred, small gap above the hair, shoulders along the bottom edge. A crop clipping your chin or one ear needs a retake, not stronger compression.",
      "Set the compressor target to the number in your advertisement, often 50 KB, and work from the cropped JPG. Download the result and verify the saved size yourself. Forty four KB is comfortable. Fifty one KB fails, and portals do not round in your favour. If the face blurs before the size fits, return to the crop and tighten it, cutting background rather than quality. Patterned clothing and busy curtains also eat bytes, one more reason the plain background studio shot earns its fee. Save the good version named for the post and round, so a second KPPSC application months later starts from a file you can identify at a glance.",
      "Signatures typically sit under 20 KB on these forms. Sign your usual official signature on white paper with a dark pen, no extra flourishes wandering across the page. Scan it, or photograph from directly above in even daylight so paper stays white and ink stays black. Crop close, thin margin, compress to target, then zoom in and inspect. Broken strokes, faded tails, grey smudges where a firm line should be, any of those mean sign again darker rather than trying to rescue a weak scan with settings. Check the signature matches the style on your CNIC and other papers. Wildly different signatures across documents raise eyebrows during verification, long after the upload succeeded.",
      "Supporting documents, CNIC, domicile, degrees, experience certificates, often go up as PDFs with a per-file ceiling, around 200 KB in many rounds, though your advertisement decides. A phone photo of a degree dropped into a PDF can reach 800 KB without trying. Scan flat, straight, cropped to the paper edge, modest resolution, greyscale for text pages. Compress, then open each PDF and read degree number, university seal, dates, and name spelling. Both sides matter when writing appears on the back. Name files in plain words and keep photo, signature, challan, and degrees in separate folders. Mixing the challan receipt into the photo box blocks the form in a way that looks mysterious until somebody checks the preview.",
      "Preview is where applications are saved. After uploading, open every file from the portal side. Face showing, upright, recognisable. Signature showing your name, not a blank strip. Each PDF opening to the correct page, no blank scans, no sideways degree. If the portal crawls in the evening, try morning rather than hammering upload repeatedly, since repeated clicks can create duplicate entries and fresh confusion. Submit early, record the tracking number, keep a printed or saved copy of the final form with your compressed files. Before that final click, reread the current official advertisement for limits and dates one last time. Guides age. Advertisements govern. Yours is the one that counts."
    ],
    tools: [
      { label: "Compress image to 50 KB", href: "/compress-image-to-50kb" },
      { label: "Compress image to 20 KB", href: "/compress-image-to-20kb" },
      { label: "Compress PDF to 200 KB", href: "/compress-pdf-to-200kb" },
    ],
    related: [
      { label: "SPSC photo size: how to resize a photo for SPSC forms", href: "/guides/spsc-photo-size-guide" },
      { label: "BPSC photo size: how to resize a photo for BPSC forms", href: "/guides/bpsc-photo-size-guide" },
      { label: "How to compress a photo to 50 KB for FPSC", href: "/guides/compress-photo-to-50kb-for-fpsc" },
    ],
  },
  {
    slug: "bpsc-photo-size-guide",
    title: "BPSC photo size and upload checks for Balochistan posts",
    description: "Prepare a BPSC photo, signature, and supporting PDFs at typical small sizes, then confirm every limit in the current advertisement before applying.",
    updated: "2026-12-24",
    body: [
      "Quetta, Gwadar, Turbat, Khuzdar, Zhob. Applicants from all over Balochistan often prepare BPSC files on a phone, late at night, with patchy signal and a closing date getting closer. Past forms commonly kept the photograph under 50 KB, the signature under 20 KB, and each supporting PDF under 200 KB. Treat those numbers as a useful starting point, not a promise for the post you want. A lecturer vacancy, a medical post, and a clerical post can carry different upload notes. Download the current advertisement, read the instructions slowly, and copy the exact limits into a note before touching any file.",
      "Start with a recent portrait against a plain, light wall. Face the camera squarely. Keep both eyes open, your chin level, and your shoulders visible at the bottom of the frame. Avoid a shawl shadow across one cheek, a cap pulled low, or an old studio print photographed under a tube light. If a studio gives you a digital JPG, keep that file untouched as your master copy. Work only on a duplicate. Crop the duplicate in portrait shape, leave a little space above your hair, and do not place your face so close to the edge that a portal preview cuts your forehead. If you wear glasses daily, keep them on only when glare does not hide your eyes, and remove them when the advertisement says so.",
      "Compression works best when the crop comes first. A wide group picture squeezed down to 50 KB usually turns soft around the eyes. Crop tightly, then reduce the copy toward the limit stated in your advertisement. On pakcompress.ahsanali.cc, set a target a little below the ceiling, download the result, and inspect it at full size. Forty six KB with clear eyes beats forty nine KB with a grey, blotchy face. If the first attempt stays too large, return to the cropped master and lower quality slightly. Repeatedly shrinking an already shrunk file makes each version worse.",
      "Signatures cause quiet trouble. Use a black pen on clean white paper, and sign the way you sign your CNIC related papers and bank forms. Pencil fades. Lined notebook paper leaves stripes that look messy after scanning. Photograph the sheet from directly above in daylight, crop close to the ink, and bring the file under the typical 20 KB mark if your advertisement uses that ceiling. Zoom in afterwards. Every stroke should remain dark, and no letter should touch the border. If one end looks cut off, retake the picture instead of trying to repair it with filters.",
      "Local certificate, domicile, CNIC, degrees, and experience letters each deserve a separate, clearly named PDF. Typical BPSC guidance has often placed such files under 200 KB each, though your advertisement controls. Scan pages flat, include stamps and dates, and check that no page sits upside down. A very high scanner setting can create a huge file without making small print easier to read. Reduce the PDF, then reopen it and read names, certificate numbers, and dates line by line. Clear names such as domicile.pdf and degree.pdf prevent the classic mistake of uploading the right paper in the wrong box.",
      "Do a dry run two days before the deadline if the portal allows it. Put the final photo, signature, and PDFs in one folder, check sizes once more, and view the preview as a stranger would. Does the face match the person who will enter the test centre? Does the signature sit upright? Does each label match the document beneath it? Fix one rejected file at a time from its master copy. After submitting, save the confirmation screen and keep the folder unchanged until the roll number slip arrives. That small archive saves panic if a correction window opens later. Also keep a printed set with your CNIC copy for the test day, since centres can ask for documents even after an online submission has gone through cleanly."
    ],
    tools: [
      { label: "Compress image to 50 KB", href: "/compress-image-to-50kb" },
      { label: "Compress image to 20 KB", href: "/compress-image-to-20kb" },
      { label: "Compress PDF to 200 KB", href: "/compress-pdf-to-200kb" },
    ],
    related: [
      { label: "SPSC photo size: how to resize a photo for SPSC forms", href: "/guides/spsc-photo-size-guide" },
      { label: "KPPSC photo size: how to resize a photo for KPPSC forms", href: "/guides/kppsc-photo-size-guide" },
      { label: "How to compress a photo to 50 KB for PPSC", href: "/guides/compress-photo-to-50kb-for-ppsc" },
    ],
  },
  {
    slug: "bise-lahore-photo-size-guide",
    title: "BISE Lahore photo size for matric and intermediate forms",
    description: "Size a BISE Lahore student photo to the typical 200 by 250 pixels and under 50 KB, with signature and document checks for school submission.",
    updated: "2026-12-24",
    body: [
      "School offices in Lahore, Kasur, Sheikhupura, and Nankana Sahib collect hundreds of files before a board deadline. One oversized photo can hold up a whole class list. BISE Lahore forms have commonly used a portrait photo of 200 by 250 pixels, under 50 KB, with a signature under 20 KB and supporting PDFs under 200 KB. Regular, private, and supplementary candidates should not assume identical instructions. Read the notice for your session, ask your school or college what they need, and follow the current form if its numbers differ from the typical ones.",
      "Choose a recent school style portrait with a plain background and even light. Uniform is sensible when your institution asks for it. Skip picnic pictures, cricket ground shots, heavy beauty filters, and any image where a friend's shoulder creeps into the corner. This face may appear on the admission form, roll number slip, and result documents, so it should resemble you on examination morning. Ask the studio for the digital file rather than photographing a printed copy. A phone picture of a print often adds glare, bent corners, and a yellow cast that compression only makes uglier. A plain shirt or school uniform usually reads better in a tiny portrait than a busy printed outfit, and it keeps the focus on your face where it belongs.",
      "Crop before you resize. The target shape stands taller than it is wide, so a square selfie needs careful trimming, not stretching. Centre your head, keep a narrow margin above your hair, and let your shoulders anchor the bottom. Then set the dimensions to 200 by 250 pixels if that matches your instructions and compress the JPG below 50 KB. Check both measurements after downloading. A file can hit the pixel size yet remain too heavy, or fall below 50 KB after being cropped into the wrong shape. Both checks matter, and each takes only seconds.",
      "Your signature should be boring in the best sense. Same spelling, same flow, every time. Practise on scrap paper, then sign once on plain white paper with a blue or black pen. Photograph it from above, avoid your own shadow, and crop with a small white border. Bring it under the typical 20 KB ceiling and inspect the ends. Private candidates sometimes need a parent or guardian signature as well, so keep those files apart and name them plainly. Mixing them up at the school counter wastes everyone's time and can delay the form.",
      "Result cards, B-Form or CNIC copies, migration papers, and other attachments are often handled as PDFs under 200 KB each. Lay each page flat. Keep fingers off the corners. Make sure the board seal, roll number, marks table, and date remain readable after reduction. Daylight near a window usually beats a dim bedroom scan. Open the finished PDF and read it, rather than trusting a tiny thumbnail. If a page looks tilted, rescan it straight. Clerks process piles of forms quickly, and a clean, upright page gives them one less reason to set yours aside.",
      "Hand everything in before the last rush. Show the class teacher or clerk the final photo, signature, and PDFs, and ask whether the preview looks right. Compare your name and date of birth against your B-Form letter by letter. One swapped letter can create a correction case later. If the portal rejects a file for size, remake that file from the original crop instead of grabbing a random gallery image. Keep copies of the submitted form, fee receipt, and final uploads on your phone and at home. When the roll number slip arrives, you will be glad the records match. Tell a parent where the folder is kept as well, because a misplaced phone during board week should not mean starting the whole file hunt again."
    ],
    tools: [
      { label: "Compress image to 50 KB", href: "/compress-image-to-50kb" },
      { label: "Compress image to 20 KB", href: "/compress-image-to-20kb" },
      { label: "Compress PDF to 200 KB", href: "/compress-pdf-to-200kb" },
    ],
    related: [
      { label: "BISE Karachi photo size: how to resize a photo for BISE Karachi forms", href: "/guides/bise-karachi-photo-size-guide" },
      { label: "How to resize a photo to 200 by 250 pixels", href: "/guides/resize-photo-to-200x250-pixels" },
      { label: "NTS photo size: how to resize a photo for NTS forms", href: "/guides/nts-photo-size" },
      { label: "How to compress a signature to 20 KB", href: "/guides/compress-signature-to-20kb" },
    ],
  },
  {
    slug: "bise-karachi-photo-size-guide",
    title: "BISE Karachi photo size for SSC and HSC exam forms",
    description: "Prepare a BISE Karachi photo at the typical 200 by 250 pixels and under 50 KB, plus a clear signature and readable document PDFs.",
    updated: "2026-12-24",
    body: [
      "Karachi students know the pattern. A school or coaching centre announces a deadline, half the class sends files that evening, and then the messages start about rejected photos. SSC and HSC forms from BISE Karachi have commonly asked for a 200 by 250 pixel portrait under 50 KB, a signature under 20 KB, and document PDFs under 200 KB. Those are typical figures, not a guarantee for your session. Regular, private, and supplementary routes can carry separate notes, so read the current board notice and your own form before preparing anything.",
      "Pick a plain background and look straight at the camera. No sunglasses. No wedding hall backdrop, beach railing, car seat, or cousin cropped out at the shoulder. The board may print this image on your admit card and mark sheet, where staff compare it with the student in front of them. A studio near school can supply a digital JPG, which gives you a much cleaner starting point than a screenshot. Keep that original safe. Crop a copy into portrait shape, centre your face, and leave enough room above your hair for the frame to breathe. Check the portrait on the smallest screen you own, since a face that looks fine on a laptop can feel cramped inside a narrow admit card box.",
      "Order matters here. Crop to the portrait shape first, set 200 by 250 pixels when your instructions call for that size, and only then compress below 50 KB. Stretching a wide image into a narrow box makes faces look pinched, and shrinking first can leave too little detail for a neat crop. After downloading, verify dimensions and file weight separately. Open the photo on your phone at normal size. Eyes, eyebrows, and the outline of your hair should stay distinct. If the result looks waxy, return to the cropped copy and use gentler compression.",
      "Sign on unlined white paper with a dark pen, using the version you will write on answer books. Keep it on one line and resist adding flourishes that run beyond the crop. Photograph the page from directly above in bright, even light, then trim close to the ink while leaving a slim margin. Reduce the image under the typical 20 KB limit and zoom in to confirm the final letter survives. Students who sign differently every week should settle on one form now. Board papers, school records, and later college forms will be easier when the signature stays consistent.",
      "B-Form or CNIC, previous mark sheet, school leaving certificate, and similar papers often travel as PDFs under 200 KB each. Capture the whole page, including stamps and signatures near the bottom edge. A slanted scan stays slanted after compression, only smaller. Check names, roll numbers, and marks after reducing the file, because tiny digits can blur first. Name each PDF after its contents, not after the app that made it. That simple habit prevents a mark sheet landing in the B-Form slot when a clerk uploads thirty forms in one sitting.",
      "Submit your files to the school or centre a few days early and ask to see the preview. Read your name against your B-Form, check the date of birth, and confirm the portrait sits upright rather than sideways. If one upload fails, repair that single file from its original and send the replacement with a clear file name. Keep the submitted form, fee challan, and final photo, signature, and PDFs together. Corrections, duplicate admit cards, and later college admissions all become simpler when you can produce the exact files the board accepted the first time. Keep the fee challan with those copies too, because payment questions are much easier to answer when the receipt and submitted form sit side by side."
    ],
    tools: [
      { label: "Compress image to 50 KB", href: "/compress-image-to-50kb" },
      { label: "Compress image to 20 KB", href: "/compress-image-to-20kb" },
      { label: "Compress PDF to 200 KB", href: "/compress-pdf-to-200kb" },
    ],
    related: [
      { label: "BISE Lahore photo size: how to resize a photo for BISE Lahore forms", href: "/guides/bise-lahore-photo-size-guide" },
      { label: "How to resize a photo to 200 by 250 pixels", href: "/guides/resize-photo-to-200x250-pixels" },
      { label: "NTS photo size: how to resize a photo for NTS forms", href: "/guides/nts-photo-size" },
    ],
  },
  {
    slug: "uhs-photo-size-guide",
    title: "UHS photo size for MDCAT, MBBS, and BDS applications",
    description: "Get a UHS admission photo, signature, and document PDFs near typical limits, then verify the live UHS instructions for your session.",
    updated: "2026-12-24",
    body: [
      "MDCAT season brings enough stress without a red error message beside your photograph. UHS Lahore applications for MBBS and BDS have commonly used a photo under 100 KB, a signature under 50 KB, and scanned document PDFs under 500 KB. Consider those typical limits from past cycles, not fixed rules for the cycle in front of you. Open the official UHS admission page, find the current instructions, and write down the limits for photo, signature, and documents separately. Students often remember one number and apply it to every upload, which is where avoidable rejections begin.",
      "Use a recent passport style portrait with a plain light background, level head, and even light across your face. Both ears visible is a good test, though hair and head covering should follow the current instructions and your normal appearance. Avoid caps, sunglasses, dramatic filters, and screenshots from social media. A studio soft copy works well. So does a careful home photo near a window, phone at eye level, with somebody else pressing the button. Keep the untouched original in a safe folder. Every resize should start from a copy, never from the only good version. If you normally wear glasses, watch for window reflections across the lenses, since glare can hide your eyes in a small admission preview.",
      "Crop the copy so your face fills the frame without touching the edges, then compress it below the ceiling on the live form. If the current limit matches the typical 100 KB, aim a little under it rather than landing exactly on the boundary. On pakcompress.ahsanali.cc, download the smaller JPG and zoom in. Skin should look natural, eyes should stay sharp, and the background should not break into blocks. A very small file that turns your face muddy is not a win. Adjust quality in small steps from the cropped copy until size and clarity agree.",
      "Your signature deserves the same discipline. Sign white paper with a black or blue pen, matching the signature on your CNIC and other official records. Scan it or photograph it squarely from above, then crop close to the ink. Typical UHS forms have kept this file under 50 KB, but confirm the number for your session. Check the downloaded image for broken strokes and grey patches. Pencil, shadow, and a tilted phone all weaken the result. If it looks faint on your screen, it will look worse in a small preview box, so sign again.",
      "CNIC or B-Form, domicile, matric result, and FSc result or hope certificate may all be requested, depending on the stage and your status. Past forms commonly kept each PDF under 500 KB. Scan at a readable middle setting instead of maximum quality, which can produce an enormous file with no practical benefit. After compression, open every page and check your name, roll number, marks, dates, and stamps. Watch the corners. A cropped seal or missing line can send a document back even when the file size is perfect. Name files by contents so uploads stay in the right boxes.",
      "Before pressing submit, pause and run the boring checks. Compare each file size with the current UHS instructions. Open each file once more. Upload one item at a time and wait for confirmation before moving on, especially on slow hostel or home internet. Screenshot the successful preview if the portal allows it, and keep final files in one folder named with the session year. If the form times out, you can repeat the upload calmly instead of hunting through downloads. Medical admissions reward accuracy under pressure, and this small routine protects weeks of preparation. Share the folder location with a parent or sibling as a backup, and keep your MDCAT roll number details with the same set for quick reference."
    ],
    tools: [
      { label: "Compress image to 100 KB", href: "/compress-image-to-100kb" },
      { label: "Compress PDF to 500 KB", href: "/compress-pdf-to-500kb" },
      { label: "Compress on the home page", href: "/" },
    ],
    related: [
      { label: "NUST photo size: how to resize a photo for NUST admission forms", href: "/guides/nust-photo-size-guide" },
      { label: "Punjab University photo size: how to resize a photo for PU admission forms", href: "/guides/pu-photo-size-guide" },
      { label: "How to compress an image to 200 KB for a university admission form", href: "/guides/compress-image-to-200kb-for-university" },
      { label: "HEC photo size for attestation and scholarships in Pakistan", href: "/guides/hec-photo-size-attestation" },
    ],
  },
  {
    slug: "nust-photo-size-guide",
    title: "NUST photo size for NET admission applications",
    description: "Prepare a NUST NET photo, signature, and scanned PDFs around typical limits, then confirm the current NUST admission instructions.",
    updated: "2026-12-24",
    body: [
      "NET dates fill quickly, and nobody wants to lose an evening to an upload box. NUST undergraduate applications across engineering, computing, business, and other programmes have commonly used a photo under 100 KB, a signature under 50 KB, and document PDFs under 500 KB. Those figures reflect typical past forms. They do not replace the current NUST admission page. Read the instructions for your session and programme, note each limit separately, and only then start resizing. A file accepted in a previous cycle can still fail when the portal rules change.",
      "Take a fresh portrait against a plain background. Face forward, shoulders level, expression natural. Leave out headphones, caps, sunglasses, and the moody side light that looks good online but hides half your face on an admit card. A studio JPG is easiest to work with, although a daylight home photo can be perfectly fine when the phone sits at eye level and stays steady. Do not crop your face from a group celebration or scan an old school card. Save the original untouched, then crop a copy with your head centred and a modest margin above your hair. A plain shirt usually photographs cleaner than a busy graphic tee, and it keeps the small admit card portrait looking calm and recognisable.",
      "Reduce the cropped copy toward the limit shown on the live form, commonly below 100 KB. Download the result and inspect it at the size a checker might see. Your eyes should remain clear and your features should not smear into the background. If compression makes the image patchy, go back to the cropped copy and choose a gentler setting. Squeezing the same small file again only removes more detail. A clear file name such as nust-net-photo.jpg also helps when several university applications are open in different tabs and every download looks alike.",
      "Sign on clean white paper with a dark pen, in the style used on your CNIC and examination papers. Photograph the sheet from directly above or scan it, keeping the phone shadow out of the frame. Crop tightly around the ink and reduce the file below the current ceiling, often under 50 KB in past cycles. Zoom in afterwards. Thin strokes should not disappear, and the ends should not touch the border. If the signature looks grey, do not darken it with a random filter. Sign again with a fresh pen in brighter light and retake the image properly.",
      "Matric results, FSc or first year marks where relevant, CNIC or B-Form, and other requested records usually need separate PDFs. Typical NUST forms have placed each PDF under 500 KB, subject to the current instructions. Scan pages straight, include board stamps, and check roll numbers and marks after compression. Maximum scanner quality often creates a file far beyond the limit while adding nothing a checker needs. A clear middle setting, followed by careful reduction, usually reads better. Keep one document per file unless the form asks for a combined PDF, and name each file after its contents.",
      "Finish with a preview check before choosing or confirming your test details. Match every file against the live NUST limits, open each upload, and confirm the photo still looks like the person who will report for NET. Upload slowly on a stable connection, one file at a time, and wait for each confirmation. Save the final set in a dedicated folder with the session in its name. If a department or the admissions office asks for a document again, you can send the exact accepted version instead of preparing a new scan under pressure. Keep your NET registration details in that folder too, so test date, centre, and uploaded files can be checked together without searching old messages."
    ],
    tools: [
      { label: "Compress image to 100 KB", href: "/compress-image-to-100kb" },
      { label: "Compress PDF to 500 KB", href: "/compress-pdf-to-500kb" },
      { label: "Compress on the home page", href: "/" },
    ],
    related: [
      { label: "UHS photo size: how to resize a photo for UHS admission forms", href: "/guides/uhs-photo-size-guide" },
      { label: "LUMS photo size: how to resize a photo for LUMS admission forms", href: "/guides/lums-photo-size-guide" },
      { label: "How to compress an image to 200 KB for a university admission form", href: "/guides/compress-image-to-200kb-for-university" },
    ],
  },
  {
    slug: "lums-photo-size-guide",
    title: "LUMS photo size for undergraduate admission forms",
    description: "Size a LUMS application photo, signature, and supporting PDFs near typical limits, then check the live LUMS cycle instructions.",
    updated: "2026-12-24",
    body: [
      "LUMS applications ask for a lot of material, and the photograph is only one piece among transcripts, test scores, essays, and financial aid papers where relevant. Past undergraduate forms commonly allowed a photo under 200 KB, a signature under 50 KB, and scanned PDFs under 500 KB. Treat those as typical figures from earlier cycles. The live LUMS admission page for your round sets the rules that matter. Read the upload notes before resizing, because a generous photo limit does not mean every document shares the same ceiling.",
      "Choose a neat, recent portrait with a plain light background and your face centred. Business, economics, humanities, law, science, or engineering, the photo should simply look like you. Avoid wedding lighting, sunglasses, caps, heavy filters, and cropped group shots where another person's hair remains at the edge. A studio soft copy gives clean edges. A home portrait near a window can also work when the camera sits at eye level and the light falls evenly. Keep the original file safe and edit a copy, so a poor crop never destroys your best starting image. Dress simply for the portrait, because strong patterns and logos can look noisy once the image sits inside a small application preview box.",
      "Crop the copy in portrait shape, leave a little space above your head, and compress it below the current limit. When the ceiling matches the typical 200 KB, you have more room than many university portals allow, so protect quality instead of crushing the file to a tiny size. Download the JPG and inspect hair, eyes, and clothing edges. Colours should stay natural and the background should remain smooth. If the face looks washed out, return to the cropped copy and adjust quality gently. Landing safely under the limit matters more than hitting an exact number.",
      "For the signature, use plain white paper and a black or blue pen. Match the signature on your CNIC and school records, rather than inventing a stylish version for this one form. Scan the page or photograph it squarely in bright light, crop close to the ink, and reduce it below the stated ceiling, commonly under 50 KB in past cycles. Check that strokes stay dark and complete. A faint pencil line or a shadow across the page can vanish after compression. Retaking a weak signature takes a minute and prevents questions later.",
      "Transcripts, matric and FSc results, O Level and A Level grades, SAT reports, CNIC or B-Form, and other requested records should each be readable page by page. Typical LUMS guidance has often kept PDFs under 500 KB, though your cycle may differ. Scan straight, include school stamps and candidate numbers, and avoid cutting off grade tables at the margin. After reducing a PDF, reopen it and read the smallest print. Multi page transcripts need special care, since one blurred page can hide the grades a reader needs. Clear file names help you place every document correctly.",
      "Give the application a quiet final review before submission. Compare photo, signature, and PDF sizes with the current LUMS instructions. Open each file as an admissions reader would, without assuming a familiar thumbnail means the contents are right. Upload one document at a time and wait for confirmation, particularly when several large PDFs are involved. Keep the accepted set in a folder labelled by programme and cycle. If LUMS requests a clearer copy later, you will know exactly what was sent and can replace only that file, calmly and without rebuilding the whole application. Back the folder up in a second place as well, since a laptop problem near the deadline should never threaten an application built over months."
    ],
    tools: [
      { label: "Compress image to 200 KB", href: "/compress-image-to-200kb" },
      { label: "Compress image to 500 KB", href: "/compress-image-to-500kb" },
      { label: "Compress PDF to 500 KB", href: "/compress-pdf-to-500kb" },
    ],
    related: [
      { label: "NUST photo size: how to resize a photo for NUST admission forms", href: "/guides/nust-photo-size-guide" },
      { label: "IBA Karachi photo size: how to resize a photo for IBA admission forms", href: "/guides/iba-photo-size-guide" },
      { label: "How to compress an image to 200 KB for a university admission form", href: "/guides/compress-image-to-200kb-for-university" },
      { label: "How to compress an image to 500 KB", href: "/guides/compress-image-to-500kb" },
    ],
  },
  {
    slug: "pu-photo-size-guide",
    title: "Punjab University photo size for PU admission forms",
    description: "Prepare a Punjab University photo, signature, and document PDFs around typical limits, then confirm your programme and session instructions.",
    updated: "2026-12-24",
    body: [
      "Punjab University admissions cover morning and evening programmes across sciences, arts, law, commerce, and social sciences, and departments do not always move on identical timetables. Past PU online forms commonly used a photo under 100 KB, a signature under 50 KB, and scanned PDFs under 500 KB. Those are typical limits, not a blanket rule for every programme or session. Open the official PU admission page, select your programme carefully, and read the current upload instructions before preparing files. The form in front of you outranks advice from a senior who applied last year.",
      "Use a recent passport style photo with a plain background, centred face, and level shoulders. No cap, sunglasses, party backdrop, or beauty filter that changes your features. A studio digital copy is convenient, and a daylight portrait at home can work when the phone is steady and held at eye level. Avoid scanning an old college card, because lamination glare and faded ink become more obvious after compression. Save the untouched original, crop a copy in portrait shape, and leave a small margin above your hair. This image may follow you onto merit lists and roll number slips. Simple clothing helps in a small portrait, while loud prints can distract from your face when the image is reduced for a merit list.",
      "Compress the cropped copy below the ceiling shown on your live form, often under 100 KB in earlier cycles. Inspect the downloaded JPG closely. Eyes should stay distinct, skin should not turn blotchy, and the shirt or dupatta edge should remain clean against the background. If quality drops too far, start again from the cropped copy with a gentler setting. Repeated compression of a small file steadily eats detail. Give the final photo a clear name with PU and the session year, especially if you are applying to several Lahore universities at once and downloads are piling up.",
      "Sign white paper with a black or blue pen, using the signature found on your CNIC and examination forms. Photograph it from above in even light or scan it, then crop close to the ink with a narrow border. Reduce the file below the current limit, commonly under 50 KB in past PU forms. Zoom in and check for broken or grey strokes. A slanted phone photo can make one end look smaller than the other, so retake it squarely if needed. Consistency matters when departments compare forms, challans, and examination papers across the admission process.",
      "CNIC or B-Form, domicile, matric result, intermediate result, and quota, hafiz, sports, or other special certificates may be requested depending on your case. Past forms commonly kept each PDF under 500 KB. Scan every page flat and complete, including seals, signatures, and dates near the edges. After compression, reopen the PDF and read names, roll numbers, and marks. A domicile seal cut in half or a result line lost in shadow can trigger a correction visit. Keep separate, clearly named files unless the portal asks for one combined document, and match each upload box carefully.",
      "Before submitting, compare your details with your academic records, then check each file size against the current PU instructions. Open the photo, signature, and PDFs one final time. Upload on a stable connection, one file at a time, and wait for confirmation before moving ahead. Save screenshots or the submitted form where the portal permits, and keep final files in a PU folder for your programme. Departments sometimes ask for the same documents during verification. Having the accepted versions ready turns that request into a quick upload instead of another round of scanning and resizing. Keep your application number and fee challan details in the same folder, because department verification often starts with those two pieces of information."
    ],
    tools: [
      { label: "Compress image to 100 KB", href: "/compress-image-to-100kb" },
      { label: "Compress PDF to 500 KB", href: "/compress-pdf-to-500kb" },
      { label: "Compress on the home page", href: "/" },
    ],
    related: [
      { label: "UHS photo size: how to resize a photo for UHS admission forms", href: "/guides/uhs-photo-size-guide" },
      { label: "NUST photo size: how to resize a photo for NUST admission forms", href: "/guides/nust-photo-size-guide" },
      { label: "How to compress an image to 200 KB for a university admission form", href: "/guides/compress-image-to-200kb-for-university" },
    ],
  },
  {
    slug: "iba-photo-size-guide",
    title: "IBA Karachi photo size for aptitude test applications",
    description: "Get an IBA Karachi photo, signature, and document PDFs near typical limits, then verify the current round instructions before uploading.",
    updated: "2026-12-24",
    body: [
      "BBA, accounting and finance, economics, computer science, social sciences. Whatever the programme, an IBA Karachi application still begins with the practical work of uploads and an aptitude test slot. Past forms commonly used a photo under 100 KB, a signature under 50 KB, and scanned PDFs under 500 KB. Call those typical limits from earlier rounds, not permanent rules. Check the official IBA Karachi admission page for your round, note the photo, signature, and document ceilings separately, and prepare files against those live numbers rather than a screenshot shared by another applicant.",
      "Take a fresh portrait against a plain light background, face centred and shoulders level. Skip sunglasses, hats, travel photos, and group pictures cropped down to one smiling face with somebody else's arm still visible. A studio soft copy is ideal. A home photo in daylight also works when the camera is at eye level, the light is even, and the background stays uncluttered. Keep the original untouched and crop a copy for the application. The same image may appear on your admit card, where staff need to match it quickly with the candidate standing at the door. Plain clothing photographs better at small sizes, and a busy print can pull attention away from your face inside the admit card preview.",
      "Crop first, compress second. Leave a modest margin above your hair, keep your face large enough to recognise, and reduce the copy below the current ceiling. If your round uses the typical 100 KB limit, aim slightly under it. On pakcompress.ahsanali.cc, set the target, download the JPG, and zoom in before uploading. Eyes and hairline should remain clear, with no harsh blocks across the forehead or background. When quality suffers, return to the cropped copy and adjust gently. A clear name such as iba-photo.jpg prevents confusion beside LUMS, NUST, or other application files.",
      "Sign on clean white paper with a black or blue pen, matching your CNIC and school records. Scan the sheet or photograph it directly from above, keeping shadows and fingers out of frame. Crop close to the ink and bring the image below the stated limit, often under 50 KB in past rounds. Inspect the result for complete, dark strokes. Pencil and dim room light produce signatures that fade after reduction. If yours looks weak, sign again and retake it. Test day staff may compare signatures, so the uploaded version should resemble the one you write under pressure.",
      "CNIC or B-Form, matric and intermediate results, A Level grades, SAT reports, and other requested records need careful scans. Typical IBA forms have kept each PDF under 500 KB, subject to the current round. Capture full pages, including candidate numbers, grade tables, stamps, and totals near the bottom. After compression, reopen every PDF and read the small print. A score report with a clipped total or a transcript page in shadow can slow verification. Use separate, clearly named files unless the form requests a combined PDF, and double check that each document lands in its matching upload box.",
      "Run one calm check before submitting. Compare all file sizes with the live IBA instructions, open each file, and confirm the photo still looks like you on an ordinary day. Upload one item at a time on a stable connection and wait for confirmation, rather than clicking through while files are still moving. Save the final set in an IBA folder with the round and programme in its name. When the admit card arrives, compare the printed photo and details immediately. Catching a mismatch early is far easier than explaining it at the test centre gate. Store your test centre and slot details beside the files too, so the morning of the aptitude test starts with answers rather than searching."
    ],
    tools: [
      { label: "Compress image to 100 KB", href: "/compress-image-to-100kb" },
      { label: "Compress PDF to 500 KB", href: "/compress-pdf-to-500kb" },
      { label: "Compress on the home page", href: "/" },
    ],
    related: [
      { label: "LUMS photo size: how to resize a photo for LUMS admission forms", href: "/guides/lums-photo-size-guide" },
      { label: "NUST photo size: how to resize a photo for NUST admission forms", href: "/guides/nust-photo-size-guide" },
      { label: "How to compress an image to 100 KB for a job portal in Pakistan", href: "/guides/compress-image-to-100kb-for-job-portal" },
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
