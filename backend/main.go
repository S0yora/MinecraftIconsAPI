package main

import (
	"log"

	"github.com/S0yora/MinecraftIconsAPI/internal/api"
	"github.com/S0yora/MinecraftIconsAPI/internal/assets"
	"github.com/S0yora/MinecraftIconsAPI/internal/config"
)

func main() {
	cfg := config.Load()

	log.Printf("Icons source: %s", cfg.IconsZip)

	store := assets.NewStore(cfg.IconsZip)
	log.Println("Initializing texture store...")
	if err := store.Init(); err != nil {
		log.Fatalf("Failed to initialize: %v", err)
	}
	log.Printf("Ready — %d icons loaded (version: %s)", store.Count(), store.Version())

	srv := api.NewServer(store, cfg.Port, cfg.StaticDir)
	log.Printf("Listening on http://localhost:%d", cfg.Port)
	if err := srv.Start(); err != nil {
		log.Fatal(err)
	}
}
