package assets

import (
	"archive/zip"
	"image"
	"image/draw"
	"image/png"
	"log"
	"path/filepath"
	"strings"
)

// loadFromZip loads all PNG icons from a zip archive into the store.
// Path structure: folder/name.png → ID "folder/name"; name.png → ID "name".
func (s *Store) loadFromZip(zipPath string) error {
	s.byID = make(map[string]*TextureEntry)
	s.byName = make(map[string]*TextureEntry)

	r, err := zip.OpenReader(zipPath)
	if err != nil {
		return err
	}
	defer r.Close()

	count := 0
	for _, f := range r.File {
		if f.FileInfo().IsDir() || !strings.HasSuffix(strings.ToLower(f.Name), ".png") {
			continue
		}

		name := filepath.ToSlash(f.Name)
		rel := name
		if idx := strings.LastIndex(rel, "/"); idx >= 0 {
			rel = rel[idx+1:]
		}

		parts := strings.SplitN(name, "/", 2)
		var id, baseName, shortName string
		if len(parts) >= 2 && parts[1] != "" {
			baseName = strings.TrimSuffix(parts[1], ".png")
			baseName = strings.TrimSuffix(baseName, ".PNG")
			id = parts[0] + "/" + baseName
			if idx := strings.LastIndex(baseName, "/"); idx >= 0 {
				shortName = baseName[idx+1:]
			} else {
				shortName = baseName
			}
		} else {
			baseName = strings.TrimSuffix(rel, ".png")
			baseName = strings.TrimSuffix(baseName, ".PNG")
			id = baseName
			shortName = baseName
		}

		rc, err := f.Open()
		if err != nil {
			continue
		}

		img, err := png.Decode(rc)
		rc.Close()
		if err != nil {
			continue
		}

		b := img.Bounds()
		if b.Dy() > b.Dx() && b.Dx() > 0 {
			sq := image.NewRGBA(image.Rect(0, 0, b.Dx(), b.Dx()))
			draw.Draw(sq, sq.Bounds(), img, b.Min, draw.Src)
			img = sq
		}

		entry := &TextureEntry{Name: baseName, ID: id, img: img}
		s.byID[id] = entry
		if _, ok := s.byName[shortName]; !ok {
			s.byName[shortName] = entry
		}
		count++
	}

	log.Printf("Loaded %d icons from %s", count, zipPath)
	return nil
}
