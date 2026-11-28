# Prism Engine ⚡

Prism Engine is a high-performance, privacy-first personal financial and notification intelligence engine built with Flutter.

See [the architecture diagram and implementation status](docs/architecture.md).

## Architecture Highlights
- **Package / Application ID:** `com.prism.engine`
- **State Management:** Riverpod
- **Local Persistence:** SQLite (Offline-first)
- **Implemented:** On-device notification classification prototype, financial transaction parsing/deduplication components, dashboard, and analytics
- **Planned:** Gmail placement sync, Gemini/RAG assistant, and agentic query orchestration

## Planned Structure from the Original Blueprint
```text
lib/
├── core/
│   ├── database/       # SQLite schema, migrations & financial queries
│   ├── network/        # Client interceptors & external services
│   ├── theme/          # Design tokens, typography & dark theme
│   └── utils/          # Rate limiting, formatting & security
└── features/
    ├── dashboard/      # Real-time financial dashboard & analytics
    ├── transactions/   # SMS & notification parsing engine
    ├── placements/     # Gmail API sync & placement tracker
    └── ai_chat/        # Gemini streaming assistant & query router
```

## Getting Started

### Prerequisites
- Flutter SDK (>= 3.40.0)
- Dart SDK (>= 3.10.0)
- Android Studio / Xcode

### Installation
```bash
flutter pub get
flutter run
```
