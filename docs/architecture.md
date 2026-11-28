# Prism Engine Architecture

## Status at a glance

The implemented notification path is native Android through shared local
SQLite: `PrismNotificationListenerService` extracts notification text, runs the
on-device TF-IDF classifier and Kotlin transaction parser, deduplicates records,
and writes `prism_engine.db`. Flutter opens that same app-private database with
sqflite; Riverpod-backed providers query it for dashboard, category-history, and
analytics screens.

The repository also contains Dart transaction parsing and deduplication
components, but they are not the listener's ingestion path. The LLM/RAG
assistant, Gmail placement sync, and agentic orchestration workflow are planned,
not implemented.

## Current system diagram

![Prism Engine architecture diagram](architecture.svg)

```mermaid
flowchart LR
  subgraph Android["Android OS"]
    Apps["Apps publishing notifications"]
    NLS["PrismNotificationListenerService"]
    Extract["Extract available title and body"]
    Process["Kotlin TF-IDF classifier + transaction parser"]
    Dedup["Deduplicate and insert"]
    Apps --> NLS --> Extract --> Process --> Dedup
  end

  subgraph Flutter["Flutter app"]
    DB[("Shared prism_engine.db")]
    Sqflite["sqflite / SQL queries"]
    State["Riverpod providers"]
    UI["Dashboard · category history · analytics"]
    DB --> Sqflite --> State --> UI
  end

  Dedup --> DB
```

The native service and Flutter share the app-private `prism_engine.db` file and
the `notifications` table schema. Debit and credit are stored as transaction
types, not as extra notification categories.

## Notification categories and transaction types

The native classifier evaluates notification **body text** against each
category independently. It can assign multiple labels if each category clears
its threshold; otherwise it returns **Unclassified**. Similarity scores are not
probabilities, and the current prototype thresholds have not been validated
against a representative held-out dataset.

| Pilot category | Includes |
|---|---|
| **Placement & Jobs** | Job openings, internships, campus recruitment, eligibility, applications, assessments, interviews, shortlists, offers, and joining updates. |
| **Banking & Payments** | Money sent or received, debit/credit events, card or UPI payments, refunds, reversals, and payment failures. |
| **Deliveries & Orders** | Order confirmation, dispatch, tracking, delays, delivery, collection, cancellation, and returns. |
| **Bills & Due Dates** | Bills/invoices issued, amounts due or overdue, and bill payment reminders or deadlines. |
| **Travel & Transport** | Trip, ticket, ride, or transit booking updates, delays, cancellations, boarding, and travel progress. |
| **Appointments & Reminders** | Non-job, non-travel appointments and meaningful scheduled reminders that are created, changed, approaching, or cancelled. |
| **Unclassified** | Fallback when no category reaches its own threshold or notification body text is unavailable. |

`Banking & Payments` is a notification-intent category. A financial transaction
also has structured fields in `TransactionModel`: `amount`, `merchant`, and
`txnType` (`DEBIT` or `CREDIT`). The dashboard filters and summarizes debit and
credit transaction types separately. A credit/debit value is not a seventh
notification category.

### Current notification workflow

```mermaid
flowchart TD
  Event["Android notification event"] --> Extract["Extract available notification body"]
  Extract --> Body{"Body text available?"}
  Body -- No --> Unclassified["Unclassified"]
  Body -- Yes --> Evaluate["Score body against each category prototype"]
  Evaluate --> Thresholds{"Which per-category thresholds are met?"}
  Thresholds -->|None| Unclassified
  Thresholds -->|One or more| Labels["Persist all qualifying labels and scores"]
  Unclassified --> Persist["Persist notification, fallback label, and model metadata"]
  Labels --> Persist
  Persist --> SharedStore[("prism_engine.db · notifications")]
```

Category thresholds in `notification-pilot-v2` are provisional: **0.22** for
Placement & Jobs and **0.42** for each of the other five categories. Sender,
app, group, and channel names are provenance only; they do not determine the
classification. Notification content is limited to what Android exposes in the
notification.

The financial dashboard reads the transaction fields written by the Kotlin
listener from the shared SQLite table:

```mermaid
flowchart LR
  Message["Android notification title and body"] --> Parse["Kotlin TransactionParser"]
  Parse -->|Supported alert| Dedup["Native deduplication and insert"]
  Parse -->|Unsupported alert| Category["Keep notification classification"]
  Dedup --> Store[("Shared prism_engine.db")]
  Category --> Store
  Store --> Provider["sqflite queries · Riverpod"]
  Provider --> UI["Debit/credit totals, transaction list, analytics"]
```

The Dart `AxioTransactionParser` and dedup service remain separate reusable
components; the native listener currently invokes its Kotlin parser.

## Implemented and planned components

| Area | Current status |
|---|---|
| Flutter app shell, theme, notification-access permission check | Implemented |
| Android notification listener and local content-classification prototype | Implemented; category quality remains unvalidated |
| Six pilot categories, multi-label thresholds, Unclassified fallback | Implemented in the native classifier/configuration |
| Kotlin transaction parsing and deduplication in the Android listener | Implemented |
| Native listener persistence and Flutter sqflite reads from shared `prism_engine.db` | Implemented |
| Dart transaction model, Axio parser, and deduplication components | Implemented; separate from listener ingestion |
| Gmail placement ingestion and placement feed | Planned; no implemented feature path verified |
| Gemini chat, RAG retrieval, SQL/semantic query router | Planned in the project blueprint; no implemented feature path verified |
| Agentic planning/orchestration and tool execution | Not implemented; proposed for a future sprint |
| Held-out classifier evaluation and production threshold validation | Not complete |

## Proposed next-sprint agentic/query workflow

This is a target workflow for planning, not a description of existing code.
Keep deterministic financial calculations local and use an AI model only for
language understanding and answer composition. Any external model context must
be minimized and privacy-reviewed before implementation.

```mermaid
flowchart TD
  User["User question"] --> Normalize["Normalize question and identify time range"]
  Normalize --> Router{"Intent and required data"}
  Router -->|Exact totals, comparisons, category sums| SQL["Validated parameterized SQLite queries"]
  Router -->|Explain or summarize saved activity| Retrieve["Retrieve minimal relevant local records"]
  Router -->|Placement/job lookup| Placement["Planned placement source connector"]
  SQL --> Evidence["Typed, bounded evidence with source references"]
  Retrieve --> Evidence
  Placement --> Evidence
  Evidence --> Compose["Planned Gemini response composer"]
  Compose --> Stream["Stream answer to chat UI"]
  Stream --> Feedback["Capture user feedback and operational errors"]
```

Suggested implementation gates for that sprint:

1. Define supported intents, a typed tool contract, and explicit refusal/fallback
   behavior before enabling model-driven tool selection.
2. Keep financial math in parameterized SQL; validate date ranges, result
   limits, and query/tool arguments before execution.
3. Retrieve only the minimum relevant records, preserve provenance, and obtain
   privacy/consent decisions before sending any context off-device.
4. Add bounded retries/timeouts, rate limits, cancellation, and visible error
   states; never treat model output as verified transaction data.
5. Test exact-query routing, retrieval boundaries, empty/error states, and
   end-to-end flows before calling the pipeline implemented.

## Source map

- Flutter bootstrap and permission lifecycle: `lib/main.dart`
- Financial model, parser, deduplicator: `lib/features/notifications/models/transaction_model.dart`, `lib/features/notifications/services/axio_parser.dart`, and `lib/features/notifications/services/dedup_service.dart`
- Flutter persistence and dashboard state: `lib/core/database/database_helper.dart` and `lib/features/notifications/providers/dashboard_provider.dart`
- Dashboard, category browser, analytics: `lib/features/notifications/presentation/` and `lib/features/analytics/presentation/`
- Native listener and classifier: `android/app/src/main/kotlin/com/prism/engine/PrismNotificationListenerService.kt` and `NotificationClassifier.kt`
- Native classifier configuration: `android/app/src/main/assets/notification_categories.json`
- Category definitions and evaluation requirements: `docs/notification-classification-pilot.md`
- Product/sprint blueprint: `goal.md` and `PROGRESS.md`
