
-- 1. Players
CREATE TABLE players (
    id SERIAL PRIMARY KEY,
    display_name VARCHAR(100) NOT NULL,
    age_group VARCHAR(10),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Cards
CREATE TABLE cards (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    image_url TEXT NOT NULL,
    pair_key VARCHAR(100) NOT NULL
);

-- 3. Games
CREATE TABLE games (
    id SERIAL PRIMARY KEY,
    player_id INTEGER NOT NULL REFERENCES players(id),
    difficulty VARCHAR(10) NOT NULL
        CHECK (difficulty IN ('easy', 'normal', 'hard')),
    moves INTEGER NOT NULL DEFAULT 0,
    duration_seconds INTEGER,
    status VARCHAR(20) NOT NULL DEFAULT 'in_progress'
        CHECK (status IN ('in_progress', 'completed', 'abandoned')),
    started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP
);

-- 4. Cards belonging to each game
CREATE TABLE game_cards (
    id SERIAL PRIMARY KEY,
    game_id INTEGER NOT NULL REFERENCES games(id) ON DELETE CASCADE,
    card_id INTEGER NOT NULL REFERENCES cards(id),
    position INTEGER NOT NULL,
    is_matched BOOLEAN NOT NULL DEFAULT FALSE,
    UNIQUE (game_id, position),
    UNIQUE (game_id, card_id)
);
