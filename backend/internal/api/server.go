package api

import (
	"fmt"
	"log"
	"net/http"
	"os"
	"path/filepath"
	"time"

	"github.com/S0yora/MinecraftIconsAPI/internal/assets"
)

type Server struct {
	store     *assets.Store
	port      int
	staticDir string
}

func NewServer(store *assets.Store, port int, staticDir string) *Server {
	return &Server{store: store, port: port, staticDir: staticDir}
}

func (s *Server) Start() error {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /icon/{name...}", s.handleIcon)
	mux.HandleFunc("GET /icons", s.handleIcons)
	mux.HandleFunc("GET /api", s.handleAPI)

	if s.useStaticDir() {
		log.Printf("Serving static files from %s", s.staticDir)
		mux.Handle("GET /", http.FileServer(http.Dir(s.staticDir)))
	} else {
		log.Println("Static dir not found (API-only mode; use landing page)")
		mux.HandleFunc("GET /", func(w http.ResponseWriter, r *http.Request) {
			http.NotFound(w, r)
		})
	}

	handler := withCORS(withLogging(mux))

	srv := &http.Server{
		Addr:         fmt.Sprintf(":%d", s.port),
		Handler:      handler,
		ReadTimeout:  5 * time.Second,
		WriteTimeout: 10 * time.Second,
	}
	return srv.ListenAndServe()
}

func (s *Server) useStaticDir() bool {
	if s.staticDir == "" {
		return false
	}
	_, err := os.Stat(filepath.Join(s.staticDir, "index.html"))
	return err == nil
}
