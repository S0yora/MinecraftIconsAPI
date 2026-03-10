package config

import (
	"bufio"
	"flag"
	"os"
	"strconv"
	"strings"
)

type Config struct {
	Port      int
	StaticDir string
	IconsZip  string // Path to icons.zip (all icons loaded from here)
}

func Load() *Config {
	for _, path := range []string{".env", "backend/.env"} {
		if loadEnv(path) {
			break
		}
	}

	port := flag.Int("port", 0, "HTTP server port (env: PORT, default: 8080)")
	staticDir := flag.String("static", "", "Static files directory (env: STATIC_DIR, default: ../landing/out)")
	iconsZip := flag.String("icons", "", "Path to icons.zip (env: ICONS_ZIP, default: ./icons.zip)")
	flag.Parse()

	if *port == 0 {
		*port = envInt("PORT", 8080)
	}
	if *staticDir == "" {
		*staticDir = envStr("STATIC_DIR", "../landing/out")
	}
	if *iconsZip == "" {
		*iconsZip = envStr("ICONS_ZIP", "./icons.zip")
	}

	return &Config{
		Port:      *port,
		StaticDir: *staticDir,
		IconsZip:  *iconsZip,
	}
}

func loadEnv(path string) bool {
	f, err := os.Open(path)
	if err != nil {
		return false
	}
	defer f.Close()

	sc := bufio.NewScanner(f)
	for sc.Scan() {
		line := strings.TrimSpace(sc.Text())
		if line == "" || strings.HasPrefix(line, "#") {
			continue
		}
		k, v, ok := strings.Cut(line, "=")
		if !ok {
			continue
		}
		k = strings.TrimSpace(k)
		v = strings.TrimSpace(v)
		v = strings.Trim(v, `"'`)
		if _, exists := os.LookupEnv(k); !exists {
			os.Setenv(k, v)
		}
	}
	return true
}

func envStr(key, fallback string) string {
	if v := os.Getenv(key); v != "" {
		return v
	}
	return fallback
}

func envInt(key string, fallback int) int {
	if v := os.Getenv(key); v != "" {
		if n, err := strconv.Atoi(v); err == nil {
			return n
		}
	}
	return fallback
}
