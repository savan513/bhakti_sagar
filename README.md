# भक्ति सागर - Hindu Devotional Content Website

A beautiful, modern website built with Next.js for sharing Hindu devotional content including bhajans, aartis, mantras, and shlokas.

## 🎯 Features

- **Modern Design**: Clean, responsive UI with Tailwind CSS
- **Devotional Content**: Organized bhajans, aartis, mantras, and shlokas
- **Blog-style Layout**: Homepage shows latest content, detailed pages for each item
- **SEO Optimized**: Built-in metadata and Open Graph support
- **Mobile Responsive**: Works perfectly on all devices
- **TypeScript**: Type-safe development experience
- **Hindi Support**: Full support for Devanagari script with proper fonts

## 🚀 Tech Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Icons**: Lucide React
- **Fonts**: Noto Sans Devanagari for Hindi text

## 📁 Project Structure

```
devotional-content-website/
├── app/
│   ├── globals.css           # Global styles and Tailwind imports
│   ├── layout.tsx           # Root layout with metadata
│   ├── page.tsx             # Homepage with latest content
│   └── content/
│       └── [slug]/
│           └── page.tsx     # Dynamic content detail pages
├── components/
│   ├── Header.tsx           # Navigation header
│   ├── Footer.tsx           # Site footer
│   └── ContentCard.tsx      # Content preview cards
├── lib/
│   └── data.ts              # Mock data and utility functions
├── package.json
├── tailwind.config.js       # Tailwind configuration
├── tsconfig.json            # TypeScript configuration
├── next.config.js           # Next.js configuration
└── postcss.config.js        # PostCSS configuration
```

## 🛠️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd devotional-content-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the website.

## 🎨 Customization

### Adding New Content

Edit `lib/data.ts` to add new devotional content:

```typescript
{
  id: 'unique-id',
  title: 'Content Title',
  slug: 'url-friendly-slug',
  description: 'Brief description',
  category: 'bhajan' | 'aarti' | 'mantra' | 'shloka',
  tags: ['tag1', 'tag2'],
  publishedAt: '2024-01-01',
  content: 'HTML content with styling'
}
```

### Styling

- Global styles are in `app/globals.css`
- Tailwind classes are used throughout components
- Custom color scheme defined in `tailwind.config.js`
- Hindi font (Noto Sans Devanagari) imported in global CSS

### Components

- **Header**: Navigation with category links
- **Footer**: Site information and links
- **ContentCard**: Reusable card for content previews

## 📱 Features

### Homepage
- Hero section with site introduction
- Latest content grid
- Category navigation
- Responsive design

### Content Pages
- Full content display with proper formatting
- Metadata for SEO
- Social sharing ready
- Navigation between content

### Categories
- Bhajans (भजन) - Devotional songs
- Aartis (आरती) - Prayer songs
- Mantras (मंत्र) - Sacred chants
- Shlokas (श्लोक) - Sanskrit verses

## 🌐 Deployment

### Vercel (Recommended)
```bash
npm run build
# Deploy to Vercel
```

### Other Platforms
```bash
npm run build
npm run start
```

## 🔮 Future Enhancements

- Admin panel for content management
- Search functionality
- User favorites/bookmarks
- Audio/video integration
- Comments and community features
- Multiple language support
- PWA capabilities

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For support, please open an issue on GitHub or contact the development team.

---

**Made with ❤️ for the devotional community** 