---
title: "Introducing Oxi: A Polyglot Web Engine for Python"
subtitle: "Write standard ASGI or WSGI Python once, and run it on C++23, Julia, or pure Python without changing a line of code."
description: "An introduction to Oxi — combining OxiServer (a polyglot C++23, Julia, and Python web server) with OxiApp, a post-modern ASGI framework. Full documentation is now live on Read the Docs."
pubDate: 2026-12-17T12:00:00Z
category: "python"
tags: ["oxi", "python", "asgi", "c++", "julia", "web-server"]
featured: true
docsUrl: "https://oxi.readthedocs.io/en/latest/"
docsLabel: "Read the Oxi Docs"
repoUrl: "https://github.com/sandy98/oxi"
---

Most Python web frameworks lock you into a single server runtime from day one. **[Oxi](https://github.com/sandy98/oxi)** takes a different approach: write your application once using standard **ASGI 3.0** or **WSGI**, and pick the engine that fits your deployment at runtime—without modifying your application code.

Full documentation is now available at **[oxi.readthedocs.io](https://oxi.readthedocs.io/en/latest/)**.

## One codebase, three engines

Oxi ships with **OxiServer**, a unified web server available across three distinct runtimes that share the same protocol guarantees:

| Engine | Runtime | Python Execution | Best For |
| :--- | :--- | :--- | :--- |
| `server` | **C++23** | Embedded CPython 3.10+ (in-process) | Production workloads & up to **1.45 GB/sec** zero-copy `sendfile()` static assets |
| `server.jl` | **Julia** | Subprocess over Unix socket IPC | REPL-driven workflows & scientific applications |
| `server.py` | **Python** | Standalone `asyncio` (optional `uvloop`) | Zero-dependency portability & quick development |

All three engines support **ASGI 3.0**, **WSGI**, static file serving with directory listings, native **CGI and PHP** execution, and the **ASGI Lifespan** protocol (`on_startup` and `on_shutdown` hooks). That means you can run `OxiApp`, Starlette, FastAPI, Flask, or Django on the exact same server.

## OxiApp: familiar, lightweight, async-first

Alongside the server, Oxi includes **`OxiApp`**—a concise ASGI framework built on top of TinA (*Tiny Asynchronous*) with Flask-style decorators, built-in sessions and templating, and seamless WSGI mounting (`app.mount(flask_app, "/admin")`):

```python
from oxi.app import OxiApp

app = OxiApp("My API")

@app.on_startup
async def connect_db():
    print("Connecting to database...")

@app.get("/")
async def index(request):
    return {"message": "Hello from Oxi"}
```

## Getting started in under a minute

Install Oxi from PyPI and try the bundled interactive demo right away:

```bash
# Pure Python asyncio install
pip install oxi

# Or include uvloop for higher asyncio throughput
pip install "oxi[uvloop]"

# Launch the bundled demo server & app
rundemo
```

If you have a C++23 compiler available and want maximum static and dynamic throughput, compile the bundled native engine with a single command:

```bash
oxibuild
```

From there, switching engines is just a CLI flag:

```bash
oxiserver apps.demo:app           # C++ engine (if compiled), otherwise Python
oxiserver apps.demo:app --julia   # Julia engine
oxiserver apps.demo:app --python  # Pure Python engine
```

## Explore the documentation

For architecture notes, scaffolding commands (`scaffolding my_blog --with-demo`), ASGI/WSGI mounting recipes, and C++ build details, head over to the full documentation at **[oxi.readthedocs.io/en/latest](https://oxi.readthedocs.io/en/latest/)** or browse the source at **[github.com/sandy98/oxi](https://github.com/sandy98/oxi)**.
