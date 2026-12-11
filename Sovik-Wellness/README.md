# Sovik Wellness

## Show the redesign

Extract the whole ZIP and open **dist/index.html** in a current browser. The home page, catalogue, gallery, photos, fonts and interactions all ship together. WhatsApp, calling and social links use the visitor’s own apps or internet connection.

## Run and edit

The ready-to-host website is in **dist/**. Upload its contents to a static host, keeping the folders together. The homepage, therapy catalogue and gallery each have their own index.html.

The source uses plain JavaScript, CSS and a Node.js static build. With Node.js 18 or newer installed, run the following in this project folder.

    npm run build
    npm test

The build uses Node’s standard library. It requires no installation of packages or API keys. For a local HTTP preview, run `python -m http.server 8000 --directory dist` and open `http://localhost:8000/`.

| To change | Edit |
| --- | --- |
| Therapy names, durations, original and current prices, contact details and team credentials | src/services.js |
| Plain-language service names, search terms, bilingual summaries and photo captions | src/editorial.js |
| Page structure, labels and navigation | src/views.js |
| Booking, search, gallery and language interactions | src/client.js |
| Typography, colour and responsive layout | src/site.css |
| Local images, fonts and font licences | assets/ |

## Booking and client review

Each service card has a phone link and a WhatsApp link with the service already selected. The booking form also supports doctor enquiries and an optional service area. Visitors can search in English or Hindi by a familiar name, a body part or the traditional service name. “Larger text” remembers the reading size on that browser. The visitor sends it in WhatsApp and the team confirms the appointment personally.

The site uses the booking-button number from the client project, **+91 96676 57227**, including in search metadata. An older number appeared in the previous metadata. The catalogue contains 24 services in seven groups. Package and programme notes are shown alongside the price. The source listed Pranayama as “₹1,5000” reduced to “₹1,2000” for a 24-day programme. The redesign formats those digits as **₹15,000** and **₹12,000**. Confirm this amount with the client before public launch.

The home-page oil, herbal-pouch and breathwork scenes are editorial illustrations created with image generation. The gallery, team portraits, brochures and Abhyanga card photo come from the supplied project.

## Verification

The included tests check catalogue completeness, prices, durations, package notes, booking contact consistency and local assets. Browser checks covered the desktop layout and frames sized to 320, 390, 768 and 1024 px, English/Hindi switching, mobile navigation, filtering, empty search recovery, doctor and therapy enquiries and gallery navigation. WhatsApp destinations and prefilled text were inspected without sending a booking.
