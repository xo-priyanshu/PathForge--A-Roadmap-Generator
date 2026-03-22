# PathForge

A modern roadmap and progress tracking application built with Next.js, TypeScript, and Tailwind CSS.

## Features

- User authentication and authorization
- Interactive roadmap generation
- Progress tracking with charts
- Admin dashboard for analytics
- Responsive design with dark/light mode
- Built with modern React patterns

## Tech Stack

- **Framework:** Next.js 16
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** Radix UI
- **Icons:** Lucide React
- **Package Manager:** pnpm

## Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pathforge
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Run the development server**
   ```bash
   pnpm dev
   ```

4. **Open [http://localhost:3000](http://localhost:3000) in your browser**

## Project Structure

```
├── app/                 # Next.js app directory
│   ├── api/            # API routes
│   ├── admin/          # Admin dashboard
│   ├── dashboard/      # User dashboard
│   └── ...
├── components/         # Reusable components
│   ├── ui/            # UI components (Radix UI)
│   └── ...
├── lib/               # Utility functions and data
├── hooks/             # Custom React hooks
└── public/            # Static assets
```

## Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

MIT License