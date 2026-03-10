package assets

import (
	"fmt"
	"image"
	"os"
	"sort"
)

type TextureEntry struct {
	Name string `json:"name"`
	ID   string `json:"id"`
	img  image.Image
}

type Store struct {
	iconsZip string
	byID     map[string]*TextureEntry
	byName   map[string]*TextureEntry
	version  string
}

func NewStore(iconsZip string) *Store {
	return &Store{
		iconsZip: iconsZip,
		byID:     make(map[string]*TextureEntry),
		byName:   make(map[string]*TextureEntry),
		version:  "icons",
	}
}

func (s *Store) Count() int      { return len(s.byID) }
func (s *Store) Version() string { return s.version }

func (s *Store) Init() error {
	if s.iconsZip == "" {
		return fmt.Errorf("icons zip path is required (ICONS_ZIP env or -icons flag)")
	}
	if _, err := os.Stat(s.iconsZip); err != nil {
		return fmt.Errorf("icons zip not found at %q: %w", s.iconsZip, err)
	}
	return s.loadFromZip(s.iconsZip)
}

func (s *Store) GetIcon(name string, size int) ([]byte, error) {
	size = max(16, min(256, size))

	entry, ok := s.byID[name]
	if !ok {
		entry, ok = s.byName[name]
	}
	if !ok {
		return nil, fmt.Errorf("texture %q not found", name)
	}

	return scaleImage(entry.img, size)
}

func (s *Store) List() []*TextureEntry {
	out := make([]*TextureEntry, 0, len(s.byID))
	for _, e := range s.byID {
		out = append(out, e)
	}
	sort.Slice(out, func(i, j int) bool {
		return out[i].ID < out[j].ID
	})
	return out
}
