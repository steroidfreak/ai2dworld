# Autonomous 2D AI World — Phase 1

## 1) Architecture Summary

The MVP is organized as a TypeScript monorepo with strict shared contracts and a server-authoritative simulation model.

### Core principles
- **Server-authoritative world state**: `apps/sim-server` owns truth for time, positions, actions, events, and persistence writes.
- **Contracts-first**: `packages/shared-types` defines DTOs, schemas, event/action contracts before app-specific logic.
- **Deterministic + AI split**: deterministic world rules and validation in sim-server; probabilistic cognition in `packages/agent-brain` with structured proposals only.
- **Observer-only clients**: `apps/game-client` and `apps/dashboard` consume server state; no client-side world mutation.
- **Bounded memory + tiered cognition**: memory pruning/summarization and 3 cognition tiers (rule-based, lightweight reasoning, full deliberation).
- **Minimal bootstrap**: simulation starts with one autonomous character in a compact grid world and lets the LLM decide behavior from the provided first prompt.

### Runtime topology
- **PostgreSQL**: durable simulation data (agents, memories, relationships, rumors, events, settings).
- **Redis**: transient/cached state (cooldowns, short-lived queues, scheduler acceleration).
- **Sim server**:
  - Tick loop updates world clock and routines.
  - Validates and applies actions.
  - Broadcasts world snapshots/deltas via WebSocket authority layer.
  - Exposes dashboard APIs for reads + event injection.
- **Game client (Phaser)**: 2D map/agent rendering, event feed overlay, agent inspection.
- **Dashboard (React/Vite)**: management + observability surface for agent/event/world controls.

---

## 2) Monorepo File Tree (Planned)

```text
ai2dworld/
  apps/
    game-client/
      src/
        main.ts
        game/
          scenes/
          systems/
          ui/
        api/
      index.html
      vite.config.ts
      tsconfig.json
      package.json
    sim-server/
      src/
        index.ts
        server/
        simulation/
          tick/
          time/
          agents/
          actions/
          rumors/
          events/
        transport/
          ws/
          http/
        repositories/
      tsconfig.json
      package.json
    dashboard/
      src/
        main.tsx
        app/
          pages/
          components/
          hooks/
          state/
          api/
      index.html
      vite.config.ts
      tsconfig.json
      package.json

  packages/
    shared-types/
      src/
        index.ts
        world/
        agents/
        actions/
        events/
        memory/
        relationships/
        rumors/
        api/
        schemas/
      package.json
      tsconfig.json
    agent-brain/
      src/
        index.ts
        cognition/
          tiers/
          interfaces/
        providers/
          mock/
          deterministic/
          openai-stub/
        memory/
        relationships/
      package.json
      tsconfig.json
    world-content/
      src/
        index.ts
        map/
        agents/
        routines/
        relationships/
        rumor-seeds/
        events/
      package.json
      tsconfig.json
    db/
      prisma/
        schema.prisma
        migrations/
      src/
        index.ts
        repositories/
        seed/
      package.json
      tsconfig.json
    config/
      src/
        index.ts
        env/
        constants/
      package.json
      tsconfig.json
    test-utils/
      src/
        index.ts
        factories/
        mocks/
        integration/
      package.json
      tsconfig.json

  docker/
    compose/
      docker-compose.yml
  .github/
    workflows/
      ci.yml
  .env.example
  pnpm-workspace.yaml
  package.json
  tsconfig.base.json
  .eslintrc.cjs
  .prettierrc
  README.md
```

---

## 3) Shared Contracts List (Source-of-Truth First)

`packages/shared-types` will define the following contract groups before downstream implementation:

1. **World core contracts**
   - `WorldState`, `WorldTick`, `GameTime`, `DayPhase`, `BuildingState`, `ZoneId`, `Position2D`, `GridWorldConfig`, `WorldCell`, `WorldItem`, `WorldEngineState`
2. **Agent profile + dynamic state**
   - `AgentProfile`, `AgentDynamicState`, `NeedLevels`, `Mood`, `Task`, `AgentBubble`, `AgentViewModel`
3. **Cognition proposal contracts**
   - `AgentIntentProposal` with required fields:
     - `intent`, `action`, `targetType`, `targetId|location`, `dialogue?`, `emotion`, `confidence`, `reasoningSummary`
4. **Action enums and payload schemas**
   - Actions: `think`, `roam`, `move_to`, `speak_to`, `observe`, `rest`, `eat`, `work`, `trade_intent`, `investigate`, `report_rumor`, `avoid_agent`, `socialize`, `go_home`, `sleep`
5. **Validation and result contracts**
   - `ValidatedAction`, `RejectedActionReason`, `ActionApplicationResult`
6. **Relationships contracts**
   - `RelationshipEdge` with `trust`, `familiarity`, `fear`, `affinity`, `suspicion`
7. **Memory contracts**
   - `EpisodicMemory`, `MemorySummary`, `MemoryImportanceScore`, pruning metadata
8. **Rumor contracts**
   - Rumor categories: `theft`, `shortage`, `strange_visitor`, `political_gossip`, `price_changes`, `weather_issue`
9. **World event contracts**
   - Injectible events: `stranger_arrives`, `food_shortage`, `storm_warning`, `missing_item`, `night_disturbance`, `market_price_change`, `suspicious_person_report`, `storage_problem`
10. **Transport/API DTOs**
   - Dashboard query DTOs, event injection DTO, simulation control DTO (pause/resume/speed), WS snapshot/delta payloads
11. **Zod schema mirrors**
   - Runtime validation schemas for all external boundaries and AI proposal ingestion

---

## 4) Implementation Order

1. **Monorepo scaffold + toolchain**
   - pnpm workspaces, TypeScript base config, lint/format/test baseline.
2. **Shared contracts first (`shared-types`)**
   - Define interfaces, enums, Zod schemas, exported contract index.
3. **Config + DB skeleton**
   - env parsing/constants package, Prisma schema/migration baseline, repository interfaces.
4. **World content package**
   - town map, 20 agents, routines, initial relationships, rumor/event templates.
5. **Simulation server skeleton**
   - tick loop, time/day cycle, routine executor, action validator, event log, WS sync, injection API.
6. **Agent brain package**
   - 3-tier cognition orchestration, mock/deterministic providers + real-provider stub.
7. **Integrate brain + world content in sim-server**
   - structured proposal path + validation + state mutation + persistence hooks.
8. **Phaser observer client**
   - map render, agent render, event feed, click inspect, camera follow.
9. **React dashboard**
   - agent list/detail, memories/relationships/actions/events, event injection controls.
10. **Tests + DevOps + docs**
   - Vitest core tests, docker-compose (Postgres/Redis), env examples, README runbook.
11. **Consistency pass**
   - contract compliance audit across apps/packages and final MVP scope check.

---

## 5) Assumptions

- Initial phase focuses on architecture and planning artifacts only; implementation begins in subsequent phases.
- One primary authoritative sim-server process is sufficient for MVP scale (single town, 20 agents).
- WebSocket authoritative sync is implemented with a Colyseus-compatible pattern; exact library can be finalized in Phase 2.
- For MVP persistence, periodic snapshots + append-only events are enough; advanced event sourcing is out-of-scope.
- LLM usage is optional at runtime; deterministic fallbacks must preserve full simulation operation.
- Rendering quality remains simple/functional (top-down sprites/markers), prioritizing observability over visual polish.
- No human player accounts or controllable avatars are included in MVP.
- The initial world should default to a small footprint (target 10x10 grid), with one character roaming autonomously and re-evaluating every in-world minute.
- The character receives one initial user-authored prompt; there are no hardcoded personality defaults beyond contract-level validation.
- Character thought/speech/feeling output should be exposed in a lightweight bubble UI above the character.
