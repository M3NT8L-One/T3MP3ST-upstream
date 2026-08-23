# syntax=docker/dockerfile:1
# Cloud Agent base image for T3MP3ST.
# Pins Node 22 (>=22.19.0, per package.json "engines") on Debian bookworm so the
# toolchain matches the project's declared runtime. Repository source is checked
# out by Cursor separately, so this image only provides system packages/toolchain.
FROM node:22-bookworm-slim

# System packages: git + curl are required in fully custom images; the rest cover
# the project's recon/evidence helpers (openssl, dnsutils=dig, file, whois) and
# native-module build fallbacks (build-essential, python3).
RUN apt-get update \
    && apt-get install -y --no-install-recommends \
        bash \
        ca-certificates \
        curl \
        git \
        openssl \
        dnsutils \
        whois \
        file \
        build-essential \
        python3 \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /workspace
