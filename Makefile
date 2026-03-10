.PHONY: all build web api clean dev backend landing

all: build

landing:
	cd landing && npm install && npm run build

backend: landing
	cd backend && go build -o ../MinecraftIconsAPI .

api: backend

build: api
	@echo "Build complete: ./MinecraftIconsAPI"

# Legacy aliases
web: landing

clean:
	rm -rf MinecraftIconsAPI landing/out landing/.next landing/node_modules

dev:
	@echo "Run in two separate terminals:"
	@echo "  1) cd backend && go run .   (API server on :8080)"
	@echo "  2) cd landing && npm run dev   (Next.js on :3000)"
