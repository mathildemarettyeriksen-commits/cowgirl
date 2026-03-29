# Cowgirl Camp – Spilidé og roadmap

## Kort pitch
Et cozy survival/crafting-spil, hvor spilleren starter med **hest, lasso og økse** og gradvist bygger en lejr op i vildmarken: samler ressourcer, tæmmer dyr, bygger huse og bål, opgraderer sin hest via en **stald**, og udvider lejren med kæledyr og nye funktioner.

---

## Core gameplay loop
1. **Udforsk** området omkring lejren.
2. **Saml ressourcer** (træ, sten, fibre, mad).
3. **Fang/tæm dyr** med lasso og foder.
4. **Craft og byg** (bål, arbejdsbænk, hegn, hytter).
5. **Opgrader** udstyr, hest og lejr.
6. Lås op for nye områder, dyr og bygninger.

---

## Startudstyr (MVP)
- **Hest**: hurtigere rejse, begrænset lager.
- **Lasso**: fange mindre dyr og tæmme vilde dyr.
- **Økse**: hugge træ, åbne simple stier.

> Senere kan der tilføjes hakke, hammer, fiskestang m.m.

---

## Ressourcesystem
### Basale ressourcer
- Træ
- Sten
- Fibre
- Vilde bær / kød
- Vand

### Forarbejdede ressourcer
- Planker (fra træ)
- Mursten (fra sten/ler)
- Reb (fra fibre)
- Dyrefoder

---

## Bygninger (progression)
1. **Bål** – madlavning + varme + natbonus.
2. **Arbejdsbænk** – basis crafting.
3. **Lille hytte** – søvn, gemmepunkt, stamina bonus.
4. **Lagerkasse** – mere inventory.
5. **Indhegning** – hold dyr i lejren.
6. **Stald (vigtig)** – hesteopgraderinger og hestepleje.
7. **Dyrehus** – plads til kæledyr.

---

## Dyr og kæledyr
### Fangst / tæmning
- Brug lasso for at stoppe dyret.
- Berolig/tæm via mini-game eller timing-system.
- Giv passende foder for at gennemføre tæmning.

### Kæledyr-eksempler
- Hund: finder loot.
- Kat: holder skadedyr væk, hyggelig lejrbonus.
- Ged: giver mælk.
- Høne: giver æg.

Hvert kæledyr kan have:
- Tillid-niveau
- Unik passiv bonus
- Simpel daglig rutine

---

## Hesteopgradering via stald
Stalden låser op for et separat upgrade-træ:

### Niveau 1 – Basal stald
- + sadeltaskeplads
- Hesten regenererer hurtigere stamina i lejren

### Niveau 2 – Forstærket stald
- + bevægelseshastighed
- Længere sprint

### Niveau 3 – Avanceret stald
- Terrain-bonus (bedre i bakker/stenet terræn)
- Hurtigkald (hesten kommer hurtigere når man fløjter)

### Niveau 4 – Elite stald (senere)
- Unik sadel
- Ekstra companion-slot (fx lille kæledyr på rejser)

---

## Progression og motivation
### Dagsrytme (cozy survival)
- Morgen: planlæg mål
- Dag: udforsk, saml, byg
- Aften: madlavning, crafting, dyrepleje
- Nat: hvile (valgfri risici ved nat-udforskning)

### Målstruktur
- Korte mål: “Byg et bål”, “Tæm en høne”.
- Mellem mål: “Opgrader stald til niveau 2”.
- Lange mål: “Byg fuld lejr med 3 bygninger + 4 kæledyr”.

---

## Forslag til MVP (første spilbare version)
MVP bør holdes lille men komplet:

1. Ét åbent område (lille map)
2. Ressourcer: træ, sten, fibre
3. Værktøj: økse + lasso
4. Bygninger: bål, arbejdsbænk, stald niveau 1
5. Dyr: 2 tæmbare dyr (fx hund + høne)
6. Hest med stamina + simpelt inventory
7. Gem/load

---

## Teknisk scope-forslag (hvis du vil i gang hurtigt)
- **Engine**: Godot eller Unity
- **Camera**: 3rd person eller isometrisk
- **Data-drevet indhold**: dyr, items og bygninger i JSON/ScriptableObjects
- **Systemer først**:
  1. Character + hest movement
  2. Resource nodes (træ/sten)
  3. Inventory + crafting
  4. Building placement
  5. Animal taming

---

## Næste konkrete skridt
1. Beslut art-stil (low poly, pixel 3D, stylized).
2. Vælg engine.
3. Lav en 2-ugers prototype med kun:
   - hugge træ
   - bygge bål
   - ride på hest
   - tæmme ét dyr
4. Playtest og skær features ned til det sjove kerne-loop.

