# short project description: 
KeenKeeper helps users keep track of meaningful friendships, contact goals, and recent interactions through a clean responsive dashboard.

# KeenKeeper

KeenKeeper is a simple relationship tracking web app for keeping important friends and family close. Users can view friend cards, open a friend details page, log quick check-ins, see a timeline of interactions, and view basic friendship analytics.

## Key Features

- View friends with contact status and tags
- Add call, text, or video interactions from friend details
- Filter timeline entries by interaction type
- View interaction analytics using a pie chart

## Responsive Design

The layout is designed to work on mobile, tablet, and desktop screen sizes.

## Deployment

The project can be deployed on Netlify using:

- Build command: `npm run build`
- Publish directory: `dist`

## Live Link

https://fuad-keen-keeper.netlify.app/


## GitHub Repository Link

https://github.com/Fuad1606my/keen-keeper.git

## Technologies Used

- React
- Vite
- React Router DOM
- Tailwind CSS
- Recharts
- React Hot Toast

## Key Features

1. **Friend Dashboard** - Displays realistic friend profiles from a JSON file with status badges, tags, and summary cards.
2. **Interactive Friend Details** - Each friend has a details page with profile information, relationship goal, quick check-in buttons, and toast messages.
3. **Timeline and Analytics** - Call, Text, and Video actions are saved to the timeline, can be filtered by type, and are shown in a Recharts pie chart.

## Other Features

- Responsive layout for mobile, tablet, and desktop screens.
- Loading animation while friend data is fetched.
- Custom 404 page for invalid routes.
- Deployment reload support using `_redirects` and `vercel.json`.

## How to Run Locally

```bash
npm install
npm run dev
```

Then open the local URL shown in the terminal.

## Build Command

```bash
npm run build
```

## Deployment Notes

- For Netlify, the `public/_redirects` file is already included.
- For Vercel, the `vercel.json` rewrite file is already included.
- After deployment, refresh Home, Timeline, Stats, and Friend Details pages to confirm routing works.
