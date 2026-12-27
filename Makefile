.PHONY: help install dev build preview sync clean new-note new-adr new-essay
.DEFAULT_GOAL := help

WEB_DIR := web

help:
	@echo Available targets:
	@echo   make install                     - Install dependencies in $(WEB_DIR)/
	@echo   make dev                         - Run Astro dev server
	@echo   make build                       - Build static site to $(WEB_DIR)/dist/
	@echo   make preview                     - Preview production build locally
	@echo   make sync                        - Generate Astro Content Collections types
	@echo   make clean                       - Remove $(WEB_DIR)/dist/ and $(WEB_DIR)/.astro/
	@echo   make new-note TITLE="..."        - Create draft note in $(WEB_DIR)/src/content/notes/
	@echo   make new-adr TITLE="..."         - Create next numbered draft ADR
	@echo   make new-essay TITLE="..."       - Create draft essay template

install:
	npm --prefix $(WEB_DIR) install

dev:
	npm --prefix $(WEB_DIR) run dev

build:
	npm --prefix $(WEB_DIR) run build

preview:
	npm --prefix $(WEB_DIR) run preview

sync:
	npm --prefix $(WEB_DIR) run astro -- sync

clean:
	node -e "const fs=require('fs'); for (const p of ['$(WEB_DIR)/dist','$(WEB_DIR)/.astro']) fs.rmSync(p,{recursive:true,force:true});"

new-note:
	node scripts/new-content.mjs --type note --title "$(TITLE)"

new-adr:
	node scripts/new-content.mjs --type adr --title "$(TITLE)"

new-essay:
	node scripts/new-content.mjs --type essay --title "$(TITLE)"
