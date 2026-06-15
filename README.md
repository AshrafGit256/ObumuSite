# Obumu Website — ASP.NET Core MVC (.NET 8)

A full static marketing website for the Obumu community fundraising platform.

## Project Structure

```
ObumuWebsite/
├── Controllers/
│   └── HomeController.cs        — All page routes
├── Models/
│   └── ContactFormModel.cs      — Contact form model with validation
├── Views/
│   ├── Shared/
│   │   └── _Layout.cshtml       — Site-wide layout (nav + footer)
│   └── Home/
│       ├── Index.cshtml         — Home page
│       ├── HowItWorks.cshtml    — How It Works page
│       ├── StartCollection.cshtml — Start a Collection page
│       ├── Fees.cshtml          — Fees & Pricing page
│       ├── About.cshtml         — About Us page
│       └── Contact.cshtml       — Contact page (with form)
└── wwwroot/
    ├── css/obumu.css            — Full design system
    └── js/obumu.js              — Nav, FAQ, scroll reveal, counters

```

## Pages

| Page | Route |
|---|---|
| Home | `/` |
| How It Works | `/Home/HowItWorks` |
| Start a Collection | `/Home/StartCollection` |
| Fees & Pricing | `/Home/Fees` |
| About Us | `/Home/About` |
| Contact | `/Home/Contact` |

## Running locally

```bash
cd ObumuWebsite
dotnet restore
dotnet run
```

Then open http://localhost:5000 in your browser.

## Design System

- **Display font:** Bricolage Grotesque (800 weight)
- **Body font:** Inter
- **Mono font:** DM Mono
- **Primary colour:** Forest green `#1A4731`
- **Accent:** Amber `#F5A623`
- **Background:** Warm bone `#F7F3EC`
- **Signature motif:** Concentric amber rings ("ripple") on hero sections

## Linking to the App

All CTA buttons link to: `http://209.209.42.109:5000/Obumu/`

To update, search for that URL in the `.cshtml` files.
