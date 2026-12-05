# Nagrik Saathi

Everyday tools for people in India, in one fast page: **PIN code finder**, **IFSC lookup**, **weather** and a
**currency converter**. Built with plain HTML, CSS and JavaScript (ES modules). No frameworks and no build step.

_[**Live site:**](https://rajeshm100.github.io/SWYNEX-Production-Frontend-Project/)_

_[**Repository:**](https://github.com/rajeshm100/SWYNEX-Production-Frontend-Project)_

![Screenshot](assets/screenshot.png)

## Features

- **PIN code finder:** post offices, branch type, delivery status, district and state.
- **IFSC lookup:** bank, branch, address, MICR, SWIFT, phone, and UPI/NEFT/RTGS/IMPS support, with a copy button.
- **Weather:** search an Indian city for current conditions and a 5-day forecast, with other matches for places that share a name.
- **Currency converter:** INR and 14 other currencies, instant conversion, Indian digit grouping and lakh/crore.
- **Recent searches** saved on the device, with a confirmed "clear list".
- **English and Hindi** interface, **light and dark** themes (both remembered).

## Engineering highlights

- **Reusable components** (`js/components`): button, field with validation, loading skeleton, error and empty states,
  result panel, toast, confirm dialog, detail list, recent searches.
- **API client** (`js/api/apiClient.js`): timeout, retry with exponential backoff, cancellation, JSON checks.
  Failures become typed errors: offline, timeout, network, not found, server, malformed response.
- **Error handling everywhere:** each tool has loading, success, error (with Try again) and empty states. Input is
  validated before any request is sent.
- **Stale-response protection:** a newer search cancels the previous one.
- **Caching:** exchange rates are cached for 6 hours, with a stale-cache fallback when offline.
- **Safe rendering:** API data is inserted as text, never as HTML.
- **Accessible:** semantic HTML, labelled inputs, live regions for results, keyboard support, visible focus,
  44px touch targets, reduced-motion support.
- **Responsive:** mobile-first CSS with Grid and Flexbox, and CSS variables for theming.

## Project structure

```
nagrik-saathi/
├── index.html, 404.html, components-demo.html
├── css/        variables, base, layout, components
├── js/
│   ├── main.js, i18n.js
│   ├── api/         apiClient, errors, pincode, ifsc, weather, currency
│   ├── components/  navbar, themeToggle, langToggle, button, field, feedback, toast, modal, details, recent
│   ├── modules/     pincode, ifsc, weather, currency
│   └── utils/       dom, storage, validators, formatters, debounce, clipboard, weatherCodes
└── assets/     favicon, screenshot
```

## Run locally

ES modules need a server. In VS Code, install **Live Server** and choose "Open with Live Server",
or run `python -m http.server 5500` in this folder and open http://localhost:5500.

`components-demo.html` is a developer page showing every component state and a live API/CORS check.

## Deploy (GitHub Pages)

Settings → Pages → Deploy from a branch → `main` / root. The site is served from a sub-path, so all file
paths in the project are relative.

## Data sources

- India Post PIN data: [api.postalpincode.in](https://api.postalpincode.in)
- IFSC data: [Razorpay IFSC](https://ifsc.razorpay.com)
- Weather and geocoding: [Open-Meteo](https://open-meteo.com) (free for non-commercial use)
- Exchange rates: [ExchangeRate-API](https://www.exchangerate-api.com)

These are free public services with no uptime guarantee, so the app shows a clear message and a retry button when one is slow or down.
