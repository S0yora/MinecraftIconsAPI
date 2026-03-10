# Build stage
FROM golang:1.24-alpine AS builder
WORKDIR /src

COPY go.mod go.sum ./
RUN go mod download

COPY . .
RUN CGO_ENABLED=0 go build -ldflags="-s -w" -o /MinecraftIconsAPI .

# Runtime stage
FROM alpine:3
RUN apk add --no-cache ca-certificates

WORKDIR /app
COPY --from=builder /MinecraftIconsAPI .

# icons.zip must exist in backend/ for build
COPY icons.zip ./

EXPOSE 8080
ENV PORT=8080
ENV ICONS_ZIP=./icons.zip
CMD ["./MinecraftIconsAPI"]
