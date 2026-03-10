package api

import (
	"fmt"
	"net/http"
	"sort"
	"strconv"
	"strings"

	"github.com/S0yora/MinecraftIconsAPI/internal/assets"
)

func (s *Server) handleIcon(w http.ResponseWriter, r *http.Request) {
	name := r.PathValue("name")
	if name == "" {
		writeJSON(w, http.StatusBadRequest, map[string]string{"error": "name is required"})
		return
	}

	size := 128
	if q := r.URL.Query().Get("size"); q != "" {
		n, err := strconv.Atoi(q)
		if err != nil || n < 16 || n > 256 {
			writeJSON(w, http.StatusBadRequest, map[string]string{"error": "size must be 16-256"})
			return
		}
		size = n
	}

	data, err := s.store.GetIcon(name, size)
	if err != nil {
		writeJSON(w, http.StatusNotFound, map[string]string{"error": err.Error()})
		return
	}

	etag := fmt.Sprintf(`"%s-%s-%d"`, s.store.Version(), name, size)
	w.Header().Set("Content-Type", "image/png")
	w.Header().Set("Cache-Control", "public, max-age=86400")
	w.Header().Set("ETag", etag)

	if r.Header.Get("If-None-Match") == etag {
		w.WriteHeader(http.StatusNotModified)
		return
	}

	w.Write(data)
}

func (s *Server) handleIcons(w http.ResponseWriter, r *http.Request) {
	search := strings.ToLower(r.URL.Query().Get("search"))
	list := s.store.List()

	if search != "" {
		filtered := make([]*assets.TextureEntry, 0)
		for _, e := range list {
			if strings.Contains(strings.ToLower(e.Name), search) ||
				strings.Contains(strings.ToLower(e.ID), search) {
				filtered = append(filtered, e)
			}
		}
		// Sort by relevance: starts with search first, then by match position
		sort.Slice(filtered, func(i, j int) bool {
			a, b := filtered[i], filtered[j]
			aLower, bLower := strings.ToLower(a.Name), strings.ToLower(b.Name)
			aID, bID := strings.ToLower(a.ID), strings.ToLower(b.ID)
			aStarts := strings.HasPrefix(aLower, search) || strings.HasPrefix(aID, search)
			bStarts := strings.HasPrefix(bLower, search) || strings.HasPrefix(bID, search)
			if aStarts != bStarts {
				return aStarts // starts with first
			}
			posA := strings.Index(aLower, search)
			if posA < 0 {
				posA = strings.Index(aID, search)
			}
			posB := strings.Index(bLower, search)
			if posB < 0 {
				posB = strings.Index(bID, search)
			}
			if posA != posB {
				return posA < posB // earlier match first
			}
			return a.ID < b.ID // then alphabetical
		})
		list = filtered
	}

	type iconItem struct {
		ID   string `json:"id"`
		Name string `json:"name"`
	}

	items := make([]iconItem, len(list))
	for i, e := range list {
		items[i] = iconItem{ID: e.ID, Name: e.Name}
	}

	writeJSON(w, http.StatusOK, map[string]any{
		"version":  s.store.Version(),
		"count":    len(items),
		"textures": items,
	})
}

func (s *Server) handleAPI(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, map[string]any{
		"name":    "MinecraftIconsAPI",
		"github":  "https://github.com/S0yora/MinecraftIconsAPI",
		"version": s.store.Version(),
		"total":   s.store.Count(),
		"endpoints": []map[string]string{
			{"method": "GET", "path": "/icon/{name}", "description": "Get icon by name (e.g. /icon/diamond_sword)"},
			{"method": "GET", "path": "/icons", "description": "List all icons"},
			{"method": "GET", "path": "/icons?search={term}", "description": "Search icons by name"},
		},
		"query_params": map[string]string{
			"size": "Icon size in pixels, 16-256 (default 128)",
		},
	})
}
