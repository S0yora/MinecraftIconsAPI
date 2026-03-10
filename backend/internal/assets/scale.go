package assets

import (
	"bytes"
	"image"
	"image/png"

	xdraw "golang.org/x/image/draw"
)

func scaleImage(src image.Image, size int) ([]byte, error) {
	b := src.Bounds()
	w, h := b.Dx(), b.Dy()

	nw, nh := size, size
	if w != h {
		if w > h {
			nh = max(1, h*size/w)
		} else {
			nw = max(1, w*size/h)
		}
	}

	dst := image.NewRGBA(image.Rect(0, 0, nw, nh))
	xdraw.NearestNeighbor.Scale(dst, dst.Bounds(), src, b, xdraw.Over, nil)

	var buf bytes.Buffer
	if err := png.Encode(&buf, dst); err != nil {
		return nil, err
	}
	return buf.Bytes(), nil
}
