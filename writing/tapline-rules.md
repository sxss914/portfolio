# Tapline — Core Rules, Chapter 1

*Sundered Meridian, Chapter 1. Original wording. Final for maintainer review.*

Tapline is a two-player duel fought with illustrated cards on a shared table. Each player commands one of the two founding orders — **Sunforge** or **Tideglass** — and tries to reduce the opposing commander from twenty life to zero. This document is the authoritative rules text for Chapter 1. Where this text and any other document disagree, this text governs.

---

## 1. The shape of a game

1.1. A game has exactly **two players**. One is the **active player**: the player whose turn it is. The other is the **non-active player**.

1.2. Each player begins at **20 life**.

1.3. Each player brings a **deck** of exactly **40 cards**. A deck may contain at most four copies of any one card. Two different cards are different cards even when they share a name-like theme; the deck is identified by card identity, not by title text.

1.4. Before play, each player **draws a seven-card opening hand**. There is no mulligan in Chapter 1: the opening hand is final.

1.5. The order of every deck is established by a **seeded shuffle**. The seed is a finite integer. The same seed and the same starting decks always produce the same order. No player ever observes deck order, and no rule in this document lets a player look at or rearrange a deck.

1.6. The player who takes the first turn is decided before the game begins. That player is referred to below as the **starting player**.

---

## 2. Cards and mana

2.1. Every card is one of three kinds: a **land**, a **creature**, or a **spell**.

2.2. Chapter 1 recognises two colours of mana: **Ember** (Sunforge) and **Tide** (Tideglass). A cost is written as a mix of coloured requirements and a **generic** amount.

2.3. **Generic mana may be paid with either colour.** A cost of one Ember, one Tide and two generic can therefore be paid with two Ember and two Tide, with three Ember and one Tide, or with any other split that satisfies the two coloured requirements.

2.4. A player's **mana pool** holds unspent mana. The pool is empty at the start of every phase. Mana that is produced and not spent before the phase ends is lost; it never carries into the next phase.

2.5. **Tapping a land for mana is immediate and does not use the stack.** It cannot be responded to. A land produces exactly the one colour printed on it, and produces nothing while it is already tapped.

---

## 3. The turn

A turn is made of five phases, always in this order:

> **untap → draw → main → combat → end**

3.1. **Untap.** The active player's tapped permanents become untapped. Untap is an explicit, engine-driven transition: no player receives priority during it and nothing can be cast.

3.2. **Draw.** The active player draws one card. Draw is also an explicit engine-driven transition.
   - **The starting player does not draw on their first turn.** Their first turn skips the draw entirely. Every other draw step, for either player, draws one card.
   - Drawing from an empty **deck** is a loss condition, not a failed action — see 9.2.

3.3. **Main.** The active player may play one land, and may cast creatures and slow spells. See section 4.

3.4. **Combat.** The active player may attack. Combat has its own substeps: declare attackers, declare blockers, then damage. See section 6.

3.5. **End.** "Until end of turn" effects expire, and marked damage is cleared as described in section 7. The turn then passes to the other player, who becomes the active player.

---

## 4. Playing cards in the main phase

4.1. The active player may play **one land per own main phase**. Playing a land does not use the stack and cannot be responded to.

4.2. Only the **active player** may cast creatures and **slow** spells, and only during their own main phase, and only while the **stack** is empty.

4.3. **Fast** spells may be cast by either player whenever that player holds **priority** — including during the other player's turn.

4.4. Casting a spell requires paying its mana cost in full. Payment happens as the spell is put on the stack, before any player may respond.

4.5. Targets are chosen and committed at the moment of casting. They are not chosen again later. The one exception is a target that has become illegal by the time the spell resolves — see 5.6.

---

## 5. Priority and the stack

5.1. Only one thing resolves at a time. Spells and activated abilities go onto a **stack**, and the stack resolves from the top down — last in, first out.

5.2. After any spell or ability is put on the stack, the player who put it there receives priority again first. Priority then passes to the other player.

5.3. A player holding priority may take an action, or **pass**. Passing does not put anything on the stack.

5.4. **Two consecutive passes resolve exactly one thing: the top entry of the stack.** After that entry resolves, priority returns to the active player. If anything remains on the stack, the process repeats from 5.2.

5.5. **Two consecutive passes on an empty stack move the game forward**: the current phase ends and the next begins, or the current combat substep ends and the next begins.

5.6. **Any new action on the stack resets the pass count to zero.** A player cannot "wait out" a response by passing twice while their opponent keeps adding to the stack.

5.7. **A spell whose targets are all illegal when it resolves does nothing at all.** It does not retarget, does not partially apply, and does not pick a new victim. It simply resolves into no effect.

---

## 6. Combat

### 6.1. Declaring attackers

6.1.1. The active player declares attackers by choosing **any legal subset** of their untapped, non-arriving creatures. The subset may be **empty**; declaring no attackers is a legal and complete declaration.

6.1.2. A creature that arrived this turn cannot attack (see 7.4).

6.1.3. **Vigilance** creatures do not tap to attack. Every other attacking creature becomes tapped as it is declared.

### 6.2. Declaring blockers

6.2.1. The defending player assigns each available creature to **at most one** attacker. A single attacker may receive **multiple blockers**; that is normal, not an exception.

6.2.2. **Flying** restricts blocking: a creature with flying can be blocked only by a creature with flying. A creature without flying cannot block a flying attacker at all.

6.2.3. A creature that is already tapped cannot block unless a rule says otherwise.

### 6.3. Blocker order and damage

6.3.1. When an attacker is blocked by more than one creature, the **attacking player chooses a visible order** for those blockers. The order is public; both players see it.

6.3.2. **All combat damage is dealt simultaneously.** No creature's damage happens "before" another's.

6.3.3. The attacker assigns damage down its chosen order: enough damage to be **lethal** to the first blocker, then to the next, and only then any remainder to the last blocker in the order.

6.3.4. Each blocker simultaneously deals its damage to the attacker it blocked.

6.3.5. **A blocked creature deals no damage to the defending player**, even if every blocker assigned to it has disappeared or died before damage. Once blocked, it stays blocked.

6.3.6. Chapter 1 has **no trample, no first strike, no double strike** and no other combat keyword beyond flying and vigilance.

---

## 7. Creatures, damage and permanents

7.1. **Damage is marked and persists until end of turn.** A creature is destroyed as a **lethal** state check: toughness is compared to marked damage after every effect and after combat damage. Lethal creatures go to the graveyard immediately when the check is made.

7.2. Damage does not reduce toughness permanently; it is marked, and it is cleared at end of turn.

7.3. **Temporary buffs expire at end of turn.** A buff that raises power or toughness lasts exactly until the end step; it never carries into the next turn.

7.4. **Arrival-turn restriction.** A creature that arrived this turn cannot attack and cannot pay a tap cost. It may block, and it may be targeted. This restriction lifts at the start of its controller's next turn.

7.5. **Tapping as a cost.** When an ability's cost includes tapping the creature, the creature must be untapped and must not be an arrival. The tap happens as the cost is paid, before the ability goes on the stack.

7.6. There are no **free repeating activated abilities** in Chapter 1. Every activated ability names both its mana cost and its tap cost; an ability that could be activated endlessly for nothing does not exist in this chapter.

---

## 8. Effects in Chapter 1

Chapter 1 contains exactly five effect families:

| Effect | What it does |
|---|---|
| **Damage** | Marks damage on a creature, or subtracts life from a player. |
| **Draw** | Draws cards from the top of the controller's deck. |
| **Buff** | Raises power and/or toughness until end of turn. |
| **Destroy** | Sends a creature to the graveyard. |
| **Tap** | Taps a permanent. |

8.1. No other effect name is supported. A card using an unsupported effect is invalid data, and a deck containing it cannot be loaded.

8.2. Every ability states its costs explicitly. Costs are paid before the ability's effect happens.

---

## 9. Losing, drawing, and unfinished games

9.1. **A player at zero life loses.** Life totals are checked continuously.

9.2. **A player who is required to draw from an empty deck loses.** This is the deck-out condition. It is a loss, not a skipped draw.

9.3. **Simultaneous losses are a draw.** If both players meet a loss condition at the same moment — most commonly both decking out, or both reaching zero life from one shared effect — the game is a draw. Neither player wins.

9.4. **An unfinished game is reported as unfinished.** A simulation carries an action ceiling. If that ceiling is reached, the game reports that it did not finish. It must never invent a winner, never award life totals that did not happen, and never silently truncate the record.

---

## 10. Worked examples

### Example A — two passes resolve one thing

Ada (active) casts a slow creature with one Ember. The creature goes on the stack and Ada receives priority. Ada passes. Bo passes. **Two consecutive passes resolve the creature** — and nothing else; the stack is now empty and priority returns to Ada. Ada passes, Bo passes: **two passes on an empty stack** end the main phase and the game moves to combat.

### Example B — the pass count resets

Ada casts a spell. Ada passes. Bo, holding priority, casts a fast spell in response. **The pass count resets to zero.** Ada must now pass again, and Bo must pass again, before the top entry — Bo's fast spell — resolves.

### Example C — multiple blockers and blocker order

Ada attacks with a 5/5. Bo blocks with a 2/2 and a 4/4. Ada chooses the order: 2/2 first, 4/4 second. Damage is simultaneous. Ada assigns 2 damage to the 2/2 (lethal) and 3 to the 4/4 (not lethal). Both blockers deal 6 total damage back, which is lethal to the 5/5. All three creatures die in the same state check. Ada's creature deals **no damage to Bo's life total**, because it was blocked.

### Example D — first-turn draw

Ada is the starting player. On Ada's first turn the draw step is skipped entirely: Ada untaps, then goes straight to main. Bo's first turn is normal and Bo draws. From the second turn onward both players draw every turn.

### Example E — deck-out

Bo's deck is empty and Bo is required to draw. Bo loses immediately on that draw. If Ada and Bo are both required to draw from empty decks in the same step, it is a draw.

### Example F — temporary buff

Ada's 1/1 receives a +2/+2 buff until end of turn and attacks as a 3/3. At end of turn the buff expires and the creature is a 1/1 again. Any damage marked on it during the turn remains marked until end of turn, but the toughness it is compared against is the printed toughness once the buff has expired.

### Example G — an illegal target

Bo casts a damage spell at Ada's creature. Before it resolves, that creature is destroyed by another effect. When Bo's spell resolves, **every one of its targets is illegal, so it does nothing.** It does not redirect to a different creature and does not hit Ada.

### Example H — arrival turn and vigilance

Ada plays a creature this turn. That creature cannot attack and cannot pay a tap cost this turn. Next turn it may do both. If that creature has **vigilance**, attacking does not tap it — so it can attack and still be available to block on Bo's following turn. A **flying** attacker, meanwhile, can only be blocked by a flying creature, and an ordinary creature cannot block it at all.

---

## 11. Edge-case rulings

| Situation | Ruling |
|---|---|
| Attacker blocked, then all blockers die before damage | Attacker still deals no damage to the player. It was blocked. |
| Two blockers, attacker has exactly lethal for the first | Remaining damage goes to the next blocker in the chosen order only. |
| Mana produced in main, phase ends | Mana empties. It never carries to combat. |
| Land tapped while already tapped | No mana is produced; the action is illegal. |
| Creature cast and destroyed in the same turn | It is in the graveyard; the arrival-turn restriction is irrelevant once it has left play. |
| Both players at zero life from one effect | Draw (9.3). |
| Simulation reaches the action ceiling | Report the game as unfinished. Never name a winner (9.4). |
| Spell's only target becomes illegal | Spell does nothing. No retargeting (5.7). |
| Multiple attackers each with multiple blockers | Each attacker is resolved with its own chosen blocker order; damage is simultaneous across the whole combat. |
| Creature with vigilance attacks | It stays untapped and remains able to block next turn. |

---

## 12. Not in Chapter 1

No trample, no first strike or double strike, no mulligan, no sideboard, no matchmaking, no accounts, no ranking, no economy, and no effect outside the five families in section 8. Chapter 2 content is not part of this text.

*End of Chapter 1 core rules.*
